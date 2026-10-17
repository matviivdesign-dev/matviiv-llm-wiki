# Restored schema comparison and media review — evidence and next plan

2026-10-17. User continuation and scope are captured in
`raw/notes/2026-10-17-module-build-schema-provenance-plan.md`.
Reviewed code revision: module.build-next 744e5da. No tracked application changes,
source DB connections, original migration, ownership grants, deployment or push.
Existing unrelated penpot-import.ts and zz-* edits were preserved.

## Measured offline comparison

Used only the retained local-media-copy-Ge2G92 database.dump/inventory, verifying
the dump size/SHA-256 before restore. Two runs, 14:57:59–14:58:02 UTC and a path-detail
follow-up ending 14:59:25 UTC, each used a newly owned postgres:17.6 container on a
random loopback-only port, random credentials, temporary storage, 1 GiB / 1 CPU.
Restored real data into `restored`; executed frozen 0000_initial.sql only in a
separate empty `baseline` database. Frozen SQL SHA-256 matched
ed09416d67b9148f7c394a354696a2700716c3c9f1f1c18017c226987737e05a.

The inspected catalog properties match exactly (schema-diff.json = {}):
- 26 public tables, 202 columns, 61 constraints, 45 indexes;
- types, defaults, nullability, identity/generated/collation properties;
- constraint definitions/validation/deferrability and index definitions/readiness;
- relation kind/persistence/RLS flags/replica identity/options;
- zero non-internal triggers, policies, views, public functions, sequences and enums;
- one matching extension.

This is a match of those catalog properties, not every PostgreSQL operational
property: physical column order, privileges/owners, cluster roles/settings,
tablespaces and external operations/configuration were not certified. pg_restore
used --no-owner --no-acl. It completed with constraints recreated. All 26 public
table counts/row fingerprints matched the original retained snapshot before and
after review; restored schema remained unchanged. No journal rows were inserted.
runMigrations(..., 'check') correctly refused the untracked restored schema with
`Untracked existing schema: audited baseline adoption required before migration`.
The separate baseline is a comparison fixture, not adoption of the real data.

Both temporary containers/databases were removed after verification. The retained
dump/assets are unchanged. Private mode-0700 review directory (JSON files 0600):
`/Users/bogdanmatviiv/module.build-next/test-results/schema-provenance-AvvrHR/`.
Contains baseline/restored catalogs, schema diff, summaries, candidate review rows,
and `detail/` path evidence. `ownership-review-expanded.json` contains 42 rows,
all unverified, no approved grants, no executable apply input. Original report
and first review artifacts are retained; detail run has its own output directory.
These artifacts are git-ignored and must not be published: IDs/hashes/relationships
are sensitive. They are one-off diagnostics, not a tested general-purpose CLI.

## Correction to the initial media classification

The existing inventory at 744e5da recognized 27 asset IDs in 6 files, and classified
4,595 asset rows as unreferenced within its supported fields. A broader UUID search
across the 59 decoded documents and 74 retained versions found 15 additional IDs
at `nodes.<node>.meta.shader.recent.<index>.picture`, across 3 of those same 6 files:
15 current-document and 15 history occurrences. No document text/names were emitted.

Code corroborates that these are real resource references, not proof of ownership:
- packages/app/src/workspace/shaderModel.ts: ShaderLayer/Picture, withPicture and
  recentPicture retain up to eight previous pictures for restoring prior effects.
- packages/app/src/workspace/shaderLayers.ts: draw/upload and recentPicture paths
  reuse those image assets. Current rendered picture is also an image fill.
- packages/model/src/media-references.ts: documentMedia recognizes image fills,
  original sources, assetId/pictureAsset/asset/thumbnailAssetId, but not these
  shader `picture` fields. This is a concrete inventory coverage gap.
- packages/server/src/media-transfer.ts also uses documentMedia: transfer of
  source-owned recent shader pictures is consequently not covered by extraction;
  an end-to-end move/undo regression has NOT yet been run.

Revised review set: **42 asset IDs / 6 files**, all reference-only candidates,
zero independently verified owners. **4,580** asset rows remain without recognized
references/provenance after adding these known shader fields. **31** disk files
without DB rows remain unchanged. The initial inventory is preserved as historical
evidence, not rewritten to conceal its coverage gap. Do not treat general UUID
search, editable meta fields or a single candidate team as authorization.

2,421 of the initially unreferenced asset rows have SHA-256-identical bytes to an
asset with a current file-thumbnail relationship. In code, api.ts's thumbnail POST
creates a new asset UUID, while teams.ts setThumbnail replaces the current pointer
without deleting the prior asset. This is consistent with accumulated thumbnails,
not a complete provenance history or a safe deletion criterion. The remaining
bytes include other dimensions/types; no blanket cleanup or deduplication applied.

## Why ownership cannot be reconstructed automatically

The reviewed pre-private-media implementation (191d749 parent) saved assets without
uploaded_by/team grants. CLI import retained image IDs for live Penpot imports,
but emitted per-file/count console summaries rather than a durable asset/team audit
mapping. Archive import remaps IDs in memory, and its return value is not a retained
source-asset-to-target grant ledger. Current source can explain possible origins,
but cannot prove which historical operation produced a particular asset.

No independent upload/import provenance was present in the retained DB/assets
capture. External archives, old-service authorization records, logs outside this
capture, public-template downloads and live Penpot were NOT examined. Matching
bytes can corroborate content origin, not permission for an arbitrary target team.
Source code history itself is not a record that an import actually ran.

## Proposed next implementation and adoption sequence (not executed)

1. Close the measured shader-reference gap first, with synthetic tests for current
   and history state, malformed metadata, and source-authorized transfer. Keep
   previewMedia limited to actual selected-page render refs; previous shader frames
   must not become guest-readable solely because editable metadata mentions them.
   Re-run the corrected inventory on the retained copy; expect the 15 to leave the
   unreferenced bucket, without creating any grants.
2. Review the 42-row worksheet against independent provenance, or obtain an explicit
   asset-by-asset owner decision. Record evidence, reviewer, exact asset hash, target
   team/user and approved scope. Unknown/unclassified/orphan data stays preserved
   and denied; references and hash duplicates alone cannot approve a grant.
3. Prepare an explicit baseline-adoption procedure for this matching 0000 schema.
   On a fresh disposable restored copy only, recheck complete required schema/data
   properties under a migration lock, bind approval to the exact baseline hash and
   capture, and reject drift/partial history. A separately reviewed journal stamp
   is acceptable only after these gates; never insert it merely to bypass refusal.
   No automatic adoption in runtime or the ordinary migration command.
4. After approval, rehearse the journal adoption and real 0001/0002 upgrades on the
   disposable copy. Verify unchanged pre-existing data, new empty ownership tables,
   repeat/check behavior and failure rollback. Apply only independently reviewed
   mappings; test editor/preview/export/move with isolated test accounts and no
   mail/AI side effects. Tests do not substitute for ownership approval.
5. Original rollout is separate: quiesce/drain writers, coordinated backup of all
   required storage/configuration (not just this diagnostic subset), controlled
   migration/mapping, cache cutover and smoke checks. Earlier public-by-ID code is
   not a privacy-preserving rollback. No deployment authorization was inferred.

No application suites were rerun because tracked runtime/tests were unchanged.
Evidence here is actual offline restore/catalog comparison/refusal, broader
reference inspection, hash comparisons and unchanged-data verification. The
shader extraction fix, adoption rehearsal and ownership approval remain open.
