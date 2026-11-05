# Server JSON/text request budgets — plan, 2026-10-18

User: «Далі», following image limits code1adf25e/wiki86b9b6c. Inspect module.build-next only;
preserve unrelated Penpot ordering/zz scripts and Otie wiki context. No push/deploy/live data/grants.

Findings: bounded-body.ts already counts actual streamed binary bytes and cancels overflow. API,
Flow and library JSON readers remain unbounded; their catch-to-empty fallbacks would swallow a
naively thrown413. Library SVG checks string length only after reading; Anthropic32MiB check also
comes after unbounded arrayBuffer, and a body-read/parse failure can leak ledger concurrency admission.
Better Auth receives an unbounded raw request at production HTTP composition.

Reuse existing reader, not a second stream parser. Initial engineering caps: ordinary JSON2MiB,
chat history updates64MiB (larger because embedded images/history duplicate content), SVG512KiB bytes,
auth POST128KiB; preserve Anthropic32MiB but enforce while streaming for real and fake modes.
Parse JSON only after bounded read; preserve existing syntax-error fallbacks but never mask a byte
limit or transport failure. Keep route authentication/permission order and existing binary budgets.
Wrap auth POST bytes before auth.handler while retaining URL/method/headers/signal. Release reserved
AI ledger slot on read or fake-parse failure, without upstream invocation. Add executable feature,
route-reader regression check, unit stream tests and owned PostgreSQL production-HTTP tests for
413/no write/normal retry/auth. No migrations/library version changes.

Not a total heap/CPU/JSON-depth/concurrency/slow-body quota; bytes can coexist with decoded strings
and parsed objects. No gzip/decompression guarantee, outbound response budgets or WebSocket limits.
New caps intentionally reject very large valid payloads; chat autosave UI currently masks generic
save errors, so byte-budget rollout is not proof of durable chat receipts/user-visible save status.
Follow-up review of that UX is distinct from this server-side boundary. Defaults are not approved SLOs.

References checked against installed source and primary docs:
https://hono.dev/docs/api/request
https://nodejs.org/api/webstreams.html
Hono raw Request is consumable once; do not clone/tee original unbounded input to preserve handlers.
Test bounded reconstructed auth request and preserve invite-only/auth policy using owned fixtures.
