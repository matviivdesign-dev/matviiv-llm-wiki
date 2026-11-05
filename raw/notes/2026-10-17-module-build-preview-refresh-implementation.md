# Protected preview — refresh/navigation continuation

2026-10-17. User: «давай далі». Plan captured before implementation in
`raw/notes/2026-10-17-module-build-preview-refresh-plan.md`.
Code: `/Users/bogdanmatviiv/module.build-next`, local commit `2210186` after `8eb3fd4`.
No push, deployment, live credentials/database, paid service or changes to the old module.build checkout.

## Implementation

- PresentContents repairs a non-existent active frame by clearing its old history/overlays/transition
  and choosing a current board. Opening URL selection is discarded when its active screen disappears.
- SharedPresent is keyed by file, link and ordered selected pages, so changed scope gets fresh viewer
  navigation/inspection state without remounting on ordinary same-scope content refreshes.
- Inspection also found unowned thumbnail blob URLs. A viewer-owned Set now tracks every created URL,
  including overwritten cache entries, and revokes them on unmount. An epoch check stops a pending
  renderer wait from creating a new thumbnail after disposal.
- PREVIEW-AC6, feature invariants, generated architecture docs and release-readiness evidence updated.

## Reproduction and verification

- Extended the existing real full-stack guest-preview test before changing runtime. On the prior built
  app, three scenarios passed and preview failed: data-screen stayed on a deleted board instead of its
  replacement. Total 53.6 s. Traces retained in `test-results/preview-refresh-before-Bsn4gv/fullstack/`;
  log `/tmp/module-build-preview-refresh-before.log`. Assertions/timeouts were not weakened.
- Rebuilt app after the fix: 4/4 full-stack passed, 38.3 s. Server evidence:
  `test-results/fullstack-state-qZpq1R`; log `/tmp/module-build-preview-refresh-after.log`.
  New checks cover deleted active board, changed selected-page projection, fresh navigation scope,
  native thumbnail URL revocation, failed network refresh removing canvas, explicit Reload recovery,
  then owner link revocation. Existing excluded-page/no-source-WS checks remain.
- Page-scope transition is a controlled update to the disposable fixture DB, not a new public scope-edit
  API. The formerly private page becomes intentionally authorized for the later test phase; latest
  payload node IDs must match exactly that new scope. Disposable DB containers/volumes removed.
- `npm test`: 770 tests / 100 files passed, 40.33 s.
- Lint, all workspace/spike/architecture typechecks, arch:check (294 modules / 1185 local edges /
  2 exact exceptions / 29 features), generated docs check and git diff --check passed.
- Pinned ARM64 UI copy `test-results/ui-container-N2sEWf`: fresh npm ci, renderer restore, production
  build, 2 production smoke tests (1.6 s), Workspace wrapper (63.12 s), 2 visual cases (8.4 s) covering
  4 unchanged baselines passed. Log `/tmp/module-build-preview-refresh-ui.log`.
- Tests used the shared working inputs; pinned copy includes unrelated Git-visible Penpot property-order
  edits and 22 zz scripts. They were preserved and excluded from the six-file code commit.

## Limits and next boundaries

This is viewer lifecycle cleanup, not a bound on thumbnail memory while a viewer remains open. Late
renderer disposal is guarded in code but not separately forced in a regression test. No claim of full
prototype-race coverage, retrospective erasure of delivered bytes, stable production timing or capacity.
The previous 52 access-PG/3 persistence-PG results are historical and were not rerun in this frontend-only
slice; the current real full-stack check uses owned PostgreSQL. Existing vendor eval/large chunk and
deprecated dependency/config build warnings remain; visual baselines were not updated to hide changes.
Public asset/font URLs still await the explicit compatibility/privacy decision. Raw SVG/plugin payload
compatibility, long-lived-view memory budgets and production release gates remain open.
Wiki canonical pages/hub/me/waiting/index/log updated. No new cross-project decision/theme is introduced.
qmd refresh skipped because its configured update commands execute unrelated git pulls; file-based wiki
is updated but the search index can lag. No memory registry updates.
