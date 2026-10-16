# Clean verification of default runtime lifecycle

2026-10-14. Code 84257b95d77c7e96b0d521ef2f91bffb97c9ffbb.
Checkout `/private/tmp/module-build-default-lifecycle-final.2O7vyQ/checkout`; Node 22.22.3.
Commands: npm ci --ignore-scripts; npm test; npm run typecheck; npm run arch:check;
npm run arch:docs -- --check; git diff --check;
npm run bench:default-lifecycle -- --profile full --repeats 10 --snapshots on;
git status --short. All exited 0; final tracked tree clean.

```text
npm warn deprecated sliced@1.0.1: Unsupported
npm warn deprecated @esbuild-kit/esm-loader@2.6.5: Merged into tsx: https://tsx.hirok.io
npm warn deprecated @esbuild-kit/core-utils@3.3.2: Merged into tsx: https://tsx.hirok.io

added 525 packages, and audited 533 packages in 4s

82 packages are looking for funding
  run `npm fund` for details

18 vulnerabilities (2 low, 10 moderate, 6 high)

To address issues that do not require attention, run:
  npm audit fix

To address all issues (including breaking changes), run:
  npm audit fix --force

Run `npm audit` for details.

> module.build-next@0.0.0 test
> vitest run


 RUN  v5.0.3 /private/tmp/module-build-default-lifecycle-final.2O7vyQ/checkout


 Test Files  59 passed (59)
      Tests  529 passed (529)
   Start at  13:56:40
   Duration  13.38s (tests 84%, import 10%, transform 6%)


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

> module.build-next@0.0.0 bench:default-lifecycle
> node scripts/workload/default-lifecycle.ts --profile full --repeats 10 --snapshots on

Default lifecycle 1000: child 1/10
Default lifecycle 1000: child 2/10
Default lifecycle 1000: child 3/10
Default lifecycle 1000: child 4/10
Default lifecycle 1000: child 5/10
Default lifecycle 1000: child 6/10
Default lifecycle 1000: child 7/10
Default lifecycle 1000: child 8/10
Default lifecycle 1000: child 9/10
Default lifecycle 1000: child 10/10
Default lifecycle 10000: child 1/10
Default lifecycle 10000: child 2/10
Default lifecycle 10000: child 3/10
Default lifecycle 10000: child 4/10
Default lifecycle 10000: child 5/10
Default lifecycle 10000: child 6/10
Default lifecycle 10000: child 7/10
Default lifecycle 10000: child 8/10
Default lifecycle 10000: child 9/10
Default lifecycle 10000: child 10/10
passed: /var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-default-lifecycle-ePoxsp/report.json

```
