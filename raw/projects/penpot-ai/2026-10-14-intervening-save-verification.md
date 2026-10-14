# Intervening peer retry verification — 2026-10-14

Revision `c3bfbf3a8215fc0dea4cb5580861c1be5a2006ee`; clean detached checkout `/private/tmp/module-build-peer-retry-final.NitUax/checkout`.
Node 22.22.3. Full command exited 0:
`node --version && npm ci --ignore-scripts && npm test && npm run typecheck && npm run arch:check && npm run arch:docs -- --check && git diff --check && git status --porcelain && npm run test:access:postgres && npm run test:persistence:postgres`.

## Unit type architecture and docs

```text
v22.22.3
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


 RUN  v5.0.3 /private/tmp/module-build-peer-retry-final.NitUax/checkout


 Test Files  61 passed (61)
      Tests  547 passed (547)
   Start at  16:29:07
   Duration  22.86s (tests 88%, import 8%, transform 4%)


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

## Owned PostgreSQL suites

Excerpts omit verbose injected SQL errors and scalar reports, not failed assertions.
Complete new case reports are in `2026-10-14-intervening-save-report.json`.

```text
> module.build-next@0.0.0 test:access:postgres
> node scripts/persistence-postgres.ts access
Testing disposable PostgreSQL 4fc02fc1b9ec on loopback port 32794
 RUN  v5.0.3 /private/tmp/module-build-peer-retry-final.NitUax/checkout
 ✓ packages/server/test/access.postgres.test.ts (43 tests) 82594ms
   ✓ ACTIVE-AC4 idle membership loss detaches only that document from a multiplexed socket 2324ms
   ✓ RECOVERY-PG4 1000/cookie: repeated SQL failure, denied retry, receipt and reload on one server 4331ms
   ✓ RECOVERY-PG4 10000/raw: repeated SQL failure, denied retry, receipt and reload on one server 24843ms
   ✓ RECOVERY-PG5 SAVE-PG3 1000/cookie: committed checkpoint is not a save receipt; retry keeps later edits without another pair 839ms
   ✓ RECOVERY-PG5 SAVE-PG3 10000/raw: committed checkpoint is not a save receipt; retry keeps later edits without another pair 3932ms
   ✓ RECOVERY-PG6 SAVE-PG4 1000/before-apply: SIGKILL preserves committed copies and explicit recovery survives another process 3174ms
   ✓ RECOVERY-PG6 SAVE-PG4 1000/during-save: SIGKILL preserves committed copies and explicit recovery survives another process 3070ms
   ✓ RECOVERY-PG6 SAVE-PG4 10000/before-apply: SIGKILL preserves committed copies and explicit recovery survives another process 6408ms
   ✓ RECOVERY-PG6 SAVE-PG4 10000/during-save: SIGKILL preserves committed copies and explicit recovery survives another process 6613ms
   ✓ SAVE-PG5 RECOVERY-PG7 1000/cookie: commit survives lost receipt and SIGKILL; unchanged retry writes no snapshots or recovery copies 3303ms
   ✓ SAVE-PG6 RECOVERY-PG8 1000/cookie: stale draft retry preserves intervening peer edits and deletion after lost receipt and SIGKILL 3343ms
   ✓ SAVE-PG5 RECOVERY-PG7 10000/raw: commit survives lost receipt and SIGKILL; unchanged retry writes no snapshots or recovery copies 6856ms
   ✓ SAVE-PG6 RECOVERY-PG8 10000/raw: stale draft retry preserves intervening peer edits and deletion after lost receipt and SIGKILL 7586ms
   ✓ RESTORE-ORDER-PG2 session loss during backup prevents HTTP apply 311ms
   ✓ RESTORE-ORDER-PG2 membership loss during backup prevents HTTP apply 385ms
   ✓ RESTORE-ORDER-PG3 backup failure is unapplied; save failure is 202 and retry never repeats restore 373ms
   ✓ RESTORE-ORDER-PG4 a queued HTTP request rechecks access before creating its backup 428ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  16:29:53
   Duration  83.55s (tests 99%, import 1%)
