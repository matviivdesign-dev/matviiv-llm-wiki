# module.build architecture and performance session

Source: Bogdan's requests and local repository/tool evidence, 2026-11-02. Captured by Codex.
User: «досліджуй далі архітектуру додатку перформенс та оптимізацію», «на тій самій гілці».
Continuation of the authorized bug fixes. No external web research or production traffic.

## Repository and scope

- Worktree `/Users/bogdanmatviiv/module.build-next-audit-fixes`, same branch `fix/audit-access-and-data`.
- Baseline `b7265dc7fb5874d7bc661517762b0eb5077a7ba3`, final local commit `eacfe7a255e2ae56036081a77665a943f9b70278`.
- Original `/Users/bogdanmatviiv/module.build-next` and live legacy `/Users/bogdanmatviiv/module.build` were not edited.
- Wiki remains on `ingest/module-build-audit-2026-11-02`. No push, PR, deployment or live database operation.
- Relevant architecture features: safe-batches, release-ci, fullstack, protected-preview, workload-measurements, production-config.

## Confirmed changes

1. P2 CPU: pageTree repeatedly scanned unresolved parents. Reverse-ordered chains were quadratic.
   New indexed child adjacency and queue resolve every reachable edge once, with sorted repair candidates.
   Missing-parent-first and lowest-unresolved-ID cycle policy, insertion/sibling ordering and input immutability remain.
   Sorting still costs O(n log n); this is not a claim that every consumer or document operation is linear.
2. P2 CPU: Penpot export called whole-document childrenOf for every container despite an available canonical page index.
   It now reuses indexed children for shapes and the root frame. Semantic SHA-256 digests match all six before/after cases.
3. P2 startup payload: eager imports of Workspace and other routes caused the login to fetch 5,540,940 decoded JS bytes.
   Dashboard, Workspace, Present, VersionView, Settings, WorkspaceSettings, NewFile, AdeTab and Admin are lazy routes.
   Login/invitation/legal pages remain eager; shared Suspense uses existing translated Loading text.
   Final login: 949,577 decoded bytes, 300,355 locally gzip-compressed bytes, 9 scripts.
   Baseline: 5,540,940 decoded bytes, 1,581,058 locally gzip-compressed bytes, 10 scripts.
   Decoded reduction 82.86%; gzip reduction 81.00%. Gzip is recompression of response bodies, not measured CDN wire traffic.
   The new built-app gate requires less than 1 MiB decoded JavaScript for a fresh login; CSS/fonts/editor chunks excluded.
4. P2 behavior: existing full-stack create-file flow failed after an early click while projects were still loading.
   URL remained `/`; Dashboard.newFile returned when no destination existed. A controlled held real projects request
   reproduced that New file stayed enabled. Main create and kind controls now remain disabled during list loading or
   without a destination. The regression releases the real request and verifies successful edit/save/restart afterward.
   No response body/auth/storage handler was mocked for this gate. This is readiness behavior, not visual redesign.

## Measurements

Apple M2 Max, Node v22.22.3, macOS arm64; synthetic fixtures. Before/after model runs were sequential, with none of our
build/test jobs running alongside. Other applications on this shared Mac were not controlled.
One warmup + three timed samples for each size/case; fixture creation and SHA checks excluded from timing.
Reproduce: `node scripts/bench-model-traversal.ts` with Node 22. Copy this harness to baseline for comparison.
Benchmark metadata reports baseline HEAD + dirty tree because the test/harness and then implementation were uncommitted
at measurement time. Model runtime measured after is the code in `eacfe7a`; later Dashboard readiness changes do not affect it.

Median milliseconds:

| Nodes | Reverse chain before | After | Wide group export before | After |
|---|---:|---:|---:|---:|
| 1,000 | 20.27 | 1.45 | 58.06 | 9.64 |
| 5,000 | 591.90 | 3.21 | 1259.29 | 36.95 |
| 10,000 | 2637.17 | 7.46 | 9265.17 | 75.36 |

