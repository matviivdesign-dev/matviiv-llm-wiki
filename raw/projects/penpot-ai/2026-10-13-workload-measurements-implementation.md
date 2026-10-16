# Collaboration workload measurements — implementation evidence

Date: 2026-10-13. User: «Далі». Wiki-first plan: b44a5b7, before implementation.
Code: d17d12a007ad24ef5458ac11eafaac51ec43928f, local main; baseline aa5a522.
Feature: MB-WORKLOAD-001. No production runtime changes, push, PR, deployment, user DB or live-app tests.

## Implemented measurement contract

New npm run bench:collaboration command; quick profile 1,000 shapes/two clients, full profile adds
10,000/two and 10,000/eight. Deterministic simple-rectangle fixture with one page, stable IDs and Yjs v2
fingerprint; no private Penpot samples, .env, fonts/assets/WASM, HTTP accounts or new dependencies.
Actual createDocumentServer, restoreLiveVersion, checkpointMerge and WS save-receipt paths run on loopback;
auth/backup/checkpoint/document storage are explicit memory fixtures with 10 ms artificial storage delay.

Checks initial sync, ten x edits per client on distinct shapes, restore with queued y edits, offline width
change through reconnect/recovery copies, no-op reconnect and explicit save. Backup and checkpoint values,
receipt hash and every client/stored node-map semantic digest are asserted. Timings do not override failed
correctness; failed child/timeout yields a failed report and nonzero exit. CLI has bounded known options only.

Each measured repetition gets a fresh child, a same-workload excluded warmup and one measured sample.
Children use a 1536 MiB V8 old-space cap and 180-second deadline; these are harness caps, not product quotas
or a total RSS bound. Default three repeats, allowed one through ten. Raw samples, sample count/min/median/max,
CPU/event-loop metrics, start/end/post-cleanup heap, RSS/high-water mark, child IDs, versions/environment,
revision/dirty state and fixture hash are retained in a unique temporary report. No tail percentile/SLO inferred.

The first test run failed on the absent new harness module (zero collected tests); this is not evidence
of a production behavior regression. Final nine harness tests cover invalid options/workloads/numbers,
deterministic fixture, lost edit/node detection, timeout, real WS smoke, nonzero CLI errors and a real quick
CLI report with two different child PIDs and raw repeated measurements. Existing spike remains unchanged.

## Important development finding: lifecycle retention

An early harness reused one process for a warmup plus three large repetitions. The 10k/two-client case
hit its 1536 MiB old-space cap; parent correctly exited nonzero and retained a failed report at
/var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-workload-ZN6w0I/report.json.
Explicitly clearing harness arrays of destroyed docs/clients and yielding for socket-close callbacks reduced
retention, but repeated 10k/two-client starts after GC still grew about 163 → 318 → 473 MiB in one process.
No cap was raised. Fresh child per repetition prevents this carry-over from contaminating later samples;
warmup/start/post-cleanup heap stays visible. This is isolation of measurements, not a memory-leak fix.

Root retaining paths were NOT heap-profiled. Attribution to production server, transport, Yjs or harness
is not established. The safe next slice is bounded lifecycle/heap profiling to find the owners before
changing production cleanup or selecting resource limits. Do not describe these short runs as leak-free.

## Exact clean-commit verification

Clean clone: /private/tmp/module-build-workload-verify.XIJyTp/checkout, detached exact d17d12a007ad24ef5458ac11eafaac51ec43928f.
Node 22.22.3; npm ci --ignore-scripts --no-audit --no-fund installed 525 packages. Only ignored renderer glue/WASM
copied for the separate browser regression, not needed/loaded by the workload command. No .env or dirty UI files.

- npm test: 435 passed / 49 files (nine new harness tests).
- npm run typecheck: passed, workspaces/spikes/architecture and new harness sources.
- npm run arch:check: 191 modules / 717 local edges / 12 features / same two exact exceptions.
- npm run arch:docs -- --check: passed; generated model references are current.
- npm run test:access:postgres: 31 passed; test:persistence:postgres: 3 passed. Owned synthetic containers
  f58fa519af6d and 8710d75d0c63 plus their volumes were removed by the runner. No persistence/auth runtime changed.
- npm run test:persistence:browser -- --reporter=verbose: one collected suite passed, 37.54 s total;
  existing UI/AI/renderer/undo/save/local-draft/access/recovery checks, mocked HTTP metadata and isolated WS.
  Screenshots: /var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-save-ui-G3aFRF.
- git diff --check passed; clean clone stayed clean after tests and benchmark.
- MB-WORKLOAD-001 context hash: c56cdea3e1c0814124d19b1fee17f5c5e308fb20b2c00f281b0b3b82416720de,
  policy.ok=true, no errors.

## Clean workload results

After all other verification processes finished, ran npm run bench:collaboration -- --profile full.
2026-10-13 20:06:40–20:07:20 UTC; all three cases/nine measured samples plus nine warmups passed.
Machine: Apple M2 Max / 12 logical CPUs / 96 GiB RAM, darwin 25.6.0 arm64, Node v22.22.3,
Yjs 13.6.33, Hocuspocus 4.7.0. Background user/OS load is not controlled.
Original report: /var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-workload-nsbCbt/report.json.
Immutable full report: raw/projects/penpot-ai/2026-10-13-workload-measurements-report.json.
SHA-256: ed68b8741ab9771a043fcd135e28c4296d8034a347e2f488a1911cf05ddaf342.

Medians in milliseconds, three samples per row; max RSS is highest process high-water mark, MiB:

| Shapes / clients | Snapshot bytes | Initial sync | Burst | Restore + queued writes | Reconnect | Explicit save | Whole scenario | Max RSS |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1,000 / 2 | 249,518 | 83.5 | 3.3 | 61.9 | 64.8 | 14.8 | 354.3 | 230.5 |
| 10,000 / 2 | 2,514,258 | 563.0 | 3.0 | 254.5 | 154.5 | 32.8 | 1,686.1 | 1,171.8 |
| 10,000 / 8 | 2,514,258 | 1,692.0 | 8.8 | 256.6 | 169.8 | 37.9 | 3,289.2 | 1,578.5 |

Initial sync includes a save-receipt barrier for every client; restore includes controlled backup pause
and simulated storage delays. Whole scenario includes fixture/build/decode and full-design verification;
cleanup excluded. Event-loop maximum includes verification and client work: up to 677.9 ms at 10k/eight.
At 10k, measured-start heap after warmup/GC was about 160–164 MiB; after measured cleanup/GC about 315–319 MiB.
These process metrics include server, all clients, scratch fixtures/checks and warmup, not server-only capacity.
Simple rectangles/closed bursts omit rich text, assets, real documents, long history, browser/WAN, DB/auth
and sustained load. They support phase/lifecycle profiling, not an approved production limit or latency promise.

Code commit contains twelve scoped tooling/test/doc files. Existing uk.ts, styles.css, SitemapPage.tsx and
untracked packages/e2e/sitemap-more.mjs preserved. Old module.build checkout and running app untouched.
Offline conflict policy, production workload/SLO, resource-limit enforcement and release readiness remain open.
