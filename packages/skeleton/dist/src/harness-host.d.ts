import { readJournalRows } from "./dispatch-journal.mjs";
import type { DecodeResult } from "@dotln/kernel";
import { type AuthorityEnvelope, type CompiledFeedback, type CorrectionState, type HarnessEvent, type RoleOutsideWriteGrants, type AuthorityGrant } from "@dotln/compiler";
import { gateTreeHash } from "./gate-evidence.mjs";
import { type FeedbackBoundaryRequest, type feedbackBoundary } from "./feedback-boundary.js";
import { type KitHost, type UseAdmission } from "./subagent-budget.js";
import { transcriptMessages } from "./observed-facts.js";
export { HARNESS_HOST_VERSION } from "./version.js";
type HostHookEvent = HarnessEvent | "SessionStart" | "PermissionDenied" | "PostToolUseFailure" | "SubagentStop";
export interface HarnessInput {
    readonly hook_event_name: HostHookEvent;
    readonly cwd: string;
    readonly transcript_path?: string;
    readonly session_id: string;
    readonly agent_id?: string;
    readonly agent_type?: string;
    readonly tool_name?: string;
    readonly tool_use_id?: string;
    readonly tool_input?: Record<string, unknown>;
    readonly tool_response?: Record<string, unknown>;
    readonly prompt?: string;
    readonly reason?: string;
    readonly source?: unknown;
    readonly effort?: {
        readonly level?: string;
    };
    readonly harness_version?: string;
    /** Claude sets this when it re-enters Stop because a Stop hook refused. */
    readonly stop_hook_active?: boolean;
    /** The background tasks the host lists as the session's at a stop or a
     * worker's stop. Each entry is read field by field: a host that changes an
     * entry's shape leaves that task unattributed, never the stop refused. */
    readonly background_tasks?: readonly HarnessBackgroundTask[];
    /** The failed-command event carries the host's error text here. */
    readonly error?: string;
}
/** One background task as the host lists it at a stop (the shape recorded
 * by the subagent probes): an identifier the task-stop tool takes, a kind and
 * a status. The identifier is the one the task's start returned, and a
 * worker is listed under its own agent id. Its description, command and
 * agent type are never read. */
export interface HarnessBackgroundTask {
    readonly id?: unknown;
    readonly type?: unknown;
    readonly status?: unknown;
}
export declare function harnessInputHarness(input: Pick<HarnessInput, "cwd" | "session_id">, env?: NodeJS.ProcessEnv): "claude-code" | "copilot-cli";
/** Decode declared host fields; unconsumed native metadata is forward-compatible. */
export declare function decodeHarnessInput(value: unknown, expectedEvent?: HostHookEvent): DecodeResult<HarnessInput>;
export interface HarnessCheck {
    readonly checkId: string;
    readonly subject: string;
    readonly exitCode: number;
    readonly executed: boolean;
    readonly evidenceRef: string;
    readonly treeHash?: string;
    readonly codeIdentity?: string;
    readonly durationMs?: number;
}
/** The gate a review or refutation worker's shell command would start, by
 * its literal words, or null. The host names the agent's type on each of its
 * tool calls; a lifecycle phase agent (dotln-executor and the other phase
 * definitions) keeps its gates, and so does the session itself. What a
 * program starts by itself stays unobserved, as for every hook refusal. */
export declare function reviewWorkerGate(input: HarnessInput, tools?: HookConfig["tools"]): string | null;
/** The worker a kit command launches, by its literal words: the change
 * review helper (`npm run worker -- review`, `node scripts/worker.mjs
 * review`, `node --run worker -- review`) launches one, on the host `--host` names; a preview or preparation launches
 * none. npm's own flags are read past wherever npm takes them (before the
 * verb, before the script's name, between it and the separator), the first
 * separator ends them wherever it stands, and its aliases of `run` are read
 * as `run`, so each spelling of one launch counts as the plain one does. Where a flag may or may not take the next word, a
 * launch under either reading is a launch. The helper's own process carries
 * no session identity a hook could charge, so the hook charges its command. */
export declare function kitWorkerLaunch(command: string): {
    readonly uses: number;
    readonly host: KitHost;
} | null;
/** What a tool call uses beyond a spawn: a re-task of an agent, or the
 * workers a kit command launches. Both permission paths and the live-gate
 * advisory read it from here, so they agree on what counts. */
