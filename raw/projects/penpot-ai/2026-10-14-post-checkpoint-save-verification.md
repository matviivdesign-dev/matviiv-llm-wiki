# Post-checkpoint save verification — 2026-10-14

Revision: `af22c767a85964da22bd7d7d9bfde48db12f87c7`. Clean detached clone:
`/private/tmp/module-build-post-checkpoint-final.vZBAU2/checkout`.
All commands below exited 0. Output excerpts omit expected access-denial stderr;
full new scalar reports are in `2026-10-14-post-checkpoint-save-report.json`.

## Install

```text
Cloning into '/private/tmp/module-build-post-checkpoint-final.vZBAU2/checkout'...
HEAD is now at af22c76 Cover save-only retry after committed recovery checkpoints
/Users/bogdanmatviiv/module.build-next
/private/tmp/module-build-post-checkpoint-final.vZBAU2/checkout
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
```

## Unit / type / architecture / docs

Command: `node --version && git rev-parse HEAD && git status --porcelain && npm test && npm run typecheck && npm run arch:check && npm run arch:docs -- --check && git diff --check`.

```text
v22.22.3
af22c767a85964da22bd7d7d9bfde48db12f87c7

> module.build-next@0.0.0 test
> vitest run


 RUN  v5.0.3 /private/tmp/module-build-post-checkpoint-final.vZBAU2/checkout


 Test Files  60 passed (60)
      Tests  544 passed (544)
   Start at  15:10:26
   Duration  18.97s (tests 87%, import 8%, transform 5%)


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

## Owned PostgreSQL

Command: `npm run test:access:postgres && npm run test:persistence:postgres`.
These suites create their own loopback-only, ownership-labelled databases. No live database used.

```text
> module.build-next@0.0.0 test:access:postgres
> node scripts/persistence-postgres.ts access
Testing disposable PostgreSQL 79e56ce56209 on loopback port 32778
 RUN  v5.0.3 /private/tmp/module-build-post-checkpoint-final.vZBAU2/checkout
 ✓ packages/server/test/access.postgres.test.ts (35 tests) 39962ms
   ✓ RECOVERY-PG5 SAVE-PG3 1000/cookie: committed checkpoint is not a save receipt; retry keeps later edits without another pair 805ms
   ✓ RECOVERY-PG5 SAVE-PG3 10000/raw: committed checkpoint is not a save receipt; retry keeps later edits without another pair 3754ms
 Test Files  1 passed (1)
      Tests  35 passed (35)
   Start at  15:11:16
   Duration  40.96s (tests 98%, import 1%, transform 1%)
Removed the disposable test container and its test-data volume.
> module.build-next@0.0.0 test:persistence:postgres
> node scripts/persistence-postgres.ts
Testing disposable PostgreSQL b23487b64dde on loopback port 32779
 RUN  v5.0.3 /private/tmp/module-build-post-checkpoint-final.vZBAU2/checkout
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  15:11:58
   Duration  1.78s (tests 72%, import 15%, transform 13%)
Removed the disposable test container and its test-data volume.
```

Both containers and their volumes were removed by their runner. Final
`docker ps -a --filter label=module-build.test-run --format '{{.ID}} {{.Status}}'`
returned no rows. Final clean-clone `git status --porcelain` and `git diff --check` returned no output.

Both `node scripts/architecture.ts context MB-RECOVERY-001` and
`node scripts/architecture.ts context MB-PERSISTENCE-001` exited 0 from this clean checkout.
Their revision, content fingerprints, acceptance links and policy results are preserved in
`2026-10-14-post-checkpoint-save-context.json`.

No browser rerun: only tests, architecture metadata and documentation changed.
No production acceleration, crash-gap guarantee, complete tenant audit or release readiness claimed.
