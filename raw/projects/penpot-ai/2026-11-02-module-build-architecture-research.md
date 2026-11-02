# module.build architecture research continuation

Source: Bogdan's request and Codex local source analysis/probes, 2026-11-02.
User, verbatim: «досліджуй далі як можна покращити та оптимізувати архітектуру проекту».
Earlier constraint still applies: «на тій самій гілці».

Runtime audited: eacfe7a255e2ae56036081a77665a943f9b70278.
Research/documentation commit: 952ce67e6511f1304494e621f1a995ddb535a0d2.
Checkout: /Users/bogdanmatviiv/module.build-next-audit-fixes; branch: fix/audit-access-and-data.
Runtime source was not edited. Two temporary probes were removed after their source/results were captured here.
The original /Users/bogdanmatviiv/module.build-next and legacy live module.build were not changed.
No production requests, external web research, push, PR or deployment. No memory update.

## Conclusions and evidence classification

Confirmed in two synthetic local executions:

- Two simultaneous image loads, same 12 IDs: 18 fetches, maximum 12 in flight, six duplicate IDs.
  loadImages reserves keys only when a worker picks an item; queued items are not globally reserved.
  Each call owns its own six workers. Canvas invokes it both for the page and later touched-node flushes.
- Five unchanged live fileView calls: five encodeStateAsUpdateV2 operations and about 10.3 MB cumulative
  serialized bytes at 10,000 nodes, despite identical returned projection node-array identity.
  Warm-hit medians were 13.278 and 14.335 ms in the two runs. Not HTTP latency, server capacity or retained heap.
- Five fileMedia positive hits within the one-second window: zero encodes; after advancing Date.now by 1001 ms,
  five unchanged hits: five encodes. This reproduces failure to renew the fast-path timestamp on unchanged state.
- Chain of 1000 groups exports; 5000 and 10000 throw RangeError: Maximum call stack size exceeded in both Node 22 runs.
  This is a synthetic depth fixture, not a claim that ordinary 5000-layer pages fail, nor a universal stack threshold.
- A valid page containing two groups whose parents form a cycle: pageTree retains two shapes; projectPreview returns
  the page alone. This proves inconsistent read repair on that fixture, not source leakage or production data loss.
- 33 page subsets in one file evict the first cached projection. The limit is 32 entries keyed by file/page set,
  not 32 files. Second run: 34 previewOf calls performed 68 stub share-link reads; the control did not bypass rechecks.

Probe boundaries: real production preview.ts, model tree/export/preview functions and real Yjs; versions/share adapters
stubbed. The versions adapter performs the same live encode as currentState. Assets use fake SVG fetch and a renderer
stub. No production credentials, real network, GPU, database, cold browser profiling or sustained load were exercised.
The probe test passes when the recorded observations are made; this does not mean the observed defects are fixed.

Source-confirmed, not profiled end to end:

- Canvas changed-shape flush scans shapesRef and topFramesRef via findIndex for each changed node.
- useDocumentVersion batches per animation frame, yet any observed node change invalidates all its subscribers;
  Workspace recalculates pages on this broad revision. 16 useDocumentVersion call sites exist in app source.
- createDocumentTurns and createPersistence serialize per file without application-level queue depth/byte bounds.
  WebSocket payload limits and PG pool max 10 constrain other resources, not total queued work.
- persistence.ts already checks a document revision before encoding on a known committed receipt. This provides an
  existing local pattern for revision-before-work; cached preview content must never become a save receipt.
- Preview caches have count bounds, not explicit retained-byte quotas; that is not proof of a memory leak.
- Renderer/global waiters and a large Editor facade concentrate lifecycle responsibilities. Source size alone does
  not prove poor performance, and the schema/model/application separation already enforces useful boundaries.

AST/dependency census: 374 modules, 1568 local edges, 1359 classified runtime. Workspace 1663 lines/69 runtime imports/
60 useEffect call sites; Canvas 4080/42/29; Dashboard 1860/25/24; server API 1312/33/0.
Editor has 160 method declarations in 1652 lines. Counts are across entire files, including helper components.
Public-barrel fan-in is intentional; no file-length or fan-in threshold was introduced.

## Proposed order, not implemented runtime behavior

1. Renderer-owned asset scheduler with shared queued/running keys, one retry chain, consumer-aware cancellation and
   scope-safe identity. First acceptance: same 12-image overlap becomes 12 requests, peak <=6; preserve browser/export waits.
2. Canonical iterative page read view, sharing parent repair and sibling order. Pass frame context during export rather
   than repeatedly walking ancestors. Keep preview field/page/comment allowlists; test denied pages and malformed cross-page
   parents before changing scope semantics. Target deep-chain success plus equivalent ordinary export hashes.
3. Revision lookup before snapshot materialization for live documents. Keep fresh link/file checks and mutation-during-await
   coverage. Separate stored-document revision design, content cache, durable receipt and authorization. No unbounded cache.
4. Extract Canvas scene synchronization/assets/interaction and Workspace shell state by lifecycle ownership; keep one
   document/History/EditSession. Profile React before selecting narrower subscriptions. Add array-slot index for Canvas only
   with structural reorder/delete validation. No state-framework migration justified by this research.
5. Extract remaining API use cases/routers while preserving parent Hono middleware and resource checks; add queue/encode
   telemetry, then test admission bounds and cancellation before runtime mutation. Separate clients/server/PG in load tests.

File-level private-media provenance remains a separate security priority from the prior audit. No adoption/migration or
new capacity/SLO decision was made. Existing owner decisions in wiki/waiting remain pending, with no new questions required.

## Reproduction

From the checkout at eacfe7a, using Node 22.22.3:

