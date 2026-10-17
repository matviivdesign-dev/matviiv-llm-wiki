# Authorization-pending shutdown — plan, 2026-10-17

User: «далі», after code d940800 / wiki 3090eba. Only module.build-next and owned fixtures.
No live DB/old checkout/grants/push/deploy. Owners remain deferred.

Add a real-browser/actual-main.ts/owned-PostgreSQL gate: after a saved baseline, block session
SELECTs with a transaction-owned table lock, send a real browser edit, witness a waiting session
query and forwarded update but no acceptance/save. SIGTERM closes the document subscription;
only then release DB verification. Require successful shutdown, no acknowledgement of the attempted
edit, unchanged committed bytes/timestamps and fresh-process/browser baseline reload.

Complement the cross-process observation with a deterministic real-WS/native-server test: hold
authorization after observing the specific inbound update hook; destroy the server, then resolve
authorization as allowed or denied. Neither late result may apply the edit or persist it. This isolates
the late-result mechanism; it is not itself PG/auth evidence. The DB case can coalesce idle/inbound
checks and cannot alone prove exactly which callback owns the blocked query.

Use current deadlines, zero retries, production guard/native drain and existing fixtures. If a defect
is reproduced, fix only its cause and rerun proportionate access/persistence checks. Otherwise add
tests/contracts only. Record initial failures and final evidence; no claim of universal ordering,
offline draft recovery, workload capacity or production readiness. Wiki updated before/after work.