These isolate selected worst-case parent ordering and many containers; not typical-document speedup, renderer FPS,
photo capacity, total export ZIP latency or browser main-thread profiling. Deep recursive consumers remain.

## Collaboration diagnostic

`npm run bench:collaboration -- --profile full --repeats 1` passed all 3 cases, each fresh child + one warmup.
1k/2 clients, 10k/2, 10k/8; 10 edit rounds, artificial storage delay 10 ms, memory auth/store and loopback WS.
At 10k/8: initial sync 1500.68 ms, burst convergence 11.67 ms, restore+queued writes 228.46 ms,
reconnect 414.72 ms; sampled RSS 1,305,346,048 bytes and max event-loop delay 740.82 ms.
Server, clients, verification and fixtures share a process; these bytes and delays are NOT server-only memory/latency.
Single samples are diagnostic, not percentiles, capacity thresholds or before/after optimization comparisons.
No assets, text, renderer, WAN, HTTP auth or PostgreSQL in this workload harness. Do not infer user capacity.

## Current architecture and remaining work

- Architecture checker: 374 modules, 1,568 local edges, 0 exact exceptions, 42 features. Frozen schema/application
  fixtures unchanged. schema owns types/geometry, model owns Yjs/operations, application coordinates manual/AI edits,
  canvas owns browser/WASM adapter, React app composes them; server handles HTTP/auth/WS, document turns and PostgreSQL.
- Confirmed source cost, production impact unmeasured: `packages/server/src/preview.ts:18` always obtains currentState
  before checking projection cache. `versions.ts:46` encodes a live Y.Doc with encodeStateAsUpdateV2 or loads stored bytes.
  fileMedia has a one-second fast path for a cached hit; an unchanged entry does not refresh its at timestamp after expiry,
  so further hits still read/serialize state. Cached projections/media have a 32-entry limit, not a byte budget.
  Next experiment: count encode calls on unchanged/changed/open/closed docs under concurrent preview/media reads.
  Optimize through revision-keyed lazy materialization only with scope/revocation and change-race regression coverage;
  preserve the second share-link check after awaited storage. No server runtime change made in this slice.
- Confirmed source path, photo impact unmeasured: `packages/app/src/workspace/assets.ts:54` deduplicates and bounds image
  workers to six but selects original bytes without viewport/zoom choice; raster createImageBitmap has no resize options.
  Font jobs at :216 use Promise.all over wanted faces. Concurrency is not a GPU/resident-byte quota.
  Next: representative photo documents and fixed browser/DPR, cold/warm load, pan/zoom, frame/input latency and memory;
  then choose thumbnails/viewport prioritization/eviction from evidence. Existing import bounds do not establish canvas budget.
- `penpot-export.ts:281` still walks ancestors per shape; :479 recursively visits children. Tree construction improvement
  does not prove arbitrary-depth export robustness. Other childrenOf callers and recursive HTML/scene consumers remain.
- `model/preview.ts:57` maintains a separate raw-parent traversal; unlike pageTree, disconnected cycles are not repaired
  into the selected page. Scope-safe canonicalization needs dedicated preview tests before policy changes.
- Server remains stateful, with process-local live Y.Docs/turn coordination and PostgreSQL pool max 10
  (`packages/server/src/db/index.ts`). Ten connections is not ten users. Replicas require document ownership/routing,
  shared asset access and failover/durability tests; Redis alone is not a demonstrated scaling solution.
- Previous audit's same-team private-file media provenance issue remains open. No file-level migration, live deployment,
  SLO, sustained real-user load or WASM source-build certification was performed here.

## Test evidence

- Red first: model traversal suite 2 failed / 1 passed (quadratic reachability and repeated export child scans).
  Production login byte budget failed at 5,540,940 bytes. Later deterministic Dashboard readiness gate failed: enabled.
