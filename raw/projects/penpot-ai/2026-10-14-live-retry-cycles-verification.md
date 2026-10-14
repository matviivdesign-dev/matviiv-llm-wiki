# Live-server retry clean verification

2026-10-14. Clean checkout: /private/tmp/module-build-live-retry-final.Az8uIN/checkout
Commit: b05c590b7b91a08dca355b1bc6c0b007d4de95d5. Node 22.22.3.

Setup: npm ci --ignore-scripts succeeded (525 installed, 533 audited); reported 18 advisories
(2 low, 10 moderate, 6 high). No dependency remediation in this tooling-only change.

Command: git rev-parse HEAD && git status --porcelain && npm test && npm run typecheck &&
npm run arch:check && npm run arch:docs -- --check && git diff --check
Exit 0. Captured stdout:

```text
b05c590b7b91a08dca355b1bc6c0b007d4de95d5

> module.build-next@0.0.0 test
> vitest run


 RUN  v5.0.3 /private/tmp/module-build-live-retry-final.Az8uIN/checkout


 Test Files  60 passed (60)
      Tests  543 passed (543)
   Start at  14:23:38
   Duration  20.60s (tests 89%, import 7%, transform 4%)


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
```

Additional clean commands, exit 0:

- npm run bench:default-lifecycle -- --profile quick --repeats 1
  passed: /var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-default-lifecycle-yK48Or/report.json
  Default mode: 6 WS/shadow cases in one fresh child; no retained tracked objects.
- npm run bench:live-retry -- --profile full --repeats 3 --snapshots on
  passed: /var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-default-lifecycle-i93tx6/report.json
  36 cycles / 6 children; 3 children each at 1k/10k. Each child: one server, six cycles, then shutdown.
- node scripts/architecture.ts context MB-LIFECYCLE-002
  clean revision, policy.ok=true; 239 fingerprinted files. Context saved alongside this record.
- git status --porcelain after diagnostics: empty.
- git diff 84257b9 b05c590 -- packages package-lock.json: empty.

TDD: two initial live-cycle tests failed on the unimplemented stub (14:17 local); after
implementation passed. The parent-mode test subsequently failed on unsupported --mode live-retry,
then passed after integrating the existing child runner. Final focused run: 26 tests passed,
including 14 new CHURN-AC4/5 checks. One TypeScript failure exposed using the generic live Doc type
for getConnectionsCount; using the existing typed Hocuspocus map resolved it without a runtime change.

PG/browser not rerun: no production packages or persistence/access adapters changed.
No push, PR, deployment, live DB, old module.build writes or user-process dumps.
