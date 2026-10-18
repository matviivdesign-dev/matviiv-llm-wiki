# Word attachment resource limits — plan, 2026-10-18

User: «далі», after Mammoth dependency mitigation 552c434. Current app reads the full DOCX through
Mammoth on the UI thread and only then normalizes/truncates text. Existing text cap is not an archive
budget. Implement one bounded DOCX attachment path, preserving the converter and output semantics.

Selected initial policy (engineering defaults, not measured product SLOs): 20 MiB input before read,
512 loaded ZIP entries, 8 MiB actual expanded bytes per entry and 32 MiB aggregate; one active Word
worker per tab, no unbounded queue, 15-second foreground deadline including worker startup/read.
Worker termination on every exit; no fallback to main-thread parsing. Parse serial ZIP entry streams
with existing JSZip (declare the installed version directly), count real output, and rebuild a STORE
archive from bounded bytes before Mammoth sees it. Never rely only on attacker-controlled ZIP sizes.
Use a short returned-text result; normalize/truncate in the worker before crossing back to the UI.

Test first: boundary sizes, too many entries, one-entry/aggregate expansion, forged size metadata,
malformed archive, one-active admission, timeout/worker errors/cleanup/retry, unchanged browser Word
text/rejection/truncation. Use small synthetic archives and fake deadlines; real browser worker smoke
must also run in a clean production-like build. Do not deliberately stress the machine to exhaustion.
Register a separate executable feature with explicit invariants/ACs/evidence limits, then run full
tests, lint/type/architecture checks and pinned clean UI. Record results and commit locally.

Limits: ZIP metadata loading and parser object overhead are not a hard browser heap cap. Stream
callbacks can overshoot by a decoder chunk; workers/timers are not OS resource isolation or a strict
background-tab wall-clock guarantee. Rejecting unsupported/oversized Word input is intentional.
PDF/HTML/plain-text/images, batch-wide attachment limits, cross-tab limits, server uploads, Penpot
archives, external sharing and arbitrary malicious XML remain separate work. No live data/push/deploy.
Preserve unrelated Penpot edits, zz scripts, wiki changes (including the newly recorded Otie status).

Reviewed existing JSZip/Mammoth source and JSZip internalStream/pause API documentation:
https://stuk.github.io/jszip/documentation/api_zipobject/internal_stream.html
https://stuk.github.io/jszip/documentation/api_streamhelper/pause.html
Worker termination reference: https://developer.mozilla.org/en-US/docs/Web/API/Worker/terminate
