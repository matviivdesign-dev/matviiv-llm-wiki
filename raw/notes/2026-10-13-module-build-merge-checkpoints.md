# Reconnect merge checkpoints — plan before implementation

Date: 2026-10-13. User: «Далі». Previous next step: checkpoints around offline merge, conflict policy still open.
Code baseline b1a366c59fa8d3927c9d9256489af98b6eb1edb5. Wiki baseline dd79a5c.

MB-RECOVERY-001 scope: recoverable version snapshots around initial inbound CRDT synchronization, reusing
file_versions, its current access checks, History viewer/restore/pin actions and autosave retention. Do not
discard offline edits or decide whether restore wins conflicts. No parallel HTTP edit path.

Contract:
1. Before accepting a non-empty initial sync update (including delete-only updates), capture the live server
   state and calculate the merged result in an isolated Y.Doc. Atomically commit both as existing system
   versions before allowing the ordinary transport apply. A pair covers one initial-sync packet, not every
   write during an offline interval; initial client imports can also qualify. No-op reconnect creates none.
2. Label the second snapshot as a prepared merge result, not proof that live apply/durable document save
   completed. A crash or permission loss after the pair commits can prevent apply; both recovery states
   must still be usable. Normal document save receipts remain the only save acknowledgement.
3. Serialize inbound message handling and trusted direct transactions per live document while preparing
   the pair. No other file is blocked. Recheck current access after the checkpoint write, before apply.
   Direct writes outside this composition and multiple server processes are outside this guarantee.
4. A checkpoint-store failure prevents the pending sync mutation, closes only its subscription with an
   explicit recovery failure, retains the browser draft and offers retry after fresh access verification.
   Do not silently proceed without the protection or represent failure as access revocation.
5. Use the existing system-version retention (7 days, at most 50 system entries) and Keep with a name.
   These are recovery versions, not permanent backups. Pair-level retention and replay deduplication after
   interrupted apply are not promised. DB statement/lock deadlines are settings, not approved SLOs.
6. Surface new entries through existing History and refresh an open tab after checkpoints are available.
   Add English/Ukrainian recovery failure/retry text without modifying unrelated in-flight translations.

Tests first: checkpoint failure prevents mutation; no-op reconnect, delete-only recovery, concurrent peers,
same-file direct restore ordering, other-file progress and access loss during preparation. Real owned DB
checks atomic pair writes and existing History endpoints/restore. Browser checks checkpoint failure retains
offline edits, explicit retry, history visibility plus the current save/access/local draft/undo regressions.
Then all default/type/architecture/docs checks and clean-commit verification. No live DB, old checkout,
push or deployment. Add no architecture exception. Wiki results only after tests actually run.