1. Save the embedded temporary Vitest source as packages/server/src/architecture-research.test.ts.
2. Run npx vitest run packages/server/src/architecture-research.test.ts. It writes /tmp/mb-architecture-probes.json.
   The two observed runs completed in 2.64 s and 3.32 s. Outputs are copied below, including timings and errors.
3. Save the embedded graph source as scripts/architecture-research.ts; run node scripts/architecture-research.ts.
   It writes /tmp/mb-architecture-graph.json using the repository dependency extractor and TypeScript AST.
4. Remove only those two owned temporary files after retaining evidence. They are deliberately not regression tests
   that enshrine broken behavior in the permanent CI suite.

Final documentation changes: docs/architecture/optimization-review.md, README link, protected-preview feature and generated
view. Corrected the old documentation's 32-files and once-per-change snapshot claims; runtime code and acceptance criteria
were not weakened or changed.

Validation after temporary probe removal: 166 files / 1075 unit tests PASS (49.64 s); lint, typecheck, arch:check,
arch:docs generation/check and git diff --check PASS. Browser/owned-PG suites were not rerun for documentation-only changes.
Their previous eacfe7a results stay historical; this research does not certify deployment or solve the newly found defects.

## Committed implementation proposal

# Architecture optimization review

Research snapshot: 2026-11-02, runtime `eacfe7a`, branch `fix/audit-access-and-data`.
No runtime change is part of this review. Earlier traversal/lazy-route improvements remain in place.
Raw results, two probe runs, complete probe sources and environment are captured in the project wiki:
`raw/projects/penpot-ai/2026-11-02-module-build-architecture-research.md`.

The package boundaries already separate portable schema, document operations, shared edit orchestration,
renderer adapter, UI and server. The next improvements should address repeated work and ownership inside
those boundaries. Import counts and file lengths identify review areas; they do not establish runtime cost.

## Confirmed read-path problems

These are synthetic local reproductions, not production incidents. Preview probes use real preview/model/Yjs
code with stubbed versions/share adapters; the versions stub performs the same live Yjs encoding as production.
Asset probes use fake fetch and a renderer stub. No HTTP/PG/WAN/GPU capacity claim follows from them.

| Finding | Reproduction | Source |
|---|---|---|
| Asset work is bounded per invocation, not renderer | Two overlapping loads of the same 12 SVG assets issue 18 requests, peak concurrency 12; six IDs fetched twice, in both runs | `workspace/assets.ts:54`, Canvas page and flush callers |
| Projection hits still materialize full state | Five unchanged reads of a 10k-node document perform five encodes, about 10.3 MB total; median 13.3 / 14.3 ms per hit in two fresh runs | `server/preview.ts:18`, `versions.ts:46` |
| Expired media cache does not renew its fast path | Five fresh hits perform zero encodes; at +1001 ms, five unchanged hits perform five encodes in both runs | `server/preview.ts:65` |
| Deep export still overflows the JS stack | 1k-deep group chain exports; 5k and 10k chains throw RangeError in both Node 22 probe runs | `model/penpot-export.ts:479` |
| Preview and editor read different repaired forests | Two groups form a parent cycle on one valid page: canonical pageTree retains two shapes, preview returns only the page | `model/preview.ts:57`, `model/node-tree.ts:133` |
| Cache capacity is page-set entries, not files | 33 page subsets of one file evict the first projection; second run observes 68 link checks for 34 reads | `server/preview.ts:27` |

The projection object identity check proves the warm read actually hit the cache. Serialized-byte counts are
cumulative allocations/output work, not simultaneous retained heap or network bytes. Media time is advanced
through a Date.now stub; no timers or network deadlines are benchmarked. Export stack depth depends on the
runtime: 5000 is a demonstrated failing fixture, not a supported-depth boundary. The cycle probe does not
establish any expansion of authorized page scope.

## First slice: renderer-owned asset scheduler

Reserve all wanted keys before starting asynchronous work. One scheduler owns queued and running work for a
renderer lifetime; page generation and access scope identify consumers. An in-flight resource has one shared
promise and one retry chain. Releasing one page must not cancel an asset another current consumer needs.

Start with request deduplication and a shared concurrency bound, preserving current image/font parsing,
retry and authorization behavior. Add viewport priority, decoded-byte accounting and eviction only after
representative image profiling. A six-request semaphore is not a GPU memory budget.

Affected code: `workspace/assets.ts`, Canvas page/flush lifecycle, existing asset tests. The scheduler belongs
in the browser adapter layer; model/application should not acquire fetch/ImageBitmap/Renderer dependencies.
Do not introduce a global cross-user byte cache as part of this slice.

Acceptance before integration:

- Two overlapping 12-image loads issue exactly 12 fetches and at most six concurrent requests.
- Disjoint loads also share the bound; a repeated touched set joins existing promises.
- Retry runs once per shared resource; permanent denial cannot poison a new authorized scope.
- Page disposal removes unused queued work and cancels owned fetch/decode work where supported.
- Late decode results close their bitmap and cannot write to a disposed or replaced renderer.
- Existing render/export asset-settled waiting and real browser behavior remain intact.

## Second slice: canonical iterative page reads

`pageTree` already owns deterministic parent repair. Reuse it through a portable iterator/read view for
export, HTML, preview and scene consumers, retaining ordered siblings and repaired-parent semantics.
Use an explicit traversal stack. For export, pass the nearest frame in the traversal context rather than
walking all ancestors again for each shape. The temporary page index can remain request/operation scoped
initially; a long-lived incremental index introduces a separate invalidation problem.

Preview must still apply its field allowlists, supported-node rules, page ownership and comment scope.
Do not export a raw canonical document as a shortcut. A repaired edge must never pull a private page into
an allowed projection. Invalid parent/page combinations need explicit policy tests before changing output.

