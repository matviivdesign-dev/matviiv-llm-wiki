# module.build-next — bounded preparation reuse, plan before code

Date: 2026-10-14. User: «роби далі», following the proposal to design safe reuse of recovery copies.
Baseline main `9eb963536aea4074fced0d8c555ad3e1814e98c2`; previous wiki evidence `315ab5b`.

## Design scope

Implement a diagnostic-only, server-owned prepared-byte memo prototype and reproducible evaluation.
Do NOT enable a cache in the production server in this slice. The reuse opportunity is identical retry
before native apply, typically after a failed checkpoint writer. Normal changing reconnects must not be
sold as cache hits or as evidence of this optimization. Keeping a mutable shadow Y.Doc is excluded.

- One entry per prototype instance, bounded by before + wire-update + normalized-result bytes;
  default experimental cap 8 MiB and fixed 30-second expiry, not approved production resource limits.
- Entry identity includes the actual Y.Doc instance, exact wire bytes and a freshly encoded complete
  before snapshot. State vectors alone are insufficient for deletion-only/pending changes. A hit still
  pays before encoding/comparison. No private Yjs fields or new CRDT algorithm.
- Reuse the production checkpointMerge on misses. Store private byte copies only after successful
  preparation, before the writer; a failed writer can be retried, but every attempt must call its own
  writer. Never cache a successful DB receipt, auth decision, identity or access context.
- Return independent bytes to writers so mutation of callback inputs cannot poison later results.
- Invalidate on document transaction/destroy, expiry, replacement or explicit disposal. Exact before
  comparison additionally protects nested transactions and unobserved state changes. Timers must not
  keep the process alive. Entries must not strongly retain a Y.Doc. Concurrent different-document work,
  eviction and late writer completion must not resurrect old entries.
- No-op and malformed updates retain existing behavior; over-cap preparation bypasses retention without
  refusing the operation. The cap bounds retained encoded payloads, not temporary work/whole-process RSS.

## Acceptance and evidence

Add an explicitly diagnostic feature with default-suite tests and a bounded benchmark command, without
production imports of the prototype. Test RED first: identical retry hit plus independent writer calls;
changed update/document/delete/pending/nested transaction misses; malformed/no-op; writer mutation/failure;
byte cap, TTL, unref, replacement, disposal, destroy and bounded Y.Doc lifetime/census.
Compare prepared outputs against current checkpointMerge, including existing normalization regressions.

Measure cold preparation and identical failed-write retry separately, in alternating paired trials;
retain raw timings, hits/misses, byte counts, environment, revisions, workload/fixture identity and limits.
A healthy change/apply sequence must show whether reuse actually occurs; no transport or production
latency claim from a preparation-only microbenchmark. Clean full unit/type/architecture/docs verification.
PG/browser not required for this diagnostic-only slice; any later production enablement needs real WS,
owned PostgreSQL/access/browser and lifecycle/invalidation evidence, plus justified resource settings.

Only local code/wiki commits, preserve unrelated Sitemap edits. No push/PR/deploy/live DB, old module.build
writes, policy weakening, dependency upgrade or production cache activation. Record results in new immutable
raw files; update canonical wiki, not historical snapshots. NFR/conflict policy remain open.
