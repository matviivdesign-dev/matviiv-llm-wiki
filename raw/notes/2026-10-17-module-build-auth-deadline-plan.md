# Blocked authorization through shutdown deadline — plan, 2026-10-17

User: «далі», after code 4bdc515 / wiki b09695d.
Extend the existing actual-main.ts/built-browser/owned-PostgreSQL authorization shutdown gate with
a held-until-exit variant (SHUTDOWN-AC14). Keep the successful release case as a control.

Witness the sent edit and blocked session SELECT, then native Reset Connection after SIGTERM.
Keep the test transaction's table lock until the child exits. Expect the unchanged ten-second
deadline to report exit one in the database phase: guard cancellation rejects the message but does
not cancel the underlying query awaited by pool shutdown. Verify actual phase rather than accepting
any failure. Release only after exit, wait for observed query backends to disappear, assert no positive
SyncStatus/saved receipt and exact previous bytes/timestamps, then fresh-process/browser reload.

Reuse current production code/deadlines, zero retries, committed migrations and synthetic credentials.
Only change runtime if a defect is reproduced. Record failures and final checks in canonical wiki.
No live DB, original module.build edits, owner grants, push/deploy or capacity claims. This is one
controlled session-lock schedule, not general query cancellation, HTTP pool overload or draft recovery.
