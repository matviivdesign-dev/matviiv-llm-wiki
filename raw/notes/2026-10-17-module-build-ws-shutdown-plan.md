# Pending WebSocket shutdown — plan, 2026-10-17

User: «далі», after shutdown storage-fault gate `1b168a2` and wiki `bb63a98`.
Scope: `/Users/bogdanmatviiv/module.build-next`; owned synthetic data only.
Legacy media owner review remains deferred, with no new grants or rollout authorization.

Reuse actual main.ts, built Chromium, real invited session and isolated PostgreSQL fixture.
Seed a committed document, edit through real browser input, hold the resulting document transaction
at a test-only SQL barrier and witness that the write reached PostgreSQL while old bytes remain visible.
Send SIGTERM with the browser still open, without an HTTP restore request. Confirm new HTTP admission
is closed while the child stays alive; observe the original WebSocket being closed by document drain.

Test two controlled schedules: release the write and require exit zero plus fresh-process/browser
read of the edit; retain the write past the unchanged deadline and require documents-phase exit one
without saved acknowledgment, preserving last committed bytes/timestamps after rollback.
Discard the original browser before restart so a retained draft cannot masquerade as backend durability.
Do not replace production auth/store callbacks, extend deadlines or add test retries. Change runtime
only if the new evidence exposes a defect; otherwise add acceptance/test contracts and evidence limits.

Run built app/full-stack and architecture/type/lint/main regressions. Preserve initial failures and
unrelated working-tree changes. Record results in canonical wiki and commit locally, without push,
deployment, original DB access, new real-data capture or broad ownership decisions.
