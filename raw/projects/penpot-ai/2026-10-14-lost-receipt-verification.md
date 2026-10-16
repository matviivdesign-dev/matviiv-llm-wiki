# Lost receipt verification — 2026-10-14

Revision: `53a29844dd7fc0530211201b0f082342d7f98b51`. Clean detached clone:
`/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout`. Commands below exited 0.
PG excerpts omit verbose denial/fault stderr and scalar reports, not failed assertions.
Complete two new case reports are in `2026-10-14-lost-receipt-report.json`.
No production code or dependency change; browser was not rerun.

## Install, unit, type, architecture and docs

Command: `node --version && npm ci --ignore-scripts && npm test && npm run typecheck && npm run arch:check && npm run arch:docs -- --check && git diff --check && git status --porcelain`.

```text
v22.22.3
npm warn deprecated sliced@1.0.1: Unsupported
npm warn deprecated @esbuild-kit/esm-loader@2.6.5: Merged into tsx: https://tsx.hirok.io
npm warn deprecated @esbuild-kit/core-utils@3.3.2: Merged into tsx: https://tsx.hirok.io

added 525 packages, and audited 533 packages in 17s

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


 RUN  v5.0.3 /private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout


 Test Files  61 passed (61)
      Tests  546 passed (546)
   Start at  16:14:15
   Duration  21.96s (tests 87%, import 8%, transform 5%)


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
Testing disposable PostgreSQL d80aadac40a7 on loopback port 32789
 RUN  v5.0.3 /private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout
 ✓ packages/server/test/access.postgres.test.ts (41 tests) 96486ms
   ✓ ACTIVE-AC1 cookie/revoked: already-open documents lose write/save/read access 357ms
   ✓ ACTIVE-AC1 cookie/membership: already-open documents lose write/save/read access 305ms
   ✓ ACTIVE-AC4 idle membership loss detaches only that document from a multiplexed socket 495ms
   ✓ RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned 399ms
   ✓ RECOVERY-PG4 1000/cookie: repeated SQL failure, denied retry, receipt and reload on one server 7277ms
   ✓ RECOVERY-PG4 10000/raw: repeated SQL failure, denied retry, receipt and reload on one server 31552ms
   ✓ RECOVERY-PG5 SAVE-PG3 1000/cookie: committed checkpoint is not a save receipt; retry keeps later edits without another pair 1616ms
   ✓ RECOVERY-PG5 SAVE-PG3 10000/raw: committed checkpoint is not a save receipt; retry keeps later edits without another pair 6324ms
   ✓ RECOVERY-PG6 SAVE-PG4 1000/before-apply: SIGKILL preserves committed copies and explicit recovery survives another process 3770ms
   ✓ RECOVERY-PG6 SAVE-PG4 1000/during-save: SIGKILL preserves committed copies and explicit recovery survives another process 3908ms
   ✓ RECOVERY-PG6 SAVE-PG4 10000/before-apply: SIGKILL preserves committed copies and explicit recovery survives another process 9788ms
   ✓ RECOVERY-PG6 SAVE-PG4 10000/during-save: SIGKILL preserves committed copies and explicit recovery survives another process 9263ms
   ✓ SAVE-PG5 RECOVERY-PG7 1000/cookie: commit survives lost receipt and SIGKILL; unchanged retry writes no snapshots or recovery copies 4062ms
   ✓ SAVE-PG5 RECOVERY-PG7 10000/raw: commit survives lost receipt and SIGKILL; unchanged retry writes no snapshots or recovery copies 9588ms
   ✓ RESTORE-ORDER-PG1 HTTP restores back up successive states while peer writes cannot enter the backup gap 630ms
   ✓ RESTORE-ORDER-PG2 session loss during backup prevents HTTP apply 648ms
   ✓ RESTORE-ORDER-PG2 membership loss during backup prevents HTTP apply 672ms
   ✓ RESTORE-ORDER-PG3 backup failure is unapplied; save failure is 202 and retry never repeats restore 534ms
   ✓ RESTORE-ORDER-PG4 a queued HTTP request rechecks access before creating its backup 557ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  16:14:42
   Duration  97.70s (tests 99%, import 1%)
Removed the disposable test container and its test-data volume.
> module.build-next@0.0.0 test:persistence:postgres
> node scripts/persistence-postgres.ts
Testing disposable PostgreSQL 8d77e1c19b62 on loopback port 32790
 RUN  v5.0.3 /private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  16:16:23
   Duration  2.83s (tests 80%, import 10%, transform 10%)
Removed the disposable test container and its test-data volume.
```

