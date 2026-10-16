# Local drafts and active access — agreed direction before code

Date: 2026-10-13. Baseline code: d8290d4. User: «Можемо зробити як у фігмі» after the explanation of offline autosave versus revoked access.

Agreed direction: keep unsaved work in browser storage, not only tab RAM; continue editing a loaded document during network loss; separately stop editing/sync on confirmed permission loss. Re-authentication is not permission restoration. No automatic discard or export of drafts.

Primary sources checked in this conversation:
- https://help.figma.com/hc/en-us/articles/360040328553-What-can-I-do-offline-in-Figma — offline changes in IndexedDB survive closing a tab; storage failure/clearing remain possible. This is not full offline file availability.
- https://help.figma.com/hc/en-us/articles/360040530793-Remove-or-adjust-access — no open/edit without remaining inherited access. Exact behavior of an already-open connection and its unsaved edits is undocumented here.

Implementation contract (our policy, not a claim about Figma internals):
1. MB-ACCESS-002: live DB session/file checks for incoming messages and independent idle subscription checks; fail closed on timeout/error, document-scoped disconnection. Already delivered bytes and concurrent check/write races cannot be undone.
2. MB-OFFLINE-001: IndexedDB journal scoped to authenticated user + file, separate records per tab so one tab cannot overwrite another. Persist Yjs updates, including deletes, transactionally; compact only after a matching server commit receipt. Keep a loaded snapshot for recovery, never claim it is a server backup or an asset cache.
3. Open/recover only after current HTTP identity and file access succeed; initialize the draft before connecting transport. Ordinary network reconnect syncs only after fresh WS admission. After confirmed access/session denial, stop transport/editing and require explicit retry/re-authentication; recheck same user and file before reconnect. Never send user A's draft as user B.
4. UI distinguishes offline, local saving/saved/failure, server saved, sign-in required, access removed and temporary verification failure. Storage quota/unavailable errors must be visible; do not say locally saved before the IDB transaction commits.
5. Recovery merges with Yjs, not application-operation replay. Existing version-restore/offline conflicts remain a separate product problem; do not promise Figma conflict/history parity or fully offline startup.

Tests before implementation: six existing negative active-access probes; idle read removal, DB failure/timeout and multiplexed isolation; real-browser reload, pending-delete recovery, two-tab storage, user isolation and unavailable storage. Existing access/persistence/type/architecture/browser regressions remain required. No live DB, old module.build checkout, push or deployment.
