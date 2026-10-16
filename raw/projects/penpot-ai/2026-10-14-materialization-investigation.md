# module.build-next — recovery materialization investigation, 2026-10-14

User: «далі» after the failed transaction-batching optimization; later clarified whether work is on
module.build-next. Yes: only module.build-next and this wiki, never the separate live module.build.
Plan before code: `raw/notes/2026-10-14-module-build-checkpoint-materialization.md`, wiki `b84f51f`.

## Outcome and revisions

Both candidates rejected. Direct binary merge violates the existing normalized recovery representation;
binary merge followed by normalization passed sampled compatibility but was slower in repeated A/B.
Main adopted only three additional representation/future-application tests, RECOVERY-AC8 and docs.
No production runtime, dependencies, storage, protocol, workload, conflict or retention policy changed.

- Baseline: `4a01a274049e0a7ad80da42b85eb9a88ceb618e1`.
- Rejected direct binary candidate: `c3207bb34a2a34f608293f85d197e4388e28db6e` (isolated clone only).
- Rejected normalized candidate: `e07df25e799268780c29b97fb377acef69af0f0a` (isolated clone only).
- Adopted tests/spec/docs: `9eb963536aea4074fced0d8c555ad3e1814e98c2`, main, four files / 56 insertions.

## Direct binary merge: a concrete incompatible representation

Candidate replaced scratch-document apply/encode with public
`Y.mergeUpdatesV2([before, Y.convertUpdateFormatV1ToV2(update)])`, leaving duplicate detection intact.
Local Yjs ContentDeleted, Transaction GC and update integration source explains why a binary union
is not equivalent to a normalized Y.Doc snapshot. No custom CRDT implementation was introduced.

Deterministic synthetic deletion example (live client ID 101):

| Measurement | Bytes / result |
|---|---|
| Original synthetic string payload | 65,553 bytes |
| Before snapshot | 65,590 bytes |
| Binary merged snapshot | 65,594 bytes, deleted payload still present in decoded Item content |
| Normalized merged snapshot | 37 bytes, obsolete payload absent |
| Visible root JSON after loading either snapshot | Identical empty object |

This is not a claim that Yjs binary merging is broken, loses visible data, or leaks a secret from the
current app. It is incompatible with our existing normalized checkpoint contract and retains extra
obsolete content. Before snapshots and older History intentionally retain old states: no secure-erasure
guarantee is created by these tests. A second concrete case confirms a concurrent losing map value is
also retained by raw union but absent from the normalized prepared snapshot.

Direct candidate expanded tests: 1 passed / 16 failed. Thirteen failures are frozen-oracle byte
inequivalence, two are explicit obsolete-content assertions; the remaining failure is the old
implementation-specific expectation of one scratch `destroy` call. Direct merge creates no scratch,
so that last failure is NOT evidence of a leak. The pending-deletion/future-prefix test passed.
Direct merge was rejected on representation failures without a latency adoption comparison.

The three new main tests (AC8) check deleted payload removal, concurrent-loser removal, and a pending
deletion that still takes effect when its missing prefix later arrives. They preserve the independent
before snapshot and live bytes. Frozen AC6 oracle and all existing safety expectations are unchanged.

## Merge plus one normalization: compatible in samples, no speedup

Candidate binary-merges before+incoming, applies the combined v2 update once to a fresh Y.Doc, then
encodes its normalized snapshot and destroys scratch. All 17 equivalence tests passed; full isolated
candidate suite: 467 tests / 54 files, 7.36 s, type/arch/docs passed. This is bounded compatibility,
not proof over all possible Yjs states or approval to replace the production path.

Diagnostic microprobe in actual 10k/2 beforeSync, five trials per variant, one excluded warmup each:
baseline preparation median 161.385 ms, merge+normalize 209.438 ms, binary-only 94.576 ms.
Binary-only failed normalized byte equality even for that simple workload. Merge+normalize spent a
median 60.585 ms binary merging, then 84.231 ms normalizing the union; baseline seed apply was 92.384 ms.
Medians are not additive. Probe includes scratch cleanup, excludes writer/equality assertions; forced
GC between trials changes allocation history. These times are not ordinary reconnect latency.

Primary decision evidence is separate, unchanged `scoped-snapshots-v2` ordinary workload, no profiler.
Clean baseline and normalized candidate clones; run/scenario/fixture/metrics and lockfile hashes match.
Five paired rounds per profile: AB on 1/3/5, BA on 2/4, sequential fresh children; one excluded same-workload
warmup per sample. 30 measured samples + 30 warmups passed correctness, 30 unique measured child PIDs.
Input fixture hashes match within each profile; both revisions and clean status checked before/after.
No forced GC inside the measured scenario; runner collects after warmup and after cleanup.

Reconnect wall milliseconds, median [min–max]:

