# module.build single-server resources — 2026-11-02

Immutable capture of this implementation session. User: «але в мене немає кілкьа серверів», then «роби».
Same product branch requested earlier: `fix/audit-access-and-data`.
Later user: «Деплой», then «Ти все зробив?». Deployment is explicitly requested, but not completed at capture:
SSH domain alias failed host-key lookup; the known IP's saved host key was verified, deploy login was refused,
and root authentication through the configured 1Password key was pending. No remote changes or DB writes yet.

Product checkout: `/Users/bogdanmatviiv/module.build-next-audit-fixes`. Local commit `fc5c797e67d9843fd192bd7eb53c35124be48560`, based on `a17d75b`.
Original `~/module.build-next` and legacy `~/module.build` untouched.

## Implementation

- Viewport/overscan/transform/zoom/DPR image planning; conservative 64 MiB display raster upload envelope,
  aspect-preserving decode resizing, hardware texture side cap, explicit native eviction and owned GL cleanup.
- Page-serialized residency and original-image export pins, including asynchronous animation frames.
  Missing images and changed page fail export; optional previews retain their existing fallback behavior.
- Single-process admission: 64 messages per connection, 512 per file, 1024 total; byte envelopes
  100 MiB/connection and 400 MiB/process at the 64 MiB document limit. Mutation waits: 256/file, 1024/process.
- Retryable overload: WS reason + 1013, HTTP 503/Retry-After3; app keeps Y.Doc/local draft/undo and retries
  fresh access and reconnect after 2–5 s jitter. No premature saved receipt.
- Failed apply dispatch ordering was corrected: next message waits until native catch can close the queue.
  Refused direct turn acquisition releases its document pin.

## Executed checks

1114 main tests (172 files), lint, typecheck, architecture (380 modules, zero exceptions, 45 features),
generated docs check, build, 8 production, 6 browser, 93 owned access-PG, 5 owned persistence-PG,
3 targeted built full-stack tests, 26 final focused tests: PASS. No visual baselines modified.
Optional capacity: initially 7/8 passed; 256/file refused 21 peers during 100-session hot sync/awareness/save
traffic. Tuning to 512 preserved per-connection/process caps; 8/8 passed, peak294 messages, zero rejected,
zero retained at final drain, all stored final edits verified. One account, synthetic fixtures, loopback,
10/25/50/100 sessions, one/ten files,20 rounds, separate client processes. Not production user capacity.

Actual pinned WASM: generated striped1024² PNG, display128² =65536 bytes vs4194304 original (64x),
eight pan/evict cycles, zoom upgrade, decoded stripe checks, original-equivalent export bytes,
explicit old WebGL handle deletion; repeated missing-original exports fail. SwiftShader and M2 Max Metal pass.
GPU result (before final formatting, dirty working tree based on a17d75b):

```json
{"sourcesSha256":"fd82e71a37fc61b797f9e2900b1a65a96859c98412a0cf2e5f2372d744209643","dirty":true,"revision":"a17d75b109108915f9ab491e8156e042e39de7f5","result":{"displayBytes":65536,"originalBytes":4194304,"cycles":8,"exportPixels":"original-equivalent","missingOriginal":"rejected twice","gpu":"ANGLE (Apple, ANGLE Metal Renderer: Apple M2 Max, Unspecified Version)"}}
```

## Limits / rollout

No server thumbnails or selective LRU. Full original download/decode, SVG rasterization, Skia tiles/framebuffers
and export original pins are outside the64MiB display envelope. Whole-image-store eviction can refetch/redecode.
Originals above hardware max fail explicitly. No photo corpus/FPS claim. Native pre-auth queue retains its own
limits; sockets, connections, active documents and total RSS are not capped by admitted message counters.
No Redis or second server. Migration0021 and independently reviewed file-media provenance adoption from the
previous audit remain rollout prerequisites. Never infer private file grants from arbitrary editable JSON.
Product report: `docs/architecture/single-server-resources.md`. Full local test logs: `/tmp/mb-single-*`.

## Exact successful capacity records

