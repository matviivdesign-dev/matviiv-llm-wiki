# Pre-store debounce shutdown — plan, 2026-10-17

User: «далі», following pending WS gate `c3c5a8c` and wiki `ac914f3`.
Continue only module.build-next with owned synthetic PostgreSQL and browser data.
Owners of 42 legacy assets remain deferred; no live-data operations, grants, push or deployment.

Add SHUTDOWN-AC8 beside the existing pending-write scenarios. Keep native production debounce and
shutdown deadlines unchanged. A real browser key edit must receive the server's positive SyncStatus
(acceptance, not durable receipt). A nontransactional SQL sequence at the start of the target document
write must still be uncalled immediately before SIGTERM; fail rather than silently retry if the
pre-store window was missed. Then witness the shutdown-triggered SQL write blocked at the existing
owned barrier, document subscription CLOSE, live child and unchanged committed data. Release the
barrier, require exit zero and fresh-process/clean-browser read of the edited shape.

The before-signal SQL witness and later PG barrier bound a controlled schedule, not every event-loop
interleaving. Add a focused native debounce test if needed to prove forced flush independently of
wall-clock timing. Preserve all initial failures. No production hooks/auth/storage callbacks replaced.
Run full-stack/main/type/lint/architecture checks, record outcomes and limits in wiki, commit locally.
