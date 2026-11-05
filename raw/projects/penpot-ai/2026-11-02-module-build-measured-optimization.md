# module.build — measured optimization evidence, 2026-11-02

## Request and implementation identity

User: «- Напрями оптимізації: GPU/великі фото, React-підписки, серверні черги та масштабування — потребують вимірювань; готових виправлень для них немає. - давй це».
Latest instruction: «роби все». Existing constraint: «на тій самій гілці».
The earlier migration explanation was answered; this work implements and measures
optimization paths, not a live deployment or legacy asset grants.

Checkout: /Users/bogdanmatviiv/module.build-next-audit-fixes
Branch: fix/audit-access-and-data
Base: 5a10a12
Local implementation: a17d75b109108915f9ab491e8156e042e39de7f5
Product tree clean after commit. Original module.build-next and legacy module.build
were not changed. No push/PR/deployment/live DB operation or live media adoption.
Wiki branch remains ingest/module-build-audit-2026-11-02.

## Captured implementation report

# Measured editor and server optimization — 2026-11-02

Continuation of [audit remediation](audit-remediation.md), based on `5a10a12`, on
`fix/audit-access-and-data`. Runtime changes and executable probes cover all four
requested areas: large raster work, React invalidation, server queues and capacity
measurement. This is not a complete viewport-LOD/VRAM policy or multi-server rewrite.

## Implemented behavior

### Raster loading and GPU upload

The six shared network slots remain. Native raster decode/upload has a separate,
single lane per renderer, retained across page generations because a native decode
cannot be physically aborted. Cancelled queued jobs skip decoding; late bitmaps
close without uploading. A task boundary between uploads lets input/paint proceed.
Visible image uses are admitted before offscreen uses within a batch; a shared
image used visibly gets that priority. All images still load at original resolution,
including offscreen images required by pan/export/asset-settled consumers. This is
initial ordering, not continuous reprioritization of already queued requests.

`npm run bench:editor-resources` uses actual Chromium decoding and WebGL uploads:
six generated PNGs at each of 1024, 2048 and 4096 pixels per side, DPR 1. It checks
original dimensions and sampled RGBA pixels. `-- --check` asserts correctness and
work counts, never a machine-dependent frame-time threshold. `-- --check --gpu`
requests ANGLE Metal; recorded renderer identifies Apple M2 Max in this run.

Before: six concurrent native decoders. After: one, including overlapping calls and
page replacement. The 4096 fixture still has 384 MiB of logical RGBA texture data;
this change does **not** reduce retained GPU texture size. Native heap/driver memory
was not measured. Initial SwiftShader samples observed max frame gaps of 116.6 ms
before and 33.4/16.8 ms after, but these are individual synthetic runs, not an FPS
claim. Later final samples and the Metal result are preserved in the wiki raw data.
The samples include upload/readback validation, not only production render work.

The pinned WASM glue exposes `_evict_images_to_budget`. Merely exposing this symbol
is insufficient for automatic interactive eviction: current-scene pinning, reload
on pan, full-resolution export and tile invalidation need a tested shared contract.
No automatic downsampling, texture eviction or guessed VRAM quota is enabled here.

### Scoped React invalidation

`document-versions.ts` keeps one observer and animation-frame flush per document.
Scopes are `all`, `pages` and `page:<id>`. Cheap metadata remembers the old page/type
so moves, removals, node replacement and page type changes notify the old and new
owners. Colour-profile changes reach rendering scopes. Last unsubscribe cancels
scheduled work; reattachment invalidates snapshots after detached edits.

Workspace page-list memoization uses the page scope. ScrollBars bounds use only the
active page. The broad Workspace subscription remains necessary for its existing
layers/selection consumers; this is not a claim that the entire editor stops
rendering on hidden-page edits. In an actual React probe over 10,000 nodes, 30
hidden-page edits notify/render the broad consumer 30 times, but active-page and
page-list consumers zero times (both were 30 with the previous hook).

### Save coalescing and queue diagnostics

A pending save for the same file/Y.Doc captures the latest state at execution and
shares its promise with other callers. A running save can be shared only while its
captured revision remains current. Reopened document instances preserve per-file
ordering. Failed jobs are removed before immediate retry, and every joined caller
observes the failure. Receipts cannot be reused across file or document ownership.

`node scripts/bench-save-queue.ts 5a10a12` compares held-storage workloads against
that historical implementation: 1000 pending callers create 1000 distinct pending
promises before, one after; both perform two stores and return the correct two
revisions. This reduces redundant scheduling; it does not claim fewer database
writes than the existing unchanged-state receipt cache already provided.

`server.queueMetrics()` reports mutation/persistence active/queued counts, peak,
completed/coalesced jobs and aggregate/max waits and run times. Counters retain no
IDs, secrets or sample arrays. They are internal diagnostics, not a new public HTTP
endpoint. Mutation failures are counted where `run` owns the task; raw lease
release cannot infer every downstream error. Auth rechecks after waiting remain.
Mutation admission is still unbounded; no edits are dropped to satisfy a guessed
queue quota. Save coalescing bounds redundant pending jobs for the same document,
not arbitrary distinct instances or all incoming network buffers.

