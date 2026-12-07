import { WorkerFailure } from "./worker-protocol.js";
/** The kit's change review (`npm run worker -- review`): one fresh worker
 * reads a work order's or a planning branch's change in its own checkout and
 * returns closed findings, which the helper writes into the subject's ignored
 * reviews lane for the executor, the verifier and the close. */
export const CHANGE_REVIEW_KINDS = [
    "criteria",
    "design",
    "consistency",
    "combined",
];
/** A reviewer over files reads them: the file tools and a shell. */
export const CHANGE_REVIEW_TOOLS = ["Read", "Grep", "Glob", "Bash"];
/** The shell commands the Claude print form pre-approves; any other command
 * is denied without a prompt, and the file tools cover reading and searching.
 * A prefix rule cannot see every option a program accepts (`git diff
 * --output` writes a file, and the bounded probe runs the test file it is
 * given), so this list narrows what a worker may run and the guarantee is
 * detection: the helper compares the checkout's contents on either side of the
 * episode and names any change. */
export const CHANGE_REVIEW_SHELL = [
    "git diff",
    "git log",
    "git show",
    "git status",
    "git ls-files",
    "git rev-parse",
    "git merge-base",
    "git blame",
    "git grep",
    "grep",
    "ls",
    "wc",
    "node scripts/harness.mjs bounded -- node --test",
];
/** A change review's limits. The worker is told the budget and stops itself
 * before it, returning what it has: a worker stopped at a hard limit returns
 * nothing, so the hard limits sit well above the budget. The transcript is
 * never a limit: a review's event stream echoes every command it ran (one
 * Codex review of WO-250 passed 1,000,000 bytes in six minutes), so only its
 * tail is kept, for the usage counters, and the final message has its own
 * file. The entropy review, the nearest measured episode, took 1,019.6 s and
 * USD 10.52. */
