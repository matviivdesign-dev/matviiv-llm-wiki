# Reconnect phase profiling — implementation and measured evidence

Date: 2026-10-14. User asked to resume separate reconnect measurements, not versioning.
Plan captured/committed before code: wiki `3b6da81`,
`raw/notes/2026-10-14-module-build-reconnect-profiling.md`.
Code: `/Users/bogdanmatviiv/module.build-next`,
`2af579fd56f5903ce9cf1d19211e1d168e564afa` (parent `9c8df30`). Feature MB-WORKLOAD-002.

## Scope implemented

- `npm run bench:reconnect -- --profile full --repeats 3`, separate `reconnect-spans-v1` method.
- Reuses `runSample` with a harness-only observation port; no runtime import of diagnostics in ordinary benchmark.
- Exact reconnect/noopReconnect start/end are the same timestamps as scenario timers. Final full-design
  verification, checkpoint-value checks outside the window and shutdown are not silently included.
- Raw spans: server sync steps, beforeSync, per-file turn/guard, synthetic auth, client message handling,
  checkpoint memory writer, server save, memory store, request-to-validated-receipt. Event offsets:
  client open/auth/synced and offline-edit convergence; no-op marker is only provider synced observation.
- Checkpoint preparation is hook entry to writer entry; post-writer cleanup/guard remains separate.
  Save-before-store includes guard/queue/encode; after-store includes hash/guard/send. Not pure CPU metrics.
- Timestamped GC events are intersected with exact windows and spans. Nested/concurrent wall intervals
  use union; GC already overlaps them. Unattributed gaps remain explicit. No additive category percentages.
- Hocuspocus 4.7.0 installed+lock versions checked; exported receiver method, copied hook extension and
  per-provider message method instrumented only in this diagnostic process. Original receiver/value/error
  behavior is preserved, peeking does not consume the original decoder, patches/listeners restored in finally.
- Fresh child per measured repetition, one excluded uninstrumented same-workload warmup, PATH-only child
  environment, 1536 MiB old-space, 180-second deadline and 10,000 trace/GC record caps.
- Deterministic rectangle fixture hash, correct recovery pair, all replica/stored semantic digests and
  real WS save-receipt hashes still required. No alternative CRDT or checkpoint implementation.

`git diff 9c8df30..2af579f -- packages package-lock.json` is empty. No production behavior, dependency,
auth, conflict policy, DB, renderer or old `/Users/bogdanmatviiv/module.build` change. Existing dirty
SitemapPage/styles/uk/e2e files preserved and excluded from commit. No push, PR, deploy or live-data access.

## Verification

First targeted test run failed because diagnostic modules did not yet exist (RED import failure).
After implementation seven new tests pass: interval clipping/union; exact boundaries/nesting;
values/errors/incomplete trace/version rejection; real WS/prototype cleanup; fresh-child CLI;
actual hook receiver/rejection/partial-install cleanup; record cap.

Clean detached verification copy: `/private/tmp/module-build-reconnect-verify.zQaMAZ/checkout`.
Node v22.22.3, `npm ci --ignore-scripts` (525 packages), clean code revision above.

- `npm test`: **450 tests / 53 files passed**, 9.61 s in this clean copy.
- `npm run typecheck`: all workspaces, spikes and architecture pass.
- `npm run arch:check`: **192 modules, 718 local edges, 15 features, 2 exact exceptions**; no new exception.
- `npm run arch:docs -- --check`: current; `git diff --check`: passed.
- `arch:context MB-WORKLOAD-002`: clean; policy OK; content SHA-256
  `ab200a7213e0d459a5a8e9dcea68afdd5596b479fafabb2f1e257b7dc96fa941`.
- Full diagnostic: **9 measured samples + 9 warmups passed** (three each 1k/2, 10k/2, 10k/8).
- Separate ordinary full benchmark: **9 measured samples + 9 warmups passed**.
- PostgreSQL/browser suites were **not rerun** in this harness-only slice; older PG/browser evidence
  is not relabeled current. npm ci reported 18 dependency advisories (2 low/10 moderate/6 high);
  no audit triage/update was included and no dependency changed.

## Diagnostic measurements (wall milliseconds)

