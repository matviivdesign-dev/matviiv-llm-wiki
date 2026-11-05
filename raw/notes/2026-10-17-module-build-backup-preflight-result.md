# Backup restore preflight — result, 2026-10-17

User asked to move to the next task. The 42-resource ownership review is deferred, not approved.
Plan: raw/notes/2026-10-17-module-build-backup-preflight-plan.md.
Code commit: c96115f, local only, module.build-next. No original DB, retained real-data capture,
ownership grants, migration, push, deployment or external backup service touched.

## Change

Existing backupManifest now rejects hard-linked files (nlink other than 1) as well as symlinks/devices.
New verifyRestoreBundle builds on the same actual-tree/hash comparison, without traversing supplied
manifest paths. It requires data plus assets/fonts/flow/mail/templates/library/ai-usage/settings
directories and nonempty database.dump / data/settings/ai-limits.json files. A matching inventory
of an incomplete tree no longer suffices. Empty required directories remain supported.

The owned PostgreSQL rehearsal calls this verifier before creating its distinct target or copying
files. Six negative variants cover same-size dump corruption, a missing asset, an extra file,
symlink, hard link and an omitted fonts root with a newly matching manifest. Every rejection checks
target DB absence, restored-directory absence and unchanged source document/image sample.
The identical orchestration then restores the valid bundle and checks its existing document/recovery,
team/asset ownership, thumbnail, disk inventory and migration-journal expectations.

## Executed evidence

- Before implementation: 16 failed / 4 passed focused tests; failures reproduced accepted hard links
  and incomplete/wrong-kind/empty-dump bundles, using a verifier scaffold with only old hash checks.
- After implementation: 21/21 focused unit tests, including the additional empty-limits-file case.
- npm test: 793/793 in 102 files; 43.49 s.
- npm run test:backup:postgres: 1/1 drill; 1.22 s suite, six rejected variants plus successful restore.
  Local synthetic evidence: module.build-next/test-results/backup-drill-Aud2dM/result.json.
  Report's 0.61 s is a tiny fixture duration, not an RTO.
- npm run lint / typecheck / arch:check / arch:docs -- --check: PASS.
  Generated docs regenerated and diff reviewed; 299 modules, 1,214 edges, two unchanged exceptions,
  30 features. MB-BACKUP-001 now links BACKUP-AC5/6 and strengthened AC3.
- Owned disposable PG container 784a7a40bc31 and its test volume removed; absence checked afterwards.
- git diff --check: PASS. Existing penpot-import.ts ordering edit and 22 untracked zz scripts preserved
  and excluded from commit. Checks used the shared worktree, not a separately staged-input copy.

No application runtime changes; access, persistence, full-stack and UI suites were not rerun.
No production restore CLI is introduced. This does not establish SQL/JSON semantic validity,
complete DB-to-file reference coverage, concurrent-filesystem safety, cross-store atomic restore,
off-host retrievability, encryption/key custody, retention or approved RPO/RTO.

Next independent local gate can cover in-flight graceful shutdown against actual main.ts/PostgreSQL;
release-readiness.md still distinguishes that from the existing already-saved restart scenario.
Owner review remains deferred; it does not block these synthetic reliability checks.
