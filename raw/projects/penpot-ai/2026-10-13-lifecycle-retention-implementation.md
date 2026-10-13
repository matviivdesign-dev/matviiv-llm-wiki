# MB-LIFECYCLE-001 — retaining path, regression and cleanup fix

2026-10-13. User: «Роби далі». Wiki-first plan `be01932`, source
`raw/notes/2026-10-13-module-build-lifecycle-retention.md` preceded implementation.
Code: `d6ef1c2f1924fdc9f49473a7246c5fae44a20266` in `/Users/bogdanmatviiv/module.build-next`.
No push/PR/deploy, old module.build, live accounts, user DB, .env or private samples used/changed.
Unrelated `uk.ts`, `styles.css`, `SitemapPage.tsx` and untracked `sitemap-more.mjs` preserved.

## Cause, not just heap growth

Synthetic process on Node 22.22.3, Yjs 13.6.33, Hocuspocus 4.7.0, crossws 0.4.15,
Darwin 25.6.0 arm64 / Apple M2 Max. Three repeated 1k-shape/2-client scenarios, then GC, a
500 ms settling delay and a heap snapshot; another 10-second idle/GC did not remove retention.
All document correctness checks still passed. Process environment was limited to PATH=/usr/bin:/bin.

Strong heap path (weak edges excluded):

```
global setInterval -> timerListMap -> TimersList[30000] -> Timeout._onTimeout
 -> closure context -> AdapterHookable.options.hooks.open -> Server
 -> configuration.onAuthenticate -> scenario callback context
 -> fixture / backup / reconnecting client document
```

Installed sources independently confirm the chain: crossws `dist/_chunks/node.mjs` lines 81–113
creates the unref'ed heartbeat, and `adapter.close()` stops it. Hocuspocus `src/Server.ts`
`runDestroy()` closes HTTP, closes document connections, flushes stores and awaits document unload,
then invokes onDestroy, but never closes the adapter. An unref'ed interval does not keep Node alive;
it still keeps callback state reachable while the process runs. No active ref'ed resource count alone
could detect this root. Native Node WebSocket was not the root of this observed retaining path.

Diagnostic files (temporary, synthetic only, not committed due size):

- `/private/tmp/module-build-lifecycle-probe.F202um/after.heapsnapshot`: 85,749,117 bytes,
  SHA256 `bfa7c002a5740afaf027539550bb0441832ff92daa3ff6a390c0d1dbbbe0ae42`.
- `transport-closed.heapsnapshot` in the same directory: 14,497,715 bytes,
  SHA256 `77c26e0498d013d2ad42ede0d8e167d99890964417dce52e84bfba596f602137`.
- `probe.mjs` and `analyze.mjs` there: manual bounded three-cycle probe and strong-edge BFS.
  The second probe temporarily wrapped Server.destroy **only in its isolated process** to call
  adapter.close afterward. It removed the retaining path and additional document/provider instances.
  This controlled diagnostic wrapper was not the final production implementation.

This confirms a destroyed-server lifecycle bug. Harness closures amplify it into retained design
documents; it does **not** prove per-file leakage in a single long-lived production server, nor a
browser/editor/renderer/IndexedDB leak. Production signal shutdown currently exits the process.

## Fail first

New `architecture/lifecycle.test.ts` ran with unchanged baseline collaboration implementation at
`d17d12a`; one behavioral test failed and one CLI rejection test passed. A separate new shutdown test
failed because adapter.close was called 0 times instead of 1 after native store/unload.
Only after these failures was the onDestroy hook added. No fixture/expectation/policy was weakened.

The before report is `2026-10-13-lifecycle-retention-before.json` next to this file, SHA256
`71ebaf0245a2179dde0a137a275c3e859890c2ec4241ae1d798e7bc9ffe11a9e`.
Command: `node scripts/workload/lifecycle.ts --profile quick --repeats 3`, exit 1.
This is explicitly a **dirty diagnostic overlay on d17d12a**, not a clean old-commit verification.
The script/feature/tests were new; the runtime collaboration code was still baseline. The original
report is `/var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-lifecycle-yRXwXD/report.json`.

| After GC | Server instances | Y.Doc count | Provider / provider-socket count | Heap MiB |
|---|---:|---:|---:|---:|
| Before run | 0 | 1 | 0 / 0 | 11.16 |
| Cycle 1 | 1 | 4 | 1 / 1 | 27.24 |
| Cycle 2 | 2 | 7 | 2 / 2 | 41.88 |
| Cycle 3 | 3 | 10 | 3 / 3 | 57.35 |

Y.Doc baseline includes one library prototype; the increase is nine actual documents after three cycles.

## Small implementation

- `createDocumentServer` uses its existing native `onDestroy` hook to call `closeDocumentTransport`.
  Native document save/unload order and idempotent destroy remain in Hocuspocus, not reimplemented.
- `packages/server/src/transport-lifecycle.ts` isolates one runtime-checked access to private
  `server.crossws.close()`. Missing/invalid shape or close failure throws, not a silent no-op.
- Pin @hocuspocus/server from ^4.7.0 to 4.7.0, same installed version/integrity; crossws remains
  lockfile 0.4.15. No upgrade/new dependency. Explicit compatibility debt, reviewed on upgrades;
  remove shim when the upstream library owns cleanup. No vendor/node_modules files edited.
- Real transport tests block storage, assert adapter close waits for document unload, verify saved
  bytes, concurrent/repeated destroy calls and an unauthenticated physical socket closing. Unit checks
  cover receiver binding, awaited completion, missing API and close failure.
