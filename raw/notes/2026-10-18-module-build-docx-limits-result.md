# Word attachment resource limits — result, 2026-10-18

User: «далі». Plan captured before implementation in `2026-10-18-module-build-docx-limits-plan.md`.
Local code commit `40b1242650c43eeed8f67a90ab621b216756b1fb`, previous 552c434.
MB-DOCX-001 source fingerprint:
`b82a436f2df6208a8a4323b3a19440a79fc55c2a73809d9089f3d24e586912d3`.

## Implementation and policy

DOCX attachments now use a disposable module Worker, not UI-thread Mammoth. The client checks 20 MiB
input before reading/constructing a worker, admits one Word job per tab with no queue, and owns a
15-second deadline including startup/read. Success/error/invalid reply/startup/clone failure/deadline
clear handlers/timer, terminate the worker and release admission. Late callbacks cannot complete a
subsequent job. No main-thread fallback. UI retains its existing attachment error display, now with
five explicit English/Ukrainian messages for size, expanded budget, timeout, busy and unsafe read.

Worker validates an ordinary single-disk ZIP directory before JSZip enumeration, counting real
records (not only the declared count); cap 512, reject inconsistent/truncated/encrypted/ZIP64/spanned
envelopes. This preflight was added after source review showed JSZip enumerates directory records
independently of the declared count. It is a restrictive envelope guard, not a replacement decoder.
Serial JSZip internalStream callbacks count actual bytes, retaining at most 8 MiB per entry and
32 MiB in total. Excess output is not accumulated; pause/reject stops further retained output and
parent termination disposes the worker. A decoder can finish the current chunk before yielding.
Only a new STORE ZIP made from accepted bytes reaches Mammoth; original compressed input is not reused.
All entries, including images not used by text extraction, count toward the budget.

Normalization and the existing 120000-character cap run in the worker before returning bounded
text/truncated status. The shared normalization helper preserves non-Word behavior. JSZip 3.10.2
was already installed and is now declared directly by the app; only that workspace manifest/lock
declaration changed, no package resolution upgrades. Its documented internalStream method is absent
from its shipped ZipObject typings, so a narrow local interface supplies it without node_modules edits.
Mammoth stays 1.13.0. New feature/invariants/AC1–4, catalog/generated docs and release/runtime guides updated.

These thresholds are explicit initial engineering defaults, not product-approved SLOs. Large but
valid/unsupported documents can now be rejected intentionally. Retained archive bytes are bounded,
not total heap: inflate chunks, ZIP rebuilding and XML/model objects add overhead. Workers are not
OS memory isolation; browser scheduling can delay background timers. Other formats, batch/cross-tab
admission, composer-unmount cancellation, server/Penpot archives and exhaustive hostile XML validation
remain out of scope. No production browser OOM incident or app-level exploit is asserted.

## Executed tests and limits of evidence

- Test-first run: two new suites failed to load because implementation modules were absent; this
  establishes missing capability, not behavioral exploit reproduction. After implementation, 12
  initial tests passed; metadata checks and normalization/clone-boundary coverage grew this to 15.
- Initial typecheck rejected literal-only injected limits, missing JSZip public-method typing and
  the dictionary's inferred index signature. Corrected types/translation placement, no weakened assertions.
- Final main suite: 821/821 in 109 files PASS (51.66 s), including 15 new archive/worker/text cases.
  Tests use small synthetic expansion budgets, forged low uncompressed sizes, actual byte counts,
  inclusive limits, bad metadata, frozen-clock deadline, fake worker errors/cleanup/late replies/retry.
- Lint/typecheck/arch:check/arch:docs -- --check PASS: 304 modules / 1222 edges / 2 unchanged exact
  exceptions / 31 features. Existing Penpot edit and 22 zz scripts preserved; 22 own files committed.
- Local focused browser Word test PASS (2.52 s). Final pinned clean copy
  `test-results/ui-container-yApRIa`: npm ci/build PASS; production 3/3 (2.8 s), including actual
  built worker text extraction without source fallback; browser 3/3 (63.98 s, Word case 4.68 s);
  visual 2/2 (7.8 s, four unchanged baselines). Actual app path rejects over-8-MiB expansion and
  over-20-MiB input and imports a normal document after expansion failure. Unicode/table text,
  empty/corrupt files, text truncation and message escaping remain covered.
- Owned UI container 1b753f980b59 removed and absence checked; synthetic reports retained. No retries,
  visual-baseline updates or resource-exhaustion stress. Real-browser evidence is not a stalled-CPU
  termination/peak-heap measurement; deadline/cleanup evidence is the separate fake-clock worker suite.
- Audit: 0 known vulnerabilities. Gitleaks 8.30.1: 231 available local commits and Git-visible worktree,
  no matching secrets; synthetic scanner control 1/1 PASS (299 ms). Remote-only history/ignored
  credentials excluded. Existing WASM/eval/chunk/deprecation/install-script/visual warnings retained.

No PostgreSQL/access/full-stack/backup rerun for this browser-only slice. No live data/grants,
push/PR/deploy/remote CI. Canonical wiki updated while preserving the separate Otie ingest.
Owner-gated release choices remain deferred. Next bounded work: PDF/text/HTML and batch resource
limits, not a claim that all attachment types are safe. No new cross-project decision/theme.
Qmd refresh skipped due unrelated collection pull hooks; search index may lag.

Source API references are in the plan; code/test artifacts and release-readiness.md hold contracts.