Guard warnings were emitted in prior crash/restore scenarios. Assertions passed; their asynchronous
cause was not independently diagnosed. This is not a claim of zero warnings or harmless cleanup.
All matching warning blocks (not the unrelated injected SQL-error output):

```text
stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 cookie/expired: already-open documents lose write/save/read access
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 cookie/expired: already-open documents lose write/save/read access
closing connection 0ab1638c-fe1e-4bf8-b20e-3879a56ebf5a (while handling 6bf7af75-0e41-4562-8647-b82840693d69) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 cookie/membership: already-open documents lose write/save/read access
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 cookie/membership: already-open documents lose write/save/read access
closing connection 8705396f-a12c-4f25-8caa-3063a46954b4 (while handling 97d03a06-0645-4b88-ae1f-be8488868cb0) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/revoked: already-open documents lose write/save/read access
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/revoked: already-open documents lose write/save/read access
closing connection 66785f90-1653-4e33-bd75-e1ca599c2eae (while handling bc742e3b-78d3-44b7-bdc4-29b38135a6d4) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/expired: already-open documents lose write/save/read access
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/expired: already-open documents lose write/save/read access
closing connection 9a448ef1-e790-4b91-bbbc-b7f98d5b2de7 (while handling c4efca5e-73ed-475e-8251-f4ac53ee649b) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/membership: already-open documents lose write/save/read access
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/membership: already-open documents lose write/save/read access
closing connection 5044bec2-72be-4c1b-935b-b44cd3b93d56 (while handling cee171cf-d481-4a90-80dc-4f31a2628f0e) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC4 idle membership loss detaches only that document from a multiplexed socket
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC4 idle membership loss detaches only that document from a multiplexed socket
closing connection c97d2f68-e914-4269-b491-fdda61e357df (while handling 64dc83f4-c61b-49e5-95cf-68cb32c9a63f) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC5 draft owner pin prevents cross-account cookie reconnect even when both can open the file
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC5 draft owner pin prevents cross-account cookie reconnect even when both can open the file
closing connection 860214d0-7bed-4680-95ee-a2979f8b4918 (while handling f8781c41-b261-4c87-9141-efc026e686ab) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC5 draft owner pin prevents cross-account cookie reconnect even when both can open the file
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC5 draft owner pin prevents cross-account cookie reconnect even when both can open the file
closing connection ec9dbf24-0367-4e08-890d-775138757357 (while handling ee598c1d-be20-42a7-9569-1651f0e38c7a) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC1 real signed cookie admits own user; no/forged credentials and supplied userId do not
[beforeSync] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC1 real signed cookie admits own user; no/forged credentials and supplied userId do not
closing connection 28b298a4-a16f-4e47-9239-87f9d6daf97c (while handling 1e994704-2a46-4fb4-a7fe-4160239b262f) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeSync (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:61:7)
    at MessageReceiver.readSyncMessage (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:251:19)
    at MessageReceiver.apply (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:190:5)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:460:6)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC4 real WS rejects anonymous, forged, other-team, missing and deleted-file admissions
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC4 real WS rejects anonymous, forged, other-team, missing and deleted-file admissions
closing connection 07c2aab8-1d6c-4e9a-a18f-55eacd6c301b (while handling 1e994704-2a46-4fb4-a7fe-4160239b262f) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned
closing connection c1a69fe2-259b-49a7-ae92-63af3c688a66 (while handling 1e994704-2a46-4fb4-a7fe-4160239b262f) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned
closing connection a8feb86c-f5fb-4998-b753-9385d6640f22 (while handling 1e994704-2a46-4fb4-a7fe-4160239b262f) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at Object.check (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:42:40)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:37)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned
closing connection 897ca105-add4-4caa-bbb7-6df5538f9a33 (while handling c340f783-7109-40ee-b685-7686b47323a4) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at Object.check (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:42:40)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:37)
    at processTicksAndRejections (node:internal/process/task_queues:103:5)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG2 failed second checkpoint rolls back the pair, retains the draft and can retry
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG2 failed second checkpoint rolls back the pair, retains the draft and can retry
closing connection 0f67a8a9-e62b-4110-af88-d8e369ce56d3 (while handling c340f783-7109-40ee-b685-7686b47323a4) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG2 failed second checkpoint rolls back the pair, retains the draft and can retry
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG2 failed second checkpoint rolls back the pair, retains the draft and can retry
closing connection 6fd26663-71b9-4dc2-a5d4-304f2cd53bb8 (while handling c340f783-7109-40ee-b685-7686b47323a4) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG2 failed second checkpoint rolls back the pair, retains the draft and can retry
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG2 failed second checkpoint rolls back the pair, retains the draft and can retry
closing connection 00a656bb-4ff9-4ea0-b3c8-7e1db50df22b (while handling 2407908e-2234-426f-92b5-6b631948bcb0) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG3 checkpoint transaction overrides async commit only locally and requires an identity
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG3 checkpoint transaction overrides async commit only locally and requires an identity
closing connection eb4d3da9-80b9-4ca1-a311-f5997ad7686d (while handling 2407908e-2234-426f-92b5-6b631948bcb0) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG3 checkpoint transaction overrides async commit only locally and requires an identity
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG3 checkpoint transaction overrides async commit only locally and requires an identity
closing connection 3f6a3d56-66f6-463d-924a-197239efcdc2 (while handling 2407908e-2234-426f-92b5-6b631948bcb0) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG6 SAVE-PG4 1000/before-apply: SIGKILL preserves committed copies and explicit recovery survives another process
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG6 SAVE-PG4 1000/before-apply: SIGKILL preserves committed copies and explicit recovery survives another process
closing connection 79eaa299-21a4-4a76-820e-7facec5d82c7 (while handling c33dd59f-9f99-43ce-88d1-7fbf7fb02d90) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG2 session loss during backup prevents HTTP apply
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG2 session loss during backup prevents HTTP apply
closing connection f93d6a0f-6e48-46cc-ba11-32a15b7b05cf (while handling 13f7cc3a-2dec-47e0-a4ba-d1c928a098b6) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG2 session loss during backup prevents HTTP apply
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG2 session loss during backup prevents HTTP apply
closing connection a6c7ea63-92f6-421a-871a-d7c2c8cfa568 (while handling 9e46782b-22e4-410c-bdb3-4c965f86ed2f) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG2 membership loss during backup prevents HTTP apply
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG2 membership loss during backup prevents HTTP apply
closing connection f2059351-ffcd-4114-b9bf-d5aeec13ab34 (while handling 3a691d10-d76e-4ff4-bd14-58a7818ec70c) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG3 backup failure is unapplied; save failure is 202 and retry never repeats restore
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG3 backup failure is unapplied; save failure is 202 and retry never repeats restore
closing connection 08305b3b-5ac2-438e-9392-dcce0903617e (while handling d6379306-4d75-444b-9371-ed85bebedf93) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG4 a queued HTTP request rechecks access before creating its backup
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG4 a queued HTTP request rechecks access before creating its backup
closing connection 57e61e9f-c033-4199-aba4-5bed3e47af0d (while handling 484bdaf3-ccc0-4dd0-ae3d-c498b90752f9) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-lost-receipt-final.Y1JnKH/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4
```