export declare function workerUse(input: HarnessInput, tools?: HookConfig["tools"]): UseAdmission;
/** A dispatch gets its own budget anchor while session observations retain
 * their original lifetime. Repeating an unfinished phase cannot reset it.
 * Returns the dispatch's start where this binding took it now, and nothing
 * where it kept an earlier one: the first row the binding's hook writes
 * records that start, so that a journal the hook began shows it holds the
 * whole dispatch (WO-290 D019). */
export declare function bindDispatchBound(root: string, session: HarnessSession, role: string, intent: string, workOrder: string | null, now?: string): string | undefined;
export interface HarnessSession {
    executedOrders?: string[];
    boundDispatch?: {
        planning?: {
            branch: string;
            origin: string;
        };
        role: string;
        intent: string;
        workOrder: string | null;
        startedAt: string;
        phaseBoundary: string;
        unavailable?: string;
    };
    dispatchObservation?: {
        phaseBoundary: string;
        eventCount: number;
        startedAt: string;
    };
    role?: string;
    routerLaunchRefused?: boolean;
    nativePhaseEntered?: boolean;
    selectedEffort?: {
        level: string;
        source: "hook-input";
    };
    intent?: string;
    expectedEvent?: string;
    startingEventCount: number;
    startingRevision?: string;
    reads: {
        path: string;
        hash: string;
        evidenceRef: string;
    }[];
    byteReads?: HarnessByteRead[];
    correction?: CorrectionState;
    authoredPaths?: string[];
    beforeOutputs?: Record<string, string>;
    /** Each output's file state with the hash computed for it, by path: what
     * the next authorship snapshot compares before it reads a file again. */
    outputStates?: Record<string, OutputState>;
    remainingWork?: string[];
    startedAt?: string;
    usageSessionKey?: string;
    versionWarning?: string;
    versionObservation?: {
        value: string;
        channel: string;
    };
    workOrder?: string;
    releaseCloseDispatch?: {
        workOrder: string;
        recordedAt: string;
    };
    pendingReleaseClose?: {
        recordedAt: string;
        reason: string;
    };
    pendingCliDispatch?: {
        toolUseId: string;
        command: string;
        action: string;
        workOrder: string;
        eventCount: number;
        eventPrefixHash: string;
    };
}
interface HarnessByteRead {
    readonly path: string;
    readonly hash: string;
    readonly startByte: number;
    readonly endByte: number;
}
interface HookConfig {
    /** The instance's worker and model names, on the session hook. */
    readonly workerNames?: readonly string[];
    /** The author's shared rules the build leaves out, on the session hook,
     * where it leaves any out. */
    readonly unequippedRules?: readonly string[];
    readonly outsideWriteGrants?: readonly RoleOutsideWriteGrants[];
    readonly grants?: readonly AuthorityGrant[];
    readonly compilerPackageVersion: string;
    readonly runtime: {
        readonly skeletonVersion: string;
        readonly boundaryContract: "feedback-v1";
        readonly snapshot?: string;
        readonly targetId?: string;
        readonly installationState?: string;
        readonly files?: readonly {
            readonly path: string;
            readonly hash: string;
        }[];
    };
    /** The stops this root does not refuse, by id, as the emit resolved them
     * from the root's kind and its `stops` section. A stop the map leaves out
     * refuses, so a hook that carries no map denies as it always did. */
    readonly stops?: Readonly<Record<string, string>>;
    readonly event: HostHookEvent;
    readonly kind: "feedback" | "permission" | "observe" | "session" | "finish" | "denial" | "agent-finished";
    readonly policy?: CompiledFeedback;
    readonly envelope?: AuthorityEnvelope;
    readonly correctionToken?: string | null;
    readonly roles?: readonly {
        readonly name: string;
        readonly facetId: string;
        readonly intents: readonly string[];
    }[];
    readonly instructionFile?: string;
    readonly tools?: Readonly<Record<string, "read" | "write" | "shell" | "spawn" | "retask" | "stop" | "interaction" | "desktop">>;
}
interface ControlView {
    readonly repositoryId?: string;
    readonly workOrder: string | null;
    readonly workOrderPath: string | null;
    readonly phase: string;
    readonly latestVerdict: string | null;
    readonly planFirst?: {
        readonly proposedAt: string | null;
        readonly approvedAt: string | null;
    };
    readonly legalNextActions?: readonly string[];
    readonly latestVerification?: string | null;
    readonly finalReview?: string | null;
}
/** The harness process that owns a session's reservation, as the hook observed it. */
export interface HarnessProcess {
    readonly pid?: number;
    readonly startedAt?: string;
    readonly source: "CLAUDE_PID" | "ancestor" | "parent" | "codex-host" | "thread";
}
export interface HarnessWriter {
    readonly actorId: string;
    readonly agentId?: string;
    readonly worktree: string;
    readonly owner?: HarnessProcess;
    readonly reservedAt?: string;
    /** Set when the owning session found its recorded owner dead: that identity never reclaims. */
    readonly liveness?: "unavailable";
    /** The instance this one replaced when its own session recorded a new fact under a new name. */
    readonly supersedes?: string;
    readonly reclaimed?: {
        readonly actorId: string;
        readonly owner?: HarnessProcess;
        readonly at: string;
    };
}
export type HarnessWriterView = {
    readonly contract: "harness-writer-v1";
    readonly reserved: false;
} | {
    readonly contract: "harness-writer-v1";
    readonly reserved: true;
    readonly actorId: string;
    readonly agentId?: string;
    readonly owner?: HarnessProcess;
    readonly reservedAt?: string;
    readonly liveness?: "unavailable";
    readonly reclaimed?: HarnessWriter["reclaimed"];
    readonly alive: boolean | "unknown";
};
export declare const harnessStateDirectory: (root: string) => string;
/** A lifecycle worker definition selects a role of its own. Every other spawned
 * agent helps its spawner: it works inside that session, under its role, grants
 * and writer, because the host ends a helper with no event that could release a
 * reservation of its own. */