Removed the disposable test container and its test-data volume.
> module.build-next@0.0.0 test:persistence:postgres
> node scripts/persistence-postgres.ts
Testing disposable PostgreSQL 45c8d8cd4d40 on loopback port 32795
 RUN  v5.0.3 /private/tmp/module-build-peer-retry-final.NitUax/checkout
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  16:31:18
   Duration  1.90s (tests 71%, import 15%, transform 14%)
Removed the disposable test container and its test-data volume.
```

Guard warning blocks below were emitted in prior crash/restore cases. All assertions passed;
their asynchronous cause was not independently diagnosed. Not a silent-run or harmless-cleanup claim.

```text
stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 cookie/expired: already-open documents lose write/save/read access
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 cookie/expired: already-open documents lose write/save/read access
closing connection 242bdac9-9449-4217-b180-eb13072e060b (while handling ec071368-28f6-46e9-97c2-950f413a6b91) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 cookie/membership: already-open documents lose write/save/read access
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 cookie/membership: already-open documents lose write/save/read access
closing connection e729ab45-ea78-46b5-9c0d-1e7c52c63d53 (while handling 097e2905-734a-4ddd-b693-f3c1be136efc) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/revoked: already-open documents lose write/save/read access
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/revoked: already-open documents lose write/save/read access
closing connection 787fb92e-c4bd-42d8-bc4d-3f481a64e01a (while handling 11e461b6-c96a-49ad-9657-bbec0376dd43) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/expired: already-open documents lose write/save/read access
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/expired: already-open documents lose write/save/read access
closing connection ed040e8e-4768-42b4-b069-0e244571ad16 (while handling 27a15aef-4ea2-4199-a830-2eec7775e703) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/membership: already-open documents lose write/save/read access
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/membership: already-open documents lose write/save/read access
closing connection 92284030-8496-4606-9e1f-b71d09465022 (while handling b92a5ed2-939b-4eda-a846-1a32588c4296) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC4 idle membership loss detaches only that document from a multiplexed socket
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC4 idle membership loss detaches only that document from a multiplexed socket
closing connection 09012d9d-a415-4380-853c-f6a47da7e096 (while handling b1c6c64e-e7d8-4539-b7a2-cbf4b8db91b9) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC5 draft owner pin prevents cross-account cookie reconnect even when both can open the file
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC5 draft owner pin prevents cross-account cookie reconnect even when both can open the file
closing connection 069ce544-c528-41d4-bccd-5a129c92b25b (while handling 689c1030-e76a-4ff3-8bca-d286f3524e8a) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC5 draft owner pin prevents cross-account cookie reconnect even when both can open the file
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC5 draft owner pin prevents cross-account cookie reconnect even when both can open the file
closing connection fdcc2745-d0f0-4875-83a2-1f086812613c (while handling 64a915b4-6250-471e-aa2d-5e9bd2564a1d) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC1 real signed cookie admits own user; no/forged credentials and supplied userId do not
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC1 real signed cookie admits own user; no/forged credentials and supplied userId do not
closing connection b52d9e25-8b92-4c3f-b231-6ab8b389397e (while handling 73470444-c412-4be7-8bb5-c8bf82425d5c) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC4 real WS rejects anonymous, forged, other-team, missing and deleted-file admissions
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC4 real WS rejects anonymous, forged, other-team, missing and deleted-file admissions
closing connection 3b1408e3-a8b7-4bd0-ad8b-469ad473fb5e (while handling 73470444-c412-4be7-8bb5-c8bf82425d5c) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned
closing connection 4481a387-8c80-49ca-938b-ef012fcf7c73 (while handling 73470444-c412-4be7-8bb5-c8bf82425d5c) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned
closing connection 9fe5e62a-3f9b-45a2-8b40-52f271269817 (while handling 73470444-c412-4be7-8bb5-c8bf82425d5c) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at Object.check (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:42:40)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:37)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned
[beforeSync] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned
closing connection 305f7ec8-692b-43d4-994f-f5f5f17fd421 (while handling 696a08ac-a01b-478f-9af9-33d1e188c1b0) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeSync (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:61:7)
    at MessageReceiver.readSyncMessage (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:251:19)
    at MessageReceiver.apply (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:190:5)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:460:6)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG2 failed second checkpoint rolls back the pair, retains the draft and can retry
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG2 failed second checkpoint rolls back the pair, retains the draft and can retry
closing connection 2a01c04d-7458-4068-9c7b-4c56c92a01f1 (while handling 696a08ac-a01b-478f-9af9-33d1e188c1b0) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG2 failed second checkpoint rolls back the pair, retains the draft and can retry
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG2 failed second checkpoint rolls back the pair, retains the draft and can retry
closing connection 93648137-0007-46ee-9cde-6b1a99e32bb2 (while handling 696a08ac-a01b-478f-9af9-33d1e188c1b0) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at Object.check (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:42:40)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:37)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG3 checkpoint transaction overrides async commit only locally and requires an identity
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG3 checkpoint transaction overrides async commit only locally and requires an identity
closing connection dafcf5d6-8eb0-4a92-a35e-c9dc3a37bf48 (while handling 7fd9ef2a-df45-46f6-89d6-8c216336ce2f) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG3 checkpoint transaction overrides async commit only locally and requires an identity
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG3 checkpoint transaction overrides async commit only locally and requires an identity
closing connection 9c8937ee-3c89-434d-b477-a6fc6d68abc1 (while handling 7fd9ef2a-df45-46f6-89d6-8c216336ce2f) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at Object.check (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:42:40)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:37)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG6 SAVE-PG4 1000/before-apply: SIGKILL preserves committed copies and explicit recovery survives another process
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG6 SAVE-PG4 1000/before-apply: SIGKILL preserves committed copies and explicit recovery survives another process
closing connection fa2b8e42-ff02-4c43-a5ec-f6c9aaad53ef (while handling acc5b340-5429-47b4-9973-45840c16b38c) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG2 session loss during backup prevents HTTP apply
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG2 session loss during backup prevents HTTP apply
closing connection 2370e6ca-2e09-4f79-b0d6-0b75fc49fc8e (while handling b4f94259-d16a-4c0e-ae90-4ed52ead5769) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG2 session loss during backup prevents HTTP apply
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG2 session loss during backup prevents HTTP apply
closing connection f8bcaa04-0c73-4407-a2e5-382e0f3631d2 (while handling d1e79b76-988b-4e4b-a85e-05e8464c5d09) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG2 membership loss during backup prevents HTTP apply
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG2 membership loss during backup prevents HTTP apply
closing connection ad43bac6-b14e-46b9-82ec-b7d02ad809d0 (while handling 21980486-c12f-47dc-b790-da19569f8ae6) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG3 backup failure is unapplied; save failure is 202 and retry never repeats restore
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG3 backup failure is unapplied; save failure is 202 and retry never repeats restore
closing connection ee53923e-c196-4f6b-a819-207a16a88922 (while handling 08b2aa61-be0b-4d54-9345-39a9322c0658) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG4 a queued HTTP request rechecks access before creating its backup
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG4 a queued HTTP request rechecks access before creating its backup
closing connection a6f7e725-648b-4200-877b-c800d0862752 (while handling 8bc5b3fd-1d93-4176-b7a4-39fe5ebd5cc3) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-peer-retry-final.NitUax/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-peer-retry-final.NitUax/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4
```

## Final safety checks

```json
{
  "cleanTree": "clean",
  "codeRevision": "c3bfbf3a8215fc0dea4cb5580861c1be5a2006ee",
  "mainStatus": "M packages/app/src/i18n/uk.ts\n M packages/app/src/styles.css\n M packages/app/src/workspace/SitemapPage.tsx\n?? packages/e2e/sitemap-more.mjs",
  "userFileHashes": {
    "packages/app/src/i18n/uk.ts": "a721f2e620258b82e0192d7b262c990413eecd8f6c9d8f123b1661a43cf96ab8",
    "packages/app/src/styles.css": "66e0ceb21536000a4205e38c4d11fcad035ab0d0dafd4318ce68bff4a6928386",
    "packages/app/src/workspace/SitemapPage.tsx": "be21c0d1c757e6b6b34ec7077cf5a4ed9b1c9b50549631ed1555f0db30459c82",
    "packages/e2e/sitemap-more.mjs": "f37ad8ef10897ed38fc95fa64bc1867344186eec261231b3bafefc027d886d5f"
  },
  "userFilesUnchanged": true,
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

User hashes match the pre-slice values; no user file is in c3bfbf3. No live DB writes or deployment.
