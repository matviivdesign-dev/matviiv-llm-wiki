# Attachment resource limits — result, 2026-10-18

User: «далі». Plan captured before implementation in `2026-10-18-module-build-attachment-limits-plan.md`.
Code commit `69873c681fd8ed87dccd3e9bda52e1cf66d64884`, previous 40b1242, MB-ATTACHMENTS-001.
Source fingerprint before commit (same feature/runtime content):
`7eee3dab4c59260370b7e8795a182de6568509446234a61d24780af4aeda03af`.

## Implemented

- `documentPolicy.ts`: PDF 20 MiB/200 pages/15000 ms; text/HTML 2 MiB; HTML 20000 body descendants.
  Size checks precede native File reads. DOMParser stays on UI thread; node walk precedes mutations.
  All document types now share one active import per tab/module, no queue; existing DOCX worker remains.
- `pdfClient.ts`: explicit owned native Worker with public PDFWorker.create({port}), no automatic
  fake-worker fallback. Deadline starts before dynamic imports/read. Normal completion awaits the
  loading task's destroy handshake while the original deadline remains armed. Timeout/worker errors
  force native termination, wrapper cleanup and timer release; task teardown is requested once.
  Late read/page/task completion cannot create new worker/stream work or complete a later job.
- `pdfText.ts`: streamTextContent instead of whole-page getTextContent/map/join. Retain at most
  120001 raw characters, normalize to existing 120000 output; raw-budget stops conservatively flag
  truncation, even if whitespace normalization shortens the result. At most 200 pages; page/reader
  cleanup on ordinary exits/errors and aborted late page completion. An individual library chunk
  and PDF decompression/object overhead are not memory-bounded by this application accumulator.
- `AttachmentBatch`: one serial composer selection, no queue. Reject >20 files/>40 MiB before
  decoding; require remaining room within 8 images/12 documents. Reject image input >20 MiB.
  Admission rejection rejects the whole selection; after admission per-file failures are displayed
  and later files can succeed. Byte total is per selection, not a cross-message retained budget.
- AgentTab displays importing state, blocks ordinary Send during imports, ignores batch results
  after file/chat change, New (including two unsaved chats with null ids), explicit run send or
  unmount, and stops subsequent files. Existing accepted chips retain prior semantics. In-flight
  decoder work is not physically aborted by this invalidation. Screenshot/run.images paths retain
  existing processing, with image count accounting coordinated with new file batches.
- English/Ukrainian errors, unchanged escaped message blocks and ordinary normalization. No parser
  upgrades, new package resolutions, lock changes, server/schema/auth/data changes.
- Architecture catalog/README/generated docs/runtime review/release-readiness updated; seven ACs.

## Evidence

New batch/PDF extraction tests first failed because their modules did not exist (missing capability,
not an exploit reproduction). Initial typecheck caught ES2022 Promise helper incompatibility and
PDFWorker's generated constructor port type; replaced with ordinary Promise and typed public create
API. Initial AC reference to helper .mjs rejected by architecture checks; corrected to collected
browser wrapper which asserts the helper's success marker. No weakened assertions/exceptions.

Final `npm test`: **841 tests / 113 files PASS, 45.13 s** (+20 unit cases). Covers text boundary/
failure/retry/single-flight; batch count/byte/capacity/invalidation; PDF page/text boundaries, parser/
worker/message failures, late continuations, start failure and a stuck destroy handshake at original
deadline. Focused final PDF client/stream tests 13/13 (132 ms); actual document browser regression
also passed locally (2.75 s). No claimed real CPU stall, peak memory or browser OOM measurement.

Final lint/typecheck/arch/generated-doc check/whitespace PASS: **308 modules / 1230 local edges /
2 unchanged exceptions / 32 features**. Public PDF.js API and installed 6.4.299 source reviewed:
https://mozilla.github.io/pdf.js/api/draft/api.js.html

Final digest-pinned Linux ARM64 clean copy `test-results/ui-container-XDyi3O`:
- npm ci / renderer hash restore / production build PASS, no local .env or backend.
- 4 production tests PASS (2.1 s): includes native PDF worker asset startup (162 ms), not full
  production-built composer PDF E2E; previous built Word worker extraction remains passing.
- 3 browser tests PASS (60.13 s): real PDF/HTML/text/Word extraction/empty/corrupt/size/pages/nodes/
  truncation/recovery (4.818 s); real React composer capacity, overlapping import, Send disabled,
  New-chat invalidation and retry in Workspace via test-only File.text barrier; existing workspace,
  offline/recovery/undo and Mermaid cases remain passing. No provider/model calls or real data.
- 2 visual tests PASS (7.6 s), four unchanged baselines.
- Owned container ba3ecb119123 removed, exact absence verified; reports retained. Earlier green
  P1REM0 (b14a5e0f9b81) and nwx92G (b9490d0cd68f) runs preceded final tests/teardown refinement;
  both also removed, absence checked. Final verification rerun after runtime refinement. No retries
  or baseline updates. Existing WASM/module/eval/chunk/install/deprecation/envFile warnings retained.

Fresh npm audit **0 known vulnerabilities**; Gitleaks8.30.1 scanned232 local commits plus Git-visible
worktree with no matching secrets, synthetic detection control1/1 PASS (184 ms). Main secret scan
repeated after final runtime/test refinements. Not a full security audit or remote CI evidence.
No PostgreSQL/access/full-stack/backup suite rerun: this slice changes browser attachments only.
No push, deployment, live DB/data, grants/owner approvals or remote history fetch. Preserved existing
Penpot property-order edit and22 zz scripts; wiki Otie ingest left intact.

## Remaining scope

Initial engineering defaults, not approved file/SLO targets. HTML parsing remains synchronous and
not interruptible; PDF inflation/parser objects and large stream chunks remain outside heap quotas.
Timers can be delayed in background tabs. Image input cap does not cap decoded pixels. Cross-tab,
retained-message, screenshot/run.images, server/Penpot archives and physical cancellation of every
decoder remain separate. Next useful slice: decoded-image resource/lifetime bounds and cancellation.
Owner/grant review stays deferred; this local work does not authorize releases or ownership adoption.