export declare const routerPhrases: Readonly<Record<string, string>>;
/** The main checkout's ignored intake directory, which the `main-intake`
 * outside-write grant admits. The main checkout is the first record's first
 * line of `git worktree list --porcelain`. Without -z (a Git 2.36 option) a
 * path holding a newline spans lines, so that line is the whole path only
 * when the record's HEAD or bare line follows it. A path that is not plain
 * and absolute, or a checkout that does not ignore its intake, leaves the
 * grant unresolved. */
export declare function mainCheckoutIntake(root: string): string;
export declare function harnessRoot(cwd: string): string;
export declare function harnessControl(root: string, workOrder?: string): ControlView;
/**
 * The dispatch is judged by the writer unit the installed writer hook
 * carries. The host compiles that unit from the loadout inventory it ships
 * with, less the units the bundle's manifest records as left out, and
 * refuses when that compiled policy is not the one the manifest recorded,
 * so an inventory that drifted from the bundle cannot admit a dispatch. A
 * bundle without the unit (a build whose owner left it out) has no writer
 * boundary on the tool path either, so the dispatch takes none.
 */
export declare function dispatchAdmissionPolicy(root: string): CompiledFeedback | null;
declare function promptRoute(input: HarnessInput, transcript?: ReturnType<typeof transcriptMessages>, journal?: () => ReturnType<typeof readJournalRows> | undefined): {
    route: string;
    routeSource: string;
    attribution: string;
};
type PromptCursor = {
    dev: number;
    ino: number;
    position: number;
};
type PromptReceipt = {
    /** When the phrase of a dispatch was journaled, ahead of its command. */
    phraseAt?: string;
    route?: ReturnType<typeof promptRoute>;
    cursor?: PromptCursor;
    planningStart?: number;
    planningOwner?: boolean;
};
declare function sessionJournal(root: string, input: HarnessInput): {
    path: string;
    rows: Record<string, any>[];
    readableFrom: number;
};
type SessionJournal = ReturnType<typeof sessionJournal>;
/** A batch can deliver earlier queued messages before this one. A different
 * direct submission ends the search. Never cross a damaged record or use a
 * second delivery to overrule the first delivery of these words. */
export declare function planningPromptDelivery(session: string, observation: Record<string, any>, words: string): string | undefined;
export declare function recordOperatorMessage(root: string, input: HarnessInput, source?: string, workerNames?: readonly string[], receipt?: PromptReceipt, opensDispatch?: string): void;
/** Codex exposes dispatches here, not a prompt hook or mid-turn inbox. */
export declare function recordCodexDispatch(root: string, sessionId: string, action: string, workOrder?: string): void;
interface ProcessRow {
    readonly pid: number;
    readonly ppid: number;
    /** The table's state column; a leading `Z` is a zombie, an exited process. */
    readonly state?: string;
    readonly startedAt: string;
    readonly command: string;
}
/** The running process can retain an older executable than PATH. Process-table
 * observations stay local; persist only the version and its observation channel.
 */
