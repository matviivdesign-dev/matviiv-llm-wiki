# module.build — completion evidence, 2026-11-02

## User instruction and scope

Exact latest user request: «можеш все абсолютно що найшов випрвити».
Earlier constraint: «на тій самій гілці».
Authorized implementation of concrete findings from the audit, performance,
architecture, lifecycle and server-media research. Speculative profiling/design
proposals are distinguished from reproduced defects.

Product checkout: /Users/bogdanmatviiv/module.build-next-audit-fixes
Branch: fix/audit-access-and-data
Base: 26c63f0
Implemented local commit: 5a10a1244d2b12e6f2cf7ab790431a7d6b47d9a3
Previous runtime fixes b7265dc/eacfe7a remain ancestors. Product tree clean after commit.
Wiki branch: ingest/module-build-audit-2026-11-02.
Original module.build-next checkout and legacy module.build were not modified.
No push/PR/deployment, live database migration, adoption or live-data tests performed.

## Implementation report captured from product commit

# Audit remediation — 2026-11-02

Implementation on `fix/audit-access-and-data`, based on `26c63f0`.
This closes the concrete open defects from the November audit and three research
reviews. Earlier fixes `b7265dc` and `eacfe7a` remain in this branch. Historical
reports describe their original snapshots; this page supersedes their open status.
These are local fixes, not a deployment or a claim that the application has no bugs.

## Completed changes

- [x] **File media provenance:** migration 0021 adds `asset_files`. Upload, trusted
  import, authorized clipboard copy, duplication and explicitly linked published
  libraries establish file grants. Merely adding an asset UUID to editable JSON
  cannot authorize another private file's media. Authorized export validates each
  source file. Moves validate provenance before granting the destination team.
  Library links delegate resources owned by that live same-team published library;
  unlink snapshots currently delegated resources so detached instances retain them.
- [x] **Resource decoding:** the model materializes boards/styles/components before
  resource extraction. Board-only images survive the Yjs storage round trip.
- [x] **Public access:** full views and scoped media revalidate access after awaited
  reads; selected-page projections retry scope changes within a bounded loop.
- [x] **Font conditional requests:** metadata and current access/mapping are checked
  before returning 304, without reading the font body. Body responses revalidate.
- [x] **Dashboard:** a load generation and loaded-team identity protect lists,
  errors, loading state and creation/import targets from stale workspace responses.
- [x] **Chat:** producer completion explicitly identifies the final snapshot. Older
  ACKs, intermediate saves and terminal failures cannot consume that barrier or
  discard an already queued final snapshot. Existing retry/error behavior remains.
- [x] **Assets:** one page generation shares six image/font slots across callers,
  deduplicates requests and joins completion. Denials are scope-sensitive. Page
  replacement/disposal cancels work; structural updates on the same page retain it.
- [x] **Resource lifetime:** late font consumers receive layout completion; disposed
  renderers ignore relays. Late image bitmaps close even when upload is skipped.
- [x] **Tree reads:** Penpot export uses an iterative traversal with nearest-frame
  context, including a 10,000-deep fixture. Preview shares canonical parent repair
  for structurally valid nodes without importing nodes from unauthorized pages.
- [x] **Preview/media cache:** unchanged live reads check identity/revision before
  encoding; edits/reopened documents invalidate immediately. A verified unchanged
  stored media entry renews its freshness. Authorization remains per request.
- [x] **Canvas indexing:** changed-shape updates use ID-to-slot maps rebuilt with
  structural snapshots instead of repeatedly scanning shape/frame arrays.

## Verification

Node 22; isolated local fixtures and owned disposable PostgreSQL, 2026-11-02:

