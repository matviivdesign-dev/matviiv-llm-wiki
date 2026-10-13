# module.build-next — real WebSocket checkpoint retry opportunity

Date: 2026-10-14 (Europe/Kyiv). User: «продовжуй».
Plan recorded before code: wiki `55d4423`, `raw/notes/2026-10-14-module-build-ws-retry.md`.
Baseline: `fffd7e3a14842623959a201edb56b3951aab925f`.
Accepted local code: `1e6c25e920a2d8a1746761777c059d7ea7e45c9e` (main).

## Implemented boundary

Extended MB-WORKLOAD-003 with REUSE-AC6/7/8, 15 default-suite tests and a bounded real-loopback WS
diagnostic. `scripts/workload/checkpoint-retry-probe.ts` scopes the original copied beforeSync hook using
AsyncLocalStorage and observes the actual checkpoint writer. The existing byte memo runs in shadow,
compares both snapshots byte-for-byte against production, and records scalar hashes/identities/events.
The original preparation, per-file turn, current-access check and writer still run. First writer call
intentionally rejects; successful retry must obtain a save receipt and converge with peers and memory store.
No production packages or package-lock.json differ between baseline and accepted commit. No dependency,
exception or access-policy change, no production caching. README and generated architecture docs updated.

Command: `npm run bench:checkpoint-retry -- --profile full --repeats 3`.
One fresh child per node count/repetition, six cases in each, no excluded warmup. Synthetic 1k/10k rectangle
fixtures; same retained client Y.Doc across detach/re-attach. Actual Hocuspocus server/provider 4.7.0,
Yjs 13.6.33, Node v22.22.3, Apple M2 Max/arm64, Darwin 25.6.0. No .env, real identity/session, DB, renderer,
IndexedDB or external service. PATH-only child env; 1536 MiB old-space/180 s deadline; 10 s scenario waits;
16 attempt/256 event caps. Existing experimental 8 MiB/30 s memo limits; only expiry uses 100 ms TTL and
at least 130 ms deliberate delay. These are not approved production limits or global memory budgets.

## Accepted measurement result

Clean detached clone `/private/tmp/module-build-ws-retry-final.9DFCjd/checkout`, exact accepted SHA above.
Report: `/var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-ws-retry-aXUETB/report.json`.
36 scenarios passed (6 cases × 2 sizes × 3 repeats), in six distinct children; clean before and after.
Each row below describes all six repetitions of that case, not a production frequency estimate.

| Case | Second writer / six trials | Same document / update / before | Shadow hits | Observation |
|---|---|---|---|---|
| Peer keeps document loaded, no edits | 6 | yes / yes / yes | 6 | Entry survives failure and explicit retry |
| Peer edits before retry | 6 | yes / yes / no | 0 | Transaction invalidates entry; fresh preparation |
| Local draft edited before retry | 6 | yes / no / yes | 0 | Retained old entry is rejected on exact update mismatch |
| Natural last-client unload/reload | 6 | no / yes / yes | 0 | Destroy invalidates entry; load called twice, new server Y.Doc |
| Retry after diagnostic TTL | 6 | yes / yes / yes | 0 | Identical inputs do not imply retained availability |
| Current access denied on retry | 0 | not reached | 0 | No retry writer/apply; draft remains local |

All 36 first failures left the live/stored offline edit unapplied and preserved the client draft. There
were 66 actual synthetic writer calls and 30 successful callback completions, not PostgreSQL commits.
All 30 permitted retries converged with every client and stored state and received a hash-matching save
receipt. Six denied retries left server width unchanged and did not call the writer again. Peer edits
were preserved. Every scenario ended with zero memo entries/retained bytes. Kept-case retained payload
was 499,070 bytes at 1k and 5,028,550 at 10k while eligible; not peak heap or total server memory.

The result establishes a controlled actual-WS opportunity for identical failed retry, not its prevalence
in the product. Shadow preparation duplicates work and therefore is NOT a reconnect timing measurement,
performance improvement, CPU attribution, SLO or capacity result. Earlier microbenchmark speed ratios
cannot be applied to end-to-end reconnect. Healthy reconnect optimization remains unproven.

## Verification and observed harness problems

RED-first stub and adapter tests failed before implementation. A 1k retry initially failed convergence:
the document-close notification arrived while the physical socket still appeared connected; provider
connect() was consequently a no-op. Added an explicit disconnected/null-webSocket barrier before the
diagnostic retries. This is a harness fix, not a fix or reproduction in React Workspace. Rapid user Retry
while the old socket closes still needs an actual browser regression, including current HTTP preflight.

Object census was intermittently red with default V8 concurrent compilation in both the earlier pure
memo census and this WS diagnostic. Original development failure reports are preserved in the separate
`2026-10-14-checkpoint-retry-census-failures.json` (dirty baseline, not accepted evidence). The WS failure
after client-edit counted Server 1, Doc 3, provider 2, socket 2 versus baseline 0/1/0/0; no heap snapshot
was captured for that exact all-object failure, so its complete retaining path is not established.