Acceptance: 10k deep-chain export completes with correct parents/frame IDs and order; cycle/missing-parent
fixtures agree across readers; ordinary export hashes and frozen fixtures remain stable; denied-page,
unknown-field and nested-image-source tests continue to pass. Include cross-page parents and malformed
node types, not only the two-node cycle.

## Third slice: cheap revision lookup before state materialization

Separate a document identity/revision lookup from encoding or loading its bytes. For a live document, an
unchanged projection should reuse its content before encode. A reopened Y.Doc needs a new identity even if
its counter starts at zero. A scope change needs a different projection key. Permission checks remain per
request, including the existing revalidation after an awaited storage read.

`server/persistence.ts` already skips serialization when its document revision has a committed receipt.
Reuse that revision-before-work principle. A small shared revision tracker may remove duplicated counting,
but do not merge preview content with persistence receipts or treat a cached projection as a durable save.
Do not cache authorization together with document content.

Start with live documents. Stored documents lack an explicit cheap durable revision contract in this path;
avoiding byte reads there needs a consistent DB revision/read design. Keep stored behavior unchanged until
that contract is tested. Bind any retained state/content to byte as well as entry budgets, with measured
rather than guessed quotas. An unchanged verified media entry can renew freshness; an unverified TTL hit
must not silently extend stale access forever.

Acceptance: repeated unchanged live reads encode zero additional snapshots; first/changed/reopened reads
refresh correctly; concurrent requests coalesce if materialization becomes asynchronous. Test mutation
during storage await, scope change, revocation, deletion, eviction and changes to comments/assets. Run owned
access-PG and built guest refresh/revocation tests for implementation, not just the fixture probes here.

## Fourth slice: Canvas synchronization and selective UI invalidation

Current graph: 374 production modules, 1568 local edges (1359 classified runtime), zero policy exceptions.
Selected measurements count syntactic call sites in the whole file, including helper components:

| File | Lines | Local runtime imports | useEffect calls |
|---|---:|---:|---:|
| `routes/Workspace.tsx` | 1663 | 69 | 60 |
| `workspace/Canvas.tsx` | 4080 | 42 | 29 |
| `routes/Dashboard.tsx` | 1860 | 25 | 24 |
| `server/api.ts` | 1312 | 33 | 0 |

`workspace/editor.ts` has 160 method declarations in 1652 lines. This is a maintenance/ownership signal,
not a reason to split every method into a file. The model public barrel has high fan-in by design.

Canvas already batches document events per animation frame and updates non-structural shapes incrementally.
Preserve that. Its changed-shape loop still calls `shapesRef.current.findIndex` (and top-frame findIndex) for
each changed ID. A shape-ID-to-array-slot map rebuilt with structural snapshots removes those repeated
searches. Validate reorder/removal/structural rebuild before substituting it.

`useDocumentVersion` batches one observer per document per frame, but broadcasts any node change to every
subscriber. Workspace uses that version to recalculate pages; 16 hook call sites exist in the app. Profile
React commits during an active-page edit, hidden-page edit, drag and AI batch. Then introduce page-tree,
selected-node and side-store subscriptions with stable snapshots. A new state-management framework is not
required to make subscription scope explicit.

Split by ownership: scene synchronization, asset lifetime, interaction handling and shell/panel state.
Keep one document/History/EditSession owner. Renderer-dependent completion stays in the adapter with its
undo key; do not move browser dependencies into application or create a second edit pipeline. Runtime
renderer/flush/asset globals in `workspace/renderers.ts` can become an injected session adapter as consumers
are extracted. Multiple-editor correctness is not established by current single-page usage.

## Fifth slice: explicit server use cases and bounded admission

API already has some subrouters and domain services. Extract remaining file/share/media/version routes in
small slices under the existing Hono parent middleware, preserving route ID validation, viewer policy and
fresh resource access. Separate transport parsing, use-case authorization and persistence. Avoid replacing
resource checks with one broad team-membership middleware; prior audit failures show why that is unsafe.

The live document-turn and persistence queues serialize by file, which is required for checkpoint/restore/
save ordering. Their application-level queues have no depth/byte admission bound. Payload limits constrain
one message, and PostgreSQL pool size constrains active connections; neither bounds total queued work.
This is source evidence, not a reproduced overload incident. First expose active/queued operations, wait
time, encode work and event-loop delay. Then test rejecting overload before mutation and cancelling queued
work without releasing an in-progress mutation early. Keep active-access rechecks after waiting.

Use actual per-process server measurements, separate client processes, owned PG and multiple documents
before assigning quotas or claiming capacity. Moving expensive stateless jobs to workers may help after
profiling; a live Y.Doc cannot simply be copied to a worker and mutated independently without a merge and
ordering contract.

## Preserve and defer

Keep Yjs, the model/application separation, the shared manual/AI edit session, per-file ordering and commit
receipts. Do not rewrite the stack, introduce microservices, replace the state library, or add Redis/LB
replicas solely because individual files are large. Multi-instance operation needs document ownership,
shared assets, fencing and durability/failover tests.

File-level media provenance from the preceding audit remains a separate security priority. Scheduler/cache
optimizations must not imply it is solved. Import safety budgets, image memory budgets and server admission
budgets are distinct. This review does not establish real-document FPS, approved SLOs or release readiness.

## Probe run one JSON

Captured from `/tmp/mb-architecture-probes-first.json`, SHA-256 `f05ab670508afaecb9a02a7e3f7fd84a18543b7f7b9e1c3f8bc0bf89561166b8`.

