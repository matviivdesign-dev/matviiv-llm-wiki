# Private document media — approved plan

2026-10-17. After clarification that images mean photos/logos/backgrounds inserted on the document canvas,
Bogdan: «окей давай робити». The preceding proposal also covered uploaded custom fonts, not public UI fonts.
He approved breaking old anonymous direct image/font URLs. Already downloaded bytes cannot be recalled.
Base code: module.build-next `2210186`; no push/deploy/live DB or old module.build modifications authorized.

Inspection: assets currently have no ownership metadata and GET by UUID is public/immutable-cacheable.
Custom fonts have team ownership but both their font route and underlying asset route are public.
Current file authorization is team membership, not per-file ACLs. Merely requiring login or trusting an
asset ID inserted into an editable document would allow cross-team disclosure.

Implementation plan: trusted server-recorded team grants for design assets at upload/import, uploader
ownership for unscoped uploads, current session/team checks for direct reads. Preview additionally needs
a current link bound to its file, a resource referenced by the selected-page projection, and matching
team provenance. An ID pasted into a foreign document must not grant access. Custom font resolution
must select an authorized team's face and prevent the raw asset URL bypass. Public catalogue/UI fonts stay public.
Private responses use no-store; renderer requests carry explicit preview scope, not a global auth bypass.
Server-side archive export must enforce the same asset provenance, since arbitrary document refs are untrusted.

Add an additive migration and fail closed for legacy unowned design assets; do not silently infer grants
from arbitrary current client state. Document a controlled, reviewed legacy binding step before release.
Cover new uploads, import, same-team copies and cross-team moves; preserve unrelated edits. Start with
failing real HTTP/owned-PostgreSQL tests, then full-stack rendering and unit/type/lint/architecture/migration
checks. Record failures and evidence limits. No claim of DRM, retrofit cache erasure or production readiness.