export const CHANGE_REVIEW_LIMITS = {
    budgetMinutes: 30,
    budgetToolCalls: 120,
    timeoutMs: 3_600_000,
    maxBudgetUsd: "20.00",
    transcriptTailBytes: 8_000_000,
};
/** The file in the capture lane a Codex worker writes its final message to. */
export const CHANGE_REVIEW_LAST_MESSAGE = "last-message.txt";
/** The intent effect every change review command names: a read. */
export const CHANGE_REVIEW_EFFECT = "repo.read.review";
export const isChangeReviewRequest = (request) => "kind" in request && request.kind === "change-review";
const refuse = (reason) => {
    throw new WorkerFailure("profile-refused", reason);
};
const check = (valid, reason) => {
    if (!valid)
        refuse(reason);
};
export function validateChangeReviewRequest(request) {
    check(request.kind === "change-review", "change review kind");
    check(typeof request.command?.commandId === "string" &&
        /^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,127}$/u.test(request.command.commandId) &&
        request.command.intent?.kind === "Act" &&
        request.command.intent.effect === CHANGE_REVIEW_EFFECT, "change review command");
    check(/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,99}$/u.test(request.model), "change review model");
    check(/^[a-zA-Z0-9_-]+$/u.test(request.episodeId), "change review episode");
    check(typeof request.cwd === "string" && request.cwd.startsWith("/"), "change review checkout must be absolute");
    check(typeof request.capture === "string" &&
        request.capture.startsWith("/") &&
        request.capture !== request.cwd &&
        !request.capture.startsWith(`${request.cwd}/`), "change review capture must sit outside the reviewed checkout");
    check(CHANGE_REVIEW_KINDS.includes(request.review?.kind), "change review kind of review");
    check(Number.isSafeInteger(request.review.round) && request.review.round >= 1, "change review round");
    check(request.review.subject === "planning" ||
        /^WO-\d{3}$/u.test(request.review.subject), "change review subject");
    check(Array.isArray(request.review.priorFindingIds) &&
        request.review.priorFindingIds.every((id) => typeof id === "string" && id.length > 0 && id.length <= 64) &&
        new Set(request.review.priorFindingIds).size ===
            request.review.priorFindingIds.length, "change review prior findings");
    check(nonEmpty(request.review.requestId) &&
        Array.isArray(request.review.items) &&
        request.review.items.every((item) => nonEmpty(item.id) &&
            nonEmpty(item.display) &&
            digest(item.captureSha256)) &&
        new Set(request.review.items.map((item) => item.id)).size ===
            request.review.items.length &&
        Array.isArray(request.review.consumerIds) &&
        request.review.consumerIds.every(nonEmpty), "change review assignments");
    if (request.review.recut)
        validateRecutRequest(request.review.recut);
    check(typeof request.brief === "string" &&
        request.brief.trim().length > 0 &&
        request.brief.length <= 400_000, "change review brief");
    check(request.profile?.profileId === "change-review-v2" &&
        request.profile.modelTools.length > 0 &&
        request.profile.modelTools.every((tool) => CHANGE_REVIEW_TOOLS.includes(tool)), "change review profile");
}
const text = { type: "string" };
const nullableText = { type: ["string", "null"] };
const enumeration = (...values) => ({ type: "string", enum: values });
const list = (items) => ({ type: "array", items });
const closed = (properties) => ({
    type: "object",
    properties,
    required: Object.keys(properties),
    additionalProperties: false,
});
const dispositions = ["acted on", "reviewed", "missing", "deferred"];
const referenceFields = {
    id: text,
    digest: text,
    completionId: text,
    completionDigest: text,
};
const roundFields = { id: text, digest: text };
const sourceFields = {
    key: text,
    criterion: nullableText,
    reports: list(closed(referenceFields)),
};
const standsFields = {
    ...sourceFields,
    role: enumeration("planner"),
    decision: enumeration("stands"),
    repair: text,
};
const cutFields = {
    ...sourceFields,
    role: enumeration("planner"),
    decision: enumeration("re-evidence"),
    replacement: text,
    retiredEvidence: text,
    ownerCut: {
        anyOf: [{ type: "null" }, closed({ revision: text, passage: text })],
    },
};
const judgmentFields = {
    ...sourceFields,
    role: enumeration("refuter"),
    priorRound: closed(roundFields),
    judgment: enumeration("admit", "return"),
    reason: text,
};
/** Both providers declare the closed result of the assignment they actually launch. */
export function changeReviewResultSchema(request) {
    const { requestId, recut } = request.review;
    return closed({
        schemaVersion: { type: "integer", enum: [2] },
        requestId: enumeration(requestId),
        findings: list(closed({
            id: text,
            severity: enumeration("blocking", "should-fix", "note"),
            summary: text,
            file: text,
            line: { type: ["integer", "null"] },
            basis: {
                anyOf: [
                    { type: "null" },
                    closed({ criterion: text }),
                    closed({ regression: text }),
                ],
            },
        })),
        rechecks: list(closed({
            id: text,
            outcome: enumeration("held", "not-held"),
            note: text,
        })),
        filesRead: list(text),
        report: text,
        items: list(closed({
            id: text,
            disposition: enumeration(...dispositions),
            location: text,
            note: text,
        })),
        tracedConsumers: list(closed({
            consumer: text,
            contract: text,
            command: text,
            observation: text,
        })),
        ...(recut
            ? {
                recut: list(recut.role === "planner"
                    ? { anyOf: [closed(standsFields), closed(cutFields)] }
                    : closed(judgmentFields)),
            }
            : {}),
    });
}
const budget = () => `Your budget is about ${CHANGE_REVIEW_LIMITS.budgetMinutes} minutes and ${CHANGE_REVIEW_LIMITS.budgetToolCalls} tool calls. Keep count as you work; when you near either, stop exploring and return the findings you have, naming in your report what you did not reach. A worker stopped at its hard limit (${CHANGE_REVIEW_LIMITS.timeoutMs / 60_000} minutes) returns nothing, so a partial report returned in time is worth far more than a complete one that never arrives.`;
const output = (request) => [
    `Return one whole JSON object with schemaVersion 2 and requestId ${request.review.requestId}. Include every required list. Use an empty list for an unassigned field.`,
    `items assignments: ${JSON.stringify(request.review.items)}. Give each id its disposition (acted on, reviewed, missing or deferred), location or reason, and a separate note.`,
    `tracedConsumers assignments: ${JSON.stringify(request.review.consumerIds)}. For each name give the changed contract, command run and observation. A consistency review also names each other consumer it traced.`,
    ...(request.review.recut
        ? [
            `Read the entire filed order. Return one recut answer per key using the assigned role, source references and exact replacement text. Assignment: ${JSON.stringify(request.review.recut)}. Schema: ${JSON.stringify(changeReviewResultSchema(request).properties["recut"])}.`,
        ]
        : []),
    "findings: one entry per distinct defect, each with a short id unique in this report (F1, F2, …), severity blocking (an acceptance criterion is unmet or a behavior main had is broken, with the input or probe that shows it), should-fix (a concrete defect to fix before merging) or note, a one-paragraph summary naming the evidence, the repository-relative file and line it is about (line null for a whole file, file empty for no single file), and basis: {criterion: <id>} when it stands on an acceptance criterion, {regression: <the behavior main had>} when it stands on a broken behavior, or null.",
    request.review.priorFindingIds.length
        ? `rechecks: one entry for each earlier finding (${request.review.priorFindingIds.join(", ")}), outcome held when its fix holds on the current tree and not-held otherwise, with a note naming the evidence.`
        : "rechecks: an empty list; this is not a recheck.",
    "filesRead: every repository-relative path you actually read, so the report cites what it judged.",
    "report: your own account in Markdown of what you read, what you ran and what you found; never claim a read or a run you did not make.",
].join(" ");
/** The prompt is the helper's canonical brief, the budget the worker keeps
 * itself within, and the output contract. */
