# Baseline adoption rehearsal — preparation scope

2026-10-17. User: «далі» after shader-reference fix and the proposed preparation of
a controlled migration rehearsal. Prepare the operational runbook and strengthen
synthetic tests; do not infer permission to stamp retained real data or the original DB.

Verify that an exact but untracked 0000 schema still refuses both check and apply
without any history writes. Rehearse real 0001/0002 together from a tracked synthetic
0000 fixture, inject failure inside actual 0002 SQL, verify rollback of both upgrades,
pre-existing rows and history, then remove the fault and retry/check/repeat.
Keep production migration behavior unchanged; this is new evidence, not a runtime fix.

Write the controlled-copy procedure: immutable inputs and approved hash manifest,
fresh owned restore, no app writers, schema/data revalidation under the existing lock,
separate explicit baseline journal approval, bounded upgrade and failure states,
all-old-column data comparison (assets gains nullable uploaded_by), empty new grant/job
tables, unchanged disk assets and no automatic ownership mapping. Preserve old capture.

No live DB connection/migration, real grants, asset deletion, deployment or push.
The next approval must explicitly cover journal adoption plus 0001/0002 only on a
new disposable restore of the retained capture. Ownership and original rollout remain separate.