## Capacity evidence

`npm run bench:capacity` owns disposable PostgreSQL, actual HTTP/session admission,
production collaboration/storage, synthetic 1000-node files and separate client
processes (up to ten processes, ten sessions each). One authenticated account opens
10/25/50/100 sessions against one hot file or ten spread files. Each performs 20
edit/save/convergence rounds. Every final edit is checked in the actual stored
snapshot. The normal access gate skips these eight optional workload cases.

One complete local run (Node 22.22.3, macOS ARM64, PostgreSQL 17.6):

| Sessions | Files | Save receipt median / max ms | Joined save callers |
|---:|---:|---:|---:|
| 10 | 1 | 53 / 74 | 141 |
| 10 | 10 | 81 / 155 | 0 |
| 25 | 1 | 81 / 281 | 389 |
| 25 | 10 | 162 / 271 | 62 |
| 50 | 1 | 175 / 493 | 779 |
| 50 | 10 | 241 / 459 | 422 |
| 100 | 1 | 375 / 1141 | 1549 |
| 100 | 10 | 427 / 794 | 1208 |

Eight cases passed. Reports include source/fixture hashes, CPU, event-loop delay,
server-process RSS baseline/peak and before/after cumulative queue counters.
Server RSS includes the access-test host and its auxiliary fixtures. Samples run
sequentially in that host, so maxima and retained memory can include previous work.
Receipt timings include loopback, guards, storage and client polling/processing.
These are not 100 distinct users, steady-state production throughput or p95/p99 SLOs.
No WAN, photo scenes, AI bursts, imports, host failures or horizontal ownership are
simulated. The supported design still has one collaboration process; adding replicas
requires ownership/fencing/shared-storage and failover tests, not only a load balancer.

## Regression evidence and usage

2026-11-02: 1102 main tests, 92 access-PG, 5 persistence-PG, 8 production smoke,
5 browser tests and 3 targeted full-stack scenarios passed. The eight optional
capacity cases passed separately. Lint/typecheck/build/architecture/docs passed;
376 modules, 1575 local edges, zero exceptions, 44 registered features.
No frozen fixtures, visual baselines or existing acceptance assertions were weakened.
The new native, subscription, save, ownership and priority regressions had observed
failures/probes before fixes. An immediate catch-and-retry test also caught and
fixed a transient coalescing regression before completion.

No migration is added by this optimization. Prior migration 0021 and reviewed legacy
media adoption remain required for deployment of the accumulated branch. No push,
PR, production test, live grant or deployment occurred. Full raw evidence and the
local implementation commit are recorded in the personal project wiki.

## Exact synthetic browser records

The baseline is original runtime 5a10a12 with only the new probe/test files present.
Subsequent records ran while the implementation was uncommitted on that base;
source hashes and the final implementation commit distinguish them. Baseline and
initial after runs predate visible-image priority; final runs assert visible i5
uploads first while all six textures retain their original sizes.

### before

```json
{
  "revision": "5a10a1244d2b12e6f2cf7ab790431a7d6b47d9a3",
  "result": {
    "browser": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/153.0.8010.12 Safari/537.36",
    "dpr": 1,
    "renderer": "SwiftShader",
    "hiddenEdits": {
      "all": 30,
      "page": 30,
      "pages": 30
    },
    "samples": [
      {
        "side": 1024,
        "images": 6,
        "compressedBytes": 148152,
        "textureBytes": 25165824,
        "peakDecoding": 6,
        "elapsedMs": 21.600000008940697,
        "maxFrameMs": 16.799999999999955,
        "pixels": "verified"
      },
      {
        "side": 2048,
        "images": 6,
        "compressedBytes": 532392,
        "textureBytes": 100663296,
        "peakDecoding": 6,
        "elapsedMs": 95.3999999910593,
        "maxFrameMs": 16.700000000000045,
        "pixels": "verified"
      },
      {
        "side": 4096,
        "images": 6,
        "compressedBytes": 1993770,
        "textureBytes": 402653184,
        "peakDecoding": 6,
        "elapsedMs": 342.1000000089407,
        "maxFrameMs": 116.59999999999991,
        "pixels": "verified"
      }
    ],
    "limits": "Generated solid PNGs, six textures; no photo corpus, WASM scene, native memory measurement or FPS/SLO claim"
  }
}
```

### initial after