```json
[
  {
    "sourcesSha256": "cd75be5974ac61ba8adb6d046f36e50a6dd70a00992df2b743ff3f25da95dc2d",
    "fixtureSha256": "8bb123fb670cfd8f189d381c6e8bca3984d372c77a9f369fdc06409c204a7f5a",
    "node": "v22.22.3",
    "platform": "darwin",
    "arch": "arm64",
    "serverProcessCpuUs": {
      "user": 1233612,
      "system": 108495
    },
    "sessions": 10,
    "accounts": 1,
    "files": 1,
    "clientProcesses": 1,
    "nodesPerFile": 1000,
    "rounds": 20,
    "baselineServerProcessRss": 268550144,
    "elapsedMs": 2126.396333,
    "openMaxMs": 256.082792,
    "receiptMs": {
      "count": 200,
      "min": 35.13625000000002,
      "median": 70.78283299999998,
      "max": 94.27991599999996
    },
    "eventLoopMaxMs": 46.268415,
    "peakServerProcessRss": 339279872,
    "queuesBefore": {
      "inbox": {
        "retainedMessages": 0,
        "retainedBytes": 0,
        "peakBytes": 0,
        "peakCount": 0,
        "rejected": 0
      },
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
        "maxRunMs": 0,
        "rejected": 0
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
      "inbox": {
        "retainedMessages": 0,
        "retainedBytes": 0,
        "peakBytes": 1624,
        "peakCount": 22,
        "rejected": 0
      },
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 9,
        "started": 220,
        "completed": 220,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 5319.850008000008,
        "maxWaitMs": 70.59112499999992,
        "totalRunMs": 1148.165621999999,
        "maxRunMs": 18.730666999999812,
        "rejected": 0
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 1,
        "started": 60,
        "completed": 60,
        "failed": 0,
        "coalesced": 141,
        "totalWaitMs": 583.473622000005,
        "maxWaitMs": 28.309166000000005,
        "totalRunMs": 1342.788459999998,
        "maxRunMs": 43.71104100000002
      }
    },
    "correctness": "stored final edits verified",
    "limits": "loopback synthetic rectangles, one account; no WAN/renderer/AI bursts or production SLO"
  },
  {
    "sourcesSha256": "cd75be5974ac61ba8adb6d046f36e50a6dd70a00992df2b743ff3f25da95dc2d",
    "fixtureSha256": "8bb123fb670cfd8f189d381c6e8bca3984d372c77a9f369fdc06409c204a7f5a",
    "node": "v22.22.3",
    "platform": "darwin",
    "arch": "arm64",
    "serverProcessCpuUs": {
      "user": 1829726,
      "system": 206827
    },
    "sessions": 10,
    "accounts": 1,
    "files": 10,
    "clientProcesses": 1,
    "nodesPerFile": 1000,
    "rounds": 20,
    "baselineServerProcessRss": 351830016,
    "elapsedMs": 2713.7607909999997,
    "openMaxMs": 335.973709,
    "receiptMs": {
      "count": 200,
      "min": 81.35520800000018,
      "median": 95.61991599999999,
      "max": 218.68729099999996
    },
    "eventLoopMaxMs": 103.809023,
    "peakServerProcessRss": 586956800,
    "queuesBefore": {
      "inbox": {
        "retainedMessages": 0,
        "retainedBytes": 0,
        "peakBytes": 1624,
        "peakCount": 22,
        "rejected": 0
      },
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 9,
        "started": 220,
        "completed": 220,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 5319.850008000008,
        "maxWaitMs": 70.59112499999992,
        "totalRunMs": 1148.165621999999,
        "maxRunMs": 18.730666999999812,
        "rejected": 0
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 1,
        "started": 60,
        "completed": 60,
        "failed": 0,
        "coalesced": 141,
        "totalWaitMs": 583.473622000005,
        "maxWaitMs": 28.309166000000005,
        "totalRunMs": 1342.788459999998,
        "maxRunMs": 43.71104100000002
      }
    },
    "queuesAfter": {
      "inbox": {
        "retainedMessages": 0,
        "retainedBytes": 0,
        "peakBytes": 1630,
        "peakCount": 22,
        "rejected": 0
      },
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 9,
        "started": 440,
        "completed": 440,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 5320.914885000006,
        "maxWaitMs": 70.59112499999992,
        "totalRunMs": 3540.7959050000004,
        "maxRunMs": 169.85899999999947,
        "rejected": 0
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 1,
        "started": 270,
        "completed": 270,
        "failed": 0,
        "coalesced": 141,
        "totalWaitMs": 583.8944919999985,
        "maxWaitMs": 28.309166000000005,
        "totalRunMs": 16876.131921,
        "maxRunMs": 183.9436250000008
      }
    },
    "correctness": "stored final edits verified",
    "limits": "loopback synthetic rectangles, one account; no WAN/renderer/AI bursts or production SLO"
  },
  {
    "sourcesSha256": "cd75be5974ac61ba8adb6d046f36e50a6dd70a00992df2b743ff3f25da95dc2d",
    "fixtureSha256": "8bb123fb670cfd8f189d381c6e8bca3984d372c77a9f369fdc06409c204a7f5a",
    "node": "v22.22.3",
    "platform": "darwin",
    "arch": "arm64",
    "serverProcessCpuUs": {
      "user": 1567802,
      "system": 228705
    },
    "sessions": 25,
    "accounts": 1,
    "files": 1,
    "clientProcesses": 3,
    "nodesPerFile": 1000,
    "rounds": 20,
    "baselineServerProcessRss": 505102336,
    "elapsedMs": 3929.9933330000003,
    "openMaxMs": 641.158625,
    "receiptMs": {
      "count": 500,
      "min": 33.16595899999993,
      "median": 102.9725840000001,
      "max": 390.54599999999994
    },
    "eventLoopMaxMs": 24.248319,
    "peakServerProcessRss": 592838656,
    "queuesBefore": {
      "inbox": {
        "retainedMessages": 0,
        "retainedBytes": 0,
        "peakBytes": 1630,
        "peakCount": 22,
        "rejected": 0
      },
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 9,
        "started": 440,
        "completed": 440,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 5320.914885000006,
        "maxWaitMs": 70.59112499999992,
        "totalRunMs": 3540.7959050000004,
        "maxRunMs": 169.85899999999947,
        "rejected": 0
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 1,
        "started": 270,
        "completed": 270,
        "failed": 0,
        "coalesced": 141,
        "totalWaitMs": 583.8944919999985,
        "maxWaitMs": 28.309166000000005,
        "totalRunMs": 16876.131921,
        "maxRunMs": 183.9436250000008
      }
    },
    "queuesAfter": {
      "inbox": {
        "retainedMessages": 0,
        "retainedBytes": 0,
        "peakBytes": 4884,
        "peakCount": 74,
        "rejected": 0
      },
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 24,
        "started": 990,
        "completed": 990,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 44964.92971900002,
        "maxWaitMs": 552.122292,
        "totalRunMs": 7110.812479000011,
        "maxRunMs": 169.85899999999947,
        "rejected": 0
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 1,
        "started": 387,
        "completed": 387,
        "failed": 0,
        "coalesced": 525,
        "totalWaitMs": 2587.6792090000026,
        "maxWaitMs": 35.95341700000063,
        "totalRunMs": 19876.396125000007,
        "maxRunMs": 183.9436250000008
      }
    },
    "correctness": "stored final edits verified",
    "limits": "loopback synthetic rectangles, one account; no WAN/renderer/AI bursts or production SLO"
  },
  {
    "sourcesSha256": "cd75be5974ac61ba8adb6d046f36e50a6dd70a00992df2b743ff3f25da95dc2d",
    "fixtureSha256": "8bb123fb670cfd8f189d381c6e8bca3984d372c77a9f369fdc06409c204a7f5a",
    "node": "v22.22.3",
    "platform": "darwin",
    "arch": "arm64",
    "serverProcessCpuUs": {
      "user": 3083834,
      "system": 379781
    },
    "sessions": 25,
    "accounts": 1,
    "files": 10,
    "clientProcesses": 3,
    "nodesPerFile": 1000,
    "rounds": 20,
    "baselineServerProcessRss": 479395840,
    "elapsedMs": 4654.639959,
    "openMaxMs": 393.542625,
    "receiptMs": {
      "count": 500,
      "min": 94.2714589999996,
      "median": 167.32591599999978,
      "max": 286.11083299999996
    },
    "eventLoopMaxMs": 62.390271,
    "peakServerProcessRss": 617562112,
    "queuesBefore": {
      "inbox": {
        "retainedMessages": 0,
        "retainedBytes": 0,
        "peakBytes": 4884,
        "peakCount": 74,
        "rejected": 0
      },
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 24,
        "started": 990,
        "completed": 990,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 44964.92971900002,
        "maxWaitMs": 552.122292,
        "totalRunMs": 7110.812479000011,
        "maxRunMs": 169.85899999999947,
        "rejected": 0
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 1,
        "started": 387,
        "completed": 387,
        "failed": 0,
        "coalesced": 525,
        "totalWaitMs": 2587.6792090000026,
        "maxWaitMs": 35.95341700000063,
        "totalRunMs": 19876.396125000007,
        "maxRunMs": 183.9436250000008
      }
    },
    "queuesAfter": {
      "inbox": {
        "retainedMessages": 0,
        "retainedBytes": 0,
        "peakBytes": 4884,
        "peakCount": 74,
        "rejected": 0
      },
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 24,
        "started": 1540,
        "completed": 1540,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 47602.000593000164,
        "maxWaitMs": 552.122292,
        "totalRunMs": 22457.564220000007,
        "maxRunMs": 169.85899999999947,
        "rejected": 0
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 10,
        "started": 841,
        "completed": 841,
        "failed": 0,
        "coalesced": 581,
        "totalWaitMs": 9110.26396500002,
        "maxWaitMs": 94.96158300000025,
        "totalRunMs": 55136.88328200001,
        "maxRunMs": 183.9436250000008
      }
    },
    "correctness": "stored final edits verified",
    "limits": "loopback synthetic rectangles, one account; no WAN/renderer/AI bursts or production SLO"
  },
  {
    "sourcesSha256": "cd75be5974ac61ba8adb6d046f36e50a6dd70a00992df2b743ff3f25da95dc2d",
    "fixtureSha256": "8bb123fb670cfd8f189d381c6e8bca3984d372c77a9f369fdc06409c204a7f5a",
    "node": "v22.22.3",
    "platform": "darwin",
    "arch": "arm64",
    "serverProcessCpuUs": {
      "user": 3010819,
      "system": 515465
    },
    "sessions": 50,
    "accounts": 1,
    "files": 1,
    "clientProcesses": 5,
    "nodesPerFile": 1000,
    "rounds": 20,
    "baselineServerProcessRss": 596836352,
    "elapsedMs": 6414.728832999997,
    "openMaxMs": 663.645459,
    "receiptMs": {
      "count": 1000,
      "min": 37.13854199999969,
      "median": 185.33016599999974,
      "max": 505.873209
    },
    "eventLoopMaxMs": 23.101439,
    "peakServerProcessRss": 622018560,
    "queuesBefore": {
      "inbox": {
        "retainedMessages": 0,
        "retainedBytes": 0,
        "peakBytes": 4884,
        "peakCount": 74,
        "rejected": 0
      },
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 24,
        "started": 1540,
        "completed": 1540,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 47602.000593000164,
        "maxWaitMs": 552.122292,
        "totalRunMs": 22457.564220000007,
        "maxRunMs": 169.85899999999947,
        "rejected": 0
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 10,
        "started": 841,
        "completed": 841,
        "failed": 0,
        "coalesced": 581,
        "totalWaitMs": 9110.26396500002,
        "maxWaitMs": 94.96158300000025,
        "totalRunMs": 55136.88328200001,
        "maxRunMs": 183.9436250000008
      }
    },
    "queuesAfter": {
      "inbox": {
        "retainedMessages": 0,
        "retainedBytes": 0,
        "peakBytes": 9583,
        "peakCount": 143,
        "rejected": 0
      },
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 49,
        "started": 2640,
        "completed": 2640,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 205079.74931200006,
        "maxWaitMs": 552.4277079999993,
        "totalRunMs": 28536.578780999884,
        "maxRunMs": 169.85899999999947,
        "rejected": 0
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 10,
        "started": 1062,
        "completed": 1062,
        "failed": 0,
        "coalesced": 1361,
        "totalWaitMs": 12655.821382000024,
        "maxWaitMs": 94.96158300000025,
        "totalRunMs": 60526.910914000015,
        "maxRunMs": 183.9436250000008
      }
    },
    "correctness": "stored final edits verified",
    "limits": "loopback synthetic rectangles, one account; no WAN/renderer/AI bursts or production SLO"
  },
  {
    "sourcesSha256": "cd75be5974ac61ba8adb6d046f36e50a6dd70a00992df2b743ff3f25da95dc2d",
    "fixtureSha256": "8bb123fb670cfd8f189d381c6e8bca3984d372c77a9f369fdc06409c204a7f5a",
    "node": "v22.22.3",
    "platform": "darwin",
    "arch": "arm64",
    "serverProcessCpuUs": {
      "user": 4784169,
      "system": 591913
    },
    "sessions": 50,
    "accounts": 1,
    "files": 10,
    "clientProcesses": 5,
    "nodesPerFile": 1000,
    "rounds": 20,
    "baselineServerProcessRss": 534577152,
    "elapsedMs": 7457.837334,
    "openMaxMs": 622.409334,
    "receiptMs": {
      "count": 1000,
      "min": 155.62112499999967,
      "median": 285.1836659999999,
      "max": 438.03295800000024
    },
    "eventLoopMaxMs": 73.924607,
    "peakServerProcessRss": 619675648,
    "queuesBefore": {
      "inbox": {
        "retainedMessages": 0,
        "retainedBytes": 0,
        "peakBytes": 9583,
        "peakCount": 143,
        "rejected": 0
      },
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 49,
        "started": 2640,
        "completed": 2640,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 205079.74931200006,
        "maxWaitMs": 552.4277079999993,
        "totalRunMs": 28536.578780999884,
        "maxRunMs": 169.85899999999947,
        "rejected": 0
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 10,
        "started": 1062,
        "completed": 1062,
        "failed": 0,
        "coalesced": 1361,
        "totalWaitMs": 12655.821382000024,
        "maxWaitMs": 94.96158300000025,
        "totalRunMs": 60526.910914000015,
        "maxRunMs": 183.9436250000008
      }
    },
    "queuesAfter": {
      "inbox": {
        "retainedMessages": 0,
        "retainedBytes": 0,
        "peakBytes": 9583,
        "peakCount": 143,
        "rejected": 0
      },
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 49,
        "started": 3740,
        "completed": 3740,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 239819.5819000002,
        "maxWaitMs": 552.4277079999993,
        "totalRunMs": 75420.72352899978,
        "maxRunMs": 251.66741700000057,
        "rejected": 0
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 10,
        "started": 1646,
        "completed": 1646,
        "failed": 0,
        "coalesced": 1787,
        "totalWaitMs": 33604.99450300005,
        "maxWaitMs": 180.41416700000264,
        "totalRunMs": 124944.63888500002,
        "maxRunMs": 293.39458399999785
      }
    },
    "correctness": "stored final edits verified",
    "limits": "loopback synthetic rectangles, one account; no WAN/renderer/AI bursts or production SLO"
  },
  {
    "sourcesSha256": "cd75be5974ac61ba8adb6d046f36e50a6dd70a00992df2b743ff3f25da95dc2d",
    "fixtureSha256": "8bb123fb670cfd8f189d381c6e8bca3984d372c77a9f369fdc06409c204a7f5a",
    "node": "v22.22.3",
    "platform": "darwin",
    "arch": "arm64",
    "serverProcessCpuUs": {
      "user": 6444865,
      "system": 1414329
    },
    "sessions": 100,
    "accounts": 1,
    "files": 1,
    "clientProcesses": 10,
    "nodesPerFile": 1000,
    "rounds": 20,
    "baselineServerProcessRss": 615055360,
    "elapsedMs": 14687.933625000001,
    "openMaxMs": 1183.61275,
    "receiptMs": {
      "count": 2000,
      "min": 42.20795800000087,
      "median": 374.07737500000076,
      "max": 1330.5409160000002
    },
    "eventLoopMaxMs": 26.050559,
    "peakServerProcessRss": 654917632,
    "queuesBefore": {
      "inbox": {
        "retainedMessages": 0,
        "retainedBytes": 0,
        "peakBytes": 9583,
        "peakCount": 143,
        "rejected": 0
      },
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 49,
        "started": 3740,
        "completed": 3740,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 239819.5819000002,
        "maxWaitMs": 552.4277079999993,
        "totalRunMs": 75420.72352899978,
        "maxRunMs": 251.66741700000057,
        "rejected": 0
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 10,
        "started": 1646,
        "completed": 1646,
        "failed": 0,
        "coalesced": 1787,
        "totalWaitMs": 33604.99450300005,
        "maxWaitMs": 180.41416700000264,
        "totalRunMs": 124944.63888500002,
        "maxRunMs": 293.39458399999785
      }
    },
    "queuesAfter": {
      "inbox": {
        "retainedMessages": 0,
        "retainedBytes": 0,
        "peakBytes": 19519,
        "peakCount": 294,
        "rejected": 0
      },
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 99,
        "started": 5940,
        "completed": 5940,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 999982.5310800013,
        "maxWaitMs": 850.0875420000011,
        "totalRunMs": 89691.75123299962,
        "maxRunMs": 251.66741700000057,
        "rejected": 0
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 10,
        "started": 2099,
        "completed": 2099,
        "failed": 0,
        "coalesced": 3336,
        "totalWaitMs": 41636.49150600007,
        "maxWaitMs": 180.41416700000264,
        "totalRunMs": 137659.17759900013,
        "maxRunMs": 293.39458399999785
      }
    },
    "correctness": "stored final edits verified",
    "limits": "loopback synthetic rectangles, one account; no WAN/renderer/AI bursts or production SLO"
  },
  {
    "sourcesSha256": "cd75be5974ac61ba8adb6d046f36e50a6dd70a00992df2b743ff3f25da95dc2d",
    "fixtureSha256": "8bb123fb670cfd8f189d381c6e8bca3984d372c77a9f369fdc06409c204a7f5a",
    "node": "v22.22.3",
    "platform": "darwin",
    "arch": "arm64",
    "serverProcessCpuUs": {
      "user": 7436958,
      "system": 973705
    },
    "sessions": 100,
    "accounts": 1,
    "files": 10,
    "clientProcesses": 10,
    "nodesPerFile": 1000,
    "rounds": 20,
    "baselineServerProcessRss": 545259520,
    "elapsedMs": 10995.354167000005,
    "openMaxMs": 953.4305840000001,
    "receiptMs": {
      "count": 2000,
      "min": 190.40029200000026,
      "median": 393.67962500000067,
      "max": 829.8609159999999
    },
    "eventLoopMaxMs": 97.058815,
    "peakServerProcessRss": 686637056,
    "queuesBefore": {
      "inbox": {
        "retainedMessages": 0,
        "retainedBytes": 0,
        "peakBytes": 19519,
        "peakCount": 294,
        "rejected": 0
      },
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 99,
        "started": 5940,
        "completed": 5940,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 999982.5310800013,
        "maxWaitMs": 850.0875420000011,
        "totalRunMs": 89691.75123299962,
        "maxRunMs": 251.66741700000057,
        "rejected": 0
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 10,
        "started": 2099,
        "completed": 2099,
        "failed": 0,
        "coalesced": 3336,
        "totalWaitMs": 41636.49150600007,
        "maxWaitMs": 180.41416700000264,
        "totalRunMs": 137659.17759900013,
        "maxRunMs": 293.39458399999785
      }
    },
    "queuesAfter": {
      "inbox": {
        "retainedMessages": 0,
        "retainedBytes": 0,
        "peakBytes": 19519,
        "peakCount": 294,
        "rejected": 0
      },
      "mutations": {
        "active": 0,
        "queued": 0,
        "peakQueued": 99,
        "started": 8140,
        "completed": 8140,
        "failed": 0,
        "coalesced": 0,
        "totalWaitMs": 1251876.672847006,
        "maxWaitMs": 850.0875420000011,
        "totalRunMs": 188451.88943199898,
        "maxRunMs": 297.4997500000027,
        "rejected": 0
      },
      "persistence": {
        "active": 0,
        "queued": 0,
        "peakQueued": 10,
        "started": 2916,
        "completed": 2916,
        "failed": 0,
        "coalesced": 4529,
        "totalWaitMs": 99614.08241399981,
        "maxWaitMs": 180.41416700000264,
        "totalRunMs": 232721.09446299964,
        "maxRunMs": 293.39458399999785
      }
    },
    "correctness": "stored final edits verified",
    "limits": "loopback synthetic rectangles, one account; no WAN/renderer/AI bursts or production SLO"
  }
]
```
