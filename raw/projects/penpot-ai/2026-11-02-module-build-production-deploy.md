# module.build main push and production cutover — 2026-11-02

Immutable continuation of the deployment rehearsal capture. After being told that unverified legacy media
would become unavailable, user explicitly instructed: «Ти в майн все пуш і заливай».
Assistant stated before cutover that unverified bytes would remain stored but file-scoped access would be
closed until provenance was restored. This authorizes the rollout; it is not media ownership attestation.

## Exact delivery

Feature/runtime release `033f993274680cfc93f107d0b56b24086fc6a913` was pushed to main with a normal fast-forward.
Final documentation-only commit `bd8ecc5764252acd517d76881b96bae6310e626f` was pushed atomically to both main
and fix/audit-access-and-data. Production main was fast-forwarded to that same final SHA; no force push.
The local working checkout remains on the requested fix/audit-access-and-data branch, clean.
The final commit only updates docs/architecture/audit-remediation.md, so it required no second build/restart.

Production: /opt/module.build-next, service module-build, public https://module.build.
Cutover started 2026-11-02 19:53:45 UTC, ready at 19:54:04 UTC (about 19 seconds).
Previous production revision 027988e retained in private rollback records with its frontend build.
Fresh coordinated backup while app stopped: /var/backups/module.build-next/2026-11-02-195345.
Backup manifest verified before update. Rollback records: /var/tmp/mb-deploy-rollback.xQ0buq.
The prior backup /var/backups/module.build-next/2026-11-02-193615 was independently restored/rehearsed earlier.

Updated dependencies with npm ci; restored pinned renderer; installed the already built server staging frontend
with the existing app.env build configuration. Preserved server .env and preexisting .env.before-resend.
Applied and checked committed live migration: {"applied":22,"pending":0}.
No reviewed candidate media manifest was applied, no new credentials installed, no database rollback performed.

## Live evidence

Final HEAD bd8ecc5; ActiveState=active, SubState=running, NRestarts=0, ExecMainStatus=0; /ready {"ok":true}.
Startup journal reports HTTP and document WebSocket listeners; no startup exception observed.
DB after startup: 227 assets, 45 files, 42 asset_files grants, all 42 exact thumbnail relations.
All 14 candidate pairs still have zero adopted grants; their asset bytes are present and unchanged.
A subsequent SHA-256 comparison verified ALL 227 preexisting asset files against the quiesced backup: unchanged.

Fresh anonymous Chromium on public HTTPS: login HTTP200, visible Sign in, invitation-only registration notice,
no sign-up button, reload succeeds, 10 scripts loaded, no observed page errors or unexpected own-origin HTTP errors.
Renderer HTTP200, 10191198 bytes, SHA-256 c19f59973e553e79ef6ff4cf9a3c9976167a2931177fe1fb194040b56a64d9c0
matches the pinned WASM; Excalidraw font HTTP200 with wOF2 signature. Anonymous /api/files returns401.
A retained legacy image returns404/no-store both without scope and with its current file scope, as expected
under the new fail-closed policy. No real user account/session was used and no production editor data was mutated.

Initial anonymous browser probe waited for networkidle and timed out; the final probe waits for DOM/content
and the actual login/reload UI, preserving all behavior/error assertions. An initial artifact probe had an
incorrect local reference path (packages/vendor rather than vendor); the corrected comparison passed.
Evidence logs /tmp/mb-deploy-live-browser-final.log and /tmp/mb-deploy-live-http-final.log.
Owned-stack validation of release 033f993 remains documented in the earlier rehearsal capture: 1129 unit,
95 access-PG (8 opt-in skipped),5 persistence-PG,6 browser,8 production smoke,3 targeted full-stack tests.

## Remaining limitation

Deployment is complete; legacy media availability is not restored. Fourteen candidate pairs across three files
(8 current,6 history-only) remain unverified and denied by file-scoped media access. Bytes were not deleted.
Authenticated production editing/export, actual-photo GPU load and a production performance SLO were not tested.
A future migration must establish authoritative provenance or explicitly review a compatible policy; do not
turn this deploy instruction into an ownership grant or claim every legacy workflow is verified.
