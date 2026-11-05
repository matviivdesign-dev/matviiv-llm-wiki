# Shutdown storage faults — plan, 2026-10-17

User: «далі» after SHUTDOWN-AC5 success-path gate (eb36b2c). Continue owned synthetic tests only;
42 legacy resource owners remain deferred. No real DB/capture/grants, deployment or push.

Reuse the actual main.ts, built browser, real invited session and PostgreSQL barrier scenario.
Add two schedules before proposing any runtime change:

1. SQL rejection after the SIGTERM/admission-close barrier; prove the transaction actually failed
   using a nontransactional sequence, HTTP response is applied/not-saved, and shutdown is nonzero.
   Pinned Hocuspocus retains failed documents and catches native store errors; the expected bounded
   outcome may be the existing documents-phase deadline, not immediate propagated rejection.
2. Keep the save blocked past the unchanged ten-second shutdown deadline; require exit 1 with
   http-and-maintenance timeout, no saved acknowledgement, then release the test barrier and prove
   rollback before fresh-process reads. Do not confuse sending SIGTERM with completed shutdown.

Both cases must preserve last-committed document bytes/timestamps and the already committed
before-restore recovery version. Remove only owned fault controls, restart and read from a clean
browser without an old draft. Keep the original successful shutdown case and all regression cases.
Do not add retries, extend production deadlines or weaken zero-exit expectations in existing tests.
