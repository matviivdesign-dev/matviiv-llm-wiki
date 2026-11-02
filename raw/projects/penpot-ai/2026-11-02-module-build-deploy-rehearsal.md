# module.build release integration and deployment rehearsal — 2026-11-02

Immutable evidence capture. User explicitly requested «коміт пуш і деплой» on the same branch.
Asked to attest 14 media/file candidate pairs, the user replied «Звідки мені знати?».
This is not ownership confirmation. Requiring recognition of internal records does not repair missing provenance.
No private keys, database credentials, customer images or asset/file identifiers are included here.

## Code and checks

Product checkout `/Users/bogdanmatviiv/module.build-next-audit-fixes`, same branch `fix/audit-access-and-data`.
Pushed and verified remote SHA: `033f993274680cfc93f107d0b56b24086fc6a913`.
Merge parents: `fc5c797e67d9843fd192bd7eb53c35124be48560`, `3fd64d709c9fa4b9ed04a3227944d9b0a7c20e41`.
Current main was integrated to preserve newer live editor/desktop changes. The merge exposed an access-policy /
asset-cleanup import cycle; grant writes were extracted into asset-grants.ts. Cleanup treats asset_files as
provenance, not content liveness. The recovery browser locator now opens History through the new file menu;
all original recovery assertions are retained.

Executed on the merged tree: lint/typecheck PASS; 1129 tests / 177 files; 95 access PostgreSQL tests
(8 opt-in skipped); 5 persistence PostgreSQL tests; 6 browser tests; 8 built production smoke tests;
3 targeted real full-stack tests (invited edit/restart, inert SVG/body limits, guest scoped media/revocation).
Architecture: 381 modules, 1593 local edges, 0 exact exceptions, 45 features; generated docs current.
Local logs `/tmp/mb-deploy-*-final.log`, production build/smoke `/tmp/mb-deploy-build.log`, `/tmp/mb-deploy-production.log`.

## Server and backup rehearsal

Root SSH now works via the configured 1Password key; no new authentication bypass was installed.
Production remains `/opt/module.build-next` at `027988e`, service module-build active, `/ready` reports `{"ok":true}`.
Preserved the preexisting untracked server `.env.before-resend`; no live schema migration, media grants,
service restart or production checkout switch was performed.

Fresh coordinated backup `/var/backups/module.build-next/2026-11-02-193615` (about 260 MiB) passed manifest verification.
It was restored into a separate owned PostgreSQL 17.6 container on a loopback-only ephemeral port.
Target migration result: `{"applied":22,"pending":0}`.
Every preexisting public table was checked by row count and an order-independent content hash:
43 tables, no content/count changes. New asset_files rows: 42, all exact server-owned thumbnail relations.
No candidate adoption was run. The owned review container, its anonymous volume and disposable credentials
were removed after rehearsal; the verified backup and private reports remain on the server.

The pushed release was built successfully on the server, separately from production, at
`/opt/module-build-deploy-stage-20261102`, exact commit 033f993. This is a staged build, not deployment.

## Actual blocker

The backup contains 227 asset rows, all without uploaded_by, and 45 files/documents. Team provenance and
editable current/history references identify 14 candidate pairs across 3 files: 8 current, 6 history-only.
They do not independently prove file ownership. There is no upload/import/audit table in the restored public
schema; the inspected service journal since November 1 has no upload/import/asset matching records.
This limited search is not proof that no external original source exists anywhere.

The local private gallery is at `output/module-build-deploy-review-2026-11-02/review.html`, deliberately untracked.
Images, client names and mappings are not ingested. Neither recognizing a picture nor a deployment instruction
is treated as an independent provenance attestation. Cutover is blocked because the new fail-closed policy
would make existing media unavailable without verified adoption. Existing production behavior remains intact.
Next engineering step: establish source provenance or explicitly review a compatible legacy migration policy;
do not ask the user to certify technical mappings they cannot establish.
