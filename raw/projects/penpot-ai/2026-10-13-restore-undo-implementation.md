# Reconnect-safe restore undo — implementation evidence

Date: 2026-10-13. User: «Продовжуй далі». Wiki-first plan: 61e4911.
Code: b1a366c59fa8d3927c9d9256489af98b6eb1edb5, local main; no push/deployment.
Baseline: 970ccd5 (active access/local drafts). Feature: MB-RESTORE-002.

## Reproduction and implementation

Before production edits, architecture/restore-undo.test.ts reproduced five failures out of six cases:
pre-restore Undo, Redo, cancellation, reused merge key and pending renderer work. The ordinary remote-edit /
no-op baseline passed. Later validation corrected a fixture method name (createCollection) and a test-only
type reference to the concrete Hocuspocus document; no acceptance criterion was weakened.

Changed restoreInto writes a random revision to restore-meta.revision in the same Yjs transaction as the
design change. That map is not in VERSION_MAPS, so restoring an older snapshot never copies its old revision.
No-op restore emits no update/notice and leaves undo unchanged; the live helper still checks saving.
History checks the revision before getters, apply, undo, redo and cancel; Editor additionally clears styles /
variables undo, its side-stack bookkeeping and pending application reflow/boolean work. Application sequence
stays monotonic. New edits remain undoable. New-protocol stateless notices are informational, with a fallback
for old servers; a delayed notice cannot clear newer history. Existing sync, snapshot, IDB and persistence
paths carry the marker; no parallel transport or store was created.

## Exact clean-commit verification

Clean clone: /private/tmp/module-build-restore-verify.2m1fbW/checkout, detached b1a366c59fa8d3927c9d9256489af98b6eb1edb5.
Node 22.22.3; npm ci --ignore-scripts --no-audit --no-fund installed 525 packages. Only ignored render-wasm.js
and render-wasm.wasm copied for browser tests; no .env, account, live database or unrelated working changes.

- npm test: 415 passed / 46 files.
- npm run typecheck: passed, all workspaces + spikes + architecture.
- npm run arch:check: 187 modules / 709 local edges / 9 features, same 2 exact exceptions.
- npm run arch:docs -- --check: passed.
- npm run test:persistence:postgres: 3 passed. New revision/design commit and fresh-server reload, plus
  failure/retry/crash regressions. On failed save, the live marker is present but the DB marker is absent;
  a successful retry persists the current marker without replaying restore.
- npm run test:access:postgres: 23 passed, production HTTP/auth/WS isolated regression.
- npm run test:persistence:browser -- --reporter=verbose: 1 collected suite passed, 30.53 s. Actual Workspace
  misses a restore notice while offline, retains a non-conflicting offline-created node, rejects old undo /
  redo, allows fresh undo/redo and ignores late notices for history reset. No-op restore preserves history.
  The following offline tab reload also verifies the revision survived IndexedDB. Existing UI/AI/renderer,
  save/retry, active access, quota, two-tab compaction and user-isolation regressions all passed.
- git diff --check passed; clone status clean.
- MB-RESTORE-002 clean context fingerprint: beb85472c5958dd6ce03e40727805f230808ddf2d1d980b329b7eee929d3b56d;
  policy.ok=true, no errors.

Owned PostgreSQL containers ac478d76aa9d and ff14ba27a2b6, and their synthetic-data volumes, removed by runner.
Browser screenshots: /var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-save-ui-TyYWeW.

## Boundaries

This is undo correctness, not a conflict resolution policy. Offline edits retain ordinary Yjs merging;
no draft deletion, before/after merge checkpoints, full offline startup or simultaneous-restore serialization.
Already-dequeued async/gesture callbacks are not universally cancelled. Standalone side stores outside Editor
and old-server reconnects are not covered. Undo itself is not persisted across reload. Collaborative marker
metadata is not authorization, a server-authoritative conflict fence or a save receipt. No production SLO,
remote CI gate, migration/release guarantee or full Figma parity claimed.

Untouched: old module.build checkout/live app/user data, and existing dirty uk.ts, styles.css, SitemapPage.tsx,
packages/e2e/sitemap-more.mjs. Commit contains 20 scoped files; no new architecture exceptions.
