# Visible chat save failures — plan, 2026-10-18

User: «Далі». Continue module.build-next after55a4f22/wiki6ea693c; no live data,
grants, push or deploy. Preserve Penpot ordering/zz scripts and Otie wiki context.

Inspected AgentTab: persist catches PATCH errors as null. Start/final/variant/style
saves can overlap and mutable transcript objects continue changing during a turn.
Reuse api.updateChat and existing chat schema; document save receipts are separate.

Implement a small per-mounted-file/user chat save coordinator: immutable snapshots,
one request in flight plus one coalesced latest snapshot. Failure pauses automatic
sends, retaining latest state for explicit retry; no AI/tool replay. Show saving,
failed (including413), retry and in-memory-only warning. Block chat switching while
saving/running; require explicit confirmation before discarding a failed snapshot.
Offer local JSON export for permanent failures. Guard unload while pending/failed.
Scope cleanup ignores late responses and never sends queued work after unmount.

Add executable feature/ACs, deterministic failure/order/scope tests and real React
browser failure/retry/navigation coverage, Ukrainian translations. Run lint/types,
architecture/generated docs/main tests, owned PG persistence regression and pinned
UI container without baseline updates. Record exact results afterward.

Limits: HTTP acknowledgement is not a new durable revision protocol; multi-tab
last-writer conflicts remain. No timeout retry of an ambiguously committed write,
no offline chat journal, no automatic retries. Browser unload warning is best effort;
SPA file navigation/unmount can still lose unsaved chat state. Initial chat creation,
load/delete failures and retention pruning are separate follow-ups. Not production
capacity/release certification; no dependency/schema change planned.