```json
{
  "revision": "5a10a1244d2b12e6f2cf7ab790431a7d6b47d9a3",
  "result": {
    "browser": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/153.0.8010.12 Safari/537.36",
    "dpr": 1,
    "renderer": "SwiftShader",
    "hiddenEdits": {
      "all": 30,
      "page": 0,
      "pages": 0
    },
    "samples": [
      {
        "side": 1024,
        "images": 6,
        "compressedBytes": 148152,
        "textureBytes": 25165824,
        "peakDecoding": 1,
        "elapsedMs": 41,
        "maxFrameMs": 16.700000000000045,
        "pixels": "verified"
      },
      {
        "side": 2048,
        "images": 6,
        "compressedBytes": 532392,
        "textureBytes": 100663296,
        "peakDecoding": 1,
        "elapsedMs": 76.30000001192093,
        "maxFrameMs": 16.700000000000045,
        "pixels": "verified"
      },
      {
        "side": 4096,
        "images": 6,
        "compressedBytes": 1993770,
        "textureBytes": 402653184,
        "peakDecoding": 1,
        "elapsedMs": 319.09999999403954,
        "maxFrameMs": 33.40000000000009,
        "pixels": "verified"
      }
    ],
    "limits": "Generated solid PNGs, six textures; no photo corpus, WASM scene, native memory measurement or FPS/SLO claim"
  }
}
```

### second after

```json
{
  "revision": "5a10a1244d2b12e6f2cf7ab790431a7d6b47d9a3",
  "result": {
    "browser": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/153.0.8010.12 Safari/537.36",
    "dpr": 1,
    "renderer": "SwiftShader",
    "hiddenEdits": {
      "all": 30,
      "page": 0,
      "pages": 0
    },
    "samples": [
      {
        "side": 1024,
        "images": 6,
        "compressedBytes": 148152,
        "textureBytes": 25165824,
        "peakDecoding": 1,
        "elapsedMs": 21.599999994039536,
        "maxFrameMs": 16.600000000000136,
        "pixels": "verified"
      },
      {
        "side": 2048,
        "images": 6,
        "compressedBytes": 532392,
        "textureBytes": 100663296,
        "peakDecoding": 1,
        "elapsedMs": 64.59999999403954,
        "maxFrameMs": 16.700000000000045,
        "pixels": "verified"
      },
      {
        "side": 4096,
        "images": 6,
        "compressedBytes": 1993770,
        "textureBytes": 402653184,
        "peakDecoding": 1,
        "elapsedMs": 248.59999999403954,
        "maxFrameMs": 16.799999999999955,
        "pixels": "verified"
      }
    ],
    "limits": "Generated solid PNGs, six textures; no photo corpus, WASM scene, native memory measurement or FPS/SLO claim"
  }
}
```

### final SwiftShader

```json
{
  "sourcesSha256": "cd26451d5e8700661e27a692f3b0b7da139bb31b9d9f530dd0bcc4e2ea092495",
  "dirty": true,
  "revision": "5a10a1244d2b12e6f2cf7ab790431a7d6b47d9a3",
  "result": {
    "browser": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/153.0.8010.12 Safari/537.36",
    "dpr": 1,
    "gpuRenderer": "ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (LLVM 10.0.0) (0x0000C0DE)), SwiftShader driver)",
    "hiddenEdits": {
      "all": 30,
      "page": 0,
      "pages": 0
    },
    "samples": [
      {
        "side": 1024,
        "images": 6,
        "compressedBytes": 148152,
        "textureBytes": 25165824,
        "firstUpload": "i5",
        "peakDecoding": 1,
        "elapsedMs": 22.5,
        "maxFrameMs": 16.700000000000045,
        "pixels": "verified"
      },
      {
        "side": 2048,
        "images": 6,
        "compressedBytes": 532392,
        "textureBytes": 100663296,
        "firstUpload": "i5",
        "peakDecoding": 1,
        "elapsedMs": 91.79999999701977,
        "maxFrameMs": 16.700000000000045,
        "pixels": "verified"
      },
      {
        "side": 4096,
        "images": 6,
        "compressedBytes": 1993770,
        "textureBytes": 402653184,
        "firstUpload": "i5",
        "peakDecoding": 1,
        "elapsedMs": 319.20000000298023,
        "maxFrameMs": 33.40000000000009,
        "pixels": "verified"
      }
    ],
    "limits": "Generated solid PNGs, six textures; no photo corpus, WASM scene, native memory measurement or FPS/SLO claim"
  }
}
```

### final Metal

```json
{
  "sourcesSha256": "cd26451d5e8700661e27a692f3b0b7da139bb31b9d9f530dd0bcc4e2ea092495",
  "dirty": true,
  "revision": "5a10a1244d2b12e6f2cf7ab790431a7d6b47d9a3",
  "result": {
    "browser": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/153.0.8010.12 Safari/537.36",
    "dpr": 1,
    "gpuRenderer": "ANGLE (Apple, ANGLE Metal Renderer: Apple M2 Max, Unspecified Version)",
    "hiddenEdits": {
      "all": 30,
      "page": 0,
      "pages": 0
    },
    "samples": [
      {
        "side": 1024,
        "images": 6,
        "compressedBytes": 148152,
        "textureBytes": 25165824,
        "firstUpload": "i5",
        "peakDecoding": 1,
        "elapsedMs": 31.30000001192093,
        "maxFrameMs": 16.59999999999991,
        "pixels": "verified"
      },
      {
        "side": 2048,
        "images": 6,
        "compressedBytes": 532392,
        "textureBytes": 100663296,
        "firstUpload": "i5",
        "peakDecoding": 1,
        "elapsedMs": 78,
        "maxFrameMs": 16.700000000000045,
        "pixels": "verified"
      },
      {
        "side": 4096,
        "images": 6,
        "compressedBytes": 1993770,
        "textureBytes": 402653184,
        "firstUpload": "i5",
        "peakDecoding": 1,
        "elapsedMs": 326.09999999403954,
        "maxFrameMs": 33.29999999999973,
        "pixels": "verified"
      }
    ],
    "limits": "Generated solid PNGs, six textures; no photo corpus, WASM scene, native memory measurement or FPS/SLO claim"
  }
}
```