export declare function observeSessionHarnessVersion(inputVersion?: string, env?: NodeJS.ProcessEnv, parent?: number, table?: readonly ProcessRow[]): {
    value: string;
    channel: string;
} | undefined;
/**
 * The harness process owning this hook invocation: the declared pid when it is
 * a verified ancestor, else the nearest non-shell ancestor; when the process
 * table is unreadable, the declared pid is trusted and the parent is the last resort.
 */
export declare function harnessHostProcess(env?: NodeJS.ProcessEnv, parent?: number): HarnessProcess;
/** A Codex dispatch is a short-lived npm/node command. Only a verified Codex
 * ancestor may own its reservation; an unreadable chain is a thread owner with
 * unknown liveness, never the command process that exits at dispatch. */
export declare function codexHostProcess(parent?: number, table?: readonly ProcessRow[]): HarnessProcess;
/** Signal-zero existence, then, when the process table is readable, its state
 * and start time: a zombie row is a process that has exited, and a different
 * start time is another process that reused the pid. */
export declare function harnessProcessAlive(owner: Pick<HarnessProcess, "pid" | "startedAt">): boolean;
/** WO-172: the local lane of what the shell said about commands as written.
 * A row holds its class and its scope, never a pattern or a command's text,
 * and names no field a guard's count reads. */
export declare const SHELL_DIAGNOSTICS = "shell-diagnostics.jsonl";
/** Fixture and live-smoke seeding through the same conditional placement, never a hook path. */
export declare function seedHarnessWriter(root: string, writer: HarnessWriter): void;
/** Operator-facing view: a hashed session key and host process, never a path or session id. */
export declare function harnessWriterView(root: string): HarnessWriterView;
/** Lifecycle dispatches reserve before they can append a control event. */
export declare function reserveCodexDispatchWriter(root: string, sessionId: string): HarnessWriterView;
/**
 * A dispatch that stopped lets its writer go. When a Codex session's role
 * command ends without its completion event, or its turn ends with that event
 * still outstanding, the host process that stays open must not keep every
 * other session out: this session's own reservation is released and the stop
 * is journaled. Another session's reservation is never touched.
 */
export declare function releaseStoppedDispatch(root: string, sessionId: string, stop: Readonly<Record<string, unknown>>): {
    readonly held: boolean;
    readonly released: boolean;
};
export declare class HarnessWriterOccupied extends Error {
}
/** Hold the writer in the same state lane as the worktree's sessions. An
 * existing reservation of this session survives the command. */
export declare function withHarnessCommandWriter<T>(root: string, sessionId: string, operation: () => T | Promise<T>, launchpad?: string): Promise<T>;
export declare const harnessSubject: typeof gateTreeHash;
/** The span within which a file's times cannot tell two writes apart: the
 * coarsest timestamp of a file system the kit runs on (two seconds), which
 * also covers a kernel clock that runs a little behind the process's. */
export declare const OUTPUT_STATE_TICK_MS = 2000;
/** What the file system reported for an output when its hash was computed
 * (device, inode, size, modification time and change time, as one string),
 * that hash, and when the entry was made. */
export type OutputState = readonly [state: string, hash: string, at: number];
/** The file states an authorship snapshot starts from and leaves, with what
 * it read: a file whose state is the entry's, and whose times lie more than a
 * tick before the entry was made, keeps the entry's hash unread. A file
 * written within that tick is read again, because a second write of the same
 * size could have left the same times. */
export interface OutputStateCache {
    states: Record<string, OutputState>;
    filesRead: number;
    bytesRead: number;
}
export declare function harnessOutputs(root: string, since?: string, cache?: OutputStateCache): readonly {
    path: string;
    hash: string;
    bytes: number;
}[];
export declare function harnessOutputObligations(root: string, session: HarnessSession): {
    path: string;
    hash: string;
    bytes: number;
    checkId?: string;
    obligation: "check" | "read";
}[];
/** Explicit entry for harnesses without automatic hooks. Existing dirt is a
 * baseline, unless a mid-upgrade session explicitly adopts its current outputs.
 */
