# Baseline adoption preparation — verified synthetic upgrade boundaries

2026-10-17. Continuation «далі»; scope captured before work in
`2026-10-17-module-build-adoption-preparation-plan.md`. Code commit `f42848b`,
parent `f8662a6`, `/Users/bogdanmatviiv/module.build-next`. Local only; no push/deploy.

## Implemented

Added `docs/architecture/baseline-adoption-rehearsal.md`, linked from database operations.
This is a runbook, not a new adopt command. It requires explicit approval bound to
the retained capture/hash manifest, frozen migration hashes, code revision, reviewer
and exact disposable target. It specifies independent baseline comparison, writer
isolation, revalidation under the migrator advisory lock, separately reviewed atomic
0000 stamp, unchanged migrator for 0001/0002, verification and interruption states.
Stamp and later upgrades are separate transactions; an upgrade failure keeps the
already committed baseline journal. Unknown outcomes stop rather than guessing history.

Important verification detail: 0002 adds assets.uploaded_by, so old whole-row text
fingerprints cannot remain identical. Compare all original columns explicitly, then
check the new nullable column and empty asset_teams/flow_jobs separately. Preserving
existing rows is different from approving ownership or proving complete app compatibility.

Added MIGRATION-AC10/11 to existing MB-MIGRATION-001 and its owned-PostgreSQL suite:

- Construct the exact frozen 0000 schema directly on an empty synthetic database.
  Both ordinary check and apply must refuse it as untracked, without creating a
  drizzle namespace or modifying seeded original rows.
- Separately install tracked 0000 through the normal migrator, seed synthetic team,
  project, file/thumbnail, image row, real encoded Yjs document and History bytes.
  Freeze explicit original-column snapshots for all 26 baseline tables.
- Inject a test-only DDL event-trigger failure at the actual 0002 uploaded_by ALTER,
  after real 0001 SQL has executed. Before raising, change an asset size and advance
  a non-transactional sequence so the injected SQL fault is independently witnessed.
- Verify no flow_jobs/asset_teams/column remains, old data and baseline journal match,
  and check reports applied=1/pending=2. Remove only the synthetic fault, explicitly
  retry real committed migrations, then verify all original columns, NULL uploaders,
  empty new tables, exact history, read-only check and repeat apply.

No production runtime, SQL migration, journal format, auth or ownership policy changed.
The synthetic tracked fixture is installed normally; no journal-stamping helper is
implemented or tested. This coverage is not permission for real-data adoption.

## Verification and development evidence

Node 22, current checkout, 2026-10-17:

- `npm test`: 775 passed / 102 files.
- `npm run test:migrations:postgres`: 11 passed / 2 files (including media inventory).
- Lint, typecheck, arch:check, generated-docs check and whitespace checks passed.
  Architecture remains 299 modules / 1,214 edges / 2 exceptions / 30 features.
- MB-MIGRATION-001 context regenerated; local Markdown links verified.

First development run: 2 failed / 9 passed because the new fixture omitted assets.id
(the baseline does not supply a default). Corrected fixture with an explicit UUID.
Second: 1 failed / 10 passed because Drizzle wraps the PostgreSQL message in cause.
Changed the assertion to require the exact nested message AND SQLSTATE P0001, not a
weaker generic rejection. Third run passed and exercised rollback assertions. These
were fixture/assertion errors, not production defects; all logs remain available:
`/tmp/mb-adoption-preparation-pg.log`, `-pg-2.log`, `-pg-3.log`;
unit log `/tmp/mb-adoption-preparation-unit.log`, feature context `-context.json`.

All three owned PostgreSQL test containers/data volumes were removed by the runner.
No original DB or retained real-data restore was connected this turn. No real journal
stamp, migration, grants, resource cleanup or cache cutover was performed. Retained
diagnostic artifacts were not modified. Unrelated penpot-import.ts and zz-* work was
preserved/excluded from the commit. Tests describe this working checkout, not a clean
isolated clone. Access/persistence/browser/full-stack/security suites were not rerun
because this change only adds tests and operational guidance.

## Remaining approval

Request permission to adopt frozen 0000 and apply 0001/0002 ONLY on a fresh disposable
restore of retained `local-media-copy-Ge2G92`, following the runbook. Preserve original
DB, retained capture, current asset bytes and all 42 unapproved owner candidates.
That rehearsal is separate from owner approvals, grants, original rollout and deployment.