## Exact save queue comparison

```json
{
  "baselineRef": "5a10a12",
  "node": "v22.22.3",
  "currentSha256": "e5263e054a3f1675628285fa7449811eba72d7ddb169ca6bed195fd30fc51b84",
  "before": {
    "callers": 1000,
    "pendingPromises": 1000,
    "stores": 2,
    "enqueueMs": 0.23141599999996743,
    "correctness": "two revisions, every waiter acknowledged"
  },
  "after": {
    "callers": 1000,
    "pendingPromises": 1,
    "stores": 2,
    "enqueueMs": 0.21704199999999219,
    "metrics": {
      "active": 0,
      "queued": 0,
      "peakQueued": 1,
      "started": 2,
      "completed": 2,
      "failed": 0,
      "coalesced": 999,
      "totalWaitMs": 0.3935840000000326,
      "maxWaitMs": 0.316709000000003,
      "totalRunMs": 0.48320799999999053,
      "maxRunMs": 0.4131669999999872
    },
    "correctness": "two revisions, every waiter acknowledged"
  }
}
```

## Exact owned-PostgreSQL capacity records

Final 20-round run; eight cases, one account and 10/25/50/100 concurrent sessions,
one or ten files, up to ten child client processes. No authentication tokens or
synthetic email links are copied from runner output. Source hash covers the four
server queue/collaboration modules; fixture hash covers the synthetic document.
Server process also hosts the access-test infrastructure, separate from clients.