A bounded batch of 24 default pure-memo children reproduced two count failures (1 Doc instead of 0).
Owned synthetic heap `memo-83653.heapsnapshot` showed the path:
GC roots → Handle scope / Strong roots IdentityMapBase → context.stackHead → Item.parent → YMap.doc → Doc.
`memo-83422.heapsnapshot`, captured after the count failure, no longer contained a Doc. With the diagnostic
V8 flag `--concurrent-recompilation-delay=500`, the pure memo and WS children both failed counts; the pure
memo heap showed Handle scope → closure → context.this → YMap.doc → Doc. The extra WS Doc had disappeared
by snapshot time. These are observations supporting transient compiler roots, not a blanket leak diagnosis.

The same delayed-compilation experiments passed with `--no-concurrent-recompilation`. Separately,
24 synchronous-compilation memo children passed 20 cycles each, and 12 synchronous-compilation WS children
passed six cases each; 12 default WS children also passed, illustrating the intermittent nature. Earlier
isolated scenario repeats likewise did not reproduce the original all-object retention. Three deliberately
concurrent full-suite copies hit existing 5 s graph-test timeouts; no timeouts or expected counts were relaxed.

Accepted tools now use synchronous recompilation ONLY in non-timing census/WS-shadow children, guard and
record that flag in execArgv. The old A/B timing children keep default compilation. Tests assert that
separation. No failed census is polled until green; expected counts stay exact. This isolates a measurement
factor, not production lifecycle safety. Original default-runtime all-object failure remains a limitation
to revalidate before cache adoption. Temporary heap instrumentation was removed; heaps contain only owned
synthetic data and are not copied into the wiki. Production shutdown code is unchanged.

Clean accepted verification (npm ci --ignore-scripts):

- npm test: 508 tests / 57 files (baseline 493 / 56; +15).
- npm run typecheck: all workspaces, spikes and architecture/tooling.
- npm run arch:check: 192 modules, 718 edges, 16 features, same 2 exact exceptions.
- npm run arch:docs -- --check and git diff --check passed.
- Full diagnostic above: all 36 cases, each post-GC census equals fresh baseline Server 0 / Doc 1 /
  provider 0 / socket 0 under recorded synchronous-compilation configuration. The Doc baseline includes
  the imported Hocuspocus Document prototype, not a loaded design document.
- arch:context MB-WORKLOAD-003: clean accepted SHA, 237 fingerprinted files, content hash
  `38513581b494f9bef92d9eaf7546e7ac18c211497fd67d22c71fc38f122c793e`.

The context's existing boilerplate says no node_modules but its actual list includes three better-auth
declarations. That previously recorded tooling inconsistency remains; the exact list/hash is archived.
No PG/browser rerun for this tooling-only slice; synthetic auth/storage is not durability/session evidence.
npm ci reported 18 audit findings (2 low, 10 moderate, 6 high); remediation/security certification is out
of scope. Final source checkout still contains unrelated Sitemap/uk/styles and sitemap-more.mjs edits,
not included in this commit. No push, PR, deployment, live DB access or old module.build changes.

## Decision and next step

Keep the diagnostic; production cache remains disconnected. The opportunity is specifically a failed
retry while the same unchanged server document remains loaded, not a general healthy-reconnect win.
Do not weaken document identity/invalidation to manufacture hits after unload or edits.

Next bounded check: real Workspace rapid Retry during transport closure, with draft preservation,
fresh authorization and eventual saved status. Separately resolve/revalidate default-runtime lifecycle
before any cache adoption. Only then consider an isolated end-to-end A/B integration with owned PG/access/
browser evidence, cold-path costs, production relevance and explicit global memory ownership/budget.
Conflict policy and production NFR remain the existing open product decisions.

## Archived artifact SHA-256

- checkpoint-retry-report.json: `7f0f64b0d1df0d0be7ba031170d021f0eeefe8c8cbc73c29343ca801b17966b6`
- checkpoint-retry-context.json: `5811e584f00ccbd7143a6bbcd1ff003401eb6d0a35b66a4a2453ea369aa43bdb`
- checkpoint-retry-census-failures.json: `e48004c349ac58e107f9c390384d959ef7e55f0f2ed3d00007a1495992176677`
- scripts/workload/checkpoint-retry-probe.ts: `4e65af8ab3be738cec13c6299a77eb460d63223b593ebd8fe83f1beb1f83ee67`
- scripts/workload/checkpoint-retry-scenario.ts: `fd3620dd93b0f511be17b9ba73cb50f5805cb15f2cf3e63bee2a47a3be378cf8`
- scripts/workload/checkpoint-retry.ts: `8c2d07a781b1765041c807687385ec3e371e9fbed56fcd844d52f86ce8f96d6e`
- scripts/workload/checkpoint-reuse.ts: `c4b2f1950b8be96cb63d0ea3c4d4843624f032effaea837869839ac21f30a5e9`

Artifact names above have the prefix `2026-10-14-` in this raw directory. Prior raw evidence is unchanged.
