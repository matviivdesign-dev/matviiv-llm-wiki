# Protected preview — implementation and verification

2026-10-17. Request: «Наступне — захищений preview, він ще не реалізований - реалізуй».
Plan captured first in `raw/notes/2026-10-17-module-build-protected-preview-plan.md`.
Code: `/Users/bogdanmatviiv/module.build-next`, local commit `8eb3fd4`, parent `d986c18`.
No push, PR, deployment, live DB, paid service or edits to the separate module.build checkout.
Unrelated penpot-import.ts ordering changes and 22 untracked zz tools were preserved and not committed.

## Implemented boundary

- `GET /api/share/:id/preview?file=<fileId>` checks the current link/file/project, reads current live or
  stored state, then rechecks the link before projecting. Exact file binding; no-store/no-referrer response.
- `PreviewContent` v1 is fresh plain data, not a filtered Yjs update. Nested explicit allowlists retain
  selected valid page trees, render fields, allowed prototype links and selected-page comments. No source
  CRDT history, deleted payloads, unknown maps, other pages, AI context/annotations, library/component
  references, arbitrary plugin metadata or original-image editing source is sent.
- Source WebSocket rejects every `share:` token, also when accompanied by a valid member cookie.
  Ordinary member session rights remain independent. A valid preview link does not grant source file,
  history or team-export access to a guest.
- Preview comments require a current signed-in identity and allowed comment permission. Supplied share
  context narrows members too. Session/link/permission are rechecked inside the document turn after any
  queue wait; page/thread/frame targets must be within scope. Revoking a queued request prevents mutation.
- Viewer uses an ephemeral document, no source WS or draft journal. Sequential HTTP refresh waits 2 s
  after success, with a 10 s request deadline. Access/network/timeout failure clears the view and requires
  explicit reload; disposal aborts requests and ignores late results. Prototype links use noreferrer.
- Raw SVG/plugin payloads are omitted with a visible compatibility notice. Materialized images remain;
  note metadata is not copied, but notes retain the viewer-exclusion flag.
- MB-PREVIEW-001 connects intent/invariants/contracts/AC1–AC5/tests; architecture README, generated docs,
  sampled runtime review and release-readiness were updated. No new dependency exception or migration.

## Tests and retained negative evidence

Node 22.23.3; synthetic local fixtures and owned disposable PostgreSQL only.

- Before implementation: new projection/poll tests could not import the absent modules. New PG cases
  failed: endpoint absent (401 vs 200), a valid share token synchronized the whole source over WS, and
  an excluded-page guest comment succeeded (200 vs 404). 48 existing PG tests passed, 3 new failed;
  93.71 s. These were reproduced, not inferred solely from code.
- Intermediate model tests also exposed note-viewer exclusion loss and grid-shape string coercion
  admitting an object with arbitrary nested metadata. The fixes derive hideInViewer without copying
  metadata and accept only a string allowed shape ID. Regression tests remain in the suite.
- First overlapping post-change runs: 48/51 PG passed, 3 existing crash/recovery tests failed at setup
  synchronization or access-verification deadline; 292.77 s. Browser: preview/health/assets passed,
  existing invite/edit/restart case timed out at saved status (3/4 passed, 2.7 min).
  Shared-machine resource contention was observed, but is not proved to be the sole cause. Assertions,
  deadlines and retry counts were not loosened; failures were not discarded.
- Sequential access PG: 52/52 passed, 124.50 s, including queued revocation. Final rerun after strengthening
  valid-token/member-cookie and still-valid-link source/history/export assertions: 52/52, 125.40 s.
- Built full-stack: 4/4 passed, 50.4 s. New guest test asserts allowed board/canvas, no private sentinel in
  payloads, no source WS, live refresh, revoke-clears-canvas and reload denial. Existing saved restart,
  session/tenant denial, health and asset/body cases pass. Artifact: `test-results/fullstack-state-JmoGuX`.
- Unit/contract: 770 tests in 100 files passed, 55.64 s. Typecheck, lint, arch:check and generated-doc check
  passed. Graph: 294 modules, 1,185 local edges, 2 existing exact exceptions, 29 feature contracts.
- Persistence PostgreSQL: 3/3 passed, 2.73 s. Owned test containers and volumes removed by their runners.
- Pinned Linux ARM64 UI: `test-results/ui-container-ydCIDF`; fresh npm ci, renderer restore, production
  build, 2 production smoke cases (2.3 s), Workspace wrapper (71.18 s), 2 visual cases (10.8 s) with four
  unchanged baselines passed. Copy contains Git-visible working inputs; unrelated edits are excluded
  from the commit, not claimed absent from this test copy.
- Logs retained in code repo `test-results/protected-preview-evidence-dWz9i5/`; initial browser failure
  trace/screenshots copied to `test-results/preview-initial-browser-jiqhB1/`. These ignored local artifacts
  are not committed or evidence of remote CI. Build warnings about upstream eval/large chunks remain.

## Explicit limits / next work

Existing public-by-id asset/custom-font URLs remain unchanged pending the owner's compatibility decision
already recorded in waiting.md. Unselected-page asset references are not included in the DTO; old known
public URLs and previously delivered/cached bytes cannot be recalled by this implementation.

The scope is selected pages, including hidden layers on those pages, not a pixels-only export. Render data
is inspectable regardless of the Inspect UI choice; no DRM or screenshot prevention. Raw SVG and arbitrary
plugin/3D/shader data need a separately reviewed safe representation for full rendering compatibility.
Polling/full-state projection consumes CPU/memory proportional to document size; no approved load or
revocation SLO, multi-server design, server-wide budget or 1,000-user claim. Permission reads and response
delivery are not one atomic transaction. Initial timing failures remain investigation evidence.

Deploy server and client together when separately authorized; old whole-document preview clients should
fail closed until refreshed. This local implementation is not production deployment or certification.
Wiki search refresh remains skipped because installed qmd update executes unrelated custom git-pull
commands; file-based wiki is current after ingest, the search index may lag.