```json
[
  {
    "sourcesSha256": "afc78763e3c1eb4282d57dd06be9b400e01be492d56e69e0301513c2e151cfa9",
    "fixtureSha256": "8bb123fb670cfd8f189d381c6e8bca3984d372c77a9f369fdc06409c204a7f5a",
    "node": "v22.22.3",
    "platform": "darwin",
    "arch": "arm64",
    "serverProcessCpuUs": {
      "user": 1157353,
      "system": 105414
    },
    "sessions": 10,
    "accounts": 1,
    "files": 1,
    "clientProcesses": 1,
    "nodesPerFile": 1000,
    "rounds": 20,
    "baselineServerProcessRss": 265306112,
    "elapsedMs": 1775.7040000000002,
    "openMaxMs": 236.38129099999998,
    "receiptMs": {
      "count": 200,
      "min": 27.289749999999913,
      "median": 53.39633299999997,
      "max": 73.77941700000002
    },
    "eventLoopMaxMs": 38.371327,
    "peakServerProcessRss": 349437952,
    "queuesBefore": {
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 0,
        "started": 0,
        "completed": 0,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 0,
        "maxWaitMs": 0,
        "totalRunMs": 0,
        "maxRunMs": 0
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 0,
        "started": 0,
        "completed": 0,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 0,
        "maxWaitMs": 0,
        "totalRunMs": 0,
        "maxRunMs": 0
      }
    },
    "queuesAfter": {
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 9,
        "started": 220,
        "completed": 220,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 4218.874628999998,
        "maxWaitMs": 58.716459000000214,
        "totalRunMs": 947.4986179999964,
        "maxRunMs": 28.52866700000004
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 1,
        "started": 60,
        "completed": 60,
        "failed": 0,
        "coalesced": 141,
        "totalWaitMs": 434.95662399999947,
        "maxWaitMs": 25.145125000000007,
        "totalRunMs": 1078.792379000001,
        "maxRunMs": 41.93687499999987
      }
    },
    "correctness": "stored final edits verified",
    "limits": "loopback synthetic rectangles, one account; no WAN/renderer/AI bursts or production SLO"
  },
  {
    "sourcesSha256": "afc78763e3c1eb4282d57dd06be9b400e01be492d56e69e0301513c2e151cfa9",
    "fixtureSha256": "8bb123fb670cfd8f189d381c6e8bca3984d372c77a9f369fdc06409c204a7f5a",
    "node": "v22.22.3",
    "platform": "darwin",
    "arch": "arm64",
    "serverProcessCpuUs": {
      "user": 1732575,
      "system": 201325
    },
    "sessions": 10,
    "accounts": 1,
    "files": 10,
    "clientProcesses": 1,
    "nodesPerFile": 1000,
    "rounds": 20,
    "baselineServerProcessRss": 352321536,
    "elapsedMs": 2463.9209170000004,
    "openMaxMs": 404.068625,
    "receiptMs": {
      "count": 200,
      "min": 74.25612499999988,
      "median": 81.489417,
      "max": 154.780417
    },
    "eventLoopMaxMs": 162.136063,
    "peakServerProcessRss": 533807104,
    "queuesBefore": {
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 9,
        "started": 220,
        "completed": 220,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 4218.874628999998,
        "maxWaitMs": 58.716459000000214,
        "totalRunMs": 947.4986179999964,
        "maxRunMs": 28.52866700000004
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 1,
        "started": 60,
        "completed": 60,
        "failed": 0,
        "coalesced": 141,
        "totalWaitMs": 434.95662399999947,
        "maxWaitMs": 25.145125000000007,
        "totalRunMs": 1078.792379000001,
        "maxRunMs": 41.93687499999987
      }
    },
    "queuesAfter": {
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 9,
        "started": 440,
        "completed": 440,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 4219.740169999993,
        "maxWaitMs": 58.716459000000214,
        "totalRunMs": 3032.4138259999986,
        "maxRunMs": 169.97249999999985
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 1,
        "started": 270,
        "completed": 270,
        "failed": 0,
        "coalesced": 141,
        "totalWaitMs": 435.3694549999973,
        "maxWaitMs": 25.145125000000007,
        "totalRunMs": 13972.344676999997,
        "maxRunMs": 118.82549999999992
      }
    },
    "correctness": "stored final edits verified",
    "limits": "loopback synthetic rectangles, one account; no WAN/renderer/AI bursts or production SLO"
  },
  {
    "sourcesSha256": "afc78763e3c1eb4282d57dd06be9b400e01be492d56e69e0301513c2e151cfa9",
    "fixtureSha256": "8bb123fb670cfd8f189d381c6e8bca3984d372c77a9f369fdc06409c204a7f5a",
    "node": "v22.22.3",
    "platform": "darwin",
    "arch": "arm64",
    "serverProcessCpuUs": {
      "user": 1386566,
      "system": 214384
    },
    "sessions": 25,
    "accounts": 1,
    "files": 1,
    "clientProcesses": 3,
    "nodesPerFile": 1000,
    "rounds": 20,
    "baselineServerProcessRss": 533692416,
    "elapsedMs": 2790.315041,
    "openMaxMs": 273.12250000000006,
    "receiptMs": {
      "count": 500,
      "min": 30.186458000000016,
      "median": 81.01766599999974,
      "max": 280.86670799999996
    },
    "eventLoopMaxMs": 16.515071,
    "peakServerProcessRss": 544997376,
    "queuesBefore": {
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 9,
        "started": 440,
        "completed": 440,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 4219.740169999993,
        "maxWaitMs": 58.716459000000214,
        "totalRunMs": 3032.4138259999986,
        "maxRunMs": 169.97249999999985
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 1,
        "started": 270,
        "completed": 270,
        "failed": 0,
        "coalesced": 141,
        "totalWaitMs": 435.3694549999973,
        "maxWaitMs": 25.145125000000007,
        "totalRunMs": 13972.344676999997,
        "maxRunMs": 118.82549999999992
      }
    },
    "queuesAfter": {
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 24,
        "started": 990,
        "completed": 990,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 30922.96188500002,
        "maxWaitMs": 204.7132499999998,
        "totalRunMs": 5540.854488999979,
        "maxRunMs": 169.97249999999985
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 1,
        "started": 382,
        "completed": 382,
        "failed": 0,
        "coalesced": 530,
        "totalWaitMs": 1797.3674960000044,
        "maxWaitMs": 31.17541600000004,
        "totalRunMs": 16238.957715999986,
        "maxRunMs": 118.82549999999992
      }
    },
    "correctness": "stored final edits verified",
    "limits": "loopback synthetic rectangles, one account; no WAN/renderer/AI bursts or production SLO"
  },
  {
    "sourcesSha256": "afc78763e3c1eb4282d57dd06be9b400e01be492d56e69e0301513c2e151cfa9",
    "fixtureSha256": "8bb123fb670cfd8f189d381c6e8bca3984d372c77a9f369fdc06409c204a7f5a",
    "node": "v22.22.3",
    "platform": "darwin",
    "arch": "arm64",
    "serverProcessCpuUs": {
      "user": 3148384,
      "system": 399387
    },
    "sessions": 25,
    "accounts": 1,
    "files": 10,
    "clientProcesses": 3,
    "nodesPerFile": 1000,
    "rounds": 20,
    "baselineServerProcessRss": 529498112,
    "elapsedMs": 4514.389708999999,
    "openMaxMs": 377.31337499999995,
    "receiptMs": {
      "count": 500,
      "min": 89.6827089999997,
      "median": 161.54262499999993,
      "max": 271.4555839999998
    },
    "eventLoopMaxMs": 46.432255,
    "peakServerProcessRss": 610336768,
    "queuesBefore": {
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 24,
        "started": 990,
        "completed": 990,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 30922.96188500002,
        "maxWaitMs": 204.7132499999998,
        "totalRunMs": 5540.854488999979,
        "maxRunMs": 169.97249999999985
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 1,
        "started": 382,
        "completed": 382,
        "failed": 0,
        "coalesced": 530,
        "totalWaitMs": 1797.3674960000044,
        "maxWaitMs": 31.17541600000004,
        "totalRunMs": 16238.957715999986,
        "maxRunMs": 118.82549999999992
      }
    },
    "queuesAfter": {
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 24,
        "started": 1540,
        "completed": 1540,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 34466.99659700029,
        "maxWaitMs": 232.2752079999991,
        "totalRunMs": 20637.995640999958,
        "maxRunMs": 169.97249999999985
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 9,
        "started": 830,
        "completed": 830,
        "failed": 0,
        "coalesced": 592,
        "totalWaitMs": 8255.680787000003,
        "maxWaitMs": 101.0191249999989,
        "totalRunMs": 50425.111300000004,
        "maxRunMs": 159.3612090000006
      }
    },
    "correctness": "stored final edits verified",
    "limits": "loopback synthetic rectangles, one account; no WAN/renderer/AI bursts or production SLO"
  },
  {
    "sourcesSha256": "afc78763e3c1eb4282d57dd06be9b400e01be492d56e69e0301513c2e151cfa9",
    "fixtureSha256": "8bb123fb670cfd8f189d381c6e8bca3984d372c77a9f369fdc06409c204a7f5a",
    "node": "v22.22.3",
    "platform": "darwin",
    "arch": "arm64",
    "serverProcessCpuUs": {
      "user": 3015652,
      "system": 531499
    },
    "sessions": 50,
    "accounts": 1,
    "files": 1,
    "clientProcesses": 5,
    "nodesPerFile": 1000,
    "rounds": 20,
    "baselineServerProcessRss": 492601344,
    "elapsedMs": 6048.775207999999,
    "openMaxMs": 650.668458,
    "receiptMs": {
      "count": 1000,
      "min": 36.276666000000205,
      "median": 175.23129199999994,
      "max": 492.97408399999995
    },
    "eventLoopMaxMs": 26.820607,
    "peakServerProcessRss": 633438208,
    "queuesBefore": {
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 24,
        "started": 1540,
        "completed": 1540,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 34466.99659700029,
        "maxWaitMs": 232.2752079999991,
        "totalRunMs": 20637.995640999958,
        "maxRunMs": 169.97249999999985
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 9,
        "started": 830,
        "completed": 830,
        "failed": 0,
        "coalesced": 592,
        "totalWaitMs": 8255.680787000003,
        "maxWaitMs": 101.0191249999989,
        "totalRunMs": 50425.111300000004,
        "maxRunMs": 159.3612090000006
      }
    },
    "queuesAfter": {
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 49,
        "started": 2640,
        "completed": 2640,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 183553.45353300028,
        "maxWaitMs": 561.3887919999997,
        "totalRunMs": 26382.57244000002,
        "maxRunMs": 169.97249999999985
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 9,
        "started": 1052,
        "completed": 1052,
        "failed": 0,
        "coalesced": 1371,
        "totalWaitMs": 11509.481536000034,
        "maxWaitMs": 101.0191249999989,
        "totalRunMs": 55461.041801000014,
        "maxRunMs": 159.3612090000006
      }
    },
    "correctness": "stored final edits verified",
    "limits": "loopback synthetic rectangles, one account; no WAN/renderer/AI bursts or production SLO"
  },
  {
    "sourcesSha256": "afc78763e3c1eb4282d57dd06be9b400e01be492d56e69e0301513c2e151cfa9",
    "fixtureSha256": "8bb123fb670cfd8f189d381c6e8bca3984d372c77a9f369fdc06409c204a7f5a",
    "node": "v22.22.3",
    "platform": "darwin",
    "arch": "arm64",
    "serverProcessCpuUs": {
      "user": 4596993,
      "system": 589977
    },
    "sessions": 50,
    "accounts": 1,
    "files": 10,
    "clientProcesses": 5,
    "nodesPerFile": 1000,
    "rounds": 20,
    "baselineServerProcessRss": 475463680,
    "elapsedMs": 6611.600125000001,
    "openMaxMs": 542.862292,
    "receiptMs": {
      "count": 1000,
      "min": 144.68083300000035,
      "median": 241.36983399999997,
      "max": 458.83462499999996
    },
    "eventLoopMaxMs": 115.736575,
    "peakServerProcessRss": 644513792,
    "queuesBefore": {
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 49,
        "started": 2640,
        "completed": 2640,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 183553.45353300028,
        "maxWaitMs": 561.3887919999997,
        "totalRunMs": 26382.57244000002,
        "maxRunMs": 169.97249999999985
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 9,
        "started": 1052,
        "completed": 1052,
        "failed": 0,
        "coalesced": 1371,
        "totalWaitMs": 11509.481536000034,
        "maxWaitMs": 101.0191249999989,
        "totalRunMs": 55461.041801000014,
        "maxRunMs": 159.3612090000006
      }
    },
    "queuesAfter": {
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 49,
        "started": 3740,
        "completed": 3740,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 207687.72450200006,
        "maxWaitMs": 561.3887919999997,
        "totalRunMs": 70090.94877699991,
        "maxRunMs": 182.64112500000192
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 10,
        "started": 1640,
        "completed": 1640,
        "failed": 0,
        "coalesced": 1793,
        "totalWaitMs": 29149.644070000104,
        "maxWaitMs": 123.88904200000252,
        "totalRunMs": 111787.41580499963,
        "maxRunMs": 177.953042000001
      }
    },
    "correctness": "stored final edits verified",
    "limits": "loopback synthetic rectangles, one account; no WAN/renderer/AI bursts or production SLO"
  },
  {
    "sourcesSha256": "afc78763e3c1eb4282d57dd06be9b400e01be492d56e69e0301513c2e151cfa9",
    "fixtureSha256": "8bb123fb670cfd8f189d381c6e8bca3984d372c77a9f369fdc06409c204a7f5a",
    "node": "v22.22.3",
    "platform": "darwin",
    "arch": "arm64",
    "serverProcessCpuUs": {
      "user": 6514364,
      "system": 1484542
    },
    "sessions": 100,
    "accounts": 1,
    "files": 1,
    "clientProcesses": 10,
    "nodesPerFile": 1000,
    "rounds": 20,
    "baselineServerProcessRss": 583696384,
    "elapsedMs": 14742.944625,
    "openMaxMs": 1051.2235,
    "receiptMs": {
      "count": 2000,
      "min": 36.559416000000056,
      "median": 374.84970800000156,
      "max": 1140.548875
    },
    "eventLoopMaxMs": 23.855103,
    "peakServerProcessRss": 659456000,
    "queuesBefore": {
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 49,
        "started": 3740,
        "completed": 3740,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 207687.72450200006,
        "maxWaitMs": 561.3887919999997,
        "totalRunMs": 70090.94877699991,
        "maxRunMs": 182.64112500000192
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 10,
        "started": 1640,
        "completed": 1640,
        "failed": 0,
        "coalesced": 1793,
        "totalWaitMs": 29149.644070000104,
        "maxWaitMs": 123.88904200000252,
        "totalRunMs": 111787.41580499963,
        "maxRunMs": 177.953042000001
      }
    },
    "queuesAfter": {
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 99,
        "started": 5940,
        "completed": 5940,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 953838.0380100006,
        "maxWaitMs": 818.5725420000017,
        "totalRunMs": 84417.40754800037,
        "maxRunMs": 182.64112500000192
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 10,
        "started": 2093,
        "completed": 2093,
        "failed": 0,
        "coalesced": 3342,
        "totalWaitMs": 37640.14906100025,
        "maxWaitMs": 123.88904200000252,
        "totalRunMs": 124738.21806999962,
        "maxRunMs": 177.953042000001
      }
    },
    "correctness": "stored final edits verified",
    "limits": "loopback synthetic rectangles, one account; no WAN/renderer/AI bursts or production SLO"
  },
  {
    "sourcesSha256": "afc78763e3c1eb4282d57dd06be9b400e01be492d56e69e0301513c2e151cfa9",
    "fixtureSha256": "8bb123fb670cfd8f189d381c6e8bca3984d372c77a9f369fdc06409c204a7f5a",
    "node": "v22.22.3",
    "platform": "darwin",
    "arch": "arm64",
    "serverProcessCpuUs": {
      "user": 7509881,
      "system": 1004348
    },
    "sessions": 100,
    "accounts": 1,
    "files": 10,
    "clientProcesses": 10,
    "nodesPerFile": 1000,
    "rounds": 20,
    "baselineServerProcessRss": 555057152,
    "elapsedMs": 11811.738707999997,
    "openMaxMs": 990.868334,
    "receiptMs": {
      "count": 2000,
      "min": 202.3207080000002,
      "median": 426.56574999999975,
      "max": 794.0148330000002
    },
    "eventLoopMaxMs": 96.337919,
    "peakServerProcessRss": 677953536,
    "queuesBefore": {
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 99,
        "started": 5940,
        "completed": 5940,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 953838.0380100006,
        "maxWaitMs": 818.5725420000017,
        "totalRunMs": 84417.40754800037,
        "maxRunMs": 182.64112500000192
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 10,
        "started": 2093,
        "completed": 2093,
        "failed": 0,
        "coalesced": 3342,
        "totalWaitMs": 37640.14906100025,
        "maxWaitMs": 123.88904200000252,
        "totalRunMs": 124738.21806999962,
        "maxRunMs": 177.953042000001
      }
    },
    "queuesAfter": {
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 99,
        "started": 8140,
        "completed": 8140,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 1217981.8380490008,
        "maxWaitMs": 818.5725420000017,
        "totalRunMs": 193216.42300100008,
        "maxRunMs": 238.97008300000016
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 10,
        "started": 2905,
        "completed": 2905,
        "failed": 0,
        "coalesced": 4550,
        "totalWaitMs": 98707.25280700019,
        "maxWaitMs": 267.9073750000025,
        "totalRunMs": 228942.06844099925,
        "maxRunMs": 278.1733749999985
      }
    },
    "correctness": "stored final edits verified",
    "limits": "loopback synthetic rectangles, one account; no WAN/renderer/AI bursts or production SLO"
  }
]
```
## Verification summaries