```json
{
  "revision": "eacfe7a",
  "node": "v22.22.3",
  "limits": "Synthetic in-process probes; versions/share adapters stubbed, real preview/model/Yjs paths, fake fetch for assets; no server/WAN/GPU/PG capacity claim",
  "results": {
    "preview": [
      {
        "count": 1000,
        "cold": {
          "ms": [
            33.491583000000105
          ],
          "reads": 1,
          "serializedBytes": 205033,
          "linkChecks": 0
        },
        "cached": {
          "ms": [
            2.9122089999999616,
            1.4927089999999907,
            1.4516250000000355,
            1.4362499999999727,
            1.2725840000000517
          ],
          "reads": 5,
          "serializedBytes": 1025165,
          "linkChecks": 0
        },
        "changed": {
          "ms": [
            19.756040999999982
          ],
          "reads": 1,
          "serializedBytes": 205051,
          "linkChecks": 0
        },
        "mediaFresh": {
          "ms": [
            0.051708000000076026,
            0.0038329999999859865,
            0.002417000000036751,
            0.002291999999897598,
            0.002124999999978172
          ],
          "reads": 0,
          "serializedBytes": 0,
          "linkChecks": 0
        },
        "mediaExpired": {
          "ms": [
            4.1777909999999565,
            1.8577089999999998,
            1.4077920000000859,
            1.2254580000000033,
            1.349375000000009
          ],
          "reads": 5,
          "serializedBytes": 1025255,
          "linkChecks": 0
        }
      },
      {
        "count": 10000,
        "cold": {
          "ms": [
            99.42441700000006
          ],
          "reads": 1,
          "serializedBytes": 2060846,
          "linkChecks": 0
        },
        "cached": {
          "ms": [
            13.448082999999997,
            14.30945900000006,
            13.278374999999983,
            13.088375000000042,
            13.032332999999994
          ],
          "reads": 5,
          "serializedBytes": 10304230,
          "linkChecks": 0
        },
        "changed": {
          "ms": [
            92.05345899999998
          ],
          "reads": 1,
          "serializedBytes": 2060863,
          "linkChecks": 0
        },
        "mediaFresh": {
          "ms": [
            0.013958999999886146,
            0.0020839999999680003,
            0.0009589999999661813,
            0.0011670000001231529,
            0.003000000000156433
          ],
          "reads": 0,
          "serializedBytes": 0,
          "linkChecks": 0
        },
        "mediaExpired": {
          "ms": [
            14.35183300000017,
            12.669583999999986,
            13.206957999999986,
            12.053791000000047,
            13.240999999999985
          ],
          "reads": 5,
          "serializedBytes": 10304315,
          "linkChecks": 0
        }
      }
    ],
    "cacheScope": {
      "sameFileDistinctPageSets": 33,
      "firstProjectionEvicted": true
    },
    "assets": {
      "uniqueImages": 12,
      "overlappingLoads": 2,
      "requests": 18,
      "peakConcurrentFetch": 12,
      "duplicates": [
        "/api/assets/image-6",
        "/api/assets/image-7",
        "/api/assets/image-8",
        "/api/assets/image-9",
        "/api/assets/image-10",
        "/api/assets/image-11"
      ]
    },
    "deepExport": [
      {
        "count": 1000,
        "ms": 64.97908299999995,
        "entries": 1003,
        "error": null
      },
      {
        "count": 5000,
        "ms": 656.5067080000001,
        "entries": 0,
        "error": "RangeError: Maximum call stack size exceeded"
      },
      {
        "count": 10000,
        "ms": 631.423792,
        "entries": 0,
        "error": "RangeError: Maximum call stack size exceeded"
      }
    ],
    "cycleReaders": {
      "canonicalNodes": 2,
      "previewNodes": 1,
      "previewTypes": [
        "page"
      ],
      "repaired": [
        "00000000-0000-4000-8000-000000000002"
      ]
    }
  }
}
```

## Probe run two JSON

Captured from `/tmp/mb-architecture-probes.json`, SHA-256 `e79d92c4c0970e8590cd4fb2dc1447dbfa16eef1c8fcad5ec84b31d488cb4ff9`.

