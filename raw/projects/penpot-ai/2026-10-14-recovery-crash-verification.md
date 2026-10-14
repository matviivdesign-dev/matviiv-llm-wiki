# Recovery crash verification — 2026-10-14

Revision: `f5e08f1b339b24848f67f3c42b60e45fca9fc61f`. Clean detached clone:
`/private/tmp/module-build-recovery-crash-final.hsiW67/checkout`. Commands below exited 0.
PG excerpts omit verbose denial/fault stderr and prior scalar reports, not failed assertions.
Complete four new case reports are in `2026-10-14-recovery-crash-report.json`.

## Install, unit, type, architecture and docs

Command: `npm ci --ignore-scripts && npm test && npm run typecheck && npm run arch:check && npm run arch:docs -- --check && git diff --check && git status --porcelain`.

```text
npm warn deprecated sliced@1.0.1: Unsupported
npm warn deprecated @esbuild-kit/esm-loader@2.6.5: Merged into tsx: https://tsx.hirok.io
npm warn deprecated @esbuild-kit/core-utils@3.3.2: Merged into tsx: https://tsx.hirok.io

added 525 packages, and audited 533 packages in 19s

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


 RUN  v5.0.3 /private/tmp/module-build-recovery-crash-final.hsiW67/checkout


 Test Files  61 passed (61)
      Tests  545 passed (545)
   Start at  15:38:25
   Duration  22.74s (tests 87%, import 8%, transform 4%)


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

```text
> module.build-next@0.0.0 test:access:postgres
> node scripts/persistence-postgres.ts access
Testing disposable PostgreSQL b0da4615d371 on loopback port 32783
 RUN  v5.0.3 /private/tmp/module-build-recovery-crash-final.hsiW67/checkout
 ✓ packages/server/test/access.postgres.test.ts (39 tests) 86635ms
   ✓ ACTIVE-AC1 cookie/revoked: already-open documents lose write/save/read access 406ms
   ✓ ACTIVE-AC1 cookie/expired: already-open documents lose write/save/read access 324ms
   ✓ ACTIVE-AC1 cookie/membership: already-open documents lose write/save/read access 419ms
   ✓ ACTIVE-AC1 raw/revoked: already-open documents lose write/save/read access 304ms
   ✓ ACTIVE-AC1 raw/expired: already-open documents lose write/save/read access 342ms
   ✓ ACTIVE-AC1 raw/membership: already-open documents lose write/save/read access 339ms
   ✓ ACTIVE-AC4 idle membership loss detaches only that document from a multiplexed socket 536ms
   ✓ RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned 385ms
   ✓ RECOVERY-PG4 1000/cookie: repeated SQL failure, denied retry, receipt and reload on one server 8298ms
   ✓ RECOVERY-PG4 10000/raw: repeated SQL failure, denied retry, receipt and reload on one server 32387ms
   ✓ RECOVERY-PG5 SAVE-PG3 1000/cookie: committed checkpoint is not a save receipt; retry keeps later edits without another pair 1779ms
   ✓ RECOVERY-PG5 SAVE-PG3 10000/raw: committed checkpoint is not a save receipt; retry keeps later edits without another pair 5873ms
   ✓ RECOVERY-PG6 SAVE-PG4 1000/before-apply: SIGKILL preserves committed copies and explicit recovery survives another process 4664ms
   ✓ RECOVERY-PG6 SAVE-PG4 1000/during-save: SIGKILL preserves committed copies and explicit recovery survives another process 4159ms
   ✓ RECOVERY-PG6 SAVE-PG4 10000/before-apply: SIGKILL preserves committed copies and explicit recovery survives another process 9511ms
   ✓ RECOVERY-PG6 SAVE-PG4 10000/during-save: SIGKILL preserves committed copies and explicit recovery survives another process 9743ms
   ✓ RESTORE-ORDER-PG1 HTTP restores back up successive states while peer writes cannot enter the backup gap 562ms
   ✓ RESTORE-ORDER-PG2 session loss during backup prevents HTTP apply 616ms
   ✓ RESTORE-ORDER-PG2 membership loss during backup prevents HTTP apply 732ms
   ✓ RESTORE-ORDER-PG3 backup failure is unapplied; save failure is 202 and retry never repeats restore 713ms
   ✓ RESTORE-ORDER-PG4 a queued HTTP request rechecks access before creating its backup 709ms
 Test Files  1 passed (1)
      Tests  39 passed (39)
   Start at  15:39:20
   Duration  87.68s (tests 99%, import 1%)
Removed the disposable test container and its test-data volume.
> module.build-next@0.0.0 test:persistence:postgres
> node scripts/persistence-postgres.ts
Testing disposable PostgreSQL 227910b04b7a on loopback port 32784
 RUN  v5.0.3 /private/tmp/module-build-recovery-crash-final.hsiW67/checkout
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  15:40:52
   Duration  2.97s (tests 80%, import 10%, transform 10%)
Removed the disposable test container and its test-data volume.
```

Access suite also emitted mb:verification-unavailable under the first crash case and later restore cases.
All assertions passed; the asynchronous warning's cause was not independently diagnosed in this slice.
Do not interpret this output as a silent run or proof that all guard warnings are harmless.

```text
[beforeHandleMessage] mb:verification-unavailable
closing connection b49b5ed8-2785-4b47-a3e0-350bbe779dfe (while handling 7d18f9b5-2114-4f56-a14f-d6a8f45c25ed) because of exception Error: mb:verification-unavailable
```

## Final provenance and cleanup

Commands: node --version; git rev-parse HEAD; git status --porcelain; git diff --check;
docker ps -a --filter label=module-build.test-run; pgrep -fl recovery-crash-child.ts.
Only the node version and revision produced output: clean copy, no owned test containers or children remain.

```text
v22.22.3
f5e08f1b339b24848f67f3c42b60e45fca9fc61f
```

Existing dev checkout and local services; no secrets read, existing user edits retained with unchanged hashes:

```text
 M packages/app/src/i18n/uk.ts
 M packages/app/src/styles.css
 M packages/app/src/workspace/SitemapPage.tsx
?? packages/e2e/sitemap-more.mjs
a721f2e620258b82e0192d7b262c990413eecd8f6c9d8f123b1661a43cf96ab8  packages/app/src/i18n/uk.ts
66e0ceb21536000a4205e38c4d11fcad035ab0d0dafd4318ce68bff4a6928386  packages/app/src/styles.css
be21c0d1c757e6b6b34ec7077cf5a4ed9b1c9b50549631ed1555f0db30459c82  packages/app/src/workspace/SitemapPage.tsx
f37ad8ef10897ed38fc95fa64bc1867344186eec261231b3bafefc027d886d5f  packages/e2e/sitemap-more.mjs
  234 node /Users/bogdanmatviiv/module.build-next/packages/app/node_modules/.bin/vite
  235 /Users/bogdanmatviiv/Library/Application Support/Herd/config/nvm/versions/node/v22.22.3/bin/node --env-file-if-exists=.env src/main.ts
{"ok":true}
app HTTP 200
```

Feature contexts MB-RECOVERY-001 and MB-PERSISTENCE-001: clean revision, policy.ok=true.
No runtime/UI change, browser suite not repeated. No push/PR/deploy, live data or old module.build changes.
