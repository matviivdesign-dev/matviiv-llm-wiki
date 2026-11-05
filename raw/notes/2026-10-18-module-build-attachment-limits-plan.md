# Attachment resource limits — plan, 2026-10-18

User: «далі», continuing 40b1242 (bounded Word). Inspecting the actual composer found:
PDF/text/HTML have no input-byte admission, PDF cleanup only runs on success, and parallel
paste/drop/picker calls convert files before the existing 8-image/12-document capacity checks.

Implement MB-ATTACHMENTS-001 with initial engineering defaults, not product SLOs:
- PDF 20 MiB, text/HTML 2 MiB before reading; HTML at most 20000 parsed nodes before transformations.
- PDF at most 200 pages, streamed text with a bounded accumulator and conservative truncation;
  15-second parent deadline including module load/read. Explicit owned native Worker supplied through
  PDFWorker's public port API; no automatic fake-worker/UI parsing fallback. Every outcome cleans up
  loading task/wrapper/port; late continuations cannot create new work after timeout.
- One active document import per module/tab. Composer admits one batch, no queue, at most 20 files
  and 40 MiB aggregate selected input; existing 8 images/12 documents checked before conversion.
  Reject excess/busy batches explicitly. Image input capped at 20 MiB, but decoded pixel memory
  remains separate. Stop applying late results after chat/file change, send or unmount.
- Preserve ordinary text/HTML/Word/PDF output and existing escaped message blocks. Keep ordinary
  synthetic browser imports plus fake-clock/parser-failure tests and production asset smoke.

First add failing tests and feature contracts, then implementation, main checks and clean pinned UI.
Use existing PDF.js/Mammoth/DOMParser; no new parser, dependency upgrade or server API.
Document actual evidence in canonical wiki, commit only own files locally; no push/deploy/live data.
Preserve unrelated Penpot/zz edits and Otie wiki content.

Limits: input/page/node bounds do not cap parser object heap or PDF decompression. Streaming can
deliver a large library chunk; timers can be delayed in background tabs. DOMParser stays synchronous
on the UI thread with byte/node guards, not interruptible. Batch admission is per composer, not global
across tabs, and does not budget screenshots/run.images/server uploads/Penpot archives. Cancellation
must ignore stale results; physical cancellation of every decoder is not claimed. Ordinary extraction
regression is not all-format compatibility, hostile-input certification or production capacity evidence.

Reviewed installed pdfjs-dist 6.4.299 and its public API documentation (worker/port, loading task
destroy, streamTextContent): https://mozilla.github.io/pdf.js/api/draft/api.js.html