```json
{
  "revision": "eacfe7a",
  "node": "v22.22.3",
  "limits": "Synthetic in-process probes; versions/share adapters stubbed, real preview/model/Yjs paths, fake fetch for assets; no server/WAN/GPU/PG capacity claim",
  "results": {
    "preview": [
      {
        "count": 1000,
        "cold": {
          "ms": [
            30.77545900000007
          ],
          "reads": 1,
          "serializedBytes": 205033,
          "linkChecks": 0
        },
        "cached": {
          "ms": [
            2.3708749999999554,
            1.7301250000000437,
            1.7561249999999973,
            1.2627919999999904,
            1.1380420000000413
          ],
          "reads": 5,
          "serializedBytes": 1025165,
          "linkChecks": 0
        },
        "changed": {
          "ms": [
            16.321083999999928
          ],
          "reads": 1,
          "serializedBytes": 205051,
          "linkChecks": 0
        },
        "mediaFresh": {
          "ms": [
            0.018707999999946878,
            0.00333299999999781,
            0.0036250000000563887,
            0.002167000000099506,
            0.002207999999995991
          ],
          "reads": 0,
          "serializedBytes": 0,
          "linkChecks": 0
        },
        "mediaExpired": {
          "ms": [
            1.6407080000000178,
            1.3657500000000482,
            1.365833000000066,
            1.1827499999999418,
            1.3190419999999676
          ],
          "reads": 5,
          "serializedBytes": 1025255,
          "linkChecks": 0
        }
      },
      {
        "count": 10000,
        "cold": {
          "ms": [
            159.21520899999996
          ],
          "reads": 1,
          "serializedBytes": 2060847,
          "linkChecks": 0
        },
        "cached": {
          "ms": [
            14.334749999999985,
            15.478833000000009,
            13.607000000000085,
            13.32725000000005,
            15.051500000000033
          ],
          "reads": 5,
          "serializedBytes": 10304235,
          "linkChecks": 0
        },
        "changed": {
          "ms": [
            109.70925000000011
          ],
          "reads": 1,
          "serializedBytes": 2060865,
          "linkChecks": 0
        },
        "mediaFresh": {
          "ms": [
            0.014791999999943073,
            0.0019579999998313724,
            0.0009589999999661813,
            0.0012080000001333246,
            0.0029999999999290594
          ],
          "reads": 0,
          "serializedBytes": 0,
          "linkChecks": 0
        },
        "mediaExpired": {
          "ms": [
            15.78408300000001,
            13.564875000000029,
            15.32870899999989,
            13.499833999999964,
            14.472291999999925
          ],
          "reads": 5,
          "serializedBytes": 10304325,
          "linkChecks": 0
        }
      }
    ],
    "cacheScope": {
      "sameFileDistinctPageSets": 33,
      "firstProjectionEvicted": true,
      "linkChecks": 68
    },
    "assets": {
      "uniqueImages": 12,
      "overlappingLoads": 2,
      "requests": 18,
      "peakConcurrentFetch": 12,
      "duplicates": [
        "/api/assets/image-6",
        "/api/assets/image-7",
        "/api/assets/image-8",
        "/api/assets/image-9",
        "/api/assets/image-10",
        "/api/assets/image-11"
      ]
    },
    "deepExport": [
      {
        "count": 1000,
        "ms": 66.35449999999992,
        "entries": 1003,
        "error": null
      },
      {
        "count": 5000,
        "ms": 714.7190409999998,
        "entries": 0,
        "error": "RangeError: Maximum call stack size exceeded"
      },
      {
        "count": 10000,
        "ms": 1122.0959579999999,
        "entries": 0,
        "error": "RangeError: Maximum call stack size exceeded"
      }
    ],
    "cycleReaders": {
      "canonicalNodes": 2,
      "previewNodes": 1,
      "previewTypes": [
        "page"
      ],
      "repaired": [
        "00000000-0000-4000-8000-000000000002"
      ]
    }
  }
}
```

## Dependency and AST census JSON

Captured from `/tmp/mb-architecture-graph.json`, SHA-256 `b77cb8de31e20700ac4dbc7f8c0882583b36ddf31eb0a1ec26f5a2a1346a1e1e`.