- main suite: Test Files  169 passed (169); Tests  1102 passed (1102)
- access PostgreSQL: Test Files  1 passed (1); Tests  92 passed | 8 skipped (100)
- persistence PostgreSQL: Test Files  1 passed (1); Tests  5 passed (5)
- production smoke: 8 passed (3.0s)
- browser regressions: Test Files  5 passed (5); Tests  5 passed (5)
- targeted full stack: 3 passed (36.3s)
- optional capacity: Test Files  1 passed (1); Tests  8 passed | 92 skipped (100)

Lint/typecheck/build/architecture/docs passed. Architecture has 376 modules,
1575 local edges, zero exceptions and 44 features. No migration changed, so this
turn did not repeat migration/backup gates from the preceding audit remediation.
No visual baselines or frozen schema/application fixtures were changed.

## Failures and fixes retained in regression evidence

- Baseline browser probe: 30 hidden edits rendered broad/page/pages consumers
  30/30/30 times and admitted six native decoders. Scoped hook/lane: 30/0/0 and one.
- Before queue fix, unchanged in-flight calls had distinct promises, 1000 waiting
  calls created 1000 queue promises, and one Y.Doc saved to two filenames reused
  the first file's receipt without the second store. New owner-bound cache fixes it.
- An A/B/A document-owner schedule on one filename also reused the first owner's
  old receipt. Ownership tokens invalidate it, preserving all three stores.