export declare function openOverrideAdvisory(root: string): string | null;
export declare function beginHarnessSession(root: string, sessionId: string, role: string, adoptCurrent?: boolean | readonly string[], drivenOrder?: string): {
    session: string;
    scratch: string;
    inheritedOutputs: number;
};
/** Lifecycle dispatches use the existing session without rewriting its entry
 * observation when a Codex thread repeats the same dispatch.
 */
export declare function beginHarnessSessionOnce(root: string, sessionId: string, role: string, controlRoot?: string): {
    session: string;
    scratch: string;
    inheritedOutputs: number;
} | null;
/** Collection serves explicit sessions and hooks; missing counters are an
 * observation, never a completion refusal. Transcript contents stay private. */
export declare function measureHarnessSessionUsage(root: string, session: HarnessSession, key: string, transcriptPath?: string, copilotSessionId?: string): {
    aiCredits: number | null;
    creditSource: string;
    creditObservedAt: any;
    creditScope: string;
    activity: {
        stepCount: number | null;
        commandsRun: number | null;
        source: string;
    };
    source: string;
    scope: string;
    observedAt: any;
    usage: import("./usage-observation.mjs").Usage;
    context: null;
    coverage?: never;
    cause?: string;
    subagents: import("./subagent-budget.js").SubagentObservation;
    driven?: {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: number;
        source: string;
    } | {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: null;
        source: string;
    } | null;
} | {
    aiCredits: number | null;
    creditSource: string;
    creditObservedAt: any;
    creditScope: string;
    activity: {
        stepCount: number | null;
        commandsRun: number | null;
        source: string;
    };
    source: string;
    scope: string;
    coverage: string;
    observedAt: any;
    usage: import("./usage-observation.mjs").Usage;
    context: null;
    cause?: string;
    subagents: import("./subagent-budget.js").SubagentObservation;
    driven?: {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: number;
        source: string;
    } | {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: null;
        source: string;
    } | null;
} | {
    aiCredits: number | null;
    creditSource: string;
    creditObservedAt: any;
    creditScope: string;
    coverage?: never;
    activity: {
        stepCount: number | null;
        commandsRun: number | null;
        source: string;
    };
    source: string;
    scope: string;
    observedAt: any;
    usage: import("./usage-observation.mjs").Usage;
    context: {
        capacityTokens: number | null;
        lastRequestTokens: number | null;
        classification: string;
    };
    cause?: string;
    subagents: import("./subagent-budget.js").SubagentObservation;
    driven?: {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: number;
        source: string;
    } | {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: null;
        source: string;
    } | null;
} | {
    activity: {
        stepCount: number | null;
        commandsRun: number | null;
        source: string;
    };
    source: string;
    scope: string;
    observedAt: any;
    usage: import("./usage-observation.mjs").Usage;
    context: null;
    coverage?: never;
    cause?: string;
    subagents: import("./subagent-budget.js").SubagentObservation;
    driven?: {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: number;
        source: string;
    } | {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: null;
        source: string;
    } | null;
} | {
    activity: {
        stepCount: number | null;
        commandsRun: number | null;
        source: string;
    };
    source: string;
    scope: string;
    coverage: string;
    observedAt: any;
    usage: import("./usage-observation.mjs").Usage;
    context: null;
    cause?: string;
    subagents: import("./subagent-budget.js").SubagentObservation;
    driven?: {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: number;
        source: string;
    } | {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: null;
        source: string;
    } | null;
} | {
    coverage?: never;
    activity: {
        stepCount: number | null;
        commandsRun: number | null;
        source: string;
    };
    source: string;
    scope: string;
    observedAt: any;
    usage: import("./usage-observation.mjs").Usage;
    context: {
        capacityTokens: number | null;
        lastRequestTokens: number | null;
        classification: string;
    };
    cause?: string;
    subagents: import("./subagent-budget.js").SubagentObservation;
    driven?: {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: number;
        source: string;
    } | {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: null;
        source: string;
    } | null;
};
export declare function measureHarnessUsage(root: string, sessionId: string): {
    aiCredits: number | null;
    creditSource: string;
    creditObservedAt: any;
    creditScope: string;
    activity: {
        stepCount: number | null;
        commandsRun: number | null;
        source: string;
    };
    source: string;
    scope: string;
    observedAt: any;
    usage: import("./usage-observation.mjs").Usage;
    context: null;
    coverage?: never;
    cause?: string;
    driven?: {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: number;
        source: string;
    } | {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: null;
        source: string;
    } | null;
    subagents: import("./subagent-budget.js").SubagentObservation;
    currentSession?: {
        available: boolean;
        harness: string;
        harnessVersion: any;
        model: string | null;
        effort: any;
        source: string;
        observedAt: string | null;
        causes: string[];
    };
} | {
    aiCredits: number | null;
    creditSource: string;
    creditObservedAt: any;
    creditScope: string;
    activity: {
        stepCount: number | null;
        commandsRun: number | null;
        source: string;
    };
    source: string;
    scope: string;
    coverage: string;
    observedAt: any;
    usage: import("./usage-observation.mjs").Usage;
    context: null;
    cause?: string;
    driven?: {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: number;
        source: string;
    } | {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: null;
        source: string;
    } | null;
    subagents: import("./subagent-budget.js").SubagentObservation;
    currentSession?: {
        available: boolean;
        harness: string;
        harnessVersion: any;
        model: string | null;
        effort: any;
        source: string;
        observedAt: string | null;
        causes: string[];
    };
} | {
    aiCredits: number | null;
    creditSource: string;
    creditObservedAt: any;
    creditScope: string;
    coverage?: never;
    activity: {
        stepCount: number | null;
        commandsRun: number | null;
        source: string;
    };
    source: string;
    scope: string;
    observedAt: any;
    usage: import("./usage-observation.mjs").Usage;
    context: {
        capacityTokens: number | null;
        lastRequestTokens: number | null;
        classification: string;
    };
    cause?: string;
    driven?: {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: number;
        source: string;
    } | {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: null;
        source: string;
    } | null;
    subagents: import("./subagent-budget.js").SubagentObservation;
    currentSession?: {
        available: boolean;
        harness: string;
        harnessVersion: any;
        model: string | null;
        effort: any;
        source: string;
        observedAt: string | null;
        causes: string[];
    };
} | {
    activity: {
        stepCount: number | null;
        commandsRun: number | null;
        source: string;
    };
    source: string;
    scope: string;
    observedAt: any;
    usage: import("./usage-observation.mjs").Usage;
    context: null;
    coverage?: never;
    cause?: string;
    driven?: {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: number;
        source: string;
    } | {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: null;
        source: string;
    } | null;
    subagents: import("./subagent-budget.js").SubagentObservation;
    currentSession?: {
        available: boolean;
        harness: string;
        harnessVersion: any;
        model: string | null;
        effort: any;
        source: string;
        observedAt: string | null;
        causes: string[];
    };
} | {
    activity: {
        stepCount: number | null;
        commandsRun: number | null;
        source: string;
    };
    source: string;
    scope: string;
    coverage: string;
    observedAt: any;
    usage: import("./usage-observation.mjs").Usage;
    context: null;
    cause?: string;
    driven?: {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: number;
        source: string;
    } | {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: null;
        source: string;
    } | null;
    subagents: import("./subagent-budget.js").SubagentObservation;
    currentSession?: {
        available: boolean;
        harness: string;
        harnessVersion: any;
        model: string | null;
        effort: any;
        source: string;
        observedAt: string | null;
        causes: string[];
    };
} | {
    coverage?: never;
    activity: {
        stepCount: number | null;
        commandsRun: number | null;
        source: string;
    };
    source: string;
    scope: string;
    observedAt: any;
    usage: import("./usage-observation.mjs").Usage;
    context: {
        capacityTokens: number | null;
        lastRequestTokens: number | null;
        classification: string;
    };
    cause?: string;
    driven?: {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: number;
        source: string;
    } | {
        count: number | null;
        cap: number | null;
        remaining: number | null;
        countKind: "exact-observed" | "minimum-observed" | "unknown";
        unresolvedAdmissions: number | null;
        unlinkedChildren: number | null;
        uncountedRemainder: "unknown";
        launched?: number | null;
        launchedByHost?: Readonly<Record<KitHost, number>> | null;
        retasked?: number | null;
        reason?: string;
        perSpawnerCap: number | null;
        spawnsByWorker: null;
        source: string;
    } | null;
    subagents: import("./subagent-budget.js").SubagentObservation;
    currentSession?: {
        available: boolean;
        harness: string;
        harnessVersion: any;
        model: string | null;
        effort: any;
        source: string;
        observedAt: string | null;
        causes: string[];
    };
};
export declare function observeHarnessSession(root: string, sessionId: string): {
    path: string;
    hash: string;
    bytes: number;
    checkId?: string;
    obligation: "check" | "read";
}[];
/** The explicit adapter consumes the actual bounded reader's delivered stdout. */
export declare function observeHarnessDelivery(root: string, sessionId: string, delivered: string): void;
export declare function harnessOutputReadArgs(args: readonly string[]): {
    path: string;
    offset: number;
    length: number;
};
/** A bounded delivery, never a read receipt. Only the post-tool observer admits it. */
export declare function readHarnessOutput(root: string, path: string, offset?: number, length?: number): {
    contract: string;
    path: string;
    hash: string;
    offset: number;
    nextOffset: number;
    totalBytes: number;
    content: string;
};
export declare function runHarnessEvidence(root: string, pendingVerdict?: string): readonly HarnessCheck[];
/** Host fact collection is separate from the sole compiled feedback predicate. */
export declare function harnessFeedbackFacts(policy: CompiledFeedback, input: HarnessInput, root: string, session: HarnessSession): readonly FeedbackBoundaryRequest[];
export declare function permissionEffect(input: HarnessInput, root: string, tools?: HookConfig["tools"], outsideEffect?: string): string;
/** Every effect of a call that an authority judges. A shell line may hold
 * several (`ssh host; cat .env` is a transport and a credentials read), and
 * a patch one for each target; `permissionEffect` returns the first, which
 * is enough where the first denial ends the judgment and not where a root
 * lowers one stop and keeps another. */
