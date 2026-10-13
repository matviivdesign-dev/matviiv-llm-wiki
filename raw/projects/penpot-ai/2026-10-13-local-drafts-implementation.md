# Local drafts and active document access — implementation evidence

Date: 2026-10-13. User: «Можемо зробити як у фігмі». Wiki-first contract: 0317dd5.
Code: 970ccd5307d109acf671a2bfe794ff148530a64f (local main, no push/deployment).

## Implemented

- MB-ACCESS-002: mandatory active authorizer in production/test composition; pinned DB session/user, current expiry and file membership before incoming messages/saves/receipts; independent idle checks (2 s between checks, 3 s check deadline), per-document close, fail-closed and late-result latch. No new token identity replacement. Supplied draftOwner only narrows the authenticated identity.
- MB-OFFLINE-001: user/file-scoped IndexedDB update journal. Each update gets a separate key; read/merge/replace compaction is one transaction after a matched server receipt. A loaded snapshot is retained too (not Figma's delta-only cache). Deletions and updates survive a completed local write and tab closure. Fresh HTTP identity/file checks precede cache loading and WS connection; fresh WS admission independently checks permissions and the pinned owner.
- Ordinary network loss keeps the loaded editor usable. Session/access denial detaches transport, stops automatic reconnect, unmounts editor/viewer children and aborts their agent run. Explicit retry requires the same identity and current access. UI/tool lifecycle guards supplement, never replace, server authorization.
- Local saved and server saved are independent. Quota/unavailable storage is visible; retry writes the current snapshot without replaying application operations. Unreadable existing journals are retained and remain failed. Browser close warning while local writes are pending/failed.
- English/Ukrainian messages. New feature dictionary assembled with existing dictionary; completeness test reads the same assembled dictionary, with unchanged expectations. Existing in-flight uk.ts/Sitemap/styles changes were not staged or modified.

## Red before green

Six active cookie/raw × session deletion/expiry/membership-removal tests failed on admission-only production code: a forbidden name reached the real DB (15 old tests passed). Browser offline test then failed waiting for a local saved state before integration. New guard/preflight tests first failed because their implementation modules did not exist.
During validation, a fixture incorrectly selected an older joined team as the user's own team; fixed the fixture order and asserted distinct team IDs. Hocuspocus auth rejection serializes error.reason, not Error.message; production denial now sets the explicit stable reason. No acceptance expectation was weakened.

## Exact clean-commit verification

Clean clone: /private/tmp/module-build-drafts-verify.I2c7Ak/checkout.
Node 22.22.3, npm ci --ignore-scripts --no-audit --no-fund (525 packages).
Only the existing ignored render-wasm.js/.wasm artifacts were copied for browser regression; no .env, DB, account or unrelated dirty code copied.

- npm test: 403 passed / 45 files.
- npm run typecheck: passed (all workspaces, spikes, architecture).
- npm run arch:check: 187 modules, 708 local edges, 8 features, same 2 exact exceptions.
- npm run arch:docs -- --check: passed.
- npm run test:access:postgres: 23 passed (real production HTTP/auth/WS, signed cookies/raw sessions, owned PostgreSQL).
- npm run test:persistence:postgres: 2 passed, including existing persistence failure/crash checks.
- npm run test:persistence:browser: 1 collected suite passed, 25.64 s. Existing UI/AI/undo/save regressions plus offline reload edit/delete recovery, concurrent real pages and atomic compaction, different-user isolation, denied reconnect, active idle session loss, explicit recovery and quota warning/retry.
- git diff --check: passed; clone working tree clean.
- MB-OFFLINE-001 context fingerprint: 65f7105b4f3b55bb9b6f09b95df3a29ffc38c768850f03ef821ec396604428b5, policy.ok=true.

Owned final test containers 4a72e64cdcde and 88aa528a07b5 and their test volumes were removed by the runner (synthetic data only).
Browser screenshots: /var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-save-ui-Ala1KX; access-removed, session-required, local-save-failed, recovered-draft and prior save screenshots. Main-checkout screenshot review caught cramped controls; the final card/buttons were corrected and rechecked visually.

## Limits and untouched scope

No claim of full Figma parity. Cold startup/recovery requires HTTP connectivity for identity/file access; no offline asset/font cache or service worker. Yjs merge is not an approved offline-versus-version-restore conflict policy; reload loses undo history, and no Figma-style pre/post-merge version checkpoints are added.
Local journal includes already-loaded file data. Browser clearing/eviction/private mode/quota/device loss or closing before transaction completion can lose drafts. No cache encryption, retention/secure erase or cross-device recovery guarantee.
Polling is not instantaneous revocation or an approved SLO. Already delivered bytes are not recalled; authorization check and mutation are not an atomic database transaction. In-flight local callbacks are not all cancelable; server enforcement remains authoritative. No distributed invalidation or role/public-asset redesign.
Browser harness uses mocked HTTP metadata, not real browser login; PostgreSQL suite tests the real auth path separately. No remote release gate, production rollout or full security audit claimed. The old module.build checkout and user data were untouched.

Preserved dirty files: packages/app/src/i18n/uk.ts, packages/app/src/styles.css, packages/app/src/workspace/SitemapPage.tsx, packages/e2e/sitemap-more.mjs.
