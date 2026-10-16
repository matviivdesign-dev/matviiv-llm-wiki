# module.build — checkpoint preparation optimization, plan before code

Date: 2026-10-14. User: «продовжуй», following the completed reconnect measurements and proposed
optimization of recovery-copy preparation without weakening data safety.
Baseline code: `2af579fd56f5903ce9cf1d19211e1d168e564afa`. Previous diagnostic showed 10k/8
reconnect median 410.8 ms, checkpoint preparation 215.0 ms; local synthetic results, not production SLOs.

## Bounded experiment

Inspect redundant preparation work in `checkpointMerge`: it encodes live state, applies that v2
snapshot to a scratch Y.Doc, then applies the wire v1 update in a second transaction before encoding
the result. Candidate: combine scratch initialization/merge in one transaction, retaining normalization
and GC. A binary merge followed by one scratch apply may be measured as an alternative, but raw
un-normalized update concatenation is not automatically an equivalent recovery snapshot.

Adopt only one small change if it retains correctness and shows reproducible local benefit. If a
candidate does not meet those conditions, document the negative experiment rather than claim a speedup.

## Unchanged invariants and acceptance

- Both independent before/merged snapshots still exist, are decodable and precede live apply.
- No live mutation before successful pair storage; writer failure, malformed updates, access loss,
  read-only access, same-file ordering, no-op/delete-only behavior and scratch cleanup remain covered.
- Compare normalized output against the old implementation on edits/deletes, nested maps/arrays/text,
  concurrent conflicts, duplicate/out-of-order updates and GC histories; retain byte equality where
  the optimization claims identical normalized representation. Do not hide larger pending state.
- Add a failing regression for the redundant preparation work before changing production code.
- Run full tests/types/architecture/docs, owned PostgreSQL persistence/access suites and isolated
  Workspace browser regression; preserve unrelated Sitemap/i18n/style/e2e changes.
- Compare clean baseline and candidate in alternating fresh children with excluded warmup using the
  unchanged ordinary workload. Retain raw samples, revision/hash/environment/order and diagnostic
  attribution separately. No latency threshold in CI and no historical causality or production SLO claim.
- Record results and limitations in canonical wiki with new immutable raw evidence before handoff.

Only local code/wiki commits. No push/PR/deploy/live DB or modifications to old `module.build`.
No conflict/retention/auth policy or dependency changes. Existing NFR/versioning/release work remains open.
