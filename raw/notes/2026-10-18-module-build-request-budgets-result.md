# Server JSON/text request budgets — result, 2026-10-18

User «Далі». Plan captured before implementation in 2026-10-18-module-build-request-budgets-plan.md.
Code55a4f22, local main in /Users/bogdanmatviiv/module.build-next; no push/deployment/live data/grants.
Preserved unrelated Penpot property-order change and22 untracked zz-* scripts; no package/lock/schema
or migration changes. Existing separate live module.build untouched.

Implemented MB-REQUEST-BUDGETS-001, feature34: request-budgets.ts reuses existing readBoundedBody,
not a new streaming parser. Converted39 owned JSON reads in api/library/flow. Ordinary JSON2MiB,
chat PATCH64MiB, raw SVG512KiB UTF8 bytes, HTTP auth POST128KiB; real/fake Anthropic32MiB. Counting
happens during reading, even with absent/understated Content-Length or different MIME. JSON parses
only after bounded bytes; existing syntax fallbacks remain but cannot swallow413/transport errors.
SVG old post-read string-length check replaced with pre-decode byte guard. Auth request is rebuilt
from bounded bytes, retaining URL/method/headers/signal, no original unbounded clone/tee. Protected
route authorization order and existing binary budgets unchanged. AI existing reservation stays
active during read; body-read and fake-parse errors release it, overflow never forwards upstream.

Evidence executed on final code:
- New unit file initially failed missing request-budgets module; then focused9/9 passed. Separate
  AI-router/source-guard focused9/9 passed. Source guard rejects known direct Hono parser patterns
  and checks explicit auth/chat/SVG wiring; it is not alias-aware whole-program proof.
- Typecheck found Headers iteration unavailable under server lib settings; test uses forEach,
  no compiler/assertion weakening. Lint/typecheck/arch/generated-doc freshness/whitespace PASS.
  Main874 tests/119files PASS48.05s (nine new unit/source cases). Architecture314modules/1246edges/
  2 unchanged exceptions/34features. Feature source fingerprint:
  48c5a85e7d8a4dc767e328e4bd86ac9c57f94753e2f66670c8f9351c1b22211c.
- Actual HTTP/session/owned PostgreSQL access suite61/61 PASS99.53s. REQUEST-AC5 sends chunked
  ordinary JSON over2MiB, SVG over512KiB and chat over64MiB;413 and unchanged prefs/icon rows/chat
  transcript, then ordinary requests work. Valid chat transcript over2MiB saves under larger cap.
  REQUEST-AC6 oversized invited signup creates no user, normal invited signup afterward succeeds.
  Existing access/recovery/restore/crash cases remain green; expected fault logs retained.
- Local production app build PASS with local env files disabled; five production smoke tests PASS
  1.9s. Actual main.ts/built UI/owned PostgreSQL full-stack17/17 PASS4.1m, no retries. Reports:
  test-results/fullstack-state-UWFsP2, test-results/fullstack-report and production-report. Expected
  socket/proxy errors occur in deliberate shutdown cases. Existing WASM/module/eval/chunk-size and
  color warnings remain. This was a host build, not a new pinned clean UI/visual-container run.
- Owned DB containers303519ba1060/f59844719bec and volumes removed by labelled runner; absence
  checked. No live accounts/database/assets used; synthetic report files retained.
- Gitleaks234 local commits plus Git-visible worktree no leaks; npm audit0 known vulnerabilities;
  secret detection control1/1 PASS222ms. No paid Anthropic/Comfy calls. No complete security audit,
  remote CI activation or production readiness/capacity certification implied.

Limits are initial per-request encoded byte defaults, not heap/JSON-depth/CPU/concurrency/slow-body
quotas. Transport buffering, string/object allocations and copies add overhead. Decompression,
outbound download caps, WebSockets, direct internal auth.api calls and proxy behavior are separate.
Valid huge payloads can now fail413; SVG cap now counts bytes rather than JS string characters.
Chat history still uploads as a whole and the existing AgentTab.persist catches generic errors to
null: user-visible chat autosave failure/retry is the next scoped task, not solved by server limits.
Do not claim a rejected chat was saved or certify chat durability from these tests.

Update canonical architecture/hub/project log/me/waiting/index/global log; preserve Otie current
paragraph. Owner42 legacy asset review/rollout/cache cutover/off-host backup/SLO decisions unchanged;
no new owner question or cross-project decision/theme. qmd refresh skipped because unrelated pull
hooks change external state; search index may lag. Wiki checks: frontmatter/source existence,
new links, prior raw immutability, append-only global log, index line<=160 and whitespace.
