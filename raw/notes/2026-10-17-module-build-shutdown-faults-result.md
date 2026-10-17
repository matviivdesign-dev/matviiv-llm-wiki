# Shutdown storage faults — result, 2026-10-17

Request: «далі». Plan captured before implementation in
`raw/notes/2026-10-17-module-build-shutdown-faults-plan.md`.
Repository: `/Users/bogdanmatviiv/module.build-next`; local commit
`1b168a201ff76348f881c1b9c3878de7cd83e884` (test/shutdown), following `eb36b2c`.

## Implementation and observed outcomes

SHUTDOWN-AC6 adds SQL rejection and deadline-blocked save cases to the existing successful
SHUTDOWN-AC5 HTTP restore scenario. Actual production main.ts child, built Chromium app,
real invited session, committed migrations and owned synthetic PostgreSQL are used.
No application runtime or dependency changes; architecture contracts/docs updated.

A test-only trigger blocks the target file metadata update after document upsert, before commit.
An independent connection owns the advisory lock. The test witnesses the blocked transaction,
sends SIGTERM, verifies refusal of new HTTP connections and that shutdown remains pending.

- Commit control: release lock, HTTP 200 applied/saved, exit 0, fresh backend/browser reads new state.
- Reject: release lock, trigger raises a synthetic SQL error; HTTP 202 applied=true/saved=false.
  A nontransactional sequence confirms at least two failed attempts (HTTP plus native drain).
  Pinned Hocuspocus 4.7.0 catches store errors and retains the document. The unchanged ten-second
  shutdown deadline yields exit 1 and `shutdown timeout: documents`, not an immediate propagated error.
- Blocked: retain the lock until the child exits 1 with `shutdown timeout: http-and-maintenance`.
  No HTTP 200 or saved=true acknowledgment is accepted. Release the lock only after exit and wait for
  matching PostgreSQL locks to disappear before inspection/cleanup.

Both failures preserve last committed document bytes, documents.updated_at and files.modified_at
exactly. Original History target and before-restore recovery version remain intact. Remove only
owned fault controls, restart, sign in from a clean browser and read the prior committed shape;
the new browser does not repopulate the server from an old local draft.

The fixture requires code 0 by default. Only explicit fault cases require code 1, no termination
signal, and the specified phase diagnostic emitted after SIGTERM. Production ten-second deadline
and harness fifteen-second stop cap are unchanged; no retries added.

## Verification and retained failure

- Build app PASS; existing upstream WASM/eval/browser-external/chunk warnings retained.
- Initial full-stack run: 6 passed, 1 failed. Both new fault scenarios passed; successful control
  failed on ECONNRESET in the TCP admission probe. Preserved before rerun at
  `test-results/shutdown-faults-initial-pykIFC/` (trace/report), with server artifacts
  `test-results/fullstack-state-i0ygns` and `test-results/fullstack-state-ZRavmV`.
- Probe correction: ECONNRESET is inconclusive, so continue polling; only ECONNREFUSED proves
  closure. Same three-second deadline, polling intervals and child-alive checks; no weaker assertion.
- Final full-stack run: 7/7 PASS (~1.3 min); commit 6.6s, reject 16.3s, blocked 16.7s.
  Evidence: `test-results/fullstack-state-1sTIff`; server.log has both expected timeout diagnostics.
  Blocked request causes an expected proxy socket-hang-up when the backend exits.
- Main suite: 793/793 tests across 102 files, 51.88s.
- Lint, typecheck, arch:check, generated docs freshness and git diff --check PASS.
  Architecture: 299 modules, 1214 edges, two unchanged exceptions, 30 features.
- Post-commit MB-SHUTDOWN-001 context policy PASS; revision `1b168a201ff76348f881c1b9c3878de7cd83e884`,
  content SHA256 `52078ce82045163598d6a047e5f94df0e0e81402b3991b3022c649c64c333c51`.

Both owned test containers (`c824ebd2da2f`, `8af32a9033bb`) and their volumes were removed;
container absence verified. Existing unrelated Penpot property-order edit and 22 untracked zz-*
scripts were preserved and excluded from the commit. Build/tests ran in that shared worktree,
not against a separately reconstructed staged-only tree.

## Boundaries and next step

This proves honest failure signaling and survival of previously committed data for these controlled
HTTP restore schedules. It does not guarantee saving unsaved edits during a storage outage, nor
production durability, off-host restore, pending WebSocket drain or capacity targets.
Access/persistence/backup/pinned UI suites were not rerun; application runtime was unchanged.
No baseline updates, remote CI, security scans, push/deploy, original DB access, real-data captures
or owner grants. All 42 legacy owner decisions remain deferred.

Next independent gate: pending WebSocket edits during shutdown, separately from HTTP restore.
Wiki ingestion updates canonical architecture/hub/project log/me/waiting/index and append-only log.
No new cross-project decision or theme. qmd refresh skipped due unrelated git-pull hooks; index may lag.
