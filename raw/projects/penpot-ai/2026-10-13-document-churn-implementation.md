# module.build-next — one-server document churn and reconnect attribution

Date: 2026-10-13. User: «Давай», continuing document lifecycle checks and reconnect profiling.
Plan captured before code: `raw/notes/2026-10-13-module-build-document-churn.md`, wiki commit `9832450`.
Code: `9c8df3067181064f4b9d2b8d9bc2834964df746f`, based on `d6ef1c2f1924fdc9f49473a7246c5fae44a20266`.
Feature: MB-LIFECYCLE-002. Local only; no push, PR, deploy, live account/DB or old module.build changes.

## Implemented

- `scripts/workload/churn.ts`: one real createDocumentServer and a separate anchor provider remain
  alive through bounded target-file cycles. Reused name on odd cycles, distinct names on even cycles.
- Open 2/8 fresh clients; compare initial saved semantic design; ten distinct-shape edits per client;
  verify peer/server convergence, explicit save receipts and stored hash/digest. Close all target
  providers/sockets/docs; wait for native last-client unload, without force-unload or server.destroy.
- Open a fresh provider, compare saved design, close and wait for natural unload again. Exactly two
  storage loads per cycle are asserted. Anchor stays connected, accepts another edit and saves it.
- `scripts/workload/census.ts`: full-GC constructor counts only, never retained object references.
  Each cycle must equal the live-server/anchor baseline; final shutdown must equal initial counts.
  Reports contain numbers/strings, and the memory store owns bytes, not Y.Docs.
- `npm run bench:churn` selects lifecycle `--mode documents`. Existing `bench:lifecycle` defaults to
  `--mode servers`; duplicate/unknown modes and repeats outside 1..10 fail. Full/quick profiles remain
  bounded (1k/2, 10k/2, 10k/8), child environment minimal, 1536 MiB old-space cap, 180 s deadline.
- `fixtureSnapshot` returns fixture bytes/scalars without its source Y.Doc. `withSnapshot` scopes
  synchronous verification and destroys on success, callback error and invalid update bytes. The
  collaboration harness no longer retains scratch docs in its array until the end of each scenario.
- Reports explicitly label `measurementMethod: scoped-snapshots-v2`. This changes harness allocation
  lifetime, not production performance. Fixture content, checks, production behavior and artificial
  storage delay are unchanged. `git diff d6ef1c2..9c8df30 -- packages package-lock.json` is empty.
- Feature/AC/contracts/flow registered; generated docs, README and architectural decision notes updated.

## Test-first evidence

- New churn CLI test failed first with `Unsupported benchmark option: --mode documents`; input
  rejection test passed. Missing mode was harness coverage, not a newly reproduced runtime bug.
- New snapshot disposal test failed first with `withSnapshot is not a function`; afterwards checks
  destroy on success, callback throw and invalid bytes, without destroying the original fixture.
- Focused workload/lifecycle/churn suite: 14 passed. Full suite later: 443 passed.
- No production defect was demonstrated by the one-server churn scenario, so no production patch,
  storage/sync/restore change, dependency upgrade or new resource/conflict policy was introduced.

## Clean-commit verification

Clone: `/private/tmp/module-build-churn-verify.E2gezY/checkout`, detached at `9c8df3067181064f4b9d2b8d9bc2834964df746f`.
Node 22.22.3. `npm ci --ignore-scripts --no-audit --no-fund`: 525 packages. Baseline clone for comparison:
`/private/tmp/module-build-lifecycle-verify.52qmMu/checkout`, clean detached `d6ef1c2`.

- `npm test`: 443 tests / 52 files, 8.42 s.
- `npm run typecheck`: all workspace, spike and architecture projects passed.
- `npm run arch:check`: 192 production modules, 718 local edges, 14 features, same 2 exact exceptions.
- `npm run arch:docs -- --check` and `git diff --check`: passed.
- `npm run test:access:postgres`: 31 tests, 9.58 s, owned disposable DB.
- `npm run test:persistence:postgres`: 3 tests, 1.93 s, owned disposable DB.
  Both test containers and their test-data volumes were removed by their owning script; no user DB touched.
- `npm run test:persistence:browser`: 1 Workspace regression suite passed, 38.45 s. Only ignored
  renderer JS/WASM artifacts were copied into the clean checkout; isolated test servers, no live account.
- `arch:context MB-LIFECYCLE-002`: clean revision, policy.ok true, content SHA-256
  `e4a13653d3f3352aa530c837202f35b1a8d91dcc83127edc7dc2aa1f7843d3b2`.

## One-server and shutdown census

`npm run bench:churn -- --profile full --repeats 5`: all 15 cycles passed. Each workload has one
fresh child; all five cycles within that workload share one live server and anchor. Names are
`reused`, `file-2`, `reused`, `file-4`, `reused`. Each cycle includes two natural unloads and two loads.

Initial counts (Server, Y.Doc, provider, provider socket): `(0,1,0,0)`. Live baseline and every cycle:
`(1,3,1,1)`. One Y.Doc is a library prototype; two actual documents are server/client anchor copies.
Final shutdown returns to `(0,1,0,0)` in all cases. No additional tracked objects accumulated.
Observed between-cycle heap: 1k/2 12.92–13.50 MiB; 10k/2 12.90–13.43; 10k/8 13.55–13.66.
Heap/RSS are observations, not thresholds or proof about every allocation/native resource.

`npm run bench:lifecycle -- --profile full --repeats 3`: all 9 whole-server lifecycle cycles passed
under the revised harness; counts returned to the initial baseline each time.

