# Repeated PostgreSQL recovery verification

Date: 2026-10-14. Code: `7d242d08417076372995f699bee8fcc9c6e2bbfd`. Plan committed first in wiki: `a5664e7`.

Clean detached clone: `/private/tmp/module-build-pg-retry-final.qbpfNr/checkout`. Node 22.22.3; `npm ci --ignore-scripts`; no source edits in the clone. Final `git status --porcelain=v1` was empty. Runtime source and dependency lockfile unchanged by this slice; browser suite not rerun. Local CI-equivalent checks only, not a remote CI/deployment result.

Counts: 543 default tests / 60 files, 33 access PostgreSQL tests, 3 persistence PostgreSQL tests; all passed. RECOVERY-PG4 supplies two collected tests containing 12 repeated cycles total. Typecheck, arch check (193 modules / 719 local edges / 16 features / 2 exact exceptions), docs check and diff check passed. npm ci still reports 18 dependency advisories (6 high); no dependency changes or audit fix attempted.

Access container `2d1f72ea242c`, persistence container `d81935c19ff5`; both runner-owned, loopback-only PostgreSQL 17.6, removed with their disposable test-data volumes. The persistence suite's separate DB-kill/restart coverage is not a checkpoint-to-document crash-gap test. Synthetic expected-auth errors below are emitted by existing negative tests.

## Clean checks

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


 RUN  v5.0.3 /private/tmp/module-build-pg-retry-final.qbpfNr/checkout


 Test Files  60 passed (60)
      Tests  543 passed (543)
   Start at  14:50:34
   Duration  18.96s (tests 87%, import 8%, transform 5%)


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

## Clean database suites

