# Upstream

This launchpad was exported from DotLn core by `launchpad export`. The kit is the
manifest-listed set: its verbatim files are Git blobs at the commit below;
`package.json`, `package-lock.json` and this file are generated from them; the
compiled runtime and tests under `packages/<name>/dist/{src,test}/` were built at export time from
the work tree after its package sources, project files and build script were
verified equal to the commit; and the harness bundle was emitted inside this
export from that runtime and verified against the bundle core's compiled
packages predicted. No other kit text was read from a work tree.
Carried operating documents rebase their harness-security links to the instance's
root `AI-HARNESS-SECURITY.md`; core-only section fragments are omitted there.
Links marked Core evidence in the source lead to Upstream pointers in this export.
An update can retain locally modified files at their prior manifest hashes;
its dated output lists those exceptions to this source commit.

- **Commit:** `e0255c87cb517a1b15ac13d5510ce0aca56c17c9`
- **Tag:** `v1.19.0`
- **Remote:** `github.com/DylanBWood/DotLn`
- **Manifest:** `KIT-MANIFEST.json` (schema 1; 1141 files with SHA-256)
- **License files carried:** `LICENSE`, `LICENSE-docs`, `NOTICE`

## Kit files

- `packages/console/*.schema.json`: 2 files, the versioned actor-board and runtime-status contracts, byte-identical to the commit
- `scripts/**`: 459 files, byte-identical to the commit except excluded core qualification and runner-fixtures tests
- `packages/beacons/**`: 9 files, byte-identical to the commit
- `packages/kernel/package.json`, `packages/kernel/dist/{src,test}/**`: 37 files, the compiled `@dotln/kernel` runtime and tests: `package.json` byte-identical to the commit, `dist/{src,test}/` built from the commit's sources at export time
- `packages/compiler/package.json`, `packages/compiler/dist/{src,test}/**`: 77 files, the compiled `@dotln/compiler` runtime and tests: `package.json` byte-identical to the commit, `dist/{src,test}/` built from the commit's sources at export time
- `packages/skeleton/package.json`, `packages/skeleton/dist/{src,test}/**`: 385 files, the compiled `@dotln/skeleton` runtime and tests: `package.json` byte-identical to the commit, `dist/{src,test}/` built from the commit's sources at export time
- `packages/console/package.json`, `packages/console/dist/{src,test}/**`: 49 files, the compiled `@dotln/console` runtime and tests: `package.json` byte-identical to the commit, `dist/{src,test}/` built from the commit's sources at export time
- test fixtures: 44 files, byte-identical fixture data and executable doubles from the commit
- `.claude/**`, `.agents/**`, `.codex/**`: 26 files, the Contributor harness bundle, emitted inside the export by its own `node scripts/harness.mjs emit` and verified by `node scripts/harness.mjs check`
- `.prettierignore`
- `.prettierrc.json`
- `LICENSE`
- `LICENSE-docs`
- `NOTICE`
- `THIRD_PARTY_NOTICES`
- `corpus/fixtures/ids/command-id-vectors.jsonl`
- `corpus/fixtures/ids/stable-hash-vectors.jsonl`
- `corpus/harness/id-corpus-lib.mjs`
- `corpus/harness/wo101-id-corpus.test.mjs`
- `corpus/harness/wo101-support.mjs`
- `corpus/manifests/WO-101.json`
- `corpus/mutation/enumerate.mjs`
- `corpus/mutation/mutate.mjs`
- `corpus/mutation/wo108-selftest.test.mjs`
- `docs/KIT.md`
- `docs/OPERATOR.md`
- `docs/PLAYBOOK.md`
- `docs/control/document-forms.json`
- `docs/product/07-execution-guide.md`
- `docs/product/08-publication-compiler.md`
- `docs/product/14-how-work-runs.md`
- `docs/product/15-what-each-document-says.md`
- `docs/product/operator-reference.md`
- `docs/publication/implementation-overlay-template.md`
- `docs/releases/tag-manifest.template.json`
- `packages/compiler/src/attribution.mjs`
- `packages/compiler/src/codex-continuation.mjs`
- `packages/compiler/src/operator-control.mjs`
- `packages/compiler/src/publish-helpers.mjs`
- `packages/skeleton/src/correction-observation.mjs`
- `packages/skeleton/src/dispatch-journal.mjs`
- `packages/skeleton/src/duration.mjs`
- `packages/skeleton/src/evidence-editions.mjs`
- `packages/skeleton/src/gate-deadlines.mjs`
- `packages/skeleton/src/gate-evidence.mjs`
- `packages/skeleton/src/runtime-inputs.mjs`
- `packages/skeleton/src/shell-reading.mjs`
- `packages/skeleton/src/source-reading.mjs`
- `packages/skeleton/src/stops.mjs`
- `packages/skeleton/src/temporary-root-records.mjs`
- `packages/skeleton/src/test-selection.mjs`
- `packages/skeleton/src/time-limits.mjs`
- `packages/skeleton/src/usage-observation.mjs`
- `packages/skeleton/src/usage-reading.mjs`
- `packages/skeleton/src/worker-catalog.mjs`
- `packages/skeleton/src/worker-models.mjs`
- `packages/skeleton/src/writer-teardown.mjs`
- `packages/skeleton/test/control-beacon-cli.fixture-inputs.json`
- `package.json`
- `package-lock.json`
- `dotln.config.example.json`
- `UPSTREAM.md`

