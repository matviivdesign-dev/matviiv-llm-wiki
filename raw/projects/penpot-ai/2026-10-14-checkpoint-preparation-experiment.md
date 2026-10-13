# module.build-next — checkpoint preparation experiment, 2026-10-14

## Intent and outcome

User: «продовжуй» after reconnect phase profiling identified recovery-checkpoint preparation as the
largest measured synthetic block. Plan recorded before implementation in
`raw/notes/2026-10-14-module-build-checkpoint-preparation.md`, wiki commit `ef5d28c`.

The one-transaction scratch-preparation candidate did not demonstrate a repeatable reconnect benefit.
It was rejected. Main adopted only 14 additional normalization/safety regression tests, AC6/AC7 and
architecture documentation. No production runtime, protocol, storage, dependencies or workload harness changed.
Both recovery snapshots, failure-before-live-apply, access and ordering guarantees remain unchanged.

- Baseline: `2af579fd56f5903ce9cf1d19211e1d168e564afa`.
- Isolated rejected candidate: `e4d623f7f73d0ff440968536c35e82b81ff86e79` (temporary clone only).
- Adopted main code: `4a01a274049e0a7ad80da42b85eb9a88ceb618e1`.
- Wiki branch: `ingest/module-build-executable-architecture`; no push, deploy, PR or live database work.

## Experiment

`checkpointMerge` first checks whether an update is already present, encodes the live document, applies
that v2 snapshot to a temporary Y.Doc, applies the incoming wire-v1 update, then encodes the normalized
merged v2 snapshot. The writer receives before/merged together; scratch is destroyed in finally.

Candidate: wrap the two scratch apply operations in one outer `merged.transact`. Inspected Yjs local
Transaction/Snapshot/updates implementations to identify duplicated transaction cleanup and GC work.
Do not infer that a binary `mergeUpdatesV2` replacement preserves validation, normalized GC representation
or unresolved pending updates; that alternative was not qualified or adopted.

TDD in the isolated candidate: a test requiring exactly one scratch `afterTransaction` failed on the
baseline (1 failed / 14 passed). Candidate then passed all 15 new tests and the full 465-test suite,
typecheck, architecture and generated-document checks. This proves sampled compatibility, not performance.
The candidate-only transaction-count requirement remains in the archived patch, not main: main makes
no promise about one transaction. General tests were retained without weakening existing tests.

Main adds `packages/server/src/recovery-checkpoint-equivalence.test.ts`:

- 12 nested/concurrent cases with arrays, formatted text, maps, binary values, conflicting writes and
  both GC-enabled/disabled input histories; repeated identical updates are no-ops.
- Delete-only, empty, full import and out-of-order update/pending-prefix resolution cases.
- Malformed/truncated update rejection, writer failure, live-document non-mutation and scratch cleanup.
- A frozen baseline normalization oracle compares BOTH snapshots byte-for-byte for the same input.
  It must not be rewritten just to make an incompatible optimization pass. Cases are bounded, not a
  formal proof over every Yjs state. The production implementation is unchanged from the oracle today.

## Primary decision evidence: clean alternating A/B

Source: `2026-10-14-checkpoint-comparison-report.json`; script `2026-10-14-checkpoint-compare.mjs`.
Node v22.22.3, darwin 25.6.0, Apple M2 Max, 12 logical CPUs. Report timestamps are UTC
2026-10-13 21:31:54–21:34:15, i.e. 2026-10-14 locally (Europe/Kiev).

Two clean detached checkouts; identical hashes for run/scenario/fixture/metrics and package-lock.
Unmodified ordinary `scoped-snapshots-v2` runner, no diagnostic profiler. Five paired rounds per profile,
AB on 1/3/5, BA on 2/4; all sequential fresh children. Each child performs one excluded same-workload
warmup followed by a measured sample. 1536 MiB old-space cap, 180-second timeout. No forced GC within
the measured scenario; runner collects after excluded warmup and after cleanup.

All 30 measured samples and their 30 warmups passed workload correctness. Thirty unique measured child
PIDs; identical deterministic input fixture hash within each profile. Independent samples can have
different generated client IDs/encoded lengths; byte equivalence is asserted for identical inputs in
the regression tests, not between independent A/B processes. Both checkout revisions/status stayed clean.

Reconnect wall milliseconds, median [min–max]:

| Figures/clients | Baseline | Candidate | Candidate slower within pair |
|---|---|---|---|
| 1,000 / 2 | 66.667 [40.995–70.329] | 71.412 [65.826–72.686] | 4 / 5 |
| 10,000 / 2 | 327.608 [268.935–349.993] | 341.566 [312.553–357.810] | 3 / 5 |
| 10,000 / 8 | 375.878 [327.893–435.925] | 410.693 [334.614–429.579] | 3 / 5 |

All candidate medians are worse, with mixed signs among paired differences. This fails the adoption
gate: no demonstrated stable improvement. Five pairs do not establish a universally causal slowdown.
`status: passed` in the JSON means experiment execution/correctness succeeded, not optimization accepted.
Do not compare medians with a previous day's independent series as evidence of a speedup.

Synthetic Node/loopback, memory auth/store and artificial 10 ms writes: not browser, PostgreSQL, WAN,
production capacity/latency, p95 or SLO evidence. Host noise/GC remain; no CI latency threshold was invented.

