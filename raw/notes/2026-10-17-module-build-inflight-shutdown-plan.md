# In-flight shutdown gate — 2026-10-17

User: «далі», after backup preflight c96115f. Continue the independent single-server reliability
track; 42-resource ownership review remains deferred with no grants. No original DB, real-data
capture, push, deployment or external services authorized.

Existing full-stack restart closes the browser after a confirmed save; shutdown unit tests use
the coordinator or an in-memory document store. Next bounded slice: actual main.ts SIGTERM during
an admitted HTTP restore whose document transaction is blocked in owned PostgreSQL.

Use the existing full-stack fixture, real invited session, committed migrations, built Chromium UI
and a synthetic version. A test-only SQL barrier on the target file's metadata update witnesses the
uncommitted document transaction. Verify old committed bytes, stop new HTTP admission, require the
process to remain alive while blocked, release the barrier, require saved response and exit zero,
then restart and read the recovered state from a fresh browser without old drafts.

Add the behavioral test before any runtime fix. If production already satisfies it, record it as
new evidence, not a fix. Preserve failures, timeouts and existing tests. Record limitations: one
controlled schedule, not all shutdown windows, SIGKILL/host failure, deployment grace period or SLO.
