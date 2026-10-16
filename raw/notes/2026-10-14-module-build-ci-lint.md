# module.build-next: JS/TS lint gate

Date: 2026-10-14. User supplied “Lint JS/TS code” and asked “ми можемо ось це імплементувати?”.
Implementation inspected and changed in `/Users/bogdanmatviiv/module.build-next`, based on `c3bfbf3` with existing local UI edits.

- Added exact dev dependencies ESLint 10.12.0 and @typescript-eslint/parser 8.71.2, with npm lockfile.
- `eslint.config.mjs`: explicit 26-rule syntax-level correctness policy; owned JS/MJS/CJS/JSX/TS/TSX/MTS/CTS.
- `npm run lint` runs `eslint . --max-warnings 0`; inline rule suppression is disabled.
- `.github/workflows/ci.yml` runs “Lint JS/TS code” immediately after `npm ci`, before typecheck, on push and pull_request.
- Scope includes source, tests, scripts, config and spikes; excludes dependencies, generated output, renderer/vendor code and generated data/reference directories.
- Removed obsolete suppression comments; Promise executors now have statement bodies without ignored return values. Invalid bridge URL still rejects and exits early.
- PostgreSQL runner refuses foreign-container cleanup with a nonzero exit code without throwing an explicit replacement error from finally. Ownership check and exact container cleanup remain.
- Added MB-LINT-001 with three regression tests: invalid JS/TS/TSX and valid TSX, coverage/ignore paths, inline suppression rejection. Updated generated architecture docs and working instructions.

Verified locally with Node 22.23.3:

- Lint: 395 files, zero errors and warnings (includes existing local untracked e2e script).
- typecheck, arch:check (193 modules, 719 edges, 2 existing exceptions, 17 features), arch:docs -- --check, git diff --check: passed.
- npm test: 62 files, 550 tests passed, including the three lint regressions.
- test:persistence:postgres: 3 passed; test:access:postgres: 43 passed. Both owned disposable containers and test volumes were removed by the runner.
- npm ci --dry-run --ignore-scripts --no-audit --no-fund: passed; not a fresh installation test.

Limits: local working-tree evidence, not a remote CI run or required merge protection. Changes were not pushed during this task. No formatting, unused-variable, React Hooks, type-aware lint or dependency-security rules were added. Browser E2E was not run. Existing user UI changes were preserved; SitemapPage only lost one obsolete lint directive as part of this task.
