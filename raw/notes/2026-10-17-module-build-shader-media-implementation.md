# Shader picture references — implementation and verification

2026-10-17. User: «наступне», following the proposed shader-reference fix.
Plan captured before implementation in `2026-10-17-module-build-shader-media-plan.md`.
Code: `/Users/bogdanmatviiv/module.build-next`, local commit `f8662a6`, parent `744e5da`.
No push/deploy, original DB connection, live migration, real ownership grants or deletion.

## Change and boundaries

The existing shared model `documentMedia` extractor now recognizes only the known
`meta.shader.picture` and `meta.shader.recent[].picture` string fields. It tolerates
malformed/null metadata and deduplicates IDs. Arbitrary `picture` keys and text/URLs
do not become resource references. No dependency, document format or API was added.

This fixes current-document and retained-History inventory, plus resource discovery
for the existing authorized transfer path. Cross-team move grants still require
independent source-team provenance: foreign and unowned IDs cannot create grants.
`previewMedia` remains unchanged and render-only. Metadata-only current/recent shader
pictures are denied to preview guests even if a request also carries a member cookie.
Only an actual selected-page rendered fill grants preview scope, with existing checks.

MB-MEDIA-001 now records MEDIA-AC12/13/14, their tests and invariant; architecture
README, database-operations guidance and generated architecture docs were updated.
This does not prove browser shader edit/Undo or archive-export parity, transfer of
all retained History media, atomic move/grant semantics, or production readiness.

## Tests first and checks

Before the runtime fix:

- Focused model suite: 2 new tests failed, 1 existing test passed; shader pictures absent.
- Migration/inventory suite: 1 failed, 8 passed; shader asset incorrectly `unreferenced`.
- Access suite: 1 failed, 58 passed; moved source-owned shader picture returned 404,
  expected 200. The new test was already running/imported before the extractor edit.

After the fix, Node 22 in the current checkout:

- Focused model: 3 passed.
- `npm test`: 775 passed, 102 files.
- `npm run test:migrations:postgres`: 9 passed, 2 files.
- `npm run test:access:postgres`: 59 passed, 1 file.
- `npm run test:persistence:postgres`: 3 passed, 1 file.
- Lint, typecheck, architecture checks and generated-docs check passed.
  Architecture: 299 modules, 1,214 local edges, 2 existing exact exceptions, 30 features.
- MB-MEDIA-001 context regenerated; `git diff --check` passed.

PostgreSQL suites used disposable owned containers and removed their test data afterward.
No browser/UI, full-stack, production build or new security scanner run in this slice.
Unrelated `penpot-import.ts` changes and 22 untracked `zz-*` scripts were preserved,
not committed; results above describe the current checkout, not an isolated clean tree.
Local logs: `/tmp/mb-shader-media-{before,pg-before,access-before,unit,migrations,access,persistence}.log`.
Feature context: `/tmp/mb-shader-media-context.json`.

## Retained-copy rescan

Input: the previously authorized `test-results/local-media-copy-Ge2G92/` diagnostic
capture, not the original DB. Private outputs and one-off script are in ignored
`test-results/shader-media-rescan-lvfxwB/` (directory 0700, report files 0600).
No document IDs, credentials or binary content are copied into the wiki.

Dump SHA-256 and asset manifest verified before and after. Restored into a new owned,
loopback-only PostgreSQL 17.6 container; actual CLI used SELECT-only credentials.
Inventory completed with exit 2 (review required), not a crash:

- 4,660 asset rows; 38 with trusted provenance; **42 needs-review**; **4,580 unreferenced**.
- 96 structured current/history references, formerly 66.
- The 15 newly detected assets exactly match the prior offline shader-path evidence.
  None acquired trusted ownership from the new metadata references.
- 31 orphan disk files; no missing-byte or size-mismatch findings.
- Legacy ownership schema and absent migration journal unchanged.
- All 26 table row-count/fingerprint signatures unchanged; dump/assets bytes unchanged.
- Temporary restored database/container removed; retained capture and private reports kept.

Reference discovery is not ownership proof or deletion approval. The earlier capture
was not writer-fenced, atomic or off-host; this rescan does not upgrade those guarantees.
The 42-item ownership review remains unapproved. Next: an explicitly reviewed baseline
adoption/0001–0002 rehearsal on a disposable copy and independent owner evidence (or
explicit per-asset owner decisions) before any real grants/cache cutover/deployment.