Apple M2 Max, 12 logical CPUs, 96 GiB memory, darwin 25.6.0 arm64, Node22.22.3,
Yjs13.6.33, Hocuspocus server/provider4.7.0. Synthetic Node clients and server share one event loop.
Each fixture is one page plus N simple rectangles; 10 edit rounds, 10 ms artificial storage delay.
These are local diagnostics, not isolated server CPU, actual auth/DB/WAN, browser or rich-document latency.

| Shapes/clients | Reconnect median [min,max] | Checkpoint prepare median [min,max] | Pair writer | Server sync response | Client sync response | Save request/receipt | GC overlap | No-op reconnect |
|---|---|---|---|---|---|---|---|---|
| 1k/2 | 67.8 [65.0,69.4] | 26.0 [24.8,26.1] | 10.0 | 6.0 | 5.8 | 16.6 | 8.2 | 18.4 |
| 10k/2 | 350.3 [311.9,390.6] | 157.9 [125.3,180.2] | 10.6 | 72.4 | 63.8 | 39.2 | 34.0 | 42.6 |
| 10k/8 | 410.8 [391.0,413.2] | 215.0 [195.7,218.8] | 10.0 | 71.7 | 69.3 | 38.1 | 56.3 | 40.7 |

Other medians: save-before-store (guards/queue/encoding) 3.3 / 23.7 / 23.6 ms; memory store callback
10.1 / 9.9 / 9.8 ms; unattributed interval union gap 7.4 / 8.9 / 6.9 ms.
Server sync response is `server.sync:0`, client response `client.message:0/0` (encoding plus dispatch),
not an exact sampling breakdown into individual Yjs functions. In these trials the recovery writer was
nested inside beforeSync type2; later sync step2/type1 mostly performed a no-op check. The raw trace retains this order.

GC entries overlap checkpoint preparation/other work and sometimes artificial writer waits. It would
be incorrect to add 56.3 ms on top of the other stages, subtract it as pure CPU, or infer it caused all
earlier variation. Independent medians also need not add to median reconnect duration.

## Separate ordinary benchmark (no diagnostic adapters)

Same clean revision, `scoped-snapshots-v2`; run sequentially after diagnostics/checks.

| Shapes/clients | Reconnect median [min,max], ms | Scenario total median, ms | Maximum RSS, MiB |
|---|---|---|---|
| 1k/2 | 68.4 [40.5,68.4] | 377.8 | 200.4 |
| 10k/2 | 359.1 [160.1,365.8] | 2102.0 | 708.4 |
| 10k/8 | 413.7 [413.5,414.8] | 3619.6 | 1181.2 |

Large-case post-cleanup heap 13.35–14.02 MiB; not a new universal reclamation proof.
These separate three-repeat series do not isolate profiler overhead, establish stable acceleration,
or prove the historical d17/d6ef regression's cause. No runtime optimization was made.

## Interpretation and next bounded experiment

Current measured target is **checkpoint preparation**, then the server/client sync-response paths.
The observed recovery preparation is substantially larger than this harness's artificial pair writer.
This does not imply real PostgreSQL persistence is cheap. The preparation path currently performs
snapshot/update detection, full pre-state encoding, scratch-document apply/merge and merged encoding.

Next: locate redundant work within that preparation path and test one bounded optimization against
the same recovery/save correctness and failure tests, with repeated like-for-like uninstrumented A/B
measurements. Keep both before/merged recovery copies and rejection-before-apply guarantees; do not
disable GC/checkpoints or weaken correctness to improve a timing chart. No specific optimization is
claimed validated yet. Production SLO/workload/conflict rules remain owner decisions.

## Immutable evidence

- `raw/projects/penpot-ai/2026-10-14-reconnect-profile-report.json`: complete raw spans/marks/GC and
  samples, copied byte-for-byte from
  `/var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-reconnect-UILL65/report.json`.
  SHA-256 `aaa44a41a252a5037196180569161dab33c0c82272bab380c64d8491be86bbef`.
- `raw/projects/penpot-ai/2026-10-14-reconnect-workload-report.json`: ordinary full report,
  `/var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-workload-llkDja/report.json`.
  SHA-256 `af2831acc2b5f22c2fe1242a756f1f1fd63ff7f1a9c64b00abf1120913c44e55`.

Old raw evidence untouched. Concurrent wiki commit `6708aa5` (photo-performance research) preserved;
its product-priority questions are separate from this requested reconnect measurement.