- Final `npm test`: 166 files, 1075 tests PASS (52.54 s). Targeted new/model audit/export run earlier: 26 tests PASS.
- `npm run test:persistence:browser`: 4 files / 4 tests PASS (77.27 s), no retries in this turn.
- `npm run build:app`, `npm run test:production`: PASS, 6 tests (2.1 s). Build still warns on vendor direct eval.
- `npm run test:fullstack -- --grep 'PERF-DASH1|MEDIA-AC5'`: 2 PASS (33.7 s), actual main.ts, owned disposable PG,
  real email confirmation/signup/session/WS/storage and guest preview refresh/revocation. Owned container+volume removed.
  Initial full-stack run was 1 failed / 1 passed due to New file readiness; fixed with stronger deterministic test,
  not a longer timeout or blind retry. This is a targeted subset, not the entire full-stack suite.
- Final lint, typecheck, arch:check, arch:docs generation/check and git diff --check: PASS.
- No access/persistence-specific PG suite rerun in this slice; their previous b7265dc evidence stays historical.
  No server access/storage implementation changes in this commit.

Temporary logs (result facts captured above; paths may expire):

- `/tmp/mb-perf-red.log` — SHA-256 `e5447e4a9ba2731f813ea199aaed174cd32e8d0858bdb2f6a1cb3ae00b5b329f`
- `/tmp/mb-boot-red.log` — SHA-256 `bc63a290f849a28f970d17636d8f5e0af44fbad01fcc98334de8d421fb2ef48b`
- `/tmp/mb-perf-dashboard-red.log` — SHA-256 `360abd6b1abaa11e4df03d1334e663ecfc336d35e077ca4e60d5bf2398c40ec3`
- `/tmp/mb-perf-unit-final.log` — SHA-256 `db120052acf202ac6e485c067d360357d52504c8bab2bb5fee4efc87d2cb017e`
- `/tmp/mb-perf-browser.log` — SHA-256 `fd5089329bc2f40a7ccbbb0af7b29b78c8388b64fcabcb100adb1179b9755d3c`
- `/tmp/mb-perf-production-final.log` — SHA-256 `c690c79f1b97199591fa69fc7d1236d968c62f6e984f37315ff9847dc7741ae1`
- `/tmp/mb-perf-fullstack-final.log` — SHA-256 `242fd2d1982de95a6bad366dc30713b6e28990ded3778292c158522e194eefaf`
- `/tmp/mb-perf-types-final.log` — SHA-256 `007bb476ca211eb4d04162214672899684a6cb09d869736ab905f4850b9e33e8`
- `/tmp/mb-perf-lint-final.log` — SHA-256 `d0f5e827b80dea5a90da8aa1464e02fc1d2e119331dfc941f7a72227165c8f9b`
- `/tmp/mb-perf-arch-final.log` — SHA-256 `d5c25a3040a029ef5d52cd3e3a4f3396d039999823ce8cfc9ece8ad486f332ab`
- `/tmp/mb-perf-docs-check-final.log` — SHA-256 `aae4f231e9c40e30542d3ed8db78750162b8da990de4f2d2e56cb9cc46c94378`

## Raw traversal before

