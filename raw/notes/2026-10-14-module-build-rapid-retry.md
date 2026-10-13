# module.build-next — Workspace rapid Retry, plan before code

Date: 2026-10-14. User: «роби», following the completed WS retry diagnostic.
Baseline code `1e6c25e`; previous wiki result `a1e054e`.

Take the next bounded slice: exercise actual Workspace/useDocument and its Retry recovery button while
the previous WebSocket close is still pending. The earlier loopback harness needed a close barrier, but
that was not proof or a fix in the UI. Reuse the existing isolated Chromium/Workspace regression, local
renderer and real loopback Hocuspocus composition; no live app, account or database.

First add a controlled browser transport-close delay, preserving the document close/failure notification,
and click the real UI button before releasing the transport close. Verify retained draft, editing suspension,
fresh original-account/file preflight, successful new connection and an actual save receipt. Include repeat
clicks, access/account change during the wait and unmount/cancellation where practical. Observe the real
failure before changing production behavior; if reproduced, implement the smallest lifecycle fix using
the existing provider, not another document, transport, cache or replay path. Explicitly bound waiting and
remove listeners/timers on success, failure and disposal; never silently bypass access or checkpoint writes.

Extend MB-RECOVERY-001 acceptance/flow references, add deterministic unit and browser regressions and
retain all existing checks. Verify clean committed code with default suite/type/architecture/docs, actual
Workspace browser regression, and owned PostgreSQL access/persistence suites if runtime recovery changes.
Record exact failures, accepted evidence, renderer provenance and limits in immutable raw sources and
canonical wiki. HTTP browser metadata remains mocked; do not call it real DB/auth evidence.

No production cache or reconnect speedup claim. Default-runtime constructor-census uncertainty from the
previous slice remains a separate follow-up, not solved by a UI retry fix. NFR/global budget/conflict policy
stay open. Preserve unrelated Sitemap/uk/styles edits; no push, PR, deployment, live DB or old module.build writes.
