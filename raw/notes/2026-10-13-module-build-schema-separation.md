# module.build-next — schema separation before application extraction

Date: 2026-10-13. Source: Bogdan's conversation and read-only inspection of code at 2d1b991.

## Authorization and scope

Bogdan asked «що далі?» and then «роби». The recorded next architecture step after durable save is shared
schema/helpers, followed by renderer-independent application capabilities. This iteration extracts schema
first; it does not move the entire Editor or change product behavior. Wiki is recorded before implementation.
Local commits and isolated tests only; no push, deployment, live database changes or edits to ../module.build.
Unrelated Sitemap/i18n/styles changes in the shared checkout belong to the parallel product session.

## Verified starting point

The model imports canvas for design types, Shape scene data, path geometry and deterministic font IDs.
Twelve exact model-to-canvas dependency exceptions cover those imports; two other exceptions cover a UI cycle.
Canvas driver.ts currently owns both the design vocabulary and the browser/WASM adapter.

## Proposed boundary and acceptance contract: MB-SCHEMA-001

- Add @module-build/schema as the single owner of shared design types/tables, scene Shape DTO, SVG path
  parsing/transforms/bounds, font identity and UUID identity helpers. Preserve existing values and algorithms.
- Model and canvas depend on schema through its public entry; schema depends on neither model, canvas nor app.
  Remove the twelve exceptions only after their edges disappear; keep the two unrelated UI-cycle exceptions.
- Renderer, WasmModule, DOM/WebGL behavior, frame/editor flags, UUID-to-engine words and path byte encoding
  stay in canvas. Existing canvas public exports remain compatible via re-exports, not duplicate implementations.
- No document-format migration, JSON/Yjs shape change, modified undo semantics or new save protocol.
- SCHEMA-AC1: actual extracted model/schema graph has no canvas/app dependencies; importing and operating the
  public model works in a Node process that actively rejects renderer/browser module loads.
- SCHEMA-AC2: schema dependency/public-entry policy rejects forbidden runtime/type edges and private entry bypasses.
- SCHEMA-AC3: frozen pre-refactor fixtures preserve representative imported design data, font IDs, path results,
  scene output and engine byte encoding; canvas aliases point to the same shared implementation.
- SCHEMA-AC4: a document snapshot captured before the refactor loads, edits, undoes/redoes and round-trips without
  losing design properties. Full existing model/transport/save suites must still pass.
- Schema/model compile without DOM libraries. Typecheck, full tests, architecture checks, generated-doc drift check
  and a clean-checkout verification are required. Isolated browser save/render smoke where local artifacts exist.

## Limits and next step

Static graph and sampled fixtures do not prove every renderer output or all historical files are equivalent.
Shared design names/numeric tables retain the existing Penpot vocabulary; this is dependency separation, not a
redesign of the file format or removal of every renderer-related convention. Editor/application extraction,
HTTP/session isolation, offline conflicts, production NFR, remote required checks and release readiness remain
separate. No new exception or policy weakening is authorized by this plan.

This is planned work; no new tests or implementation are claimed complete yet.
