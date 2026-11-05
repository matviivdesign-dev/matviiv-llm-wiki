# module.build-next: isolated browser and visual CI

Date: 2026-10-14. User asked about “Run unit & snapshot tests” and “Run UI tests on emulators (e.g. Detox)”, then authorized implementation: “роби”.
Checkout: `/Users/bogdanmatviiv/module.build-next`, local changes over `c3bfbf3`, preserving earlier lint work and unrelated UI edits.

Implemented MB-UI-CI-001:

- Existing `npm test` remains the unit/integration/frozen-JSON-contract gate; its workflow step now has a descriptive name.
- A separate `ui` job uses `ubuntu-24.04-arm`, Node 22.23.3 and Playwright 1.63.0 in a digest-pinned Linux ARM64 container (`sha256:a0f4498920a5dbac63196d9140ed738ef00470f27e2e74029abd8850b7bd5717`).
- CI restores compressed, tracked render-wasm JS/WASM (about 3.7 MiB), checking both compressed/uncompressed SHA-256, size and build metadata. It preserves differing local runtime files and fails on corrupted bundles before installation.
- Renderer build `c19f59973e55` / Penpot 2.18.3; matching patch SHA-1 `9279424b94c780e83042a5f3de72932d72d907c1`, original build recipe and upstream MPL license retained. This task did not rebuild the renderer from source or establish byte-reproducible compilation/public distribution readiness.
- Existing isolated real Workspace regression runs in Chromium with software WebGL: actual keyboard/AI edit dispatch, undo/redo, renderer layout/booleans, saving/retry, local drafts/IDB, offline/reconnect, authorization suspension and recovery/history. HTTP metadata is mocked and transport storage is isolated in memory; no live account, app, database or LLM.
- Four actual-app screenshots: login/register, light/dark, 960x720, bundled fonts, fixed English locale/timezone, no animation. Baselines inspected visually. New Playwright suite also asserts mode switching and no runtime/unexpected network errors.
- Zero retries; missing/changed snapshots fail. CI refuses snapshot-update flags. Local baseline updates require explicit `npm run test:ui:container -- --update-snapshots` followed by image review and normal comparison.
- CI uploads screenshots, trace, visual diffs/HTML reports for seven days. Local runner copies Git-visible inputs into a unique ignored `test-results/ui-container-*` checkout, installs dependencies/restores renderer there and retains reports.

Verification:

- Initial renderer test failed before implementation (missing module). Final four renderer regressions passed, including restore of the actual repository bundle into an empty directory.
- `npm run lint`, `npm run typecheck`, `npm test`: passed, 63 test files / 554 tests.
- `npm run arch:check`: 193 modules, 719 local edges, two unchanged exceptions, 18 features. Generated docs check and diff check passed.
- Clean isolated Linux ARM64 copy `test-results/ui-container-D0Ml9n`: `npm ci`, pinned renderer restore, Workspace wrapper (55.85 seconds), two visual tests/four screenshot comparisons (4.5 seconds): all passed. Trace and nine Workspace screenshots retained under its `test-results/workspace/module-build-save-ui-hemvve` directory.
- Deliberate visual failures in separate copy `test-results/ui-container-tyrYFE`: 24px form shift rejected (8,329 differing pixels); missing dark login baseline rejected without automatic approval. Both produced diagnostic artifacts and exit code 1. Main source and reviewed baselines remained unchanged.
- Explicit `CI=1 ... test:visual -- --update-snapshots` rejected by configuration before test execution.
- Development failures retained: Colima did not share the macOS system temporary directory, so the runner now uses ignored workspace test-results; x86 Chromium crashed under QEMU on this ARM host, so local and CI use native ARM64; initial visual harness mixed root Vite with app plugin, fixed by resolving both from app dependencies, matching the existing Workspace harness.

Limits: local container verification, not a remote GitHub run or required merge protection; no push in this task. Four screenshots do not cover editor/canvas pixel parity, mobile UI, accessibility or other browsers. PostgreSQL tests passed in the preceding lint task and were not repeated here. Live Penpot comparison spikes remain separate. Search index was not refreshed during this task.

References: https://playwright.dev/docs/test-snapshots ; https://playwright.dev/docs/docker ; https://github.blog/changelog/2026-01-29-arm64-standard-runners-are-now-available-in-private-repositories/