```text
> module.build-next@0.0.0 test:access:postgres
> node scripts/persistence-postgres.ts access

Testing disposable PostgreSQL 2d1f72ea242c on loopback port 32773

 RUN  v5.0.3 /private/tmp/module-build-pg-retry-final.qbpfNr/checkout

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 cookie/revoked: already-open documents lose write/save/read access
[beforeSync] mb:session-required

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 cookie/revoked: already-open documents lose write/save/read access
closing connection 7ca73b5b-ea7a-483b-861d-53eb0a41a601 (while handling 9cdc2b3c-1ecc-4c67-9680-2829d2667777) because of exception Error: mb:session-required
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at processTicksAndRejections (node:internal/process/task_queues:103:5)
    at Object.beforeSync (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:61:7)
    at MessageReceiver.readSyncMessage (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:251:19)
    at MessageReceiver.apply (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:190:5)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:460:6)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 cookie/expired: already-open documents lose write/save/read access
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 cookie/expired: already-open documents lose write/save/read access
closing connection d7498767-d79e-47bb-9d7e-4234182a74f2 (while handling 9cdc2b3c-1ecc-4c67-9680-2829d2667777) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 cookie/expired: already-open documents lose write/save/read access
[beforeHandleMessage] mb:session-required

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 cookie/expired: already-open documents lose write/save/read access
closing connection 464994bb-e61d-41bd-be6c-fb32ab1d9ac3 (while handling 100b6423-4bf9-450c-8d6e-b72a3e1dfcc7) because of exception Error: mb:session-required
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at processTicksAndRejections (node:internal/process/task_queues:103:5)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 cookie/membership: already-open documents lose write/save/read access
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 cookie/membership: already-open documents lose write/save/read access
closing connection cf6598c8-f704-4012-b2b1-3c2f972afe24 (while handling 100b6423-4bf9-450c-8d6e-b72a3e1dfcc7) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 cookie/membership: already-open documents lose write/save/read access
[beforeHandleMessage] mb:access-denied

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 cookie/membership: already-open documents lose write/save/read access
closing connection 8ff0967c-f69e-48c7-a8b5-59d05ba37b5c (while handling d8dccc49-55ff-4f03-82d5-cc569f51f182) because of exception Error: mb:access-denied
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at processTicksAndRejections (node:internal/process/task_queues:103:5)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/revoked: already-open documents lose write/save/read access
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/revoked: already-open documents lose write/save/read access
closing connection a6b247fb-8331-451c-b29d-681ee7480c4e (while handling d8dccc49-55ff-4f03-82d5-cc569f51f182) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/revoked: already-open documents lose write/save/read access
[beforeHandleMessage] mb:session-required

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/revoked: already-open documents lose write/save/read access
closing connection 2b8686b1-d34a-41a3-8fb0-8aac302464cc (while handling 8bc375c8-2873-407f-b80f-30842d461a9c) because of exception Error: mb:session-required
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at processTicksAndRejections (node:internal/process/task_queues:103:5)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/expired: already-open documents lose write/save/read access
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/expired: already-open documents lose write/save/read access
closing connection 40ccd060-acc4-4dbd-8ad0-536853a23608 (while handling 8bc375c8-2873-407f-b80f-30842d461a9c) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/expired: already-open documents lose write/save/read access
[beforeHandleMessage] mb:session-required

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/expired: already-open documents lose write/save/read access
closing connection dbfdb523-04ef-4193-ae9c-7450133184ce (while handling 66c4f23e-2684-451a-bd51-b4f5701d0277) because of exception Error: mb:session-required
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at processTicksAndRejections (node:internal/process/task_queues:103:5)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/membership: already-open documents lose write/save/read access
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/membership: already-open documents lose write/save/read access
closing connection f1c015e4-c879-4f35-bd5b-282f033571c3 (while handling 66c4f23e-2684-451a-bd51-b4f5701d0277) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/membership: already-open documents lose write/save/read access
[beforeHandleMessage] mb:access-denied

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC1 raw/membership: already-open documents lose write/save/read access
closing connection e77613ac-4f4c-4609-bc24-5a112a4bc8fc (while handling e7026144-a47c-4e5f-bd20-ba477a94b0ce) because of exception Error: mb:access-denied
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at processTicksAndRejections (node:internal/process/task_queues:103:5)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC4 idle membership loss detaches only that document from a multiplexed socket
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC4 idle membership loss detaches only that document from a multiplexed socket
closing connection f88a9736-8f18-4e46-a7a7-377a8ccd866c (while handling e7026144-a47c-4e5f-bd20-ba477a94b0ce) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC5 draft owner pin prevents cross-account cookie reconnect even when both can open the file
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC5 draft owner pin prevents cross-account cookie reconnect even when both can open the file
closing connection 38d60e65-af41-40f6-8adc-d1853e5f6dcd (while handling 3c8f9e1f-a3fd-41df-b469-a47193bf0615) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC5 draft owner pin prevents cross-account cookie reconnect even when both can open the file
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC5 draft owner pin prevents cross-account cookie reconnect even when both can open the file
closing connection bf16301e-f64b-4479-9024-b4afc1be53f1 (while handling 3ce19a18-c441-4347-9757-0b5e0471627f) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACTIVE-AC5 draft owner pin prevents cross-account cookie reconnect even when both can open the file
[onAuthenticate] mb:account-changed

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC1 real signed cookie admits own user; no/forged credentials and supplied userId do not
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC1 real signed cookie admits own user; no/forged credentials and supplied userId do not
closing connection 55f75d15-83b6-4819-bbdc-0bf033d792a2 (while handling a4138e4f-c044-4650-b6dd-d07e9a4d98b3) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC4 each multiplexed document needs its own admission on an already authenticated socket
[onAuthenticate] mb:access-denied

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC4 real WS rejects anonymous, forged, other-team, missing and deleted-file admissions
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC4 real WS rejects anonymous, forged, other-team, missing and deleted-file admissions
closing connection a462f74e-6b9e-4abe-8e70-8a90fb142747 (while handling a4138e4f-c044-4650-b6dd-d07e9a4d98b3) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC4 real WS rejects anonymous, forged, other-team, missing and deleted-file admissions
[onAuthenticate] mb:session-required

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC4 real WS rejects anonymous, forged, other-team, missing and deleted-file admissions
[onAuthenticate] mb:session-required

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC4 real WS rejects anonymous, forged, other-team, missing and deleted-file admissions
[onAuthenticate] mb:access-denied

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC4 real WS rejects anonymous, forged, other-team, missing and deleted-file admissions
[onAuthenticate] mb:access-denied

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC4 real WS rejects anonymous, forged, other-team, missing and deleted-file admissions
[onAuthenticate] mb:access-denied

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC4 new WS admission and HTTP file access reject a removed team member
[onAuthenticate] mb:access-denied

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC4 real WS rejects revoked raw tokens and cached signed cookies
[onAuthenticate] mb:session-required

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC4 real WS rejects revoked raw tokens and cached signed cookies
[onAuthenticate] mb:session-required

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC4 real WS rejects expired raw tokens and cached signed cookies
[onAuthenticate] mb:session-required

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC4 real WS rejects expired raw tokens and cached signed cookies
[onAuthenticate] mb:session-required

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC5 WS admissions reject foreign/null origins
[onAuthenticate] origin not allowed

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC5 WS admissions reject foreign/null origins
[onAuthenticate] origin not allowed

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC5 WS admissions reject foreign/null origins
[onAuthenticate] origin not allowed

stderr | packages/server/test/access.postgres.test.ts > ACCESS-AC5 malformed resource IDs fail closed without SQL errors
[onAuthenticate] not yours

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned
closing connection 164be42f-9903-4ba1-a832-d1745c52be07 (while handling a4138e4f-c044-4650-b6dd-d07e9a4d98b3) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned
closing connection e8bb0da8-f1f1-4fc0-a787-e2cc335354af (while handling a4138e4f-c044-4650-b6dd-d07e9a4d98b3) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned
[beforeSync] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG1 reconnect creates private History copies that can be previewed, restored and pinned
closing connection fa3c7dda-3564-4b0f-a443-a2acf8dda226 (while handling 124ebce4-4e1c-4d14-bc67-bc4ee0c85bbb) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeSync (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:61:7)
    at MessageReceiver.readSyncMessage (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:251:19)
    at MessageReceiver.apply (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:190:5)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:460:6)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG2 failed second checkpoint rolls back the pair, retains the draft and can retry
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG2 failed second checkpoint rolls back the pair, retains the draft and can retry
closing connection 9b3bd600-6a70-4f68-bda0-18e9300a0492 (while handling 124ebce4-4e1c-4d14-bc67-bc4ee0c85bbb) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG2 failed second checkpoint rolls back the pair, retains the draft and can retry
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG2 failed second checkpoint rolls back the pair, retains the draft and can retry
closing connection 8645ebe2-4ffc-447f-b46f-823cabfd2d47 (while handling 124ebce4-4e1c-4d14-bc67-bc4ee0c85bbb) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at Object.check (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:42:40)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:37)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG3 checkpoint transaction overrides async commit only locally and requires an identity
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG3 checkpoint transaction overrides async commit only locally and requires an identity
closing connection 715cb661-71d3-4a90-8eba-4202b5a1273c (while handling d564f481-4c49-4dc3-95f7-1e335adb41aa) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG3 checkpoint transaction overrides async commit only locally and requires an identity
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RECOVERY-PG3 checkpoint transaction overrides async commit only locally and requires an identity
closing connection d3ffc8a2-1dca-452d-b981-1dce8d00bf60 (while handling d564f481-4c49-4dc3-95f7-1e335adb41aa) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stdout | packages/server/test/access.postgres.test.ts > RECOVERY-PG4 1000/cookie: repeated SQL failure, denied retry, receipt and reload on one server
RECOVERY-PG4-REPORT {"nodes":1000,"transport":"cookie","fixtureSha256":"8bb123fb670cfd8f189d381c6e8bca3984d372c77a9f369fdc06409c204a7f5a","status":"passed","progress":{"cycle":6,"stage":"fresh reload"},"cycles":[{"cycle":1,"file":"3ee8e9e2-0109-48b4-9e0b-e82ad0a6effb","mode":"kept","failBefore":true,"faultHits":1,"previousCopies":0,"finalCopies":2,"deniedRetry":false,"pairIds":["1893dfc3-d36b-4bbc-8039-5cb3ca15dd4b","9f621de8-235c-407a-8518-860fcc43cf8f"],"beforeDigest":"fab98cae1c3da969de04edb78bcddccd402b97675620b85f49bce76059f43a24","savedDigest":"08339cabfcb65af64bc87319d85461f642b26f6574e48408f6a5969116c3c931","receiptRevision":"20f08fceb52cd0a93e5d0b2bff9c8f155ad5cc9c01888fd0abd64ed0fadd15dc","storedRevision":"20f08fceb52cd0a93e5d0b2bff9c8f155ad5cc9c01888fd0abd64ed0fadd15dc","anchorValue":"Still live at cycle 1","anchorDisconnects":0,"correctness":"passed"},{"cycle":2,"file":"4462a6b9-32f9-4f71-a7ba-56c2aa8283b9","mode":"unloaded","failBefore":false,"faultHits":1,"previousCopies":0,"finalCopies":2,"deniedRetry":false,"pairIds":["c0d61fdd-32fe-4929-af55-af0a75500597","d1c05bb1-e5eb-43bf-9b77-e1e1fd99ac5c"],"beforeDigest":"fab98cae1c3da969de04edb78bcddccd402b97675620b85f49bce76059f43a24","savedDigest":"759cb58e46a1e18def158633c35c373cff300d737cb4830a611ee7b428ec4e58","receiptRevision":"1635baa674cd6f513a7b70de951987c6033eb74f51c6c61745d6a762fb676b5d","storedRevision":"1635baa674cd6f513a7b70de951987c6033eb74f51c6c61745d6a762fb676b5d","anchorValue":"Still live at cycle 2","anchorDisconnects":0,"correctness":"passed"},{"cycle":3,"file":"3ee8e9e2-0109-48b4-9e0b-e82ad0a6effb","mode":"denied","failBefore":true,"faultHits":1,"previousCopies":2,"finalCopies":4,"deniedRetry":true,"pairIds":["444cfae1-1f6c-4054-b231-0822a67269ef","f1a09e4d-47af-4434-aac1-339bd42b3a1c"],"beforeDigest":"08339cabfcb65af64bc87319d85461f642b26f6574e48408f6a5969116c3c931","savedDigest":"777da4e049c565c0a394c55bf25ad445dee29cd597395802433cb7b29df9247e","receiptRevision":"7d04c963fa7e7ad5652c12d31e43d375ff897094ee55efb540f6cd3892dee4c4","storedRevision":"7d04c963fa7e7ad5652c12d31e43d375ff897094ee55efb540f6cd3892dee4c4","anchorValue":"Still live at cycle 3","anchorDisconnects":0,"correctness":"passed"},{"cycle":4,"file":"4ad4f332-309a-4b44-9e61-d602e2b00d77","mode":"kept","failBefore":false,"faultHits":1,"previousCopies":0,"finalCopies":2,"deniedRetry":false,"pairIds":["1419ad0f-3439-4cb0-952e-e40ecc20a290","8367856d-679f-4292-90ad-26076abee31f"],"beforeDigest":"fab98cae1c3da969de04edb78bcddccd402b97675620b85f49bce76059f43a24","savedDigest":"c8735b68946c0bee6f4ddf468e50c8db1b31e2b91f7823da265b064d4150d373","receiptRevision":"604d81bbd4af40eedd732154ddc87c6adfec86ac906e30d7b29c4d1d0c116e14","storedRevision":"604d81bbd4af40eedd732154ddc87c6adfec86ac906e30d7b29c4d1d0c116e14","anchorValue":"Still live at cycle 4","anchorDisconnects":0,"correctness":"passed"},{"cycle":5,"file":"3ee8e9e2-0109-48b4-9e0b-e82ad0a6effb","mode":"unloaded","failBefore":true,"faultHits":1,"previousCopies":4,"finalCopies":6,"deniedRetry":false,"pairIds":["815cb3a4-e572-4575-9026-602a368e44e9","8a2ba773-5c4b-4cc8-a9d1-0450787c41b2"],"beforeDigest":"777da4e049c565c0a394c55bf25ad445dee29cd597395802433cb7b29df9247e","savedDigest":"a2276aa348f15e8b9fc40a0344541870bef0aec56ce17710e0d60edd48433e43","receiptRevision":"9b4ba620b32b423c4f3e9f0fb2272d2cec7edb02c80c1daecbb02f07552534fd","storedRevision":"9b4ba620b32b423c4f3e9f0fb2272d2cec7edb02c80c1daecbb02f07552534fd","anchorValue":"Still live at cycle 5","anchorDisconnects":0,"correctness":"passed"},{"cycle":6,"file":"94646a0b-5632-49df-84b2-7c9b326d79d7","mode":"denied","failBefore":false,"faultHits":1,"previousCopies":0,"finalCopies":2,"deniedRetry":true,"pairIds":["2bab6ceb-16ff-46c5-875e-831c778217d0","b8152d09-0d80-4d78-a9d6-4971906e66f0"],"beforeDigest":"fab98cae1c3da969de04edb78bcddccd402b97675620b85f49bce76059f43a24","savedDigest":"af02e9dddc2ddc275821f34f826b16a55dbb3e7ea86e51c58c4611ea2bfbcfcd","receiptRevision":"c145f6cefd96a92a7b0fed4c0ff8e8b0d8fc7c590c3a4b21ec64a6eec4555da8","storedRevision":"c145f6cefd96a92a7b0fed4c0ff8e8b0d8fc7c590c3a4b21ec64a6eec4555da8","anchorValue":"Still live at cycle 6","anchorDisconnects":0,"correctness":"passed"}]}

stdout | packages/server/test/access.postgres.test.ts > RECOVERY-PG4 10000/raw: repeated SQL failure, denied retry, receipt and reload on one server
RECOVERY-PG4-REPORT {"nodes":10000,"transport":"raw","fixtureSha256":"1b48fd5d28a5bffb3cd056edefbf47c931f1b18c9a913eacb167d408ec8e5257","status":"passed","progress":{"cycle":6,"stage":"fresh reload"},"cycles":[{"cycle":1,"file":"c6eefac7-4013-4dff-b0ed-be179847dfab","mode":"kept","failBefore":true,"faultHits":1,"previousCopies":0,"finalCopies":2,"deniedRetry":false,"pairIds":["60496e3b-9699-4903-acc7-1943fae46323","6a6fc6d2-7ca4-48cb-83ef-b8f1c0048447"],"beforeDigest":"8dedad29df1180ff1b9740d5961764d51b377c14fbb8654d796db006e538ccfb","savedDigest":"101c9b5d0dcbf7025ddcfeb262f22d0ad4dc55b7d1502daf19fefaaa6bc8cb53","receiptRevision":"2b1f31e64f7ebc7c033e1ecf4ab3069d110128aa7791248e0786053f4e3a441c","storedRevision":"2b1f31e64f7ebc7c033e1ecf4ab3069d110128aa7791248e0786053f4e3a441c","anchorValue":"Still live at cycle 1","anchorDisconnects":0,"correctness":"passed"},{"cycle":2,"file":"5122a1ae-63e3-41eb-b55c-4571ca9b1280","mode":"unloaded","failBefore":false,"faultHits":1,"previousCopies":0,"finalCopies":2,"deniedRetry":false,"pairIds":["2e940e40-42e2-4810-b077-800e98aeb96d","47af7023-50db-431d-8789-8a4944f1ef77"],"beforeDigest":"8dedad29df1180ff1b9740d5961764d51b377c14fbb8654d796db006e538ccfb","savedDigest":"c4f2ca0e5098d6c1d68fc9ba3c03934a19dae4cdc87f1f9aea9019a72d89c105","receiptRevision":"524f8d3ca94a840861391b622a186e68451ee828212317c6718de1a6e271c60c","storedRevision":"524f8d3ca94a840861391b622a186e68451ee828212317c6718de1a6e271c60c","anchorValue":"Still live at cycle 2","anchorDisconnects":0,"correctness":"passed"},{"cycle":3,"file":"c6eefac7-4013-4dff-b0ed-be179847dfab","mode":"denied","failBefore":true,"faultHits":1,"previousCopies":2,"finalCopies":4,"deniedRetry":true,"pairIds":["175d85b8-f374-4c61-87af-9155dcb6ffeb","601fcf66-2c1e-45ce-822f-7d066cf43368"],"beforeDigest":"101c9b5d0dcbf7025ddcfeb262f22d0ad4dc55b7d1502daf19fefaaa6bc8cb53","savedDigest":"6070937552a52ab6521bdb5cc2ec9aa3b8090e0dd210fe2ff50816c2ac26301e","receiptRevision":"ecf567e2821e26431b599653b74aeec75de8bb98bdd3288b94da6dfac7b68bc2","storedRevision":"ecf567e2821e26431b599653b74aeec75de8bb98bdd3288b94da6dfac7b68bc2","anchorValue":"Still live at cycle 3","anchorDisconnects":0,"correctness":"passed"},{"cycle":4,"file":"0f644565-0be2-4d41-b19e-039fcd6d3ea3","mode":"kept","failBefore":false,"faultHits":1,"previousCopies":0,"finalCopies":2,"deniedRetry":false,"pairIds":["5d781127-d39a-497f-984b-8338a2dabd8a","8691c10a-64c3-4325-bd30-e432234c8319"],"beforeDigest":"8dedad29df1180ff1b9740d5961764d51b377c14fbb8654d796db006e538ccfb","savedDigest":"2b3b25211743bc3b9a5e76a1e5e1bb1d7441c2e81afce77312966ab37d8736b5","receiptRevision":"bd39bdd0ab5a87a011d107a52b93da81b09dfed8ccac74e7ee3f7e2e666d6501","storedRevision":"bd39bdd0ab5a87a011d107a52b93da81b09dfed8ccac74e7ee3f7e2e666d6501","anchorValue":"Still live at cycle 4","anchorDisconnects":0,"correctness":"passed"},{"cycle":5,"file":"c6eefac7-4013-4dff-b0ed-be179847dfab","mode":"unloaded","failBefore":true,"faultHits":1,"previousCopies":4,"finalCopies":6,"deniedRetry":false,"pairIds":["ad19a1b3-67b9-4de8-8cb4-7da78a0e805b","ced3e5cf-caaa-407b-ae24-b755b70bf6e9"],"beforeDigest":"6070937552a52ab6521bdb5cc2ec9aa3b8090e0dd210fe2ff50816c2ac26301e","savedDigest":"37164199cd3f2175cd7797d152dd0a4be4aebd9d49152a498597f9dcdc472001","receiptRevision":"4aeff4be951e2b773cd8a9b775491248c380904d648a72d0f62e71f8027046bc","storedRevision":"4aeff4be951e2b773cd8a9b775491248c380904d648a72d0f62e71f8027046bc","anchorValue":"Still live at cycle 5","anchorDisconnects":0,"correctness":"passed"},{"cycle":6,"file":"f5e3d3e5-8751-4bb1-8cd3-20367a5fcbb6","mode":"denied","failBefore":false,"faultHits":1,"previousCopies":0,"finalCopies":2,"deniedRetry":true,"pairIds":["2cdef715-933d-4d82-9358-bd2ff6e7ce1e","3809a418-3456-4894-9347-64a7420650dc"],"beforeDigest":"8dedad29df1180ff1b9740d5961764d51b377c14fbb8654d796db006e538ccfb","savedDigest":"fce86d24914cf2a71aafd191297fd490a6163d87bce57bf512612a20e9f7a0f1","receiptRevision":"21afbf32446b019343c1aeec970fd1c49df28e10dbe93f22a5d3ab7d2607ac8c","storedRevision":"21afbf32446b019343c1aeec970fd1c49df28e10dbe93f22a5d3ab7d2607ac8c","anchorValue":"Still live at cycle 6","anchorDisconnects":0,"correctness":"passed"}]}

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG2 session loss during backup prevents HTTP apply
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG2 session loss during backup prevents HTTP apply
closing connection 4227c359-e606-424b-9588-5aefaed1b260 (while handling c6247d59-c695-4b2c-9fcf-cc58306909f7) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG2 session loss during backup prevents HTTP apply
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG2 session loss during backup prevents HTTP apply
closing connection c97c597e-0634-42b8-b479-013991ec9705 (while handling db67bb70-2ed2-4393-8004-a73edf2e87e3) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG2 membership loss during backup prevents HTTP apply
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG2 membership loss during backup prevents HTTP apply
closing connection 03b9b944-8314-4a52-96d2-4148f8e54de8 (while handling 4f41854b-8523-47a9-877f-29ad75fc5e4b) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG3 backup failure is unapplied; save failure is 202 and retry never repeats restore
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG3 backup failure is unapplied; save failure is 202 and retry never repeats restore
closing connection a3db9540-a9c8-4b4e-b17f-97a93de4e6de (while handling c8c04a17-5c04-46d6-be75-f93103ef482b) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG4 a queued HTTP request rechecks access before creating its backup
[beforeHandleMessage] mb:verification-unavailable

stderr | packages/server/test/access.postgres.test.ts > RESTORE-ORDER-PG4 a queued HTTP request rechecks access before creating its backup
closing connection d5ec09f8-6e2e-4d14-bbe4-b9aa0bbcb2b5 (while handling 8d52f0ac-75aa-44be-9fdc-1052a874938b) because of exception Error: mb:verification-unavailable
    at failure (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:19:25)
    at verify (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/active-access.ts:39:24)
    at Object.beforeHandleMessage (/private/tmp/module-build-pg-retry-final.qbpfNr/checkout/packages/server/src/collaboration.ts:43:13)
    at Connection.processMessages (file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:457:5)
    at file:///private/tmp/module-build-pg-retry-final.qbpfNr/checkout/node_modules/@hocuspocus/server/dist/hocuspocus-server.esm.js:1056:4

 ✓ packages/server/test/access.postgres.test.ts (33 tests) 36201ms
   ✓ ACTIVE-AC4 idle membership loss detaches only that document from a multiplexed socket 2342ms
   ✓ RECOVERY-PG4 1000/cookie: repeated SQL failure, denied retry, receipt and reload on one server 4195ms
   ✓ RECOVERY-PG4 10000/raw: repeated SQL failure, denied retry, receipt and reload on one server 23619ms
   ✓ RESTORE-ORDER-PG2 session loss during backup prevents HTTP apply 319ms
   ✓ RESTORE-ORDER-PG2 membership loss during backup prevents HTTP apply 406ms
   ✓ RESTORE-ORDER-PG3 backup failure is unapplied; save failure is 202 and retry never repeats restore 382ms
   ✓ RESTORE-ORDER-PG4 a queued HTTP request rechecks access before creating its backup 533ms

 Test Files  1 passed (1)
      Tests  33 passed (33)
   Start at  14:51:30
   Duration  37.14s (tests 98%, import 2%, transform 1%)

Removed the disposable test container and its test-data volume.

> module.build-next@0.0.0 test:persistence:postgres
> node scripts/persistence-postgres.ts

Testing disposable PostgreSQL d81935c19ff5 on loopback port 32774

 RUN  v5.0.3 /private/tmp/module-build-pg-retry-final.qbpfNr/checkout


 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  14:52:08
   Duration  1.88s (tests 73%, import 15%, transform 13%)

Removed the disposable test container and its test-data volume.
```
