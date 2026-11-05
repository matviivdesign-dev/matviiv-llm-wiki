# Multi-document shutdown — plan, 2026-10-17

User: «далі», after `502701f` / wiki `0fcf9c2`. Only module.build-next and owned synthetic data.
No live DB, original checkout, owner grants, new captures, push or deployment; 42 owners still deferred.

Add SHUTDOWN-AC10 with three real browser documents on one actual main.ts process and owned PostgreSQL.
Gate each edited document's transaction independently, witness all three blocked writes and unchanged
committed states, then SIGTERM. Release two writers while the third remains held: both healthy files
must commit before the stuck file is released and while shutdown is still pending. Test both releasing
the last writer (exit zero, all three edits durable) and holding it past the existing deadline (exit one,
healthy edits durable, blocked file retains exact last committed bytes/timestamps, no saved receipt).
Discard original browser drafts and verify all three through a fresh process/browser.

Reuse production sessions, migrations, WS input, storage and shutdown. Use test-only SQL barriers,
no runtime changes unless a defect is reproduced; no longer deadlines/retries or mocks. Preserve failures,
run build/full-stack/main/type/lint/architecture checks, update canonical wiki and commit locally.
This is partial-failure isolation for three documents, not pool exhaustion, large-scale capacity or
atomic multi-document saving. A nonzero process exit can coexist with successfully saved other files.