| Gate | Result |
|---|---|
| Main suite | 1091 tests, 167 files |
| Production build/smoke | 8 tests, including both stale dashboard success/failure |
| Browser persistence | 4 tests |
| Targeted full stack | 3 tests: invited editing/restart, inert SVG/body limits, guest preview/revocation |
| Migrations | 12 tests, including reviewed adoption atomicity/idempotency and thumbnail-only backfill |
| PostgreSQL persistence | 5 tests |
| Backup/restore | 2 tests, including file-media relations |
| Access PostgreSQL | 92 tests, including file provenance, library reuse, board media and revoke races |
| Lint/typecheck/architecture/docs | PASS; 374 modules, 1571 local edges, zero exceptions, 43 features |

Regression tests were observed failing before the corresponding fixes. The existing
malformed-preview expectation was preserved by validating structural fields before
repair. Migration fixture counts now describe migration 0021 (22 migrations, 44
schema/auth tables); baseline migration hashes and frozen document fixtures remain
unchanged. A new library test initially expected 204; it now asserts the existing
DELETE endpoint's 200 contract. No visual baselines were regenerated.

## Deployment and existing media

1. Back up database and asset storage together. Rehearse migration 0021 and restore
   against an owned copy. The automated restore gate is synthetic, not live-backup
   certification. This session did not run tools against a live database.
2. Migration 0021 backfills only server-owned thumbnail relations. Team grants and
   editable document references are insufficient proof of private file ownership.
3. For other existing images, prepare an independently reviewed JSON manifest:
   `[ { "assetId": "<uuid>", "fileId": "<uuid>", "evidence": "<upload/import/source evidence>" } ]`.
   Evidence text is an operator attestation; the script cannot verify its truth.
   Default dry run: `node scripts/adopt-file-media.ts reviewed-manifest.json`.
   The operator must provide explicit `DATABASE_URL`; no .env/default connection
   is loaded. Only explicit `--apply` writes. Keep the manifest and returned digest
   with deployment records. Validation checks all rows before writes, existing
   team provenance as an additional constraint, and applies idempotently in one
   transaction. Tests cover invalid-manifest rollback and cascade behavior.
4. Coordinate server and client rollout with schema/adoption. Legacy images without
   verified file relations fail closed until reviewed adoption or authorized
   re-upload. Do not derive grants by scanning arbitrary document JSON.
5. Verify private-file denial, permitted copy/library reuse, public revocation and
   existing-file image display in the deployed environment before claiming rollout
   complete. No push, PR, migration/adoption on live data, or deployment was performed.

## Evidence limits

The 32-entry projection cache is a file/page-set policy, not a 32-file defect.
Photo/GPU budgets, viewport LOD, broader React subscriptions, server queue admission
quotas and multi-instance capacity remain profiling/design work, not established
bugs with a justified numeric fix. Stored previews still read/hash stored bytes;
this change optimizes the live revision path. Permission revalidation cannot make
network delivery atomic with a later revocation. Chat remains an in-memory queue,
not durable tab-crash recovery. Full AI UI/DB cancellation and production photo FPS,
capacity/SLOs, security completeness and release readiness are not certified.

## Verification records

All commands used Node 22.22.3. PostgreSQL runners owned disposable containers and
removed their synthetic test data. Browser tests used local Chromium and the pinned
renderer. This is not production evidence or approval for a live migration.

### npm test

Test Files  167 passed (167)
Tests  1091 passed (1091)

### npm run test:access:postgres

Test Files  1 passed (1)
Tests  92 passed (92)

### npm run test:migrations:postgres

Test Files  2 passed (2)
Tests  12 passed (12)

### npm run test:persistence:postgres

Test Files  1 passed (1)
Tests  5 passed (5)

### npm run test:backup:postgres

Test Files  1 passed (1)
Tests  2 passed (2)

### npm run test:production

8 passed (3.4s)

### npm run test:persistence:browser

Test Files  4 passed (4)
Tests  4 passed (4)

### npm run test:fullstack -- -g 'FULLSTACK-AC1|PREVIEW-AC4|ASSET-AC1'

3 passed (38.9s)