export declare function permissionEffects(input: HarnessInput, root: string, tools?: HookConfig["tools"], outsideEffect?: string): readonly string[];
/** The stops a hook met and did not refuse, each in the words it advises
 * with. A stop at `advise` adds its line and the judgment goes on, so a
 * lowered stop never hides one that still refuses; the lines join the
 * response the call goes on with. */
type AdvisedStops = string[];
/** Recovery is advisory: the host retains its own sandbox and approval. */
export declare const BOOTSTRAP_HATCH_TEXT = "Run node scripts/bootstrap.mjs to prepare this worktree; host permissions decide tool access.";
export declare const GATE_STOP_TEXT: string;
export declare const harnessSessionScratch: (sessionId: string) => string;
/** The process whose life bounds what a session keeps between its turns: its
 * host, never the command that ran, and none where no host is verified. */
export declare function sessionHostIdentity(root: string): {
    pid: number;
    birth: string | null;
} | {
    pid: null;
    birth: null;
};
/**
 * WO-168 (WO-166-D015): a printed scratch path exists. Every place that
 * prints or returns the path creates the directory first, mode 0700; an
 * existing real directory the session user owns is used as it is. Anything
 * else is one advisory naming the path and the cause, never a refusal.
 */
export declare function ensureHarnessSessionScratch(sessionId: string, root?: string): {
    readonly path: string;
    readonly advisory?: string;
};
/**
 * WO-158-D010 (FUP-9ac70adcd20de223): the scratchpad Claude Code prints at
 * session start, /tmp/claude-<uid>/<project key>/<session id>/scratchpad.
 * The project key is the transcript directory the host itself named, the
 * segment before `<session id>.jsonl` or the session's subagent directory,
 * so no sanitizing rule is guessed. null admits nothing.
 */