```json
{
  "revision": "eacfe7a",
  "files": 374,
  "localEdges": 1568,
  "runtimeEdges": 1359,
  "largest": [
    {
      "file": "packages/app/src/workspace/Canvas.tsx",
      "lines": 4080,
      "runtimeFanOut": 42,
      "runtimeFanIn": 5,
      "hooks": {
        "usePeers": 1,
        "useRef": 59,
        "useState": 23,
        "useEffect": 29,
        "useGridEdit": 1,
        "useGuides": 1,
        "useDocumentVersion": 1,
        "useMemo": 1
      },
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/workspace/Properties.tsx",
      "lines": 2765,
      "runtimeFanOut": 24,
      "runtimeFanIn": 7,
      "hooks": {
        "useState": 33,
        "useRef": 7,
        "useReorder": 1,
        "useEffect": 8,
        "useContext": 6,
        "useGridEdit": 1,
        "useVariables": 1,
        "useStyles": 1,
        "useMemo": 3,
        "useColorLibs": 1
      },
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/i18n/uk.ts",
      "lines": 2760,
      "runtimeFanOut": 0,
      "runtimeFanIn": 1,
      "hooks": {},
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/routes/Dashboard.tsx",
      "lines": 1860,
      "runtimeFanOut": 25,
      "runtimeFanIn": 1,
      "hooks": {
        "useNavigate": 1,
        "useState": 56,
        "useEffect": 24,
        "useRef": 13,
        "useTheme": 1,
        "useCallback": 3,
        "useTeamPresence": 1,
        "useBeHere": 1,
        "useMemo": 1,
        "useTellAde": 1
      },
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/routes/IconsPage.tsx",
      "lines": 1726,
      "runtimeFanOut": 6,
      "runtimeFanIn": 2,
      "hooks": {
        "useState": 36,
        "useRef": 13,
        "useEffect": 12,
        "useCallback": 3,
        "useMemo": 7,
        "useLayoutEffect": 1
      },
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/agent/AgentTab.tsx",
      "lines": 1715,
      "runtimeFanOut": 27,
      "runtimeFanIn": 1,
      "hooks": {
        "useNavigate": 1,
        "useState": 30,
        "useRef": 16,
        "useEffect": 22,
        "useMemo": 2,
        "useCallback": 2,
        "useBlender": 1
      },
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/workspace/SitemapPage.tsx",
      "lines": 1701,
      "runtimeFanOut": 8,
      "runtimeFanIn": 1,
      "hooks": {
        "useState": 13,
        "useRef": 23,
        "useCallback": 12,
        "useMemo": 5,
        "useView": 1,
        "useEffect": 13,
        "useLayoutEffect": 1,
        "useSyncExternalStore": 1
      },
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/agent/tools.ts",
      "lines": 1676,
      "runtimeFanOut": 21,
      "runtimeFanIn": 4,
      "hooks": {},
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/routes/Workspace.tsx",
      "lines": 1663,
      "runtimeFanOut": 69,
      "runtimeFanIn": 1,
      "hooks": {
        "useState": 64,
        "useEffect": 60,
        "useParams": 2,
        "useDocument": 1,
        "useNavigate": 1,
        "useDocumentVersion": 1,
        "useKept": 5,
        "usePref": 2,
        "useCallback": 13,
        "useViewPref": 12,
        "useRef": 33,
        "useTheme": 1,
        "useMemo": 11,
        "useMembers": 1,
        "useBeHere": 1,
        "useReads": 1,
        "useComments": 1,
        "useStyles": 1,
        "useAnimate": 1,
        "useMakeFiles": 1
      },
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/workspace/editor.ts",
      "lines": 1652,
      "runtimeFanOut": 6,
      "runtimeFanIn": 1,
      "hooks": {},
      "namedMethods": 160
    },
    {
      "file": "packages/app/src/routes/RefsPage.tsx",
      "lines": 1535,
      "runtimeFanOut": 6,
      "runtimeFanIn": 1,
      "hooks": {
        "useState": 31,
        "useRef": 10,
        "useEffect": 10,
        "useCallback": 2,
        "useMemo": 7,
        "useLayoutEffect": 1
      },
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/workspace/ColorPopover.tsx",
      "lines": 1418,
      "runtimeFanOut": 12,
      "runtimeFanIn": 8,
      "hooks": {
        "useState": 21,
        "useEffect": 13,
        "useRef": 10,
        "useSlide": 4,
        "useColorLibs": 3,
        "useRecentColors": 1,
        "usePref": 4,
        "useDismiss": 1,
        "useImageEdits": 1,
        "useMemo": 1,
        "useLayoutEffect": 1
      },
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/workspace/BoardPage.tsx",
      "lines": 1416,
      "runtimeFanOut": 12,
      "runtimeFanIn": 1,
      "hooks": {
        "useTheme": 1,
        "useMemo": 3,
        "useState": 12,
        "useRef": 24,
        "useEffect": 18,
        "useCallback": 15,
        "useLayoutEffect": 1
      },
      "namedMethods": 0
    },
    {
      "file": "packages/canvas/src/driver.ts",
      "lines": 1315,
      "runtimeFanOut": 5,
      "runtimeFanIn": 1,
      "hooks": {},
      "namedMethods": 87
    },
    {
      "file": "packages/server/src/api.ts",
      "lines": 1312,
      "runtimeFanOut": 33,
      "runtimeFanIn": 1,
      "hooks": {},
      "namedMethods": 0
    }
  ],
  "highestFanOut": [
    {
      "file": "packages/app/src/routes/Workspace.tsx",
      "lines": 1663,
      "runtimeFanOut": 69,
      "runtimeFanIn": 1,
      "hooks": {
        "useState": 64,
        "useEffect": 60,
        "useParams": 2,
        "useDocument": 1,
        "useNavigate": 1,
        "useDocumentVersion": 1,
        "useKept": 5,
        "usePref": 2,
        "useCallback": 13,
        "useViewPref": 12,
        "useRef": 33,
        "useTheme": 1,
        "useMemo": 11,
        "useMembers": 1,
        "useBeHere": 1,
        "useReads": 1,
        "useComments": 1,
        "useStyles": 1,
        "useAnimate": 1,
        "useMakeFiles": 1
      },
      "namedMethods": 0
    },
    {
      "file": "packages/model/src/index.ts",
      "lines": 54,
      "runtimeFanOut": 54,
      "runtimeFanIn": 82,
      "hooks": {},
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/workspace/Canvas.tsx",
      "lines": 4080,
      "runtimeFanOut": 42,
      "runtimeFanIn": 5,
      "hooks": {
        "usePeers": 1,
        "useRef": 59,
        "useState": 23,
        "useEffect": 29,
        "useGridEdit": 1,
        "useGuides": 1,
        "useDocumentVersion": 1,
        "useMemo": 1
      },
      "namedMethods": 0
    },
    {
      "file": "packages/server/src/api.ts",
      "lines": 1312,
      "runtimeFanOut": 33,
      "runtimeFanIn": 1,
      "hooks": {},
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/agent/AgentTab.tsx",
      "lines": 1715,
      "runtimeFanOut": 27,
      "runtimeFanIn": 1,
      "hooks": {
        "useNavigate": 1,
        "useState": 30,
        "useRef": 16,
        "useEffect": 22,
        "useMemo": 2,
        "useCallback": 2,
        "useBlender": 1
      },
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/routes/Dashboard.tsx",
      "lines": 1860,
      "runtimeFanOut": 25,
      "runtimeFanIn": 1,
      "hooks": {
        "useNavigate": 1,
        "useState": 56,
        "useEffect": 24,
        "useRef": 13,
        "useTheme": 1,
        "useCallback": 3,
        "useTeamPresence": 1,
        "useBeHere": 1,
        "useMemo": 1,
        "useTellAde": 1
      },
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/workspace/Properties.tsx",
      "lines": 2765,
      "runtimeFanOut": 24,
      "runtimeFanIn": 7,
      "hooks": {
        "useState": 33,
        "useRef": 7,
        "useReorder": 1,
        "useEffect": 8,
        "useContext": 6,
        "useGridEdit": 1,
        "useVariables": 1,
        "useStyles": 1,
        "useMemo": 3,
        "useColorLibs": 1
      },
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/agent/tools.ts",
      "lines": 1676,
      "runtimeFanOut": 21,
      "runtimeFanIn": 4,
      "hooks": {},
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/routes/Present.tsx",
      "lines": 1103,
      "runtimeFanOut": 21,
      "runtimeFanIn": 1,
      "hooks": {
        "useParams": 2,
        "useDocument": 1,
        "useSharedDocument": 1,
        "useNavigate": 1,
        "useDocumentVersion": 1,
        "useState": 30,
        "useMemo": 7,
        "useMembers": 1,
        "useReads": 1,
        "useComments": 1,
        "useEffect": 10,
        "useRef": 14,
        "useTheme": 1,
        "useLayoutEffect": 3
      },
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/main.tsx",
      "lines": 96,
      "runtimeFanOut": 19,
      "runtimeFanIn": 0,
      "hooks": {},
      "namedMethods": 0
    }
  ],
  "highestFanIn": [
    {
      "file": "packages/app/src/i18n/index.ts",
      "lines": 69,
      "runtimeFanOut": 1,
      "runtimeFanIn": 97,
      "hooks": {},
      "namedMethods": 0
    },
    {
      "file": "packages/model/src/index.ts",
      "lines": 54,
      "runtimeFanOut": 54,
      "runtimeFanIn": 82,
      "hooks": {},
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/ui/icons.tsx",
      "lines": 455,
      "runtimeFanOut": 0,
      "runtimeFanIn": 73,
      "hooks": {},
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/api.ts",
      "lines": 759,
      "runtimeFanOut": 1,
      "runtimeFanIn": 50,
      "hooks": {},
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/ui/Menu.tsx",
      "lines": 308,
      "runtimeFanOut": 2,
      "runtimeFanIn": 50,
      "hooks": {
        "useRef": 6,
        "useEffect": 3,
        "useDismiss": 1,
        "useLayoutEffect": 2,
        "useState": 2
      },
      "namedMethods": 0
    },
    {
      "file": "packages/server/src/db/index.ts",
      "lines": 9,
      "runtimeFanOut": 3,
      "runtimeFanIn": 32,
      "hooks": {},
      "namedMethods": 0
    },
    {
      "file": "packages/server/src/db/schema.ts",
      "lines": 674,
      "runtimeFanOut": 1,
      "runtimeFanIn": 28,
      "hooks": {},
      "namedMethods": 0
    },
    {
      "file": "packages/server/src/db/auth-schema.ts",
      "lines": 95,
      "runtimeFanOut": 0,
      "runtimeFanIn": 17,
      "hooks": {},
      "namedMethods": 0
    },
    {
      "file": "packages/server/src/teams.ts",
      "lines": 580,
      "runtimeFanOut": 6,
      "runtimeFanIn": 17,
      "hooks": {},
      "namedMethods": 0
    },
    {
      "file": "packages/app/src/ui/Drop.tsx",
      "lines": 39,
      "runtimeFanOut": 2,
      "runtimeFanIn": 16,
      "hooks": {
        "useState": 2
      },
      "namedMethods": 0
    }
  ]
}
```

