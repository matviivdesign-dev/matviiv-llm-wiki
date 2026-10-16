# Initial-sync recovery checkpoints — implementation evidence

Date: 2026-10-13. User: «Далі». Wiki-first plan: 881dae9, before code changes.
Code: 4aa3edb64d46e53d452a995ae30c473bcb0934d1, local main. Baseline: b1a366c.
Feature: MB-RECOVERY-001. No push, PR, deployment, live account or user database tests.

## Reproduction and implementation

The first two isolated WS regressions failed before implementation: no checkpoint writer call/pair,
and an incoming offline mutation was not blocked by checkpoint storage failure. The failure fixture
was then made precise: keep an observer attached so the server document is not unloaded, and wait
for explicit close or incoming mutation, not provider.isSynced (which can precede outbound acceptance).
No acceptance criterion was weakened. A separate delayed-HTTP browser regression reproduced a
History race: an older response hid a new recovery pair (expected one matching row, received zero).

Production composition now requires a CheckpointWriter. Before a non-empty initial sync packet,
checkpointMerge captures the live Yjs v2 state, applies the incoming v1 wire update to a scratch Y.Doc,
and asks the real DB writer to commit two existing file_versions entries in one transaction:
Before reconnect merge and Prepared reconnect result, with a shared short human-readable pair label.
The transaction sets synchronous_commit=on, statement_timeout=5s and lock_timeout=3s locally.
Only afterward may the native Hocuspocus update apply. The writer requires authenticated context;
document/identity selection stays in the existing server composition, not client stateless payloads.

Per-file turns cover inbound message handling and trusted direct transactions, including async
preparation. Same-file peers/direct writes wait; other files proceed. Access is rechecked after
storage. Read-only connections cannot checkpoint/apply incoming writes. Failure releases the turn;
malformed payloads neither mutate the live state nor write snapshots. No-op initial sync and normal
online edits create no copies; delete-only initial sync does, using snapshotContainsUpdate rather
than state vectors alone. Hocuspocus 4.7 installed source was checked for hook/queue/finally ordering.

On checkpoint failure, the server closes only that document subscription with mb:checkpoint-failed.
Workspace suspends sync/editing/tools but retains its user/file IndexedDB journal. Retry recovery
reuses original-account/file-access verification and fresh WS admission. A different account cannot
send the retained draft. Existing server save receipts remain independent.

History reuses system-version list, Show, Restore and Keep with a name. The availability notice
refreshes an already-open tab. A request revision prevents older HTTP responses overwriting a newer
list; titles expose the full pair label when the row is truncated. Ukrainian gate/help translations
live in the existing feature dictionary, leaving unrelated general translation work untouched.
The help text explicitly distinguishes prepared copies from completed sync.

## Exact clean-commit verification

Clean clone: /private/tmp/module-build-recovery-verify.zIHxud/checkout, detached exact 4aa3edb64d46e53d452a995ae30c473bcb0934d1.
Node 22.22.3; npm ci --ignore-scripts --no-audit --no-fund installed 525 packages. Only the two ignored
render-wasm.js/render-wasm.wasm artifacts copied for browser tests; no .env, user DB or dirty UI changes.

- npm test: 422 passed / 47 files, including seven new recovery tests and earlier restore/access/batch suites.
- npm run typecheck: passed, all workspaces + spikes + architecture.
- npm run arch:check: 191 modules / 717 local edges / 10 features; same two exact exceptions.
- npm run arch:docs -- --check: passed.
- npm run test:access:postgres: 26 passed. Three new cases cover real HTTP/session/WS composition,
  before/result preview, same-file privacy, restore and pin, no-op reconnect, rollback on second-row
  insert failure, retained draft/retry, required writer identity and transaction-local sync commit
  despite a session default of off. Fault tables/triggers exist only in the owned test database.
- npm run test:persistence:postgres: 3 passed, including prior save failure/retry/crash and restore-revision regression.
- npm run test:persistence:browser -- --reporter=verbose: one collected suite passed in 37.54 s.
  Actual Workspace/useDocument with isolated WS plus mocked HTTP identity/file/version rows: checkpoint
  failure gate, no editing canvas, retained local draft, different-account refusal, original-account retry,
  paired History rows, live refresh and stale-response protection. All prior UI/AI/renderer, undo,
  save/retry, offline reload/delete, two-tab compaction, quota and access-denial scenarios passed.
- git diff --check passed; clean clone status clean.
- MB-RECOVERY-001 clean context fingerprint: 87fc9cc9f6716048b1056c48abc44551a3cd08571970eb57dfe9cfbed443d594;
  policy.ok=true, no errors.

Owned PG containers d8de65e30e6f and cd8fee2708bc and their synthetic-data volumes were removed by the runner.
Browser screenshots: /var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-save-ui-4fi3xb.
Recovery History screenshot visually checked; failure gate also visually checked during the working-copy run.

## Boundaries and next safe slice

Prepared result is not an applied/committed-document receipt: access loss/disconnect/crash can occur
after copies commit. One pair covers one initial-sync packet, not an entire offline interval; imports
can qualify. Interrupted retries can duplicate pairs. Existing pruning remains seven days / fifty
system entries when the pruner runs, per entry rather than pair-atomic; keep important copies with a name.
There is no new production schema migration, conflict policy, automatic discard, permanent/off-host
backup, full offline startup/assets, reload-preserved undo or claim to reproduce Figma internals.

Turns are single-process and cannot serialize raw Y.Doc writes outside the composition or distributed
writers. The full backup + restore operation is not atomic yet; serializing that operation is a safe
next correctness slice independent of choosing which conflicting offline edit should win. Snapshot
CPU/memory/size budgets, pool waits and overload limits remain; DB deadlines are not an agreed SLO.
No production release/migration/restore-drill readiness is established by these local tests.

Commit contains 25 scoped files. Preserved pre-existing dirty uk.ts, styles.css, SitemapPage.tsx and
untracked packages/e2e/sitemap-more.mjs. No changes to the old module.build checkout or running user app.
