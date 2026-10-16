# module.build-next — next slice: durable save

Date: 2026-10-13. Source: conversation with Bogdan and read-only inspection of code at af7071f.

## Authorization

Bogdan: «тоді бери в роботу наступний кроу». Context: after the executable-architecture pilot, take the next implementation step. The assistant selected the already identified durable-save gap before schema/application extraction and stated that the contract would be recorded in wiki before code changes. This is local implementation/testing, not deployment, push or live-data testing.

## Verified starting point

- Architecture foundation is commit 41dcce7; subsequent product commits b0e5476 and af7071f must be preserved.
- RESTORE-AC6 reproduces peers receiving restore while the injected store fails. Hocuspocus catches store errors; awaiting disconnect is not a commit acknowledgement.
- Workspace currently renders saved from live.synced, which proves transport synchronization, not PostgreSQL commit.
- storeDocument updates documents and files separately. documents.ts suppresses deleted-file foreign-key errors.

## Implementation contract (planned, not yet verified)

Feature MB-PERSISTENCE-001. Saved means the server has acknowledged a successful database transaction for a snapshot covering the requesting client's synchronized changes. Sync and durable acknowledgement are separate states. A later edit, including a deletion, invalidates an older acknowledgement. Disconnect/reconnect requires a fresh acknowledgement.

One serialized persistence path per live document serves debounced saves, explicit client save requests and restore. Capture snapshots when the queued operation executes; older queued writes must not overwrite newer state. PostgreSQL document bytes and file modification metadata commit atomically. Required storage failure cannot be suppressed by optional comment indexing/autosave behavior, or by a deleted-file error.

Restore keeps its existing backup-first behavior, applies through the live Y.Doc, and explicitly distinguishes applied from saved. If storage fails after apply, report applied but not saved. Retrying saves the current live state; it does not replay restore, duplicate the backup or discard newer edits. The UI must show saving/save failed/offline instead of claiming saved; offer a save retry. Save-state updates must not recreate the editor or its undo history.

Tests first: serialized writes/failure recovery, acknowledgement generation/order/deletions/timeouts/reconnect, real loopback WebSocket clients, restore error/retry, production storage adapter against disposable PostgreSQL, transaction rollback and committed-state recovery after a test-only database crash/restart. Existing app/database containers and the old module.build checkout are out of scope.

Wiki plan is committed before implementation. Then feature spec/tests/code, typecheck/full tests/architecture checks, generated docs, local code commit, and immutable results captured back into wiki. No tests are claimed passed in this plan.

## Explicit limits

Single collaboration-server process; no multi-writer deployment guarantee. Offline-edit conflict policy, concurrent backup/restore atomicity, offline undo invalidation, asset durability, off-host backups/disaster recovery, migrations, production workload/SLOs and required remote CI remain separate work. A local PostgreSQL crash drill is not proof of production HA or recovery from disk loss. No new architectural exception is pre-approved.