## Instance seeds

Written once by the export, owned by this instance and never manifest-listed.
`CLAUDE.md` carries the generated harness block after its hand-written floor; the
block is checked by `node scripts/harness.mjs check` through the listed
`.claude/harness-manifest.json`, not by this manifest:

- `README.md`
- `dotln.config.json`
- `.gitignore`
- `.gitattributes`
- `CLAUDE.md`
- `AI-HARNESS-SECURITY.md`
- `FOR-CORE.md`
- `docs/workstreams/README.md`
- `docs/repositories/README.md`
- `docs/work-orders/WO-001-environment-truth.md`
- `docs/README.md`
- `docs/control/README.md`
- `docs/evidence/README.md`
- `docs/verifications/README.md`
- `docs/final-reviews/README.md`
- `docs/planning/README.md`
- `docs/publication/README.md`
- `docs/product/README.md`
- `docs/discovery/README.md`
- `docs/decisions/README.md`
- `docs/releases/README.md`
- `docs/observations/README.md`
- `docs/planning/sequence.md`
- `docs/intake/.gitkeep`
- `docs/planning/followups.json`
- `docs/control/doc-baseline.json`
- `docs/control/budgets.json`
- `docs/control/time-limits.json`
- `docs/lineage/idea-ledger.md`
- `docs/lineage/README.md`
- `packages/skeleton/loadouts/grants.json`
- `AGENTS.md`

## Upstream pointers

Core documents the kit does not carry, at the commit above:

