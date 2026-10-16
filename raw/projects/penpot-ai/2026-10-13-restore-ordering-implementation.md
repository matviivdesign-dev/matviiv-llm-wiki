# Serialized backup and restore — implementation evidence

Date: 2026-10-13. User: «Давай далі». Wiki-first plan: bb5e15a, before code changes.
Code: aa5a522793b6bdf14679cc51dcdc4b4bcb139a31, local main. Baseline: 4aa3edb.
Feature: MB-RESTORE-003. No push, PR, deployment, live account or user database tests.

## Reproduction

Two new controlled-transport regressions failed before implementation: preparation was never called,
and a failed backup callback did not prevent restore. Those failures established the missing preparation
contract, not by themselves the actual HTTP race. The real HTTP/PG regression was then also run against
an isolated clone of exact baseline 4aa3edb with only the new test fixture and testNamePattern added:
/private/tmp/module-build-restore-race.gbwOEb/checkout. RESTORE-ORDER-PG1 failed at line 471:
expected the concurrent comment to be absent while backup insertion was blocked; received true.
One failed, thirty skipped; production code was unmodified. The final fixture uses a real model Comments
thread rather than a boolean marker, avoiding unrelated comment-index errors. The identical case passes
with the production fix. Baseline owned container b4a5d56d3a9f and its synthetic volume were removed.

## Implementation and contract

LiveDocuments.openDocumentTurn pins a direct connection before awaiting the existing per-file turn.
Its transact does not acquire a nested turn. restoreLiveVersion decodes the source, obtains that scope,
captures the live Yjs v2 snapshot and requires an async RestorePreparation callback. The turn covers
preparation, live restore, revision-aware notice and explicit persistence attempt; finally disconnects
without forced unload and releases the turn, including failures. No second lock/queue was introduced.

The HTTP restore path retains normal admission, then requires fresh pinned session/user/file checks
after waiting and after backup commit. Backup uses the captured bytes and existing file_versions,
with synchronous_commit=on, statement_timeout=5s and lock_timeout=3s local to its transaction.
Selected source-version bytes remain fixed if its row is subsequently renamed/deleted. Named-version
and ordinary autosave behavior is unchanged. There is no production schema migration.

Two restores capture successive pre-states; incoming WS, reconnect and trusted direct writes cannot
enter the backup/apply gap. Other files progress. Backup failure leaves live design/revision unchanged
and emits no restored notice. Session/membership loss returns 401/404 before apply; a backup committed
before that loss may remain. If apply succeeds but saving fails, HTTP stays 202/applied=true/saved=false.
Retry saves current state without repeating restore or creating another backup; newer edits survive.
Existing comments, no-op restores, revision-based Undo, local drafts and recovery checkpoints remain.

## Exact clean-commit verification

Clean clone: /private/tmp/module-build-restore-order-verify.psA5pa/checkout, detached exact aa5a522793b6bdf14679cc51dcdc4b4bcb139a31.
Node 22.22.3; npm ci --ignore-scripts --no-audit --no-fund installed 525 packages. Only the two ignored
render-wasm.js/render-wasm.wasm files copied for browser tests; no .env, user DB or dirty UI changes.

- npm test: 426 passed / 48 files, including four new restore-ordering transport tests.
- npm run typecheck: passed for workspaces, spikes and architecture.
- npm run arch:check: 191 modules / 717 local edges / 11 features; same two exact exceptions.
- npm run arch:docs -- --check: passed.
- npm run test:access:postgres: 31 passed. Five new cases cover real HTTP backup ordering, concurrent
  restores, session and membership loss during backup, revoked queued requests, backup failure,
  applied-but-unsaved response and safe later save. Test-only fault/advisory-lock tables and triggers
  exist only in the owned database. The trigger checks synchronous_commit=on during backup insertion;
  this restore test does not separately override the connection default to off.
- npm run test:persistence:postgres: 3 passed, preserving save/retry/crash and restore-revision regressions.
- npm run test:persistence:browser -- --reporter=verbose: one collected suite passed, 37.88 s total.
  Actual Workspace/useDocument with isolated WS and mocked HTTP identity/file/version metadata;
  UI/AI/renderer, Undo, save/retry, offline reload/delete, two-tab compaction, quota/access gates,
  retained drafts and recovery History refresh passed. This is not a live-account HTTP restore test.
- git diff --check passed; clean clone status clean after all checks.
- MB-RESTORE-003 clean context fingerprint: 164e83c02c1320fbd9aa686dda785d899b4e460051673d9d3956659e38e05584;
  policy.ok=true, no errors.

Owned clean-run PG containers 080e1238c9af and 50b534e67795 and synthetic-data volumes were removed by the runner.
Browser screenshots: /var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-save-ui-LsVWnC.
Working-copy checks also passed; final evidence above excludes the user's unrelated dirty UI changes.

## Boundaries and next safe slice

Single-process ordering is not an ACID transaction spanning PostgreSQL, Yjs and delivered updates.
Crashes can leave a backup without apply; arbitrary observer/apply exceptions are not rolled back.
Raw Y.Doc writes outside the composition, other servers and untransmitted client edits are not fenced.
Auth rechecks are not atomic with external permission changes. Existing seven-day/fifty-system-entry
retention is not an off-host or permanent backup. Offline conflict policy was not chosen or changed.

Same-file writers wait during backup/save. DB deadlines are settings, not an end-to-end SLO; queue/pool
waits, snapshot CPU/memory/size and overload protection lack agreed bounds. A safe next technical slice
is reproducible large-document/concurrent-client measurements before selecting resource limits;
production workload/SLO and offline conflict decisions remain in wiki/waiting.md. No production release,
remote CI, multi-server safety, full offline/Figma parity or restore-drill readiness is established here.

Commit contains 19 scoped files. Preserved dirty uk.ts, styles.css, SitemapPage.tsx and untracked
packages/e2e/sitemap-more.mjs. No old module.build checkout changes or running user-app restarts.
