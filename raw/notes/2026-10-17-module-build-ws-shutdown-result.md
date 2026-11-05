# Pending WebSocket shutdown — result, 2026-10-17

User: «далі». Plan captured before implementation in
`raw/notes/2026-10-17-module-build-ws-shutdown-plan.md`.
Code repository: `/Users/bogdanmatviiv/module.build-next`, local commit
`c3c5a8c78562e91d2d01cfd254855f180df88700`, following `1b168a2`.

## Implemented evidence

SHUTDOWN-AC7 adds two real-stack scenarios to the existing owned PostgreSQL fixture:
actual production main.ts, built Chromium app, invited account/session and committed migrations.
Seed a rectangle at x=80, open it in the browser, select its layer and press ArrowRight (x=81).
Browser test hooks are read-only observations, not the edit path. Hold the resulting SQL transaction
at a target-file metadata-update trigger using an independent advisory lock; pg_locks witnesses
the wait while the old committed document and timestamps remain visible.

SIGTERM closes new HTTP admission while the child is still alive. Before releasing SQL, observe
the actual document-addressed Hocuspocus CLOSE message with reason Reset Connection. The physical
multiplexed transport closes by process exit; these are distinct lifecycle steps.

- Commit: release lock, require exit zero, decode the committed rectangle at x=81, close the old
  browser, restart the backend, sign in from a fresh context and read x=81 again. SQL bytes unchanged
  by the clean browser: no old IndexedDB draft can conceal a persistence loss.
- Blocked: keep lock until the unchanged ten-second documents-phase deadline; require exit one,
  no saved receipt, physical transport closure, then release lock and observe transaction rollback.
  Last-committed bytes, documents.updated_at and files.modified_at remain exactly unchanged.
  Fresh process/browser reads x=80, not the uncommitted edit.

The passive test transport observer connects to the real server and forwards every received payload
unchanged; it decodes document CLOSE and stateless save replies using public pinned Hocuspocus exports.
An initial real saved receipt is required as a positive control, so later no-receipt assertions are
not based on an unobserved stream. Production auth/storage callbacks and application runtime unchanged.
No test retries, deadline changes, new dependencies, snapshot baselines or architecture exceptions.

## Initial failure and correction

First run: 7 PASS / 2 FAIL (1.9 min). Both new cases failed at the three-second expectation of physical
WebSocket closure before SQL release. This was an incorrect test assumption, not demonstrated data loss.
Pinned Hocuspocus 4.7.0 Connection.close removes the document subscription and sends protocol CLOSE;
Server.runDestroy drains/unloads documents before onDestroy closes the transport. The retained trace
contains the actual Reset Connection frame before SQL release.

The original page WebSocket event observer was replaced with explicit pass-through observation at
the existing routed transport, including a positive initial-receipt control. Assert subscription CLOSE
before release and physical closure by exit, rather than conflating them. Both three-second observation
deadlines, data checks, exit status requirements and the production ten-second deadline remain intact.
The immutable plan's early physical-close expectation is superseded by this source-grounded distinction.

Initial trace/report retained before rerun at `test-results/ws-shutdown-initial-l98OXn/`.
Initial server artifacts: `test-results/fullstack-state-x61FDP`, `fullstack-state-GoRS8J`, `fullstack-state-gMCzmq`.

## Final verification

- `npm run build:app`: PASS; existing WASM URL, browser-external, eval and chunk-size warnings retained.
- `npm run test:fullstack`: 9/9 PASS, 1.9 min; new commit case 9.7s, blocked case 23.5s (whole scenario,
  not shutdown latency). Evidence: `test-results/fullstack-state-b9mWZe`.
  Proxy EPIPE/socket-hang-up diagnostics during closure remain visible; no test failure.
- `npm test`: 793/793 tests, 102 files, 41.71s.
- Typecheck, lint, arch:check, generated docs freshness, git diff --check: PASS.
  Graph unchanged: 299 modules / 1214 edges / two existing exceptions / 30 features.
- Post-commit MB-SHUTDOWN-001 context policy PASS at the revision above;
  content SHA256 `421c190e16ab802ff4626e6c68847b33008dae3b88507c903a9d1f6a1dea6b0d`.
- Owned containers `f61be879f2a0` and `9f3d3df4655c`, with their test volumes, removed by the runner;
  exact container absence verified. Initial failures and evidence kept.

Shared-worktree checks include the pre-existing unrelated Penpot property-order edit. It and 22
untracked zz-* scripts were preserved/excluded from the commit; this is not staged-input isolation.
Other isolated PG/access/backup suites, pinned UI, remote CI and security scans were not rerun.
No push/deploy, live DB, real-data capture, owner grants or changes to the old module.build checkout.

## Remaining scope

This covers a WS edit already waiting in PostgreSQL. It does not cover an accepted edit still in
the pre-store debounce queue, authorization-pending/unsent frames, all multi-file schedules,
supervisor grace periods, host failures or automatic rescue of uncommitted drafts. Deadline failure
retains the prior commit, not the pending edit. No production durability/capacity guarantee.

Next independent local gate: accepted WS updates still waiting in debounce before storage starts.
All 42 legacy owner decisions remain deferred. Wiki updates canonical architecture/hub/project log,
me/waiting/index and append-only log; no new cross-project decision/theme. qmd refresh skipped due
unrelated git-pull hooks; search index may lag.
