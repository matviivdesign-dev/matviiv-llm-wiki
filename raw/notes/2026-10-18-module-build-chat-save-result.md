# Visible chat save failures — result, 2026-10-18

User: «Далі». Plan captured before implementation in
raw/notes/2026-10-18-module-build-chat-save-plan.md. Code committed locally in
/Users/bogdanmatviiv/module.build-next main:42919ac. No push, deploy, live data,
grants or paid AI calls. Separate module.build checkout untouched. Preserved the
unrelated penpot-import.ts ordering edit and22 untracked zz scripts.

MB-CHAT-SAVE-001: AgentTab uses a small in-memory ChatSaveQueue, cloning mutable
history/transcript at enqueue. One PATCH in flight and one coalesced latest snapshot.
Failures pause automatic writes; explicit retry sends latest state once, without
running AI/tools. Older acknowledgements cannot clear newer work. File/user keyed
scope closes old queues, ignores late replies and drops unsent work after unmount.

Visible saving/failure, distinct413 guidance, generic failure hides raw server body.
JSON export saves a local conversation copy; may contain private text/images.
New/open chat waits while running/saving; leaving failed state requires confirmation.
Best-effort browser unload warning. Ukrainian strings included. No server/schema,
dependency or document save-protocol change. API Error subtype adds HTTP status,
preserving message and existing401 handling.

Evidence on final implementation:
- Main suite878/878 across120 files PASS,48.06s; four new queue cases. Initial missing
  module test failed before implementation. Typecheck initially caught constructor
  parameter properties incompatible with erasableSyntaxOnly and state-union narrowing;
  fixed code, not compiler settings.
- lint/typecheck/arch/docs/whitespace PASS;315 modules,1247 local edges,2 unchanged
  exceptions,35 features. Context contentSha256:
  be1ebb46223f947d28fbac5642ac796fc67538d81b3edda056943b9174f3d687.
- Owned PostgreSQL document persistence regression5/5 PASS,17.20s. Container
  ecb07db4286c and its volume removed; absence checked. Not chat durability evidence.
- Host browser3/3 PASS,77.12s before final fixture corrections. First pinned clean
  UI run built/passed5 production+2 format browser cases, but Workspace failed:
  prune mock returned[] instead of {deleted:[]} and Agent could mount before scoped
  HTTP fixtures. Trace confirmed prune calls but no chat listing. Fixed mock contract
  and initial Layers tab before mounting Agent; added request-arrival barriers.
  No relaxed assertions/timeouts or baseline updates. Visual review fixed border token.
- Final clean pinned UI build PASS,5 production PASS(2.1s),3 browser PASS(63.82s),
  2 visual tests/four unchanged baselines PASS(7.3s). Actual React/API queue scenario
  covers serial snapshots,413/network failure, latest JSON export, explicit retry,
  unload warning and cancel/accept discard, with zero AI requests. Mocked HTTP only.
- Final reports: module.build-next/test-results/ui-container-ikTDZS; screenshot/trace
  test-results/workspace/module-build-save-ui-OcoeQC. Screenshot visually inspected.
  Failed-run evidence retained at test-results/ui-container-Luw34C. Owned UI containers
  0d53e39eb6ac/0ea55a058700 removed, absence checked. Existing vendor eval/WASM/chunk,
  npm deprecation/install-script notices remain. No full-stack/security rerun this slice.

Limits: no new durable receipt/revision/CAS or multi-tab conflict protocol. A network
failure may have committed; no automatic timeout retries or overlap. A hung request
remains pending. Whole-history cloning/PATCH are not memory/CPU budgets. No offline
chat journal: SPA file navigation, account switch, crash or ignored/unavailable unload
warning can lose pending state. Export has no import UI. Initial create/load/delete,
retention pruning and composer input are separate. No production readiness/load claim.

Next scoped task: preserve first-message input on create failure and expose chat
creation/load/delete errors. SPA navigation protection/offline recovery also remain.
Owner42 legacy-media review stays deferred; no decisions/grants inferred from «Далі».
Wiki uses existing architecture/hub/log/me/waiting/index pages; Otie context preserved.
No cross-project decision/theme arose. qmd refresh skipped because unrelated pull hooks
remain outside scope; search index may lag. Memory files not modified.