- New `bench:lifecycle` reuses the existing runSample correctness scenario. One bounded child per
  workload runs repeated cycles, Node 22 `v8.queryObjects` census after full GC, heap/RSS observations,
  fixture hash, runtime versions, revision/dirty state. Minimal child env, 1536 MiB old-space cap,
  180 s timeout, shared bounded CLI options. No user-process snapshots or flaky heap-byte thresholds.
- Feature contract MB-LIFECYCLE-001, four AC links, generated architecture docs and README updated.
  Existing workload timing runner stays separate: census overhead is not counted as latency.

## Clean exact-commit verification

Detached clone `/private/tmp/module-build-lifecycle-verify.52qmMu/checkout` at `d6ef1c2`.
`npm ci --ignore-scripts --no-audit --no-fund`: 525 packages. Only ignored local render-wasm.js/.wasm
copied for browser checks; no local env or user data. All commands use the Node 22.22.3 path from Herd.

- `npm test`: **440 tests / 51 files**, 6.36 s; five added behavioral/CLI regressions.
- `npm run typecheck`: all workspaces, spikes and architecture passed.
- `npm run arch:check`: **192 modules, 718 local edges, 13 features, 2 unchanged exact exceptions**.
- `npm run arch:docs -- --check`: current.
- `npm run test:access:postgres`: **31 tests**, 10.14 s; owned container `c353c5b1c4db`, loopback 32833.
- `npm run test:persistence:postgres`: **3 tests**, 1.90 s; owned container `672e442f3925`, loopback 32834.
  Both test containers and their test-data volumes removed by the runner. User databases untouched.
- `npm run test:persistence:browser`: **1 collected suite**, 37.94 s. Actual Workspace UI/AI/renderer,
  undo/save, offline drafts/reload/access denial/recovery/checkpoint regressions, mocked HTTP metadata
  and isolated WS, not live-account or production evidence.
- `arch:context MB-LIFECYCLE-001`: clean revision, policy.ok=true; content SHA256
  `c9cf3c517280afbacc8ae6238244786facad487b27619afd4fa4b57ff7294be4`.
- `git status --short` after all checks and workloads: empty; `git diff --check` clean.

## Repeated lifecycle evidence

`npm run bench:lifecycle -- --profile full --repeats 5`, after the other test suites finished.
20:25:02.896–20:25:40.668 UTC. All **15 cycles** passed: five per 1k/2, 10k/2, 10k/8.
After **every** cycle the count equals baseline: Server=0, Y.Doc=1 (prototype), provider=0, socket=0.

| Workload | Post-cleanup/GC heap range, MiB | Fifth-cycle RSS, MiB |
|---|---:|---:|
| 1k / 2 clients | 13.01–13.64 | 124.83 |
| 10k / 2 clients | 13.02–13.69 | 205.77 |
| 10k / 8 clients | 13.55–13.80 | 258.98 |

Three-cycle like-for-like quick comparison: heap 57.35 → 13.50 MiB; extra tracked objects 3 servers /
9 documents / 3 providers / 3 sockets → zero. RSS is not expected to equal initial heap/RSS; allocators
can retain capacity. This checks four constructors, not every native resource or universal leak freedom.

Full immutable report `2026-10-13-lifecycle-retention-after.json`, SHA256
`59260ccd7eb863f556da035b303cacdae0fc922485d4a15d5cac8487ece12b10`.
Original `/var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-lifecycle-1pWOls/report.json`.

## Separate collaboration timing rerun

`npm run bench:collaboration -- --profile full --repeats 3`, 20:25:41.078–20:26:21.443 UTC,
after lifecycle profiling. All nine measured samples + nine warmups passed correctness, unchanged
fixture hashes. New immutable `2026-10-13-lifecycle-workload-after.json`, SHA256
`fa0a30de45e373787ed7fa5c9072db063fb5cbf7859de491e47bcfe9cb7997b4`.
Original `/var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-workload-rKXFPU/report.json`.

| Workload | Sync+save median ms | Restore+queued median ms | Reconnect+save median ms | Total median ms |
|---|---:|---:|---:|---:|
| 1k / 2 | 93.3 | 73.4 | 65.6 | 378.9 |
| 10k / 2 | 530.2 | 239.0 | 349.9 | 1889.5 |
| 10k / 8 | 1621.9 | 234.0 | 330.2 | 3501.4 |

Post-cleanup heap for the large workloads: **13.39–14.02 MiB**, versus roughly 315–319 MiB at the earlier
clean d17d12a baseline (see prior workload report). Median maxRSS fell from about 1172/1579 MiB to
868/1285 MiB for 10k/2 and 10k/8. This remains same-process server+clients+fixture+verification memory.
**Not a general speedup:** reconnect medians rose from 154.5/169.8 to 349.9/330.2 ms in this sample set,
and total timings rose too. No latency SLO was approved or changed; three repeats do not diagnose the
cause or establish tail percentiles. GC placement/CPU/verification should be profiled before any
performance conclusion; no timeout or correctness threshold was loosened to hide this observation.

## Next bounded step and limits

Check repeated document open/close on **one long-lived server**, distinct from recreating the entire
server. Separately attribute initial-sync/reconnect CPU/GC before optimization or resource-limit choices.
This does not select product NFRs, capacity budgets or offline conflict behavior (still wiki/waiting.md),
nor prove live deployment/backups, distributed fencing, data-format migration or WASM reproducibility.
Native signal handlers disabled in lifecycle probes; process-exit production shutdown is not a hot-restart API.
