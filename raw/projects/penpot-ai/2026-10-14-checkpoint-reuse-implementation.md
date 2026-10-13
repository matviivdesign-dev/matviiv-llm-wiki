# module.build-next — bounded prepared checkpoint reuse diagnostic

Date: 2026-10-14 (Europe/Kyiv). User: «роби далі».
Plan recorded before code: wiki `0ac6e2c`, `raw/notes/2026-10-14-module-build-checkpoint-reuse.md`.
Baseline: `9eb963536aea4074fced0d8c555ad3e1814e98c2`.
Implemented locally: `fffd7e3a14842623959a201edb56b3951aab925f` (main).

## Implemented scope

MB-WORKLOAD-003 is a diagnostic pilot, not an enabled production cache. Added the prototype and benchmark
under scripts/workload, 26 default-suite tests, feature spec, generated architecture docs and README.
No package runtime file or package-lock.json differs between baseline and accepted commit. Production
collaboration still calls the original checkpointMerge. No dependencies, policies or exceptions changed.

The memo retains one private before/update/normalized-result byte triple, keyed by actual Y.Doc identity,
exact incoming v1 update and exact fresh v2 before encoding. Misses delegate to existing checkpointMerge.
Each attempt invokes its own writer. Entries retain no writer/auth/receipt context. Copies use Uint8Array
construction because Buffer.slice would share mutable storage. Preparation is remembered before awaiting
the writer, so rejection can retry and late completion cannot resurrect a replaced/disposed entry.

Experimental limits: 8 MiB encoded payload per instance and fixed 30 s TTL, not extended by hits. Over-cap
preparation still writes but bypasses retention. Transaction/destroy/replacement/clear/dispose invalidate;
exact full-before comparison additionally guards already-open transactions and mutable plain DTOs.
Weak document ownership and unref expiry timer. These are not total heap/RSS, peak work or server-global
limits and are not approved production settings. No mutable shadow Y.Doc is cached.

## Verification

TDD: the initial forwarding stub failed 13 of 17 behavior tests. Added healthy changing state, normalized
GC/text history, child process exit and weak-owner census tests. A Buffer-input regression failed before
the Uint8Array-copy correction. Benchmark smoke failed before its CLI existed; its invalid-argument test
table was corrected after TypeScript caught tuple spreading. Final tests run against unchanged expectations.

Clean detached clone: `/private/tmp/module-build-reuse-final.2sV9wC/checkout`, exact accepted SHA above.
Node v22.22.3; npm ci --ignore-scripts. Passed:

- npm test -- --reporter=dot: 493 tests, 56 files (baseline 467; +26).
- npm run typecheck: all workspaces, spikes and architecture/tooling.
- npm run arch:check: 192 modules, 718 local edges, 2 exact exceptions, 16 features.
- npm run arch:docs -- --check, git diff --check; clean status before and after measurement.
- npm run arch:context -- MB-WORKLOAD-003: clean accepted SHA; content fingerprint
  `27756158a497dfc86c395db9314140e6a61a16c5458f08180d1d1ecfe3692ada`.

The context JSON is archived exactly. Its existing boilerplate says no node_modules while the listed
fingerprintedFiles include three resolved better-auth declaration files under node_modules. This pre-existing
context-tool inconsistency is not fixed by this diagnostic; use the actual list/hash, not that exclusion claim.
No separate PG/browser rerun: packages and lockfile are unchanged and this slice is tooling-only. Default
suite retains its existing isolated WS tests; they are not an integrated-cache test. npm ci reported 18 audit
findings (2 low, 10 moderate, 6 high); no dependency/security remediation or release-readiness claim here.

## Preparation-only measurements

Command in the clean clone: npm run bench:checkpoint-reuse -- --profile full --repeats 5.
Passed, 10 fresh A/B-pair children, five per node count; AB/BA alternating order. Same-mode excluded warmup
for each variant, explicit GC before every measured call, 1536 MiB old-space/180 s child bounds, PATH-only env.
Apple M2 Max, arm64, Darwin 25.6.0, Node v22.22.3, Yjs 13.6.33. Synthetic simple-rectangle histories.
No server/transport/storage/network latency is measured. Baseline is the existing production function,
candidate is the diagnostic wrapper in the same accepted checkout. Timing includes a no-I/O writer stub.