export declare function claudeHostScratchpad(input: Pick<HarnessInput, "cwd" | "session_id" | "transcript_path">): string | null;
/** Inspect every named component below the trusted temporary prefix.
 * The system temporary prefix may itself be an alias. Missing components
 * still admit creation; inspection failures retain the guard's advisory.
 * The outer shared directory need not belong to the session user. */
export declare function grantedSessionRoot(path: string, prefix: string): {
    readonly physical: string;
    readonly cause?: string;
};
/** A hook's whole judgment. Each stop it meets answers at the level this
 * root gives it; the lines of those that advised are collected in `advised`
 * and joined to the response the call goes on with. A caller that passes
 * its own list also holds those lines when the judgment throws. */
export declare function evaluateHarnessHook(config: HookConfig, input: HarnessInput, root: string, boundary: typeof feedbackBoundary, moved?: unknown, advised?: AdvisedStops, promptReceipt?: PromptReceipt, observed?: {
    journal?: SessionJournal;
}): Promise<Record<string, unknown>>;
/** The presence heartbeat of a target worktree, whose bundle holds no
 * observer hook: its permission hook records it, after its decision is
 * written, so that a heartbeat that fails or is slow changes nothing the hook
 * decided. (A launchpad hook's own file records the heartbeat, after it has
 * answered, so that it is recorded under operator control and with the
 * adapter unavailable, as the presence hooks recorded it.) Without a
 * resident's store named in the environment this does nothing and loads
 * nothing; a heartbeat that fails says so on standard error. */
