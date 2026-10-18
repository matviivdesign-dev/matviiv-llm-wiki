# Image attachments and cancellation — plan, 2026-10-18

User: «далі», following 69873c6. Current attachmentFrom decodes on UI thread before resizing,
closes bitmap only on the successful draw path, and has no pixel/output/deadline budget. pictureOf
also decodes the entire base64 screenshot on UI thread. Batch invalidation only ignores completion.

Implement one image worker pipeline for file attachments and tall screenshot tiles. Initial
engineering defaults: 20 MiB encoded input, 24 million declared/decoded pixels, 16384 pixels per
side, 15-second parent deadline, one worker per tab/module, no queue/fallback. Preflight PNG/JPEG/
GIF/WebP dimensions and basic envelope before native decode; reject animation rather than allowing
unbounded frames. Preserve ordinary static-image output: fit1568, PNG while small else JPEG0.9;
tall captures up to8 tiles. Output max4 MiB per encoded image/8 MiB aggregate per job. Close bitmap
and release canvases on success/error; parent terminates worker on timeout/abort/error/success.

Batch owns AbortController: navigation/New/send/unmount aborts native image/PDF/Word workers and
stops later files. Propagate optional signal through existing document adapters; native text read
and synchronous DOMParser cannot be physically interrupted, so keep their byte guards and stale
checks. Add explicit composer cancel. Serialize screenshot jobs and handle their errors/stale scopes.

First add failing admission/header/lifecycle tests and feature contracts; then implement and test
actual static formats, rejected dimensions/animation, resizing, tiling, cancellation/retry and built
worker delivery. Full main/lint/type/architecture checks, pinned clean UI, local commits/wiki evidence.
No package change, live data, owner/grant changes, push or deployment; preserve Penpot/zz/Otie work.

Not a hard heap quota: header preflight is not a full codec validator, native codec allocations can
exceed pixel buffers and worker termination does not certify immediate release of browser-process
native memory. Background timers may be delayed. Limits intentionally reject large/animated inputs;
all-format/EXIF/color parity, CPU/heap benchmarks, cross-tab and server/canvas import limits remain separate.

Reviewed references: MDN WorkerGlobalScope.createImageBitmap and ImageDecoder (latter not adopted),
W3C PNG3 and GIF89a specs, Google WebP RIFF container spec. Existing server PNG size helper is too
narrow to reuse as a browser multi-format admission guard.
https://developer.mozilla.org/en-US/docs/Web/API/WorkerGlobalScope/createImageBitmap
https://www.w3.org/TR/png-3/
https://www.w3.org/Graphics/GIF/spec-gif89a.txt
https://developers.google.com/speed/webp/docs/riff_container
