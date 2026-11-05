# Private document media — implementation evidence

2026-10-17. User approved private images/custom fonts after clarification that images are photos,
logos/backgrounds inserted in the document: «окей давай робити».
Plan captured before code: raw/notes/2026-10-17-module-build-private-media-plan.md.
Code: /Users/bogdanmatviiv/module.build-next, main, local commit 191d749, parent 2210186.
No push, deployment, live migration, production data access or old module.build edits.

## Implemented

MB-MEDIA-001 / MEDIA-AC1–9 link policy, code and real tests. Additive migration 0002 introduces
asset_teams with unique asset/team grant and FK lifecycle; assets.uploaded_by records unscoped uploads.
Server trusted provenance includes those grants and existing team font/library/photo/live-thumbnail
relations. An editable document/profile UUID alone is not ownership. Personal photo sharing requires
recorded uploader provenance; forged avatar IDs cannot grant reads or delete another user's asset.

GET assets requires fresh session/current team membership or uploader access. A supplied share scope
always narrows, even with member cookies: current link/file/pages + image render reference + owning team.
Metadata/original-image sources and unused font variants are denied. Raw font asset bytes cannot bypass
preview font checks. Custom faces resolve only among authorized teams; public catalogue/UI fonts unchanged.
Private delivery uses no-store/no-referrer, preserving asset sandbox/nosniff. Canvas sends explicit scope;
image/font failure caches are per renderer rather than globally poisoning other viewers.

File-scoped upload and archive import bind assets to the target team. Export independently checks binary
ownership, so a foreign UUID inserted into one's own document cannot include those bytes. Same-team
duplication retains grants. Authorized file/project moves carry only source-authorized referenced images
and custom faces. Deleting an original font row retains bytes still referenced by the destination team.

## Verification, local synthetic/owned data only

- Before implementation: two new access tests failed (anonymous asset/font GET returned 200, expected 404),
  52 existing passed, 104.94 s; /tmp/module-build-private-media-before.log.
- Intermediate access run: 55 passed / one failed due to test SQL JSON binding; corrected the binding
  to JSON string ::jsonb, not its expected permissions. Subsequent 58 passed / 103.85 s.
- First built browser run: three passed / new media case failed (46.9 s), requests 200 but renderer not ready.
  Independent Chromium createImageBitmap reproduced InvalidStateError on the fixture PNG. Replaced the
  invalid fixture with a valid browser-generated 1x1 PNG; kept both actual image and font renderer checks.
  No security assertions or deadlines relaxed. That initial browser output was replaced by the final rerun;
  failure details above are the captured observation, not a claim its trace is still retained.
- Final access PG: 58/58, 111.07 s, /tmp/module-build-private-media-access-verified.log.
- Migration PG: 8/8, 2.42 s, /tmp/module-build-private-media-migrations-verified.log. Actual upgrade from
  previous migrations preserves legacy assets with null uploader and zero invented grants; tests uniqueness
  and team-delete cascade. Initial migration hash remains frozen.
- Backup PG: 1/1, 1.01 s, /tmp/module-build-private-media-backup.log. Restores asset-team grant and bytes.
- Persistence PG: 3/3, 2.17 s, /tmp/module-build-private-media-persistence.log.
- Full-stack: 4/4, 43.5 s, /tmp/module-build-private-media-fullstack.log;
  test-results/fullstack-state-ak2F8u. Guest renderer actually caches allowed image and custom700 face,
  direct unscoped URLs deny, scope changes/revocation/network failure clear viewer; no source WS.
- Unit/contract: 771/771 in 101 files, 46.13 s, /tmp/module-build-private-media-unit-final.log.
- Typecheck, lint, arch:check, arch:docs --check passed; 299 modules, 1,214 local edges, two exact existing
  exceptions, 30 features. Feature context generated. git diff --check passed.
- Pinned ARM64 UI: test-results/ui-container-rC1Hjw, /tmp/module-build-private-media-ui.log.
  Fresh npm ci/build, 2 production smoke tests, Workspace wrapper (76.19 s), 2 visual cases (10.7 s),
  four unchanged baselines. Disposable DB containers/volumes removed by harness; UI evidence retained.

Tests used the shared working tree; unrelated penpot-import property-order edits and 22 zz scripts were
preserved but excluded from commit. This is not exact pristine-commit certification or a remote CI result.

## Remaining boundaries / rollout

- Existing file ACL granularity is team membership, not newly introduced per-file ACLs.
- Legacy design images without trusted ownership fail closed. Before production: inventory legacy bytes,
  review explicit team/uploader bindings on a restored copy, apply migration 0002, then deploy. Never adopt
  arbitrary document/profile references during public reads. No live backfill was authorized or executed.
- Old immutable public responses can remain in browser/CDN caches. Cache purge/versioned delivery needs
  deployment review; already delivered bytes/screenshots cannot be recalled. Old app rollback would reopen
  anonymous media, so do not assume it is a safe privacy rollback.
- Cross-team clipboard UUIDs do not transfer ownership: reupload or authorized move required.
- Move resource grants/file mutation are not atomic; grants may survive a later failure, and asset references
  added concurrently or present only in historical/unknown maps are not covered by a full transfer guarantee.
- Projection is reconstructed for private preview binary requests; capacity and revocation-latency budgets
  remain unmeasured. Authorization and network delivery are not one atomic event.
- Embedded SVG/plugin compatibility, deployment/off-host recovery/monitoring and wider access matrix remain
  separate work. This does not mean all architecture/security/release gates are complete.

Wiki routing: canonical architecture, project hub/log, me, waiting, index and append-only global log.
Media-policy decision is resolved; operational rollout still open. No new cross-project theme/decision.
qmd refresh intentionally skipped because configured custom updates run unrelated git pulls; file wiki is
updated, but search index may lag. Wiki validation covers changed frontmatter, new links/raw sources,
raw immutability and whitespace.