- Coalescing initially allowed immediate catch-and-retry to rejoin the failed job.
  The new failing PERF-SAVE test drove removal before promise rejection delivery.
- Visible-priority regression initially requested p0 before visible p11; now p11
  is first and all twelve images load.
- A first probe setup imported root Vite with the app's React plugin and failed
  with Missing field moduleType. The harness now resolves the app's own Vite and
  uses a clean temporary cache, with local environment files disabled.
- Lint caught expression-valued Promise executors, and typecheck caught a missing
  resetAssets import in a new test; corrected without suppressions or test weakening.

Transient logs: /tmp/mb-opt-red.log, /tmp/mb-opt-reopened-red.log,
/tmp/mb-opt-immediate-retry-red.log, /tmp/mb-opt-priority-red.log.
Persistent regression sources and reproducible harnesses are in the implementation
commit. The queue baseline loader uses git show on a validated local commit hash.

## Not implemented / not established

No viewport-dependent resolution selection, automatic GPU eviction, VRAM quota,
whole-Workspace selective rendering, mutation-queue admission quota, horizontal
server ownership or production deployment was added. The adapter keeps originals
and all resource-settled/export consumers. The cache's full/thumbnail flag is not
by itself zoom-dependent LOD; local cached Rust source prefers full images first.
Pinned WASM glue contains the eviction symbol, but interactive pin/reload and
export quality contracts still need implementation and verification.

