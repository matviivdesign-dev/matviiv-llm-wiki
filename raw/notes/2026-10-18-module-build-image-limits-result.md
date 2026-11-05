# Image attachments and cancellation — result, 2026-10-18

User: «далі». Plan captured before implementation in 2026-10-18-module-build-image-limits-plan.md.
Code local commit 1adf25e, branch main, /Users/bogdanmatviiv/module.build-next; no push/deploy/live data.
Preserved unrelated packages/model/src/penpot-import.ts ordering and22 untracked e2e zz-* scripts.

MB-IMAGES-001 is executable feature33 with invariants/contracts/flow/AC1–9. Added imagePolicy,
imageHeader, imageConvert, imageWorker, imageClient; existing attachments.ts delegates conversion.
20 MiB encoded input;24 million declared/decoded pixels,16384 per side. Static PNG/JPEG/GIF/WebP
envelopes checked before createImageBitmap, actual dimensions must match or be orientation-swapped.
Animated PNG/GIF/WebP fail explicitly with a localized reason. One disposable worker/tab/module,
no queue/main-thread decoding fallback; parent15s deadline, success/error/abort terminates it.
Resize fit1568, PNG until1.4million base64 chars thenJPEG0.9. Captures use at most8 serial tiles;
excess tiles now fail explicitly rather than silently dropping the tail. Encoded output limits4MiB
each/8MiB per conversion job before base64; parent checks replies. Bitmap.close/canvas reset finally.

AttachmentBatch owns AbortController; Cancel/new/open chat/file/send/unmount invalidation propagates
to image/PDF/Word workers and skips remaining files. readDocument/attachments carry signal and do
not translate cancellation into a visible parse error. PDF teardown failures cannot skip native-port
termination. Captures are serial with busy/capacity/stale/error guards, ordinary Send waits. Existing
accepted chips remain unchanged. Native File.text and synchronous DOMParser cannot be physically
interrupted; bounded input and stale-result checks remain. No library/package/lock versions changed.

Evidence actually executed:
- Initial header test failed missing implementation module, then3 cases passed. Focused lifecycle/
  header/converter/batch/PDF/Word suite42/42 passed before final additional aggregate/cleanup cases.
- Typecheck caught test parameter properties forbidden by erasableSyntaxOnly; replaced with fields.
  Architecture check caught AC8/9 labels; corrected labels, no policy exception/assertion weakening.
- Final main865 tests/116 files PASS44.12s,24 more than841 baseline. Lint/typecheck/architecture/
  generated-doc freshness/whitespace PASS:313 modules,1239edges,2 unchanged exceptions,33features.
- Initial clean UI copy test-results/ui-container-Yaj2bt: build succeeded; new production test failed
  because fixture OffscreenCanvas had no context. Corrected fixture setup, not production runtime.
- Final pinned clean copy test-results/ui-container-cawUrr: npm ci/build PASS;5production tests2.2s
  (actual built image-worker PNG resize91ms);3browser tests61.75s, realformats4.664s;2visual tests7.9s,
  four unchanged baselines. No retry/baseline update. Existing npm deprecation/install-script and
  WASM/module/eval/chunk-size/envFile warnings remain. Owned container365c65be0b34 removed, absence
  checked; synthetic inputs/reports retained. No live app/database used.
- Browser: actual PNG/JPEG/WebP/GIF, output1568x784/1x1, three ordered screenshot tiles; oversized
  dimensions, malformed data and animated GIF rejection; cancellation and successful retry.
  Actual composer Cancel terminates an owned native worker held before posting input, then fresh GIF
  succeeds. Existing capacity/overlap/new-unsaved-chat, save/undo/recovery regressions stay green.
- Gitleaks233 local commits + Git-visible worktree no matches; npm audit0 known vulnerabilities;
  detector control1/1 PASS214ms. This is not a complete security audit or remote CI evidence.
- No PG/access/full-stack/backup rerun: browser-only change, no persistence/auth schema mutation.

Feature source fingerprint:28757336cbf3807301e3c0d4eab98cc04c95613ed403864e11eb4556d5ef86c9.
Primary code docs: docs/architecture/README.md, generated.md, runtime-security-review.md,
release-readiness.md. Initial limits are engineering defaults, not approved product SLOs/capacity.
Preflight is not full codec/CRC validation; native decoder/encoder heaps and prompt native-memory
release after terminate are unmeasured. Fake-clock timeout tests are not real stalled CPU tests;
composer holds posting, not decoder CPU. Background scheduling can delay deadline timers. No claim
of all EXIF/color/browser parity, OS quotas or arbitrary hostile-image safety. Canvas/server/Penpot
imports, cross-tab and retained-message budgets remain separate. Animation is a compatibility limit.

Next independent investigation: server JSON/text request-body budgets (existing streamed binary
limits do not cover all text bodies), safe local fixtures only. Owner42 legacy asset decisions,
rollout/cache cutover, off-host backup and load/SLO decisions remain deferred; no grants inferred.
Update seven canonical wiki pages; preserve Otie paragraph. No new cross-project decision/theme or
new owner question. qmd refresh skipped because unrelated pull hooks would change external state;
search index may lag. Wiki validation recorded at commit: sources/frontmatter/new links, immutable
prior raw, append-only global log, index row <=160 characters and whitespace.