| Nodes | Mode | Baseline median [min–max] ms | Candidate median [min–max] ms |
|---|---|---|---|
| 1000 | Cold | 20.993 [15.730–26.782] | 21.379 [20.993–22.242] |
| 1000 | Identical failed retry | 17.124 [15.689–22.579] | 7.647 [7.407–8.263] |
| 1000 | Changing, per-pair mean | 23.539 [22.365–24.415] | 23.288 [22.166–23.651] |
| 10000 | Cold | 131.207 [118.914–149.022] | 131.986 [128.016–134.570] |
| 10000 | Identical failed retry | 143.598 [135.853–149.336] | 36.918 [34.219–67.223] |
| 10000 | Changing, per-pair mean | 158.427 [156.321–202.428] | 156.952 [153.492–160.896] |

Every exact failed retry was faster in this experiment (5/5 per size), approximately 2.24x/3.89x ratios
of medians. Both variants paid an excluded failed priming attempt; measured writer fails again and is
still called once. This is conditional preparation reuse, not durable-write success or observed retry frequency.
Cold results have no consistent win. Healthy changing sequences have zero hits, with mixed paired timing
signs (candidate faster 3/5 at each size); do not attribute small median differences to caching acceleration.
Each changing sample is the mean of five successive prepare/apply calls, not five independent experiments.
All measured output pairs match the original function byte-for-byte; live state is unchanged until explicit apply.
Hashes, original timings, counters and environment are in the report, not inferred from visible JSON alone.

Candidate retained 499,068 encoded bytes at 1k and 5,028,548 at 10k while the pair was eligible. Changing
sequences retained zero at completion. A separate fresh child ran 20 lifecycle cycles: Y.Doc census 0 before,
0 after every cycle and at end; final entries/retainedBytes both zero, 20 hits/20 misses/20 evictions. Maximum
observed post-GC heap was 8,707,808 bytes, not a hard memory limit. Additional default tests verify abandoned
documents are not rooted even without destroy, and a 60 s timer does not keep its process alive.

## Decision and next boundary

Keep the diagnostic and its tests; do not integrate or enable caching in production. This supports only a
best-case identical retry opportunity, not a faster normal reconnect. The current client detaches/disconnects
on checkpoint failure (packages/app/src/workspace/useDocument.ts), so an end-to-end retry may encounter a new
server Y.Doc, different bytes, an intervening edit or expiry. Their actual hit opportunity is not established.

Next useful experiment: isolated real-WS failed-checkpoint retry with an active peer versus last-client
unload, and intervening edits/delay; observe same-document/exact-byte opportunity without weakening freshness
or enabling production caching. Any adoption still needs owned PostgreSQL/access/browser/lifecycle evidence,
server-level ownership/budget decisions, a cold-path tradeoff and agreed NFR. No change to conflict policy.

Unrelated Sitemap/uk/styles edits and untracked packages/e2e/sitemap-more.mjs remain untouched. No push, PR,
deploy, live DB access or changes to old module.build. Existing raw evidence was neither edited nor deleted.

## Archived artifacts and source hashes (SHA-256)

- 2026-10-14-checkpoint-reuse-report.json: c6900ce5a8b5384617c1f6123a2d02be66f2e27349eddd6d2d73b14278a230e1
- 2026-10-14-checkpoint-reuse-context.json: f8541b935c92ed1393001171b44c4468f89f735c1e724ee5c38b1f8cac3bd2e5
- scripts/workload/prepared-reuse.ts: f74eb4f894fb45cd282b102835b834c17934ebed5506fce839067d3711533817
- scripts/workload/checkpoint-reuse.ts: 968b989edd070c2a50062ebe2e69552e1f94f79dd63ce19ef6b83f9f5ebf7f11
- architecture/prepared-reuse.test.ts: 736328ddf8a40d33328f5893af6538447b735ac77ca6233815293dfbb36c1950
- architecture/checkpoint-reuse-benchmark.test.ts: 1c378460e527cf9ccf6a26919acc419619f6dfe401c2a3429132ff6465bc5204
- architecture/features/checkpoint-reuse.ts: 6a2a49ca54657591452f2b52b7b36437d7249cce531fb1a102a0b5d16374d40d
