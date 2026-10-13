# Reconnect-safe restore undo — scoped plan before code

Date: 2026-10-13. User: «Продовжуй далі». Code baseline: 970ccd5307d109acf671a2bfe794ff148530a64f.
Standing instruction: record the plan in the wiki before implementation.

Inspection: restoreInto updates VERSION_MAPS; restoreLiveVersion sends a transient restored message;
Workspace clears Editor history only on that message. A disconnected editor misses it. The approved
architecture plan already lists durable undo invalidation as pending. This slice closes that gap without
choosing the unresolved product policy for conflicting offline writes.

MB-RESTORE-002 contract:
- A changed restore writes a unique revision in a separate Yjs metadata map in the same transaction as
  design changes. It survives sync, local drafts and server serialization; restoring old snapshots never
  restores an old revision. A no-op restore does not write a revision or invalidate current undo.
- Model History checks the revision before reading or applying undo/redo/cancel/new entries. The Editor
  also clears variables/styles undo and pending application layout/boolean work at a new revision.
- New stateless notices are informational, not a second delayed undo reset; old-server notices retain
  legacy fallback. Normal reconnect/remote edits with no restore preserve undo; new edits after a restore
  can be undone. No promise of undo across browser reload or cancellation of all in-flight async work.
- Reproduce failing tests first; then model, real isolated WS/fresh-server and browser regressions,
  type/architecture/docs checks and owned PostgreSQL persistence checks. No live DB, push or deploy.

Limits: metadata is collaborative state, not a security token or server-authoritative conflict fence.
Offline writes retain existing CRDT merging. No draft deletion, pre/post-merge checkpoints, full offline
startup, concurrent restore serialization or production SLO is introduced. Product choice stays in waiting.md.