## Temporary Vitest probe source

Captured from `/tmp/mb-architecture-probe-source.ts`, SHA-256 `bb122bd34050e74b2794c3a55c5c4a63fb0ee05503bc6a4b48878eb8d48516df`.

```typescript
// Temporary read-only probes of eacfe7a, archived with the research report.
import { test, expect, vi } from "vitest";
import { writeFileSync } from "node:fs";
import { performance } from "node:perf_hooks";
import * as Y from "yjs";
import { Document, ROOT, exportPenpotFile, pageTree, projectPreview } from "@module-build/model";
import type { Node } from "@module-build/model";
import type { Renderer, Shape } from "@module-build/canvas";
import { loadImages } from "../../app/src/workspace/assets.ts";

const source = vi.hoisted(() => ({ live: null as unknown, reads: 0, bytes: 0, links: 0, pages: null as string[] | null }));
vi.mock("./versions.ts", async () => {
  const Yjs = await import("yjs");
  return {
    liveDocumentOf: () => source.live,
    currentState: async () => {
      source.reads++;
      const state = Yjs.encodeStateAsUpdateV2(source.live as Y.Doc);
      source.bytes += state.length;
      return state;
    },
  };
});
vi.mock("./share.ts", () => ({ shareLinkById: async () => { source.links++; return { fileId: "scopes", pages: source.pages }; } }));
import { fileView, fileMedia, previewOf } from "./preview.ts";

const results: Record<string, unknown> = {};
const id = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12,"0")}`;
function fixture(n: number, deep = false) {
  const d = new Document();
  d.doc.transact(() => {
    d.nodes.set(id(1), new Y.Map(Object.entries({ type: "page", page: id(1), parent: ROOT, index: "a0", name: "Page" })));
    for (let i=0; i<n; i++) d.nodes.set(id(i+2), new Y.Map(Object.entries({ type: "group", parent: deep && i ? id(i+1) : id(1), page: id(1), index: "a0", name: `Node ${i}`, x: i, y: 0, width: 10, height: 10 })));
  });
  return d;
}
function counters() { return { reads: source.reads, bytes: source.bytes, links: source.links }; }
async function timed(fn: () => Promise<unknown>, count: number) {
  const before = counters(), ms: number[] = [];
  for (let i=0;i<count;i++) { const start=performance.now(); await fn(); ms.push(performance.now()-start); }
  const after=counters();
  return { ms, reads: after.reads-before.reads, serializedBytes: after.bytes-before.bytes, linkChecks: after.links-before.links };
}

