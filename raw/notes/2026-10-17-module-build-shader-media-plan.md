# Shader picture references — implementation plan

2026-10-17. User: «наступне», approving the next step proposed after schema/provenance
review: fix shader-frame inventory and add regression tests.

Extend the existing shared model documentMedia extractor only for the known
meta.shader.picture and meta.shader.recent[].picture fields. Preserve the separate
previewMedia render-only boundary: historical shader frames are not guest media.
Do not treat arbitrary `picture` fields or text/URLs as ownership evidence.

Tests first: current/recent pictures, duplicate/invalid metadata, preview exclusion,
read-only current/history inventory, and authorized cross-team transfer with denial
of foreign/unowned metadata IDs. Existing source-team provenance remains mandatory.
Add acceptance references to MB-MEDIA-001; no new dependency or data format.

Run model/unit, type/lint/architecture/docs and owned PostgreSQL inventory/access
regressions. Re-scan the retained diagnostic DB/assets copy using SELECT-only access;
expect the known 15 shader resources to join the 27 existing review candidates.
Never connect to/migrate the original DB, adopt its journal, assign real grants,
delete assets, deploy or push. Preserve unrelated user edits and private reports.
