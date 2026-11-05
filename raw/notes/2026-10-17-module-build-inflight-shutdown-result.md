# In-flight shutdown gate — result, 2026-10-17

User: «далі». Plan: raw/notes/2026-10-17-module-build-inflight-shutdown-plan.md.
Local code commits: 5bbc61b (scenario/contracts), eb36b2c (explicit fixture listener-port validation
and corrected/final verification record). No production runtime change was needed.

## What the new gate establishes

SHUTDOWN-AC5 runs in the existing built Chromium/real main.ts/owned PostgreSQL fixture. An invited
synthetic account submits an authenticated HTTP History restore. A test-only BEFORE UPDATE OF
modified_at trigger on its exact generated file waits for a separately held advisory lock. The
document upsert has already run inside the real transaction but is not committed. pg_locks witnesses
the wait and an independent SQL connection still reads the original committed document bytes.

SIGTERM is sent to the exact owned main.ts child. A direct TCP probe observes ECONNREFUSED at its
HTTP listener, while the child is still alive and its stop promise has not completed. Committed bytes
are still old. Releasing the lock allows the same HTTP request to return 200/applied=true/saved=true,
then shutdown must exit code 0, not a signal. The restored node has the expected name/width and the
before-restore History copy matches old bytes. A fresh backend and clean browser sign in and load the
restored layer/saved state; SQL snapshot bytes stay unchanged. No old draft can replay into this read.

Production auth, persistence, restore and shutdown callbacks are not mocked or replaced. SQL barriers
exist only in the owned fixture and are removed in cleanup. No new retries or longer deadlines.
The fixture now exposes bounded stop/start/admission-close observation, reusing its existing lifecycle.

## Executed checks

- npm run build:app: PASS; existing upstream WASM URL/eval/browser-external/large-chunk warnings remain.
- First npm run test:fullstack: 5/5 PASS, 43.6 s; new scenario 5.9 s. Evidence directory:
  module.build-next/test-results/fullstack-state-WPqwnJ. Existing runtime passed; this is added
  regression evidence, not a repaired server bug or an intentionally manufactured failing test.
- npm test: 793/793 across 102 files, 52.91 s (before the final fixture-only port guard).
- Initial typecheck failed: reserved HTTP port inferred as number | undefined. Added explicit
  validation of both ports before startup/proxy construction. The initial 5bbc61b evidence line
  prematurely said typecheck passed; eb36b2c corrects it and preserves the initial failure.
- Final typecheck, lint, arch:check and arch:docs -- --check: PASS. Generated docs diff reviewed.
  299 production modules / 1,214 edges / two unchanged exceptions / 30 features.
- After the guard, full-stack: 5/5 PASS again, 46.1 s; new scenario 7.6 s. Evidence directory:
  module.build-next/test-results/fullstack-state-uw1cep.
- Both owned PG containers (a1fbe4df6635, 54464ba5aced) and test volumes removed; absence checked.
- git diff --check PASS. Shared-worktree build/tests included unrelated penpot-import.ts ordering;
  that edit and 22 existing untracked zz scripts were preserved and excluded from commits.

Access/persistence/backup and pinned UI suites were not rerun; no application runtime changes.
No original DB, retained real-data capture, grant, deployment, push or external service was used.
42 legacy media owners remain deferred with no approvals.

## Limits and next gate

One controlled admitted HTTP restore schedule is not every pending WebSocket save, simultaneous
edit, database failure, forced kill, deployed supervisor grace period or production SLO. The test
does not inject a storage failure during drain. Next independent slice: actual-main.ts/PG failed
or timed-out storage shutdown, preserving last committed bytes and reporting non-success honestly.
