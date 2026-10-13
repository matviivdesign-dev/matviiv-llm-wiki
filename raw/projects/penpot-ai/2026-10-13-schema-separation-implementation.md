# module.build-next — shared schema extraction result

Date: 2026-10-13. Source: implementation and executed local verification in this conversation.
Authorization/contract: raw/notes/2026-10-13-module-build-schema-separation.md, wiki plan commit e7d11dd.
Code: 0372472a3a1910266707b453de594fe49e5879b3 (parent 2d1b991).

## Implemented

- New @module-build/schema package: design types/tables, Shape DTO, SVG path parsing/transforms/bounds,
  deterministic font IDs and UUID identity helpers. No renderer, browser or model dependency.
- Model imports schema instead of canvas; package manifest reflects the same boundary. Both schema and
  model typecheck with ES2022 and Node types, without DOM libraries.
- Canvas consumes schema, re-exporting the old public API as aliases to the same implementations. Browser/
  WASM driver, frame/editor flags, UUID-to-engine words and path byte codecs stay in canvas.
- No document migration, property rename, algorithm rewrite, undo behavior change or save protocol change.
- Removed twelve actual model-to-canvas exception edges, retaining the two existing property-panel cycles.
  Model-to-canvas imports still fail the dependency policy. New feature MB-SCHEMA-001 connects four AC IDs
  to executable tests; generated architecture view, README and AGENTS.md describe the boundary.

## Evidence

- Baseline before code changes: 356 tests / 37 files passed. Frozen fixture was captured from 2d1b991 BEFORE
  extraction: 27 design tables, 5 font identities, 3 paths, representative imported text, one Yjs snapshot,
  expected document nodes/scene and renderer path bytes. It is not regenerated from the new implementation.
- Test-first result: four new checks failed (graph, blocked renderer import, policy, missing schema), while
  the document/undo compatibility check already passed. All five passed after extraction.
- Main checkout: 361 tests / 38 files, full typecheck, arch:check and generated-doc drift check passed.
  Actual graph: 172 production modules, 672 local edges, 2 exact exceptions, 3 features.
- Fresh Node process actively rejects canvas/app/WASM/react loads, imports public model, loads the frozen
  document, changes path position, undoes and compares the scene. A deliberate canvas import proves the guard works.
- One-off TypeScript AST comparison: all 98 top-level declarations from the four original canvas files
  (driver, path, fonts, uuid) are preserved verbatim somewhere in schema/canvas; only ownership/imports changed.
- Actual Workspace browser test passed: saved status, injected save failure/alert/retry, stable Editor/undo,
  document close/TCP loss/reconnect; no browser runtime errors. HTTP metadata and storage are isolated mocks.
  Screenshot: /var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-save-ui-FR0K5R/saved.png.
  This checks production Workspace/renderer initialization, not comprehensive pixel equivalence.
- Disposable PostgreSQL suite passed 2 tests (production store adapter, transaction rollback, retry,
  SIGKILL/restart). Only labelled test containers/volumes were removed; live DB was not used or restarted.
- Clean clone /tmp/module-build-schema-check.wAdL5Y, detached exactly at 0372472: npm ci installed 524 packages;
  no .env or local WASM binaries. Full typecheck, 361 tests, architecture/docs checks, 2 PostgreSQL tests and
  diff check passed. Clean git status. This is local clean-checkout evidence, not remote CI.
- The legacy spike:wasm suite also passed rectangles/text/flex/editor checks; its own historical driver is a
  separate implementation, so its results are NOT counted as proof of this production schema extraction.

## Ownership and limits

Only the 38 schema/architecture-related files are in 0372472. Parallel Sitemap/i18n/styles edits and the
untracked sitemap-more.mjs remain untouched and uncommitted by this session. The old ../module.build checkout
was not edited. No push, PR, deploy or user-data test was performed.

Schema retains the existing Penpot vocabulary and numeric mappings; it is renderer-independent by dependencies,
not a newly designed neutral file format. Frozen samples do not certify every historical file or rendered pixel.
Next: extract one renderer-independent application capability from Editor, preserving authorization, transaction/
undo behavior and the shared UI/agent route. Whole Editor extraction, UI-cycle debt, offline conflict/recovery,
HTTP/session/tenant checks, production NFR, asset/backup durability and required remote checks remain separate.