## Final safety checks

Read-only git status, owned-child/container inventory, user-file SHA-256, PIDs and HTTP health:

```json
{
  "cleanTree": "clean",
  "mainStatus": "M packages/app/src/i18n/uk.ts\n M packages/app/src/styles.css\n M packages/app/src/workspace/SitemapPage.tsx\n?? packages/e2e/sitemap-more.mjs",
  "userFileHashes": {
    "packages/app/src/i18n/uk.ts": "a721f2e620258b82e0192d7b262c990413eecd8f6c9d8f123b1661a43cf96ab8",
    "packages/app/src/styles.css": "66e0ceb21536000a4205e38c4d11fcad035ab0d0dafd4318ce68bff4a6928386",
    "packages/app/src/workspace/SitemapPage.tsx": "be21c0d1c757e6b6b34ec7077cf5a4ed9b1c9b50549631ed1555f0db30459c82",
    "packages/e2e/sitemap-more.mjs": "f37ad8ef10897ed38fc95fa64bc1867344186eec261231b3bafefc027d886d5f"
  },
  "ownedChildren": [],
  "ownedTestContainers": "none",
  "localPids": "234 node\n  235 /Users/bogdanmatviiv/Library/Application Support/Herd/config/nvm/versions/node/v22.22.3/bin/node",
  "appStatus": 200,
  "apiHealth": {
    "ok": true
  },
  "userDb": "modulebuild-next-postgres-1 127.0.0.1:5433->5432/tcp"
}
```

The four user-file hashes match the values checked before this slice; none is in `53a2984`.
No writes to user DB, .env reads, push, PR or deployment.