- `DylanBWood/DotLn@e0255c87cb51 docs/product/00-vision.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/product/01-principles.md` — a product document the kit points to and does not carry
- `DylanBWood/DotLn@e0255c87cb51 docs/product/02-domain-model.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/product/03-architecture.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/product/04-interfaces.md` — a product document the kit points to and does not carry
- `DylanBWood/DotLn@e0255c87cb51 docs/product/05-pattern-library.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/product/06-roadmap.md` — referenced by `docs/product/14-how-work-runs.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/product/09-audit-resilience-privacy.md` — a product document the kit points to and does not carry
- `DylanBWood/DotLn@e0255c87cb51 docs/product/10-ir-compatibility.md` — a product document the kit points to and does not carry
- `DylanBWood/DotLn@e0255c87cb51 docs/product/11-proteino.md` — a product document the kit points to and does not carry
- `DylanBWood/DotLn@e0255c87cb51 docs/product/11-protino.md` — a product document the kit points to and does not carry
- `DylanBWood/DotLn@e0255c87cb51 docs/product/12-workstream-application.md` — a product document the kit points to and does not carry
- `DylanBWood/DotLn@e0255c87cb51 docs/product/13-uifa-roles.md` — referenced by `docs/PLAYBOOK.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/product/feature-configuration.md` — a product document the kit points to and does not carry
- `DylanBWood/DotLn@e0255c87cb51 docs/publication/base-outline.md` — referenced by `docs/publication/implementation-overlay-template.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/publication/audience-status-index.md` — the audience and status index of the product documents
- `DylanBWood/DotLn@e0255c87cb51 docs/LEGAL.md` — the license posture, the pinned license hashes and the remaining distribution gates
- `DylanBWood/DotLn@e0255c87cb51 CONTRIBUTING.md` — outbound licenses, the sign-off rule and the clean-room boundary
- `DylanBWood/DotLn@e0255c87cb51 docs/AI-HARNESS-SECURITY.md` — the operator record the sanitized harness-security template is derived from
- `DylanBWood/DotLn@e0255c87cb51 docs/decisions/0006-platform-mechanisms-instance-doctrine.md` — the platform and instance boundary this kit makes physical
- `DylanBWood/DotLn@e0255c87cb51 docs/decisions/0007-presence-is-a-policy-input.md` — presence as a policy input with no universal direction
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-242/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-258/decisions.md` — referenced by `docs/product/operator-reference.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-259/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-290/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-276/decisions.md` — referenced by `docs/product/operator-reference.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-298/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-287/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-289/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-342/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-297/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/whole-plan-and-codebase-review-2026-11-09.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-316/decisions.md` — referenced by `docs/KIT.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-343/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-353/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-284/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-281/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/the-line-serves-the-focus-2026-12-21.md` — referenced by `docs/product/15-what-each-document-says.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-294/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-300/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-260/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-292/decisions.md` — referenced by `docs/KIT.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-344/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-301/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-351/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-282/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-354/decisions.md` — referenced by `docs/product/15-what-each-document-says.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-345/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-318/decisions.md` — referenced by `docs/product/14-how-work-runs.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-293/decisions.md` — referenced by `docs/product/14-how-work-runs.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-146/qualification.md` — referenced by `docs/PLAYBOOK.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/instance/entropy-reducer/README.md` — referenced by `docs/PLAYBOOK.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/decisions/0003-personal-ai-harness-security.md` — referenced by `docs/PLAYBOOK.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/refutations/README.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/work-orders/README.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/work-orders/HISTORY.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/work-order-map.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/concurrent-work-orders-plan.md` — referenced by `docs/PLAYBOOK.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/critical-path-2026-09-08.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/vision-into-use-2026-09-17.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/the-kit-stops-no-work-2026-11-16.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-043/ideation-commands-and-usage.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-247/decisions.md` — referenced by `docs/product/operator-reference.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-247/codex-close-refusal.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-192/native-qualification.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-192/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-192/host-probe.json` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-130/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-257/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-100/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-069/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-241/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-291/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/work-orders/WO-198-a-worktree-gate-names-what-moved.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-041/ideation.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/r1-replan-2026-09-16.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/work-orders/WO-079-worktree-sync.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/work-orders/WO-157-closeout-followups.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-243/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-254/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-252/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/off-ramps-5s-entropy-2026-09-25.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-131/ideation.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/work-orders/WO-158-lifecycle-off-ramps.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/work-orders/WO-249-criteria-judge-the-product.md` — referenced by `docs/product/08-publication-compiler.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/orders-end-on-what-the-tree-shows-2026-12-06.md` — referenced by `docs/product/14-how-work-runs.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-157/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-219/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-158/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-116/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-202/commands-final.json` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/entropy-review-002-2026-09-22.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/execution-guide-record.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/onesie-twosie-followup-drain-2026-09-27.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/control/documents.json` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/document-contract-and-release-close-2026-10-28.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-238/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/standard-pass-instance-returns-2026-12-13.md` — referenced by `docs/product/14-how-work-runs.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/the-kit-stops-no-work-2026-11-16-critic-of-the-critic-brief.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-246/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-139/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-118/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/v1-0-0-instance-returns-and-followups-2026-11-14.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-172/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/standard-pass-2026-10-02.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/machinery-reset-2026-10-07.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/standard-pass-2026-10-13.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/standard-pass-2026-10-19.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/entropy-review-007-2026-10-20.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/fork-returns-and-review-lint-2026-10-25.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/work-orders/WO-275-a-new-instance-starts-on-claude-alone-and-tells-its-operator-what-to-type.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/git-2-31-support-and-fork-returns-2026-11-08.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/work-orders/WO-260-the-kit-runs-on-git-2-31.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/the-kit-keeps-working-2026-11-23.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/fork-blocks-close-residue-reviews-criteria-desktop-opt-in-2026-11-01.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/the-kit-stops-no-work-2026-11-16-wo-276-form-study.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-255/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/recurring-failures-and-queue-drain-2026-11-03.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/kit-guide-home-fork-block-and-drive-returns-2026-10-31.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/node24-features-config-plan-first-no-work-stream-2026-10-30.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/followups.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/outstanding-cleanup-2026-09-19.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/work-orders/WO-136-authority-enforcement-boundary.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/work-orders/WO-137-local-runner-readiness.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/work-orders/WO-138-local-model-role-qualification.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-253/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-239/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-237/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-064/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/control/document-moves.json` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-189/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/work-orders/WO-187-verification-attacks-and-reviews.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-187/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/work-orders/WO-301-a-handoff-and-a-judgment-are-records-the-command-validates-phaseresult-v1.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/work-orders/WO-250-reviews-converge-and-every-worker-counts.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/fork-returns-and-review-batches-2026-11-06.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-235/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/standard-pass-2026-10-11.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-063/implementation.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/work-order-index-activation-2026-09-04.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-335/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-341/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/fork-notes-and-operator-questions-2026-10-21.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-126/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-132/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-248/decisions.md` — referenced by `docs/product/08-publication-compiler.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-044/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-054/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-142/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/machinery-stand-down-2026-09-15.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/work-orders/WO-132-machinery-stand-down.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-251/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-250/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-133/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-054/codex-continuation.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-173/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-140/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-126/build-comparison.json` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-127/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-115/scheduling-comparison.json` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-229/decisions.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-222/README.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/architecture/gate-execution.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-216/README.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-247/native-qualification.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-090/README.md` — referenced by `docs/product/07-execution-guide.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/work-orders/WO-126-process-debt.md` — referenced by `docs/product/08-publication-compiler.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/data-is-the-record-2026-11-25.md` — referenced by `docs/product/14-how-work-runs.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/data-is-the-record-2026-11-25-census.md` — referenced by `docs/product/14-how-work-runs.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/final-reviews/WO-318/FINAL-001.md` — referenced by `docs/product/14-how-work-runs.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/orders-return-on-what-a-writer-wrote-2026-12-18.md` — referenced by `docs/product/14-how-work-runs.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/archive/data-is-the-record-2026-11-25` — referenced by `docs/product/14-how-work-runs.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/planning/passes/every-document-says-what-it-holds-2026-12-15.md` — referenced by `docs/product/15-what-each-document-says.md`; not carried in this instance
- `DylanBWood/DotLn@e0255c87cb51 docs/evidence/WO-043/decisions.md` — referenced by `docs/product/operator-reference.md`; not carried in this instance
