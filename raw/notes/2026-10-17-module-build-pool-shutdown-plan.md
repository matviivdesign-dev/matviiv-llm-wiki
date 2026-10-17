# Pool-saturated shutdown — plan, 2026-10-17

User: «Далі», after code `40b5b8a` / wiki `81b61e2`.
Scope: module.build-next, disposable PostgreSQL, no live DB/old checkout/grants/push/deploy.

Add SHUTDOWN-AC11 at the persistence integration layer: owned IPC child, actual production pool,
document store, native document server and shutdown signal coordinator. Load a synthetic document,
occupy all ten pool connections with real test-only SQL barriers, then change the document through
a trusted direct connection. Witness entry into the real store, no SQL insert attempt and unchanged
committed bytes while all connections are occupied. SIGTERM must wait, not close storage prematurely.
Release barriers: queued write commits, exit zero, fresh-process reload sees edit. Hold barriers:
unchanged ten-second deadline gives documents-phase exit one, no completed store, original committed
bytes/timestamps survive fresh-process reload. Preserve first failures; no retries/longer deadlines.

This deliberately isolates pool acquisition from authorization: direct connection and minimal persistence
schema, not browser/auth/HTTP/main.ts or migrations coverage. Existing full-stack gates cover those
separately. Ten pool connections are not ten users or a capacity/SLO claim. No runtime changes unless
this test reproduces a defect. Record results/limits and local commits in canonical wiki.
