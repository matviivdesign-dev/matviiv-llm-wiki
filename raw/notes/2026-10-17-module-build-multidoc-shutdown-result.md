# Multi-document shutdown — result, 2026-10-17

User: «далі». Plan captured before implementation in
`raw/notes/2026-10-17-module-build-multidoc-shutdown-plan.md`.
Code: `/Users/bogdanmatviiv/module.build-next`, local commit
`40b5b8a3ba2c32e1ad2bf770615d9cb60b3ec126`, following `502701f`.

## Implemented and observed

SHUTDOWN-AC10 adds two full-stack cases using the actual main.ts process, built browser,
invited account/session, committed migrations and owned PostgreSQL. Three browser pages edit three
different files via real layer selection and ArrowRight (x=80 → 81). A pass-through WS observer
forwards real frames unchanged; initial saved receipts provide a positive observation control.
Independent test-only SQL advisory barriers hold each transaction at its files metadata update.
Three waiting writers, unchanged committed document bytes/timestamps and no new saved receipts
are observed before SIGTERM. No mock auth, storage or server replies.

After new HTTP TCP admission refuses connections and all three subscriptions receive protocol CLOSE,
release two writers. Their SQL snapshots must already contain x=81 while the first writer remains
blocked, its snapshot stays old and shutdown is still pending. Then:

- Release variant: unlock the last writer, exit zero, all three files retain x=81.
- Timeout variant: hold that writer through the unchanged documents-phase deadline, exit one.
  It emits no new saved receipt and retains exact prior document bytes, updated_at and modified_at,
  with x=80. The other two files retain their successful commits and timestamps unchanged.

After process exit, release the remaining test lock and witness transaction locks disappear.
Discard original browser contexts, remove only the owned trigger/function, restart the backend,
sign in from a fresh context and read all three documents. Coordinates are [81,81,81] or [80,81,81]
respectively, with saved status and no browser errors; loading does not change SQL snapshots.
Old local drafts therefore cannot conceal a failed save.

No production runtime, dependencies, retry/deadline, snapshots or dependency-policy changes.
Updated acceptance/test links, generated architecture, README and release/handoff evidence.
A nonzero process shutdown does not imply that every document's save failed.

## Verification

- Production build PASS; existing WASM URL/browser-external/eval/chunk warnings retained.
- Full-stack 12/12 PASS, 3.1 min, zero retries. New release/timeout cases 24.7/35.7s including
  setup and fresh-browser reload; not a shutdown latency SLO. No failed test attempt in this slice.
  The earlier blocked HTTP case's expected proxy socket-hang-up remains visible.
  Server evidence: `test-results/fullstack-state-hyrxWk`.
- Main suite 794/794 PASS, 102 files, 41.68s.
- Typecheck, lint, arch:check, generated-doc freshness and git diff --check PASS.
  Graph unchanged: 299 modules, 1214 edges, two existing exceptions, 30 features.
- Post-commit MB-SHUTDOWN-001 context policy PASS at the revision above;
  content SHA256 `e3a2bce1f7fdf41db7443e26b520c7ff4fdd53f428bd9eeef55f427b56b7272b`.
- Runner removed owned PG container `a7dffd406f01` and its test-data volume; exact container
  absence independently checked with docker ps -a filtered by its ID.

Shared-worktree checks include the preserved unrelated Penpot property-order edit. That file and
22 untracked zz-* scripts were excluded from the commit; this is not an isolated staged-input build.
Other isolated PG/access/backup suites, pinned UI/security scans and remote CI were not rerun.
No live DB, new capture, old module.build changes, owner grants, push or deploy.
All 42 legacy owner decisions remain deferred; no additional owner decision is needed for this gate.

## Limits and next

Three documents with spare PostgreSQL connections are not pool-exhaustion isolation, atomic multi-file
saving, every concurrent schedule, throughput or 1,000-user evidence. Next independent local gate:
pool saturation and queued writes during shutdown. The pool's connection limit is not a user limit.
Authorization-pending/unsent frames, host failure, monitoring and deployed supervisors remain separate.

Canonical architecture/hub/project log/me/waiting/index updated; global log append-only.
No new cross-project decision/theme. qmd refresh skipped due unrelated configured git-pull hooks;
search index may lag. Existing raw sources preserved.