```json
{
  "fixture": "traversal-v1",
  "node": "v22.22.3",
  "cpu": "Apple M2 Max",
  "os": "darwin",
  "revision": "b7265dc7fb5874d7bc661517762b0eb5077a7ba3",
  "dirty": true,
  "repeats": 3,
  "cases": [
    {
      "count": 1000,
      "reverseChain": {
        "ms": [
          20.26637500000001,
          20.308999999999997,
          20.173291000000006
        ],
        "medianMs": 20.26637500000001,
        "digest": "fbbc2d08aa0e2360075991a9be01eb5cfa67f1c7a7c20b8cfc5153acfd5fbe12"
      },
      "wideGroupExport": {
        "ms": [
          59.518249999999966,
          57.399542,
          58.055334000000016
        ],
        "medianMs": 58.055334000000016,
        "digest": "fa4734831f5a547d15b6ba2760119472f1c5e107253431f8bb139f549924a1d3"
      }
    },
    {
      "count": 5000,
      "reverseChain": {
        "ms": [
          591.9019580000001,
          596.402208,
          586.945291
        ],
        "medianMs": 591.9019580000001,
        "digest": "e4ac0f6053418e08a66d13b886d55fdeba4e5ad896d15c545a9e23c96e501874"
      },
      "wideGroupExport": {
        "ms": [
          1393.2082500000006,
          1259.2896250000003,
          1202.938666
        ],
        "medianMs": 1259.2896250000003,
        "digest": "2acdc51a41e7137909faf33fbe2d91f3a6708461c2f80e907c5a26706641b74c"
      }
    },
    {
      "count": 10000,
      "reverseChain": {
        "ms": [
          2764.892,
          2637.165166999999,
          2596.7326250000006
        ],
        "medianMs": 2637.165166999999,
        "digest": "71ddfe3a49c90c010d335faac52a4190e151ce8d5ff73512759d4e9aca4828fa"
      },
      "wideGroupExport": {
        "ms": [
          8412.566584000004,
          9265.174833000005,
          9811.181000000004
        ],
        "medianMs": 9265.174833000005,
        "digest": "9df613b5638595b7ec5f930988b4f56d7abee9bdf84716cb1a0a9b4a081dd649"
      }
    }
  ]
}
```

## Raw traversal after

```json
{
  "fixture": "traversal-v1",
  "node": "v22.22.3",
  "cpu": "Apple M2 Max",
  "os": "darwin",
  "revision": "b7265dc7fb5874d7bc661517762b0eb5077a7ba3",
  "dirty": true,
  "repeats": 3,
  "cases": [
    {
      "count": 1000,
      "reverseChain": {
        "ms": [
          1.445999999999998,
          1.450290999999993,
          0.9085000000000036
        ],
        "medianMs": 1.445999999999998,
        "digest": "fbbc2d08aa0e2360075991a9be01eb5cfa67f1c7a7c20b8cfc5153acfd5fbe12"
      },
      "wideGroupExport": {
        "ms": [
          9.790374999999997,
          9.243708999999996,
          9.640833999999984
        ],
        "medianMs": 9.640833999999984,
        "digest": "fa4734831f5a547d15b6ba2760119472f1c5e107253431f8bb139f549924a1d3"
      }
    },
    {
      "count": 5000,
      "reverseChain": {
        "ms": [
          3.9726670000000013,
          2.5988749999999925,
          3.212957999999986
        ],
        "medianMs": 3.212957999999986,
        "digest": "e4ac0f6053418e08a66d13b886d55fdeba4e5ad896d15c545a9e23c96e501874"
      },
      "wideGroupExport": {
        "ms": [
          35.60758299999998,
          36.947541,
          37.37783300000001
        ],
        "medianMs": 36.947541,
        "digest": "2acdc51a41e7137909faf33fbe2d91f3a6708461c2f80e907c5a26706641b74c"
      }
    },
    {
      "count": 10000,
      "reverseChain": {
        "ms": [
          6.324041999999963,
          7.458416999999997,
          7.571874999999977
        ],
        "medianMs": 7.458416999999997,
        "digest": "71ddfe3a49c90c010d335faac52a4190e151ce8d5ff73512759d4e9aca4828fa"
      },
      "wideGroupExport": {
        "ms": [
          74.0300830000001,
          75.36037499999998,
          76.19929200000001
        ],
        "medianMs": 75.36037499999998,
        "digest": "9df613b5638595b7ec5f930988b4f56d7abee9bdf84716cb1a0a9b4a081dd649"
      }
    }
  ]
}
```

## Raw collaboration report

