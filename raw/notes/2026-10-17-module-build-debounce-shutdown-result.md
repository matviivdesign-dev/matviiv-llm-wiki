# Pre-store debounce shutdown — result, 2026-10-17

User: «далі». Plan captured first in `raw/notes/2026-10-17-module-build-debounce-shutdown-plan.md`.
Code: `/Users/bogdanmatviiv/module.build-next`, local commit
`502701fc2d574ccd835ead792a35ce6c329cb0f7`, following `c3c5a8c`.

## Implemented

SHUTDOWN-AC8 extends the existing actual-main.ts/built-browser/owned-PostgreSQL scenario with a
debounced variant. The browser selects a synthetic rectangle and presses ArrowRight (x=80 → 81).
The pass-through observer decodes positive SyncStatus: acceptance, not a durable-save receipt.
A test-only BEFORE INSERT trigger on the target document increments a nontransactional sequence,
including no-op upserts or rolled-back attempts. After acceptance, is_called must still be false
immediately before sending SIGTERM, with no intervening await. Missing this window fails, not retries.

Shutdown then reaches the existing target metadata-update advisory-lock barrier. The process stays
alive, HTTP admission closes, a document-addressed CLOSE arrives, and previously committed bytes/
timestamps remain visible. Unlock permits commit and exit zero. The sequence is now called.
Discard the original browser, restart the backend and sign in from a new browser context: x=81 remains,
and the clean browser does not change the stored bytes. No old draft can mask backend persistence loss.

SHUTDOWN-AC9 independently proves the native flush mechanism without a wall-clock race. A real
document server with an in-memory store/direct connection has a confirmed debounced, not-yet-stored
document. Freeze Date/setTimeout/clearTimeout, call the production shutdown coordinator/native destroy,
run only the zero-delay unload turn and require one stored snapshot, zero loaded documents, exit-success
result and database-close phase. Date.now remains unchanged: neither 1500ms debounce nor 10s deadline
elapsed. Decode the stored Yjs snapshot and verify queued=42. This focused test is not PG/WS evidence.

No production runtime, dependency, deadline, retry, baseline or architecture-policy changes.
Acceptance IDs, linked tests, generated architecture and release/handoff documentation updated.

## Initial failure retained

First focused command `npx vitest run packages/server/src/shutdown.test.ts`: 10 passed / 1 failed,
7.17s total. New AC9 failed at the standard 5000ms test timeout: `Test timed out in 5000ms.`
The first version awaited stop() while freezing all timeout callbacks, including Hocuspocus's
post-store `setTimeout(..., 0)` unload. Inspection of pinned Hocuspocus.storeDocumentHooks confirmed
that zero-delay task. Correction: start stop(), advance fake time by exactly zero to execute it,
then await completion and assert unchanged Date.now. No longer timeout or real-time fallback.
Focused rerun: 11/11 PASS, 2.25s. The initial failure was test-clock modeling, not a proven runtime bug.

## Final verification

- Production app build PASS, existing WASM URL/browser-external/eval/chunk warnings retained.
- Full-stack: 10/10 PASS, 2.2 min; new AC8 case 10.1s including setup and fresh-browser restart,
  not a shutdown latency SLO. Evidence: `test-results/fullstack-state-tkaySn`.
  The prior blocked HTTP case's expected proxy socket-hang-up remains visible.
- Main suite: 794/794 PASS, 102 files, 40.85s.
- Typecheck, lint, arch:check, generated-doc freshness, git diff --check PASS.
  Graph unchanged: 299 modules, 1214 edges, two existing exceptions, 30 features.
- Post-commit MB-SHUTDOWN-001 context policy PASS at the revision above;
  content SHA256 `7d605bd787c14213d2cac2692f61926ba8258eccdc46b9298d464070d64e689b`.
- Owned PG container `288c7d8cdb61` and test volume removed by runner; exact container absence checked.

Shared-worktree checks retain the unrelated Penpot property-order edit; it and 22 untracked zz-*
scripts were excluded from the commit. Not an isolated staged-input build. Other isolated PG/access/
backup suites, pinned UI, security scans and remote CI were not rerun. No live DB/capture/owner grants,
old module.build changes, push or deployment. All 42 legacy owner decisions remain deferred.

## Limits / next

The DB observation and OS signal are not atomic: AC8 proves the observed controlled schedule, not
every possible cross-process interleaving or that no store function had begun before its INSERT.
AC9 separately proves forced native debounce flush. Unsent frames, authorization-pending updates,
all multi-file drain schedules, host crashes and supervisor grace periods remain unproven.
Next independent local gate: several open documents draining together, including one blocked writer.

Canonical wiki architecture/hub/project-log/me/waiting/index updated; global log append-only.
No new cross-project decision/theme. qmd refresh skipped due unrelated git-pull hooks; index may lag.
