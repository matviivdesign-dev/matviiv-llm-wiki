# Protected preview — implementation scope

2026-10-17. Богдан: «Наступне — захищений preview, він ще не реалізований - реалізуй».
Base: module.build-next d986c18. No push/deploy/live DB permission inferred.

Implement a separate read-only HTTP projection, never original Yjs synchronization. Only selected
page trees, explicitly permitted render/prototype fields and selected-page comments may cross this
boundary. No history, deleted/conflicting payloads, whole-file styles/variables/libraries, AI context,
arbitrary plugin metadata or original-image edit source. Reconstruct fresh client view state; do not
strip nodes from an already replicated source document. Preview tokens must be rejected by source WS.

Preview refresh must revalidate link/file/project and bind requested file to the link. Do not cache
private responses. Fail closed and clear the viewer on denied/failed refresh; abort on navigation.
Comment writes must recheck the link and target page/thread within the document turn. Existing broader
member rights remain available through ordinary member routes, not accidentally expanded by preview.

Tests first: actual PostgreSQL/HTTP/WS denial and projection, malformed/cross-file/revoked/deleted links,
comment page confinement, deleted-history sentinel exclusion, nested metadata exclusion, live refresh,
built-browser guest preview without source WS and revocation UI. Retain all existing regression gates.

Scope clarification announced to user: existing public-by-id asset/custom-font URLs are unchanged pending
the separate compatibility decision already in waiting.md. This slice must not disclose unselected-page
media references, but does not revoke existing public media URLs or already delivered/cached bytes.
Browser-renderable shapes are inherently inspectable; the inspect UI toggle is not a DRM guarantee.
Unsupported arbitrary embedded SVG/plugin payloads must not silently bypass projection allowlists;
surface a compatibility notice rather than disclose unreviewed metadata. Rendering parity is sampled,
not a promise for every legacy plugin, 3D or shader document. Poll interval/resource settings are not SLOs.
