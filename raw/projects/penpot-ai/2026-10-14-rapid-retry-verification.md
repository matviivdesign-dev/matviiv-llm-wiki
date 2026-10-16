# Clean-copy verification — Workspace rapid Retry

Date: 2026-10-14. Code: dc6caddbe5eae4cfa3cbd5d9299afbb718470721.
Checkout: `/private/tmp/module-build-rapid-retry-final.OWlopw/checkout`.
Node 22.22.3. Installed with `npm ci --ignore-scripts`.
Unchanged local renderer JS/WASM copied into ignored vendor paths; hashes below.
Executed sequentially: npm test; npm run typecheck; npm run arch:check;
npm run arch:docs -- --check; npm run test:access:postgres;
npm run test:persistence:postgres; npm run test:persistence:browser;
git status --short; git diff --check. All commands exited 0; final tracked tree clean.

```text
npm warn deprecated sliced@1.0.1: Unsupported
npm warn deprecated @esbuild-kit/esm-loader@2.6.5: Merged into tsx: https://tsx.hirok.io
npm warn deprecated @esbuild-kit/core-utils@3.3.2: Merged into tsx: https://tsx.hirok.io

added 525 packages, and audited 533 packages in 5s

82 packages are looking for funding
  run `npm fund` for details

18 vulnerabilities (2 low, 10 moderate, 6 high)

To address issues that do not require attention, run:
  npm audit fix

To address all issues (including breaking changes), run:
  npm audit fix --force

Run `npm audit` for details.
9a8120d5b2f14b9bcfa2b7f6ff53305ed08b19c7d4288cbbf68fc5a9a797d644  vendor/render-wasm/render-wasm.js
c19f59973e553e79ef6ff4cf9a3c9976167a2931177fe1fb194040b56a64d9c0  vendor/render-wasm/render-wasm.wasm
34d77f23c8f094d7da39f18028c4154ccb7376090b9b88a2fd0d99b5f9e05690  vendor/render-wasm/build.json

> module.build-next@0.0.0 test
> vitest run


 RUN  v5.0.3 /private/tmp/module-build-rapid-retry-final.OWlopw/checkout


 Test Files  58 passed (58)
      Tests  517 passed (517)
   Start at  02:01:20
   Duration  14.77s (tests 83%, import 10%, transform 7%)


> module.build-next@0.0.0 typecheck
> npm run typecheck --workspaces --if-present && tsc -p tsconfig.spikes.json && tsc -p tsconfig.architecture.json


> @module-build/app@0.0.0 typecheck
> tsc -p .


> @module-build/application@0.0.0 typecheck
> tsc -p .


> @module-build/bridge@0.0.0 typecheck
> tsc -p .


> @module-build/canvas@0.0.0 typecheck
> tsc -p .


> @module-build/model@0.0.0 typecheck
> tsc -p .


> @module-build/schema@0.0.0 typecheck
> tsc -p .


> @module-build/server@0.0.0 typecheck
> tsc -p .


> module.build-next@0.0.0 arch:check
> node scripts/architecture.ts check

Architecture OK: 193 modules, 719 local edges, 2 exact exceptions, 16 feature(s).

> module.build-next@0.0.0 arch:docs
> node scripts/architecture.ts docs --check

Generated architecture docs are current.

> module.build-next@0.0.0 test:access:postgres
> node scripts/persistence-postgres.ts access

Testing disposable PostgreSQL 04f4f5707d94 on loopback port 32839

 RUN  v5.0.3 /private/tmp/module-build-rapid-retry-final.OWlopw/checkout


 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  02:01:58
   Duration  8.03s (tests 90%, import 7%, transform 3%)

Removed the disposable test container and its test-data volume.

> module.build-next@0.0.0 test:persistence:postgres
> node scripts/persistence-postgres.ts

Testing disposable PostgreSQL 6cdfbcba77c7 on loopback port 32840

 RUN  v5.0.3 /private/tmp/module-build-rapid-retry-final.OWlopw/checkout


 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  02:02:07
   Duration  1.90s (tests 72%, import 15%, transform 13%)

Removed the disposable test container and its test-data volume.

> module.build-next@0.0.0 test:persistence:browser
> vitest run --config vitest.browser.config.ts


 RUN  v5.0.3 /private/tmp/module-build-rapid-retry-final.OWlopw/checkout


 Test Files  1 passed (1)
      Tests  1 passed (1)
   Start at  02:02:09
   Duration  49.99s (tests 100%)


```