## Timing rerun — a new harness method, not production speedup

`npm run bench:collaboration -- --profile full --repeats 3`: 9 measured samples + 9 excluded warmups,
all correctness assertions passed. Separate children per measured sample. Method scoped-snapshots-v2.

| Shapes / clients | Sync median ms | Restore median ms | Reconnect median [min,max] ms | Total median ms | Max RSS MiB |
|---|---:|---:|---:|---:|---:|
| 1k / 2 | 94.1 | 61.7 | 64.3 [39.5,71.2] | 369.5 | 196.8 |
| 10k / 2 | 569.9 | 271.3 | 336.8 [164.1,348.3] | 1982.9 | 700.6 |
| 10k / 8 | 1606.9 | 238.4 | 407.2 [400.9,412.5] | 3514.4 | 1129.3 |

Large-case post-cleanup heap after GC: 13.38–14.03 MiB. Max RSS includes warmup and both client/server
plus checks. Three samples are not tail percentiles, a production budget or evidence of general speedup.

## CPU/GC attribution and negative finding

Diagnostic scripts retained as `2026-10-13-churn-profile.mjs` and `2026-10-13-churn-census.mjs` in this
raw directory. Run with Node 22, `--expose-gc`, `--max-old-space-size=1536`, minimal PATH and explicit clean
checkout argument. CPU invocation arguments are `<2|8> <before-clean|after-clean> <checkout>`; census:
`<checkout> <count-before|count-after>`. Their generated output directory is the recorded local temporary
path `/private/tmp/module-build-churn-profile.zFFSKc`; change that destination in a working copy to rerun.

Separate forced-GC census, 24 shapes/2 clients: before reconnect 7 → 4 Y.Docs; before final design
verification 9 → 4; before cleanup 10 → 4. Both return to 1 after cleanup. This directly confirms
unnecessary within-scenario scratch retention, not an unbounded post-cleanup leak. These forced-GC
counting runs are deliberately separate from latency measurements.

Four inspector/PerformanceObserver runs: one excluded warmup and one profiled 10k-shape sample for
each clean revision/client count, sequentially after tests/churn finished. Approximate GC intersection
uses the progress start plus measured duration; progress callbacks slightly precede the internal timer.

| Clients | Revision/method | Reconnect ms | GC intersecting timed reconnect ms | Heap at reconnect MiB |
|---|---|---:|---:|---:|
| 2 | d6ef1c2 / retained scratch | 380.5 | 32.6 | 410.3 |
| 2 | 9c8df30 / scoped scratch | 508.1 | 57.3 | 311.2 |
| 8 | d6ef1c2 / retained scratch | 346.8 | 35.9 | 759.7 |
| 8 | 9c8df30 / scoped scratch | 347.4 | 35.0 | 631.8 |

GC is a substantial whole-scenario sampled cost, but GC alone does not explain reconnect duration.
CPU call paths include Yjs `createDeleteSetFromStructStore` → `writeStateAsUpdate` → `writeSyncStep2`
on both server and provider, plus checkpoint preparation and encoding/integration. A progress interval
also includes later untimed pair verification, so it must not be mistaken for timed reconnect itself.
Profiler sampling adds overhead; one profile per configuration does not prove a causal latency change.

**Rejected explanation:** removing unnecessary scratch retention did NOT consistently reduce reconnect
latency. It improves harness ownership/live-object counts, but is not a fix for the historical slower
reconnect observation after shutdown cleanup. The exact historical regression cause remains unproven.
Next safe technical step: isolate server/client sync encoding (especially delete-set scans) from checkpoint
preparation, save and GC with phase-specific repeatable evidence, before deciding on a runtime optimization.

## Evidence archive and scope

- `2026-10-13-document-churn-report.json`, SHA-256 `6b9ac5c3b16b31ab9213410da7b7f07d752b551f29ea709c8770a2732ac6c2c7`.
- `2026-10-13-churn-lifecycle-report.json`, SHA-256 `036dcce76ceb27d2c7b7bf88aab54279184dc4f299fd8cc57be700fba86446c1`.
- `2026-10-13-churn-workload-report.json`, SHA-256 `cc46c69abc95885fb6995dc520a01afb11151943724dbfe0513a45c3a32254dc`.
- `2026-10-13-churn-profiling-summary.json`, SHA-256 `3966a0ae03add52ca10044f80898ada93c1278575c2902166ea4fd3081e7f483`.
  Retains clean revisions, full correctness samples, phase/GC summaries, whole-scenario sampled hotspots,
  delete-set call paths and count probes. Full inspector traces remain in recorded local temp paths;
  their hashes are retained in the summary, not mislabeled as fully archived traces.
- Profile script SHA-256 `d157f4df301a324da0b29e4186a0af64cff61d92aee711ae4a7413ffec1ef9f7`;
  census script `52890cd43827c10a3f3ec2d611fd174f7ebd4a0d0a1f44656e9dfa7d4fdd5636`.

Not a multi-day soak, arbitrary document-size ceiling, browser/IDB/native-handle leak proof, real DB/WAN
workload baseline, approved SLO/conflict policy, full security audit or release readiness. NFR and offline
conflict questions remain open. The transport compatibility shim from MB-LIFECYCLE-001 remains unchanged.
Unrelated i18n/uk.ts, styles.css, SitemapPage.tsx and packages/e2e/sitemap-more.mjs edits were preserved.
Existing raw evidence was not modified; canonical wiki hubs/waiting/log updated separately.