## Exploratory microprobes, not adoption evidence

Two scripts captured an actual 10k/2 reconnect update. One reconstructed live input from its encoded
snapshot; the other measured on the real live document inside beforeSync, before native apply.
Each variant received one excluded warmup and five measured trials, with alternating variant order
and explicit GC between trials. All prepared outputs were byte-equivalent and workload correctness passed.
These probes alter allocation/timing history; their wall times cannot be added to ordinary reconnect.

| Probe | Baseline total median ms | One transaction | Small-new-clock fast path |
|---|---|---|---|
| Reconstructed document | 151.620 | 147.581 | 148.786 |
| Actual live document | 137.682 | 138.757 | 138.752 |

Actual-live baseline medians: contains scan 2.593 ms, encode before 29.262 ms, scratch seed apply
76.148 ms, encode merged 28.472 ms. Component medians are not additive and exclude scratch destruction.
The small-new-clock variant reduces its contains scan to 0.106 ms on this small packet but not the
overall preparation; no threshold/fast path was adopted. These observations point toward full copy/
materialization and encoding cost, not another automatic promise of speedup or CPU/GC causality.

## Verification of adopted code

Fresh clean clone `/private/tmp/module-build-checkpoint-final.dBFIlx/checkout`, detached exact main
commit `4a01a274049e0a7ad80da42b85eb9a88ceb618e1`, Node v22.22.3:

- `npm ci --ignore-scripts`: 525 packages installed; existing audit output reported 18 advisories
  (2 low / 10 moderate / 6 high). No dependency changes or audit fixes; not a security audit.
- `npm test`: 54 files, 464 tests passed, 6.95 s.
- `npm run typecheck`: all workspaces, spikes and architecture passed.
- `npm run arch:check`: 192 modules, 718 local edges, 15 features, 2 exact exceptions, passed.
- `npm run arch:docs -- --check`: generated docs current; `git diff --check` and clean status passed.
- `arch:context MB-RECOVERY-001`: revision above, clean, policy ok; content SHA-256
  `0d9e46824dc7452adce22e53e70376fd7c05694ee4a301737fad600b88f0e6b9`.

Exactly four changed main files versus baseline: new equivalence test, recovery feature AC/invariant,
architecture README and generated.md. No runtime, lockfile or benchmark changes. PostgreSQL/browser
were NOT rerun: the candidate was rejected before those qualification gates, and the adopted slice is
tests/spec/docs only. This narrows the initial conditional validation plan, not a new PG/browser claim.
Earlier PG/browser results remain historical.

Existing Sitemap/i18n/styles changes and untracked sitemap-more e2e were preserved and excluded from
the commit. Old `module.build`, live servers, user documents and production data were untouched.

## Reproduction and immutable evidence

Use baseline SHA above in two isolated clones with the same lockfile/Node. To reconstruct the discarded
candidate, apply `2026-10-14-checkpoint-candidate.patch` to the second baseline and commit locally.
The archived scripts contain the original temporary checkout paths: run a working COPY with roots
adjusted to those clones; never edit the archived raw evidence. Main `4a01a27` is intentionally not the
candidate. Commands: `node --expose-gc <micro-copy.mjs>`, `node --expose-gc <live-micro-copy.mjs>`,
`node <compare-copy.mjs>`. Comparison script spawns its bounded exposed-GC children itself.

All seven artifacts were compared byte-for-byte against original temporary outputs or candidate git
patch; report samples/order/fixture hashes and unchanged clean roots/harness hashes were revalidated.
SHA-256 (all paths under `raw/projects/penpot-ai/`):

| Artifact | SHA-256 |
|---|---|
| 2026-10-14-checkpoint-comparison-report.json | 71eb9bee942e4a49b312ca9ec0bfa6a939c9b8e3ab66aae53377129347b0d347 |
| 2026-10-14-checkpoint-micro-report.json | a75313f83924102be44b174d2469e8d1af003f5e24ead580cf2e41506ac7a811 |
| 2026-10-14-checkpoint-live-micro-report.json | 442e6d1502df6ecb6635c047d73e0f95efd318c25ddd33026f0eda281755ba7d |
| 2026-10-14-checkpoint-compare.mjs | 542e0733e33f4847777ecb29658dc94e7efdc4107377c73ad0ad4174594b9718 |
| 2026-10-14-checkpoint-micro.mjs | 1d08c7f0db605c1bba502f420f0c5a66851137d6d571ddec4674c66d2e783a10 |
| 2026-10-14-checkpoint-live-micro.mjs | 8b1e1ddcd5aba8a8994c88a43c04c9769cca7af43585eb3ec8a9e3d353dc277f |
| 2026-10-14-checkpoint-candidate.patch | ac21fad39793f7a5765cc069ddc4dfcd8cd83cbb08c240aeb9954d67e2191a26 |

Next bounded direction: investigate an equivalent way to reduce full-document materialization/encoding,
with normalized snapshot, malformed/pending-update and failure safety proof before adoption, followed by
repeat A/B and the relevant runtime integration gates. No worker/CRDT rewrite or checkpoint removal is
authorized by this result. Historical regression cause, offline conflict policy and production NFR remain open.