export function changeReviewPrompt(request) {
    validateChangeReviewRequest(request);
    return request.brief.trimEnd() + changeReviewInstructions(request.review);
}
/** JSON.parse checks the complete value. Its object representation loses an
 * earlier member with the same name, so inspect member tokens before using it. */
export function parseChangeReviewJson(text) {
    const value = JSON.parse(text);
    const objects = [];
    const tokens = /("(?:\\.|[^"\\])*")\s*:|"(?:\\.|[^"\\])*"|[{}]/gsu;
    for (const token of text.matchAll(tokens)) {
        if (token[1] !== undefined) {
            const key = JSON.parse(token[1]);
            const keys = objects.at(-1);
            if (keys.has(key))
                invalid("duplicate JSON member");
            keys.add(key);
        }
        else if (token[0] === "{")
            objects.push(new Set());
        else if (token[0] === "}")
            objects.pop();
    }
    return value;
}
function substantive(value, noneIsObservation = false) {
    if (typeof value !== "string")
        return false;
    const words = value.replace(/[`*_]/gu, "").trim().replace(/\s+/gu, " ");
    return (Boolean(words) &&
        (!/^(?:<[^<>]*>|[-–—.?]+|n\/?a|none|not run|not checked|tbd|todo|skipped)$/iu.test(words) ||
            (noneIsObservation && /^none$/iu.test(words))));
}
export function changeReviewInstructions(review) {
    return `\n\n## Budget\n\n${budget()}\n\n## Output\n\n${output({ review })}\n`;
}
const invalid = (reason) => {
    throw new WorkerFailure("invalid-result", reason);
};
const object = (value) => value !== null && typeof value === "object" && !Array.isArray(value)
    ? value
    : undefined;
const exact = (value, keys) => Object.keys(value).length === keys.length &&
    keys.every((key) => Object.hasOwn(value, key));
const nonEmpty = (value) => typeof value === "string" && value.trim().length > 0;
const digest = (value) => typeof value === "string" && /^[a-f0-9]{64}$/u.test(value);
const keysOf = (value, keys, label) => {
    for (const key of keys)
        if (!Object.hasOwn(value, key))
            invalid(`${label}: missing field ${key}`);
    for (const key of Object.keys(value))
        if (!keys.includes(key))
            invalid(`${label}: unknown field ${key}`);
};
function coverage(label, expected, found) {
    const remaining = new Set(expected);
    const seen = new Set();
    for (const id of found) {
        if (typeof id !== "string")
            invalid(`${label}: invalid id`);
        const key = id;
        if (seen.has(key))
            invalid(`${label}: duplicate ${key}`);
        if (!remaining.delete(key))
            invalid(`${label}: extra ${key}`);
        seen.add(key);
    }
    if (remaining.size)
        invalid(`${label}: missing ${[...remaining].join(", ")}`);
}
export function validateRecutRequest(recut) {
    const refuter = recut.role === "refuter";
    check(exact(recut, [
        "role",
        "activation",
        "filedRevision",
        "filedDigest",
        "assignments",
        ...(refuter ? ["priorRound"] : []),
    ]) &&
        (recut.role === "planner" || refuter) &&
        nonEmpty(recut.activation) &&
        /^[a-f0-9]{40}(?:[a-f0-9]{24})?$/u.test(recut.filedRevision) &&
        digest(recut.filedDigest), "re-cut request identity");
    check(Array.isArray(recut.assignments) &&
        recut.assignments.every((row) => object(row) &&
            exact(row, Object.keys(sourceFields)) &&
            nonEmpty(row.key) &&
            (row.criterion === null || nonEmpty(row.criterion)) &&
            Array.isArray(row.reports) &&
            row.reports.length > 0 &&
            row.reports.every((ref) => object(ref) &&
                exact(ref, Object.keys(referenceFields)) &&
                nonEmpty(ref.id) &&
                nonEmpty(ref.completionId) &&
                digest(ref.digest) &&
                digest(ref.completionDigest)) &&
            new Set(row.reports.map((ref) => ref.id)).size ===
                row.reports.length) &&
        new Set(recut.assignments.map((row) => row.key)).size ===
            recut.assignments.length, "re-cut request assignments");
    if (refuter)
        check(object(recut.priorRound) &&
            exact(recut.priorRound, Object.keys(roundFields)) &&
            nonEmpty(recut.priorRound.id) &&
            digest(recut.priorRound.digest), "re-cut prior planner round");
}
function validateRecut(rows, assignment) {
    coverage("recut", assignment.assignments.map((a) => a.key), rows.map((r) => r.key));
    for (const row of rows) {
        const source = assignment.assignments.find((a) => a.key === row.key);
        if (row.role !== assignment.role)
            invalid("re-cut role mismatch");
        const fields = assignment.role === "refuter"
            ? judgmentFields
            : row.decision === "stands"
                ? standsFields
                : cutFields;
        keysOf(row, Object.keys(fields), "recut");
        if (row.criterion !== source.criterion ||
            !Array.isArray(row.reports) ||
            row.reports.length !== source.reports.length)
            invalid(`re-cut references mismatch for ${source.key}`);
        source.reports.forEach((ref, at) => {
            const got = object(row.reports[at]);
            if (!got ||
                !exact(got, Object.keys(referenceFields)) ||
                Object.entries(ref).some(([key, v]) => got[key] !== v))
                invalid(`re-cut report ${ref.id} mismatch`);
        });
        if (assignment.role === "refuter") {
            const prior = object(row.priorRound);
            if (!prior ||
                !exact(prior, Object.keys(roundFields)) ||
                prior.id !== assignment.priorRound.id)
                invalid("re-cut prior-round identity mismatch");
            if (prior.digest !== assignment.priorRound.digest)
                invalid("re-cut proposal digest mismatch");
            if ((row.judgment !== "admit" && row.judgment !== "return") ||
                !nonEmpty(row.reason))
                invalid("re-cut judgment and reason required");
        }
        else if (row.decision === "stands") {
            if (!nonEmpty(row.repair))
                invalid("re-cut repair required");
        }
        else {
            if (row.decision !== "re-evidence" ||
                !nonEmpty(row.replacement) ||
                !nonEmpty(row.retiredEvidence))
                invalid("re-cut replacement and retired evidence required");
            if (row.ownerCut !== null) {
                const cut = object(row.ownerCut);
                if (!cut ||
                    !exact(cut, ["revision", "passage"]) ||
                    cut.revision !== assignment.filedRevision)
                    invalid("re-cut owner passage names a different order revision");
                if (!nonEmpty(cut.passage))
                    invalid("re-cut owner passage required");
            }
        }
    }
}
/** Bind a whole result to its request and verify the coverage of every assignment. */
export function validateChangeReviewResult(value, request) {
    const result = object(value) ?? invalid("change review result shape");
    const { review } = request;
    keysOf(result, changeReviewResultSchema(request).required, "change review");
    if (result.schemaVersion !== 2)
        invalid("change review result version");
    if (result.requestId !== review.requestId)
        invalid("change review request binding differs");
    for (const key of [
        "findings",
        "rechecks",
        "filesRead",
        "items",
        "tracedConsumers",
        ...(review.recut ? ["recut"] : []),
    ])
        if (!Array.isArray(result[key]))
            invalid(`change review ${key} list required`);
    if (typeof result.report !== "string")
        invalid("change review report string required");
    const ids = new Set();
    for (const entry of result["findings"]) {
        const finding = object(entry) ?? invalid("change review finding shape");
        const basis = finding["basis"];
        const grounds = object(basis);
        const line = finding["line"];
        if (!exact(finding, ["id", "severity", "summary", "file", "line", "basis"]) ||
            typeof finding["id"] !== "string" ||
            !/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/u.test(finding["id"]) ||
            ids.has(finding["id"]) ||
            !["blocking", "should-fix", "note"].includes(finding["severity"]) ||
            !nonEmpty(finding["summary"]) ||
            typeof finding["file"] !== "string" ||
            !(line === null ||
                (Number.isSafeInteger(line) && line >= 1)) ||
            !(basis === null ||
                (grounds !== undefined &&
                    ((exact(grounds, ["criterion"]) && nonEmpty(grounds["criterion"])) ||
                        (exact(grounds, ["regression"]) &&
                            nonEmpty(grounds["regression"]))))))
            invalid("change review finding shape");
        ids.add(finding["id"]);
    }
    coverage("rechecks", review.priorFindingIds, result.rechecks.map((row) => object(row)?.id));
    for (const entry of result["rechecks"]) {
        const recheck = object(entry) ?? invalid("change review recheck shape");
        if (!exact(recheck, ["id", "outcome", "note"]) ||
            typeof recheck["id"] !== "string" ||
            !["held", "not-held"].includes(recheck["outcome"]) ||
            typeof recheck["note"] !== "string")
            invalid("change review recheck shape");
    }
    if (!result["filesRead"].every(nonEmpty))
        invalid("change review files read");
    const rows = (key) => result[key].map((row) => object(row) ?? invalid(`change review ${key} row shape`));
    const items = rows("items");
    coverage("items", review.items.map((item) => item.id), items.map((row) => row.id));
    for (const item of items) {
        keysOf(item, ["id", "disposition", "location", "note"], "item");
        if (!dispositions.includes(item.disposition) ||
            !substantive(item.location) ||
            typeof item.note !== "string")
            invalid("item disposition, location or note invalid");
    }
    const traces = rows("tracedConsumers");
    for (const trace of traces) {
        keysOf(trace, ["consumer", "contract", "command", "observation"], "traced consumer");
        if (!Object.entries(trace).every(([key, value]) => substantive(value, key === "observation")))
            invalid("traced consumer requires a contract, command and observation");
    }
    if (!review.consumerIds.length && traces.length)
        invalid("traced consumers unassigned");
    for (const id of review.consumerIds)
        if (!traces.some((row) => row.consumer === id))
            invalid(`traced consumers: missing ${id}`);
    if (review.recut)
        validateRecut(rows("recut"), review.recut);
    return result;
}