Current results do not establish a photo-heavy real-document FPS target, native
heap footprint, capacity for 100 distinct users, sustained WAN/AI/import behavior,
multi-host failover or approved SLOs. Optional workload timings are measurements,
not pass/fail thresholds. All eight profiles verified stored correctness.

## Changed files

architecture/catalog.ts
architecture/features/performance-paths.ts
docs/architecture/README.md
docs/architecture/audit-remediation.md
docs/architecture/generated.md
docs/architecture/measured-optimization.md
package.json
packages/app/src/routes/Workspace.tsx
packages/app/src/workspace/Canvas.tsx
packages/app/src/workspace/ScrollBars.tsx
packages/app/src/workspace/assets.test.ts
packages/app/src/workspace/assets.ts
packages/app/src/workspace/document-versions.test.ts
packages/app/src/workspace/document-versions.ts
packages/app/src/workspace/useDocument.ts
packages/app/test/performance-probe.ts
packages/app/test/performance.browser.test.ts
packages/server/src/collaboration.ts
packages/server/src/document-turns.test.ts
packages/server/src/document-turns.ts
packages/server/src/persistence.test.ts
packages/server/src/persistence.ts
packages/server/src/queue-metrics.ts
packages/server/test/access.postgres.test.ts
scripts/bench-editor-resources.mjs
scripts/bench-save-queue.ts
scripts/workload/capacity-client.ts
vitest.browser.config.ts
