# Local restored-copy media inventory — measured result

2026-10-17. Implements the authorized scope captured in
`raw/notes/2026-10-17-module-build-local-media-copy-plan.md`.
Source/code: /Users/bogdanmatviiv/module.build-next, main at 744e5da.
No runtime source changes, original migration, grants, deployment or push.
The existing penpot-import.ts change and untracked zz-* scripts were preserved.

## Capture and isolation

- Source: modulebuild-next-postgres-1, PostgreSQL 17.6, 127.0.0.1:5433/modulebuild.
  Assets: packages/server/data/assets, 4,691 regular files, 222,095,902 bytes.
  Preliminary filesystem scan found no symlinks, directories or hardlinks.
- Capture started 14:51:05 UTC; exported read-only repeatable-read database snapshot
  at 14:51:07 UTC; scan finished 14:51:15 UTC. The local app was not stopped.
  No other DB sessions were seen in the initial activity sample, not a writer fence.
- pg_dump custom format used the exported snapshot. All 26 public table row counts
  and deterministic MD5 row-content fingerprints matched the separately restored DB;
  source fingerprints also matched before/after capture. This is corruption/change
  detection in a trusted local environment, not a malicious-input proof.
- Asset SHA-256 manifests matched the copy and source after copying. The source DB
  and disk were only read. These observations do not establish an atomic DB+disk
  capture; writes followed by reversion/in-memory unsaved changes are not excluded.
- Restore used pg_restore --no-owner --no-acl --single-transaction --exit-on-error
  in a new owned postgres:17.6 container, distinct database media_copy, random
  credentials, random loopback-only port, 1 GiB container memory / 1 CPU, temporary
  PGDATA. No app, mail or external AI services were started on the restored data.
- Inventory ran as a new SELECT-only role on the isolated restored DB, through
  scripts/inventory-media.ts --restored-copy --assets-dir <copied root>, using Node 22
  with a 1 GiB JS heap setting and a 120-second process timeout. These are not a
  whole-process OS memory limit. Exit 2 means complete report with review findings.
- Restored table fingerprints and copied asset hashes remained unchanged after scan.
  The owned temporary PostgreSQL container/storage was removed; source services
  and original data were not deleted. The dump allows that target to be recreated.

## Aggregate findings

- 59 files/documents, 74 retained history versions; 4,660 asset rows.
- 38 assets have existing relational provenance, all live file-thumbnail bindings.
- 27 distinct assets need independent ownership review, across 6 file IDs.
  There are 66 recognized image references (25 current document, 41 history);
  deduplicated untrusted-reference findings: 27. References do not confer rights.
- 4,595 asset rows have neither recognized references nor recognized ownership.
  This does NOT prove unused bytes: structured-field coverage is limited and
  external consumers/opaque plugin URLs/historical import provenance were not scanned.
- 31 disk files have no asset row in this snapshot. No deletion was performed.
- No missing-bytes, size-mismatch, missing-asset-row, unreadable-document or
  missing-document findings in this scan. No recognized custom-font references;
  team_fonts is empty. This is not proof that every rendered font is available.
- Legacy ownership schema; no migration journal. Report: tracked=false, applied=0,
  pending=null (unknown, NOT zero pending). 0001/0002 must not simply be applied to
  an untracked schema or marked installed without comparison/adoption review.

## Private local artifacts

`/Users/bogdanmatviiv/module.build-next/test-results/local-media-copy-Ge2G92/`
contains database.dump, dump-integrity.json, assets/, assets-manifest.json,
database-signatures.json, inventory.json, inventory.stderr (empty), summary.json
and the one-off capture.ts. It is git-ignored. Root mode 0700; dump/report/assets
mode 0600. The dump contains real accounts/sessions/document data: do not upload,
commit or attach it. Local filesystem protection is not encryption or off-host backup.
No retention or automatic cleanup policy was established. This is diagnostic staging,
not a maintained general-purpose backup CLI. Other storage roots/configuration and
browser drafts were not copied; full backup completeness is not claimed.

Next safe work: compare the restored schema with the frozen baseline, investigate
independent import/upload provenance for the 27 referenced assets and the 4,595
unclassified rows, then propose an explicit reviewed mapping/adoption plan.
Do not infer owners from file references, auto-grant, delete or deploy. Applying a
mapping/migration to the original requires separate authorization and a quiescent
coordinated backup; preview/editor/export and cache-cutover rehearsal remain open.

No application tests were rerun: this step changed no tracked runtime/test code.
Actual evidence is the copy/restore/SELECT-only scan and integrity checks above;
earlier 773-test results remain historical at 744e5da, not new runs.