```json
{
  "schemaVersion": 1,
  "feature": "MB-WORKLOAD-001",
  "startedAt": "2026-11-02T15:11:39.801Z",
  "revision": "b7265dc7fb5874d7bc661517762b0eb5077a7ba3",
  "workingTree": "dirty",
  "fixture": "simple-rect-v1",
  "measurementMethod": "scoped-snapshots-v2",
  "options": {
    "profile": "full",
    "repeats": 1
  },
  "environment": {
    "node": "v22.22.3",
    "os": "darwin",
    "release": "25.6.0",
    "arch": "arm64",
    "cpuModel": "Apple M2 Max",
    "logicalCpus": 12,
    "totalMemoryBytes": 103079215104,
    "yjs": "13.6.33",
    "hocuspocus": "4.7.0"
  },
  "limits": [
    "Synthetic simple rectangles; no assets/text/renderer, production files, WAN, HTTP auth or PostgreSQL.",
    "Server and clients share a Node process/event loop. RSS/CPU include both, fixtures and verification; not server capacity.",
    "maxRssKiB includes this child's warmup; rssBytes/heapUsedBytes are sampled before cleanup. Post-cleanup heap is recorded, not treated as proof of leak or reclamation.",
    "Memory auth/store fixtures and configured artificial store delay. Initial sync includes per-client save barriers; restore includes a controlled backup pause and queued-write convergence.",
    "Every measured repetition owns a fresh child and one same-workload warmup. Raw samples and count/min/median/max; no p95/p99 or approved SLO/pass threshold.",
    "Parent bounds each child to 1536 MiB V8 old space and 180 seconds. Harness safety caps are not production resource policies.",
    "scoped-snapshots-v2 releases fixture/verification Y.Docs after use. This changes harness allocation lifetimes versus earlier reports, not production code; timings are not a like-for-like production speedup."
  ],
  "status": "passed",
  "cases": [
    {
      "workload": {
        "rounds": 10,
        "storageDelayMs": 10,
        "timeoutMs": 15000,
        "nodes": 1000,
        "clients": 2
      },
      "warmupRunsPerSample": 1,
      "status": "passed",
      "samples": [
        {
          "correctness": "passed",
          "fixtureSha256": "8bb123fb670cfd8f189d381c6e8bca3984d372c77a9f369fdc06409c204a7f5a",
          "fixtureBytes": 249518,
          "savedBytes": 249672,
          "checkpointBytes": 499342,
          "restoreBackups": 1,
          "checkpointPairs": 1,
          "storeCalls": 3,
          "timingsMs": {
            "build": 11.803709000000026,
            "encode": 17.015500000000202,
            "decode": 65.26020900000026,
            "initialSync": 213.54641700000002,
            "burstConvergence": 5.612499999999727,
            "restoreAndQueuedWrites": 183.0948330000001,
            "reconnect": 121.8253749999999,
            "noopReconnect": 5.874583000000257,
            "explicitSave": 1.9112499999996544
          },
          "totalMs": 833.6729169999999,
          "cpuMs": {
            "user": 978.05,
            "system": 39.278
          },
          "processMemory": {
            "heapAtStartBytes": 15263384,
            "rssBytes": 196755456,
            "heapUsedBytes": 72626904,
            "maxRssKiB": 208272
          },
          "eventLoopMs": {
            "samples": 23,
            "mean": 36.53258017391305,
            "max": 129.892351
          },
          "childPid": 15229,
          "afterCleanupHeapBytes": 15616408
        }
      ],
      "summary": {
        "timingsMs": {
          "build": {
            "count": 1,
            "min": 11.803709000000026,
            "median": 11.803709000000026,
            "max": 11.803709000000026
          },
          "encode": {
            "count": 1,
            "min": 17.015500000000202,
            "median": 17.015500000000202,
            "max": 17.015500000000202
          },
          "decode": {
            "count": 1,
            "min": 65.26020900000026,
            "median": 65.26020900000026,
            "max": 65.26020900000026
          },
          "initialSync": {
            "count": 1,
            "min": 213.54641700000002,
            "median": 213.54641700000002,
            "max": 213.54641700000002
          },
          "burstConvergence": {
            "count": 1,
            "min": 5.612499999999727,
            "median": 5.612499999999727,
            "max": 5.612499999999727
          },
          "restoreAndQueuedWrites": {
            "count": 1,
            "min": 183.0948330000001,
            "median": 183.0948330000001,
            "max": 183.0948330000001
          },
          "reconnect": {
            "count": 1,
            "min": 121.8253749999999,
            "median": 121.8253749999999,
            "max": 121.8253749999999
          },
          "noopReconnect": {
            "count": 1,
            "min": 5.874583000000257,
            "median": 5.874583000000257,
            "max": 5.874583000000257
          },
          "explicitSave": {
            "count": 1,
            "min": 1.9112499999996544,
            "median": 1.9112499999996544,
            "max": 1.9112499999996544
          }
        },
        "totalMs": {
          "count": 1,
          "min": 833.6729169999999,
          "median": 833.6729169999999,
          "max": 833.6729169999999
        }
      }
    },
    {
      "workload": {
        "rounds": 10,
        "storageDelayMs": 10,
        "timeoutMs": 15000,
        "nodes": 10000,
        "clients": 2
      },
      "warmupRunsPerSample": 1,
      "status": "passed",
      "samples": [
        {
          "correctness": "passed",
          "fixtureSha256": "1b48fd5d28a5bffb3cd056edefbf47c931f1b18c9a913eacb167d408ec8e5257",
          "fixtureBytes": 2514258,
          "savedBytes": 2514412,
          "checkpointBytes": 5028822,
          "restoreBackups": 1,
          "checkpointPairs": 1,
          "storeCalls": 3,
          "timingsMs": {
            "build": 138.75916700000016,
            "encode": 58.682166999999936,
            "decode": 196.65570899999966,
            "initialSync": 1206.8233329999994,
            "burstConvergence": 6.124749999999949,
            "restoreAndQueuedWrites": 514.9365829999997,
            "reconnect": 378.4537500000006,
            "noopReconnect": 50.61004099999991,
            "explicitSave": 5.138042000000496
          },
          "totalMs": 3617.4668330000004,
          "cpuMs": {
            "user": 4009.342,
            "system": 182.377
          },
          "processMemory": {
            "heapAtStartBytes": 15148488,
            "rssBytes": 695795712,
            "heapUsedBytes": 436718336,
            "maxRssKiB": 679488
          },
          "eventLoopMs": {
            "samples": 41,
            "mean": 88.48788604878048,
            "max": 478.150655
          },
          "childPid": 15491,
          "afterCleanupHeapBytes": 15501600
        }
      ],
      "summary": {
        "timingsMs": {
          "build": {
            "count": 1,
            "min": 138.75916700000016,
            "median": 138.75916700000016,
            "max": 138.75916700000016
          },
          "encode": {
            "count": 1,
            "min": 58.682166999999936,
            "median": 58.682166999999936,
            "max": 58.682166999999936
          },
          "decode": {
            "count": 1,
            "min": 196.65570899999966,
            "median": 196.65570899999966,
            "max": 196.65570899999966
          },
          "initialSync": {
            "count": 1,
            "min": 1206.8233329999994,
            "median": 1206.8233329999994,
            "max": 1206.8233329999994
          },
          "burstConvergence": {
            "count": 1,
            "min": 6.124749999999949,
            "median": 6.124749999999949,
            "max": 6.124749999999949
          },
          "restoreAndQueuedWrites": {
            "count": 1,
            "min": 514.9365829999997,
            "median": 514.9365829999997,
            "max": 514.9365829999997
          },
          "reconnect": {
            "count": 1,
            "min": 378.4537500000006,
            "median": 378.4537500000006,
            "max": 378.4537500000006
          },
          "noopReconnect": {
            "count": 1,
            "min": 50.61004099999991,
            "median": 50.61004099999991,
            "max": 50.61004099999991
          },
          "explicitSave": {
            "count": 1,
            "min": 5.138042000000496,
            "median": 5.138042000000496,
            "max": 5.138042000000496
          }
        },
        "totalMs": {
          "count": 1,
          "min": 3617.4668330000004,
          "median": 3617.4668330000004,
          "max": 3617.4668330000004
        }
      }
    },
    {
      "workload": {
        "rounds": 10,
        "storageDelayMs": 10,
        "timeoutMs": 15000,
        "nodes": 10000,
        "clients": 8
      },
      "warmupRunsPerSample": 1,
      "status": "passed",
      "samples": [
        {
          "correctness": "passed",
          "fixtureSha256": "1b48fd5d28a5bffb3cd056edefbf47c931f1b18c9a913eacb167d408ec8e5257",
          "fixtureBytes": 2514258,
          "savedBytes": 2514649,
          "checkpointBytes": 5029295,
          "restoreBackups": 1,
          "checkpointPairs": 1,
          "storeCalls": 3,
          "timingsMs": {
            "build": 69.0674170000002,
            "encode": 41.26708300000064,
            "decode": 95.30845800000134,
            "initialSync": 1500.6811670000006,
            "burstConvergence": 11.669417000000976,
            "restoreAndQueuedWrites": 228.46045799999956,
            "reconnect": 414.71700000000055,
            "noopReconnect": 8.481082999998762,
            "explicitSave": 3.5142909999995027
          },
          "totalMs": 3357.5777910000015,
          "cpuMs": {
            "user": 6024.813,
            "system": 270.869
          },
          "processMemory": {
            "heapAtStartBytes": 15827800,
            "rssBytes": 1305346048,
            "heapUsedBytes": 883797424,
            "maxRssKiB": 1278048
          },
          "eventLoopMs": {
            "samples": 41,
            "mean": 82.16116448780487,
            "max": 740.818943
          },
          "childPid": 15873,
          "afterCleanupHeapBytes": 16256680
        }
      ],
      "summary": {
        "timingsMs": {
          "build": {
            "count": 1,
            "min": 69.0674170000002,
            "median": 69.0674170000002,
            "max": 69.0674170000002
          },
          "encode": {
            "count": 1,
            "min": 41.26708300000064,
            "median": 41.26708300000064,
            "max": 41.26708300000064
          },
          "decode": {
            "count": 1,
            "min": 95.30845800000134,
            "median": 95.30845800000134,
            "max": 95.30845800000134
          },
          "initialSync": {
            "count": 1,
            "min": 1500.6811670000006,
            "median": 1500.6811670000006,
            "max": 1500.6811670000006
          },
          "burstConvergence": {
            "count": 1,
            "min": 11.669417000000976,
            "median": 11.669417000000976,
            "max": 11.669417000000976
          },
          "restoreAndQueuedWrites": {
            "count": 1,
            "min": 228.46045799999956,
            "median": 228.46045799999956,
            "max": 228.46045799999956
          },
          "reconnect": {
            "count": 1,
            "min": 414.71700000000055,
            "median": 414.71700000000055,
            "max": 414.71700000000055
          },
          "noopReconnect": {
            "count": 1,
            "min": 8.481082999998762,
            "median": 8.481082999998762,
            "max": 8.481082999998762
          },
          "explicitSave": {
            "count": 1,
            "min": 3.5142909999995027,
            "median": 3.5142909999995027,
            "max": 3.5142909999995027
          }
        },
        "totalMs": {
          "count": 1,
          "min": 3357.5777910000015,
          "median": 3357.5777910000015,
          "max": 3357.5777910000015
        }
      }
    }
  ],
  "finishedAt": "2026-11-02T15:12:07.743Z"
}
```
