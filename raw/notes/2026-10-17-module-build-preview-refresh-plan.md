# Protected preview — refresh continuation plan

2026-10-17. Богдан після protected preview `8eb3fd4`: «давай далі».
Scope selected after reading the remaining gates: viewer behavior when its current board disappears,
the link's selected-page scope changes, or refresh fails. Existing source projection/WS denial stays intact.

Code inspection: PresentContents keeps a non-null screen ID even after its board is removed; its initial
screen effect exits on any truthy screen. SharedPresent is keyed only by file/link, not selected pages, so
page-scope changes retain old navigation state. These are hypotheses to reproduce in the real browser,
not yet declared passing tests or fixes.

Tests first: extend the built full-stack preview scenario to remove the active board, change selected
pages, fail a refresh, reload after connectivity returns, and finally revoke the link. Preserve no-WS
and private-page isolation assertions. Implement only the demonstrated viewer reset/fallback behavior.
Update MB-PREVIEW-001 and wiki evidence. No new asset policy, public URL breakage, raw SVG/plugin passthrough,
capacity/SLO promise, paid service, push, deployment or live database work. Existing unrelated edits stay.