test("architecture research probes preserve observed behavior without runtime changes", async () => {
  const previews=[];
  for (const count of [1000,10000]) {
    const d=fixture(count); source.live=d.doc;
    try {
      const file=`file-${count}`;
      const cold=await timed(()=>fileView(file),1);
      const initial=await fileView(file);
      const cached=await timed(async()=>{const out=await fileView(file);expect(out!.nodes).toBe(initial!.nodes);},5);
      d.nodes.get(id(2))!.set("name","Changed");
      const changed=await timed(async()=>{const out=await fileView(file);expect(out!.nodes.find(n=>n.id===id(2))!.name).toBe("Changed");},1);
      let now=10000;
      const date=vi.spyOn(Date,"now").mockImplementation(()=>now);
      try {
        await fileMedia(file,()=>true);
        const mediaFresh=await timed(()=>fileMedia(file,()=>true),5);
        now+=1001;
        const mediaExpired=await timed(()=>fileMedia(file,()=>true),5);
        previews.push({count,cold,cached,changed,mediaFresh,mediaExpired});
      } finally { date.mockRestore(); }
    } finally { d.doc.destroy(); source.live=null; }
  }
  results.preview=previews;

  const scoped = new Document(); source.live=scoped.doc;
  try {
    for(let i=0;i<33;i++) scoped.nodes.set(id(i+1),new Y.Map(Object.entries({type:"page",page:id(i+1),parent:ROOT,index:"a0",name:`Page ${i}`})));
    source.pages=[id(1)];const first=await previewOf("link","scopes");
    for(let i=1;i<33;i++){source.pages=[id(i+1)];await previewOf("link","scopes");}
    source.pages=[id(1)];const again=await previewOf("link","scopes");
    expect(again!.content.nodes).toEqual(first!.content.nodes);
    results.cacheScope={sameFileDistinctPageSets:33,firstProjectionEvicted:again!.content!==first!.content,linkChecks:source.links};
  } finally { scoped.doc.destroy(); source.live=null; }

  let release!:()=>void; const gate=new Promise<void>(resolve=>release=resolve);
  let active=0,peak=0;const requests:string[]=[];const stored=new Set<string>();
  vi.stubGlobal("fetch",async(url:string)=>{requests.push(url);active++;peak=Math.max(active,peak);await gate;active--;return new Response("<svg/>",{headers:{"content-type":"image/svg+xml"}});});
  const r={disposed:false,isImageCached:(key:string)=>stored.has(key),storeImageBytes:(_s:string,key:string)=>stored.add(key)} as unknown as Renderer;
  const shapes=Array.from({length:12},(_,i)=>({id:`shape-${i}`,fills:[{kind:"image",id:`image-${i}`,mtype:"image/svg+xml"}]})) as unknown as Shape[];
  try {
    const one=loadImages(r,shapes,()=>{}),two=loadImages(r,shapes,()=>{});
    release();await Promise.all([one,two]);
    expect(stored.size).toBe(12);
    results.assets={uniqueImages:12,overlappingLoads:2,requests:requests.length,peakConcurrentFetch:peak,duplicates:requests.filter((url,i)=>requests.indexOf(url)!==i)};
  } finally { vi.unstubAllGlobals(); }

  const depths=[];
  for(const count of [1000,5000,10000]) {
    const d=fixture(count,true);
    try {
      const start=performance.now();let entries=0,error:string|null=null;
      try{entries=exportPenpotFile(d,{id:id(0),name:"Deep"}).entries.size;}catch(e){error=String(e);}
      depths.push({count,ms:performance.now()-start,entries,error});
    } finally {d.doc.destroy();}
  }
  results.deepExport=depths;

  const cycle=fixture(2);
  try {
    cycle.nodes.get(id(2))!.set("parent",id(3));cycle.nodes.get(id(3))!.set("parent",id(2));
    const tree=pageTree(cycle.nodesOfPage(id(1)) as Node[],id(1));const view=projectPreview(cycle,[id(1)]);
    results.cycleReaders={canonicalNodes:tree.byId.size,previewNodes:view.nodes.length,previewTypes:view.nodes.map(n=>n.type),repaired:tree.repaired};
  } finally {cycle.doc.destroy();}
  writeFileSync("/tmp/mb-architecture-probes.json",JSON.stringify({revision:"eacfe7a",node:process.version,limits:"Synthetic in-process probes; versions/share adapters stubbed, real preview/model/Yjs paths, fake fetch for assets; no server/WAN/GPU/PG capacity claim",results},null,2));
},60000);
```

## Temporary graph census source

Captured from `/tmp/mb-architecture-graph-source.ts`, SHA-256 `9b408a96f461ae241b4c6c23be730e29fbcc34873b51150a850cb816840085ec`.

```typescript
import { extractGraph } from "../architecture/extract.ts";
import { readFileSync, writeFileSync } from "node:fs";
import ts from "typescript";
const graph=await extractGraph();
const runtime=graph.edges.filter(e=>e.kind==="runtime");
const metrics=graph.files.filter(f=>/\.(ts|tsx)$/.test(f)).map(file=>{
 const code=readFileSync(file,"utf8"),ast=ts.createSourceFile(file,code,ts.ScriptTarget.Latest,true,file.endsWith("tsx")?ts.ScriptKind.TSX:ts.ScriptKind.TS);
 const hooks:Record<string,number>={};let namedMethods=0;
 function visit(n:ts.Node){if(ts.isCallExpression(n)&&ts.isIdentifier(n.expression)&&/^use[A-Z]/.test(n.expression.text)){const k=n.expression.text;hooks[k]=(hooks[k]??0)+1;}if(ts.isMethodDeclaration(n))namedMethods++;ts.forEachChild(n,visit);}
 visit(ast);
 return {file,lines:code.split("\n").length-1,runtimeFanOut:new Set(runtime.filter(e=>e.from===file).map(e=>e.to)).size,runtimeFanIn:new Set(runtime.filter(e=>e.to===file).map(e=>e.from)).size,hooks,namedMethods};
});
writeFileSync('/tmp/mb-architecture-graph.json',JSON.stringify({revision:'eacfe7a',files:graph.files.length,localEdges:graph.edges.length,runtimeEdges:runtime.length,largest:[...metrics].sort((a,b)=>b.lines-a.lines).slice(0,15),highestFanOut:[...metrics].sort((a,b)=>b.runtimeFanOut-a.runtimeFanOut).slice(0,10),highestFanIn:[...metrics].sort((a,b)=>b.runtimeFanIn-a.runtimeFanIn).slice(0,10)},null,2));
```