| Figures / clients | Baseline | Merge + normalize | Slower pairs |
|---|---|---|---|
| 1k / 2 | 67.578 [65.788–74.966] | 77.002 [48.566–82.212] | 4 / 5 |
| 10k / 2 | 324.957 [205.543–368.463] | 396.636 [244.097–442.831] | 4 / 5 |
| 10k / 8 | 404.792 [396.591–426.858] | 505.279 [467.111–553.295] | 5 / 5 |

All medians worse; large 8-client case slower in every pair. No demonstrated benefit: reject rather
than adopt. Five pairs are bounded evidence, not universal causal slowdown or production p95/SLO.
Report `status: passed` means completed correctness comparison, NOT accepted optimization.

Environment: Node v22.22.3, darwin 25.6.0, Apple M2 Max / 12 logical CPUs; 1536 MiB old-space,
180-second child cap. UTC 2026-10-13 21:47:49–21:50:12 = 2026-10-14 Europe/Kiev. Synthetic Node/loopback,
memory auth/store and 10 ms artificial writes; not PostgreSQL/browser/WAN. Host noise remains. Cross-series
differences from prior experiments are not speedup evidence. Independent runs may encode different client IDs.

## Verification of adopted main commit

Fresh clean detached clone `/private/tmp/module-build-materialization-final.WNXBSi/checkout`, exact
`9eb963536aea4074fced0d8c555ad3e1814e98c2` on Node v22.22.3:

- `npm ci --ignore-scripts`: 525 packages; unchanged lockfile, audit output 18 advisories
  (2 low / 10 moderate / 6 high); no audit fixes or claim of a security audit.
- `npm test`: 467 tests / 54 files, 7.85 s, passed.
- `npm run typecheck`, `npm run arch:check`, `npm run arch:docs -- --check`, diff check: passed.
- Architecture: 192 modules, 718 edges, 15 features, unchanged 2 exact exceptions.
- MB-RECOVERY-001 context: clean, policy ok, source fingerprint
  `c67765f10f9e39dfd44bf18344246267c584732ab7fe29fe052d1d357901197d`.

Runtime checkpoint file, lockfile and workload are identical to baseline. Final main diff contains only
the existing equivalence test file, recovery feature AC8, architecture README and generated docs.
PG/browser were NOT rerun: neither experimental runtime candidate was adopted; final slice is tests/
spec/docs only, as allowed by the pre-code plan. Earlier integration evidence remains historical.
Unrelated Sitemap/i18n/styles and untracked sitemap-more e2e changes preserved. No push, PR, deployment,
old module.build edits/restarts, live app/account/database or user-document access.

## Archived evidence and reproduction

All files below are under `raw/projects/penpot-ai/`. Scripts/reports/patches match original temporary
artifacts byte-for-byte except the two Vitest JSON reports: archive adds only a trailing LF, JSON unchanged.
Revalidated sample counts/order/correctness/unique PIDs, fixture and harness hashes and clean revisions.

| Artifact | SHA-256 |
|---|---|
| 2026-10-14-materialization-direct-tests.json | 362201ebb96c76fe836ffe43b2b11a791591ee06f7b723d901732cbfc4a9c6c1 |
| 2026-10-14-materialization-normalized-tests.json | 5697d27532c901ccbf31eccca6b7721f2d77ab3a19797251e0d559adc8f019e2 |
| 2026-10-14-materialization-probe.mjs | 4792f9ada0c3a636fc1be1f7f9ac7edbb2b9011ee749b528b70a93aa2c68a05a |
| 2026-10-14-materialization-probe-report.json | 95d7dd6b93caa79dfaa6d55774e9c09c0f6b36b243ef92320db1b399cd731a3d |
| 2026-10-14-materialization-compare.mjs | 8def705a8afcca21b772c05797d428e684163656b009d92c4c05d039e8896cbc |
| 2026-10-14-materialization-comparison-report.json | 0043d5fb452fbe01b25faeb876bb5315d3e1ef2a701123a4b33590c87bc5a33d |
| 2026-10-14-materialization-direct.patch | 890f121237d8a2402511f5b417745cacc6cc7166c5278ff6c18ff615b8e38640 |
| 2026-10-14-materialization-normalized.patch | 9cb444623090039fe6935de1e87215fbb963eb57df48dd2d58a9c37761129ff5 |

Reconstruct either candidate independently by applying its patch to baseline `4a01a27` in an isolated
clone; do not apply both patches sequentially. Archived candidate tests used AC6 names; adopted identical
new assertions are linked as AC8. Working script COPIES must use actual clone roots and reconstructed
revision assertions (a new local commit may have a different SHA), leaving archived originals untouched.
Run `node --expose-gc <probe-copy.mjs>` and `node <compare-copy.mjs>` on Node 22; compare spawns bounded
children itself. Original candidate/temporary reports: `/private/tmp/module-build-materialization.8hxMnM`.

Next design question is whether repeated preparation can reuse state safely without excess retained
memory or stale snapshots. That is a separate cache/lifecycle/invalidation design with cold/warm workloads,
not implemented or accepted here. No blanket claim that materialization is unavoidable for every future
algorithm. Offline conflict policy, production NFR and historical regression causality remain open.