Lint, typecheck, build:app, arch:check, arch:docs and arch:docs -- --check passed.
Architecture: 374 production modules, 1571 local edges, zero exceptions, 43 features.
The final Canvas-only adjustment was followed by lint/typecheck/build, all eight
production smoke tests and all four persistence browser tests. It preserves resource
work across structural updates on the same page; page/renderer changes still abort.
Full-stack and main-suite evidence precedes that narrow adjustment.

## Red/green and corrections

Chat final ACK ordering, old terminal failures, shared asset jobs/disposal, deep
export, repaired previews, dashboard stale responses and media provenance were
covered with regression failures before fixes. Final chat testing also reproduced
an old 413 dropping an already queued final snapshot, then passed after the fix.
Logs are transient local evidence, not durable external artifacts:
/tmp/mb-all-chat-red.log, /tmp/mb-all-chat-terminal-red.log,
/tmp/mb-all-tree-red.log, /tmp/mb-all-assets-red.log.
The persistent regression sources are committed with the implementation.

Initial preview repair failed an existing malformed-record test; the implementation
was tightened, preserving the expectation. Migration test counts were updated to
actual migration 0021/table counts, not by changing baseline hashes. A duplicate
acceptance ID was renamed MEDIA-ADOPT. One new library test expected DELETE 204;
it was corrected to the existing endpoint's 200 contract. No visual snapshot updates.

## Evidence boundaries and deployment work

The six-slot scheduler is not a decoded-memory/GPU budget. No production FPS or
capacity/SLO claim follows. Wider React subscriptions, viewport LOD, admission
quotas and multiple server instances need representative profiling and design.
The 32-entry preview policy is intentional file/page-set storage, not a 32-file bug.

The reviewed manifest tool checks structure, existing team provenance and atomicity;
it cannot establish whether the operator's independent evidence is true. Legacy
unknown media fails closed. Deployment requires reviewed provenance/adoption,
coordinated schema/server/client rollout and verification on the deployed service.
No live manifests or credentials were created or used.

## Changed files

architecture/catalog.ts
architecture/features/audit-remediation.ts
architecture/features/chat-save.ts
architecture/features/private-media.ts
architecture/features/protected-preview.ts
docs/architecture/README.md
docs/architecture/audit-remediation.md
docs/architecture/generated.md
docs/architecture/lifecycle-review.md
docs/architecture/optimization-review.md
docs/architecture/server-media-review.md
packages/app/src/agent/AgentTab.tsx
packages/app/src/agent/chatSave.test.ts
packages/app/src/agent/chatSave.ts
packages/app/src/api.ts
packages/app/src/routes/Dashboard.tsx
packages/app/src/workspace/Canvas.tsx
packages/app/src/workspace/assets.test.ts
packages/app/src/workspace/assets.ts
packages/canvas/src/driver.ts
packages/e2e/production.test.ts
packages/model/src/index.ts
packages/model/src/media-references.test.ts
packages/model/src/media-references.ts
packages/model/src/penpot-export.test.ts
packages/model/src/penpot-export.ts
packages/model/src/preview.test.ts
packages/model/src/preview.ts
packages/server/migrations/0021_file_media_provenance.sql
packages/server/migrations/meta/0021_snapshot.json
packages/server/migrations/meta/_journal.json
packages/server/src/api.ts
packages/server/src/asset-ownership.ts
packages/server/src/assets.ts
packages/server/src/db/migrations.test.ts
packages/server/src/db/schema.ts
packages/server/src/fonts/index.ts
packages/server/src/http.ts
packages/server/src/import/archive.ts
packages/server/src/import/cli.ts
packages/server/src/import/export.ts
packages/server/src/media-access.ts
packages/server/src/media-transfer.ts
packages/server/src/preview-cache.test.ts
packages/server/src/preview.ts
packages/server/src/teams.ts
packages/server/test/access.postgres.test.ts
packages/server/test/backup.postgres.test.ts
packages/server/test/migrations.postgres.test.ts
scripts/adopt-file-media.ts
scripts/file-media-adoption.ts