export declare function rideHeartbeat(event: string, input: unknown, environment?: Readonly<Record<string, string | undefined>>): Promise<void>;
/** Journals a hook under operator control and adds any waiting message. */
export declare function controlledHookAnswer(control: Record<string, unknown>, root: string, value: unknown, config: Pick<HookConfig, "kind" | "compilerPackageVersion" | "runtime" | "unequippedRules">): Record<string, unknown>;
/** Journals a prompt or a session's start under operator control. */
export declare function recordControlledSession(root: string, input: HarnessInput, workerNames?: readonly string[]): void;
export declare function runHarnessHook(config: HookConfig, boundary: typeof feedbackBoundary, decodedInput?: unknown, inputText?: string, operatorControl?: unknown): Promise<void>;
export declare function runCommitMessageHook(config: Pick<HookConfig, "compilerPackageVersion" | "runtime" | "stops"> & {
    readonly policy: CompiledFeedback;
}, boundary: typeof feedbackBoundary): Promise<void>;
/** Release only this session's reservation, after the host has observed completion. */
export declare function releaseHarnessWriter(root: string, input: HarnessInput): void;
/** Completion may tear down only this dispatch's roots, after its writer and
 * observed background work have ended. A failed observation preserves them.
 */
export declare function pruneCompletedHarnessSession(root: string, sessionId: string, { dispatchEnded }?: {
    dispatchEnded?: boolean;
}): string;
export declare function targetWriterDirectory(root: string, launchpad: string): string;
/** The writer identity a phase session holds, for a driver comparing holders. */
export declare const phaseActor: (sessionId: string) => string;
export declare function phaseWriterView(root: string, launchpad: string): HarnessWriterView;
export declare function beginCodexPhase(root: string, launchpad: string, session: string, role: string, controlRoot?: string): HarnessWriterView;
export declare function phaseEntryReadback(root: string, launchpad: string, session: string): {
    entered: boolean;
    role: string | null;
    workOrder: string | null;
};
export declare function phaseSessionReadback(root: string, launchpad: string, session: string): {
    hookCalls: number;
    refusedCalls: number;
    effort: string[];
    source: string;
    subagents: import("./subagent-budget.js").SubagentObservation;
};
export declare function releasePhaseWriter(root: string, launchpad: string, session: string): void;
/**
 * Operator-facing release from outside a governed session. The liveness
 * decision, the retirement and the recorded event describe one observed
 * reservation. A holder that changes after the decision is judged again by
 * the same rule; a forced release of a holder that changed refuses, because
 * the operator judged a different one. A live owner refuses without force.
 */
export declare function releaseHarnessWriterByOperator(root: string, force?: boolean): {
    contract: "harness-writer-v1";
    reserved: false;
    released: boolean;
} | {
    contract: "harness-writer-v1";
    reserved: true;
    actorId: string;
    agentId?: string;
    owner?: HarnessProcess;
    reservedAt?: string;
    liveness?: "unavailable";
    reclaimed?: HarnessWriter["reclaimed"];
    alive: boolean | "unknown";
    released: boolean;
};
/** The target's runtime is in the launchpad snapshot; only Git facts use target cwd.
 * Every judgment is one stop of the table and answers at the level the
 * launchpad gave it at the emit: a denial at `refuse`, the call allowed
 * with the stop's line at `advise`, nothing at `off`. A stop that advises
 * does not end the judgment, so one that still refuses is still met. */
export declare function runTargetHarnessHook(config: HookConfig, boundary: typeof feedbackBoundary, inputText?: string): Promise<void>;
