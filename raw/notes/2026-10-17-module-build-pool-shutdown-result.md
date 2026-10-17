# Pool-saturated shutdown — result, 2026-10-17

User: «Далі». Plan captured before implementation:
`raw/notes/2026-10-17-module-build-pool-shutdown-plan.md`.
Code `/Users/bogdanmatviiv/module.build-next`, local commit
`d940800cf65765c0d47f0c84b2ead692bf6a1d19`, following `40b5b8a`.

## Implementation and evidence

SHUTDOWN-AC11 adds release/timeout cases to the existing collected PostgreSQL persistence suite.
Owned IPC child refuses standalone startup, validates the labelled Docker database before importing
the actual `db/index.ts` pool and asserts its current max=10. It uses `createDocumentStore`,
`createDocumentServer`, `createShutdown` and `installShutdownHandlers`, with the default 10s deadline.
No production hooks are replaced; store entry/completion and phase messages only observe the real work.

Load a synthetic rectangle at width=10 through a trusted direct connection. Reserve all ten real
production pool slots; each executes a test advisory-lock query held by the parent's independent
control connection. The parent checks ten distinct backend PIDs and exactly those ten waiting locks.
Edit width to 99. Wait for actual store-adapter entry; a nontransactional BEFORE INSERT sequence is
still uncalled, proving no INSERT attempt even one that could later roll back. Committed bytes,
document.updated_at and file.modified_at remain exactly unchanged. The queued transaction has no slot.

SIGTERM enters the document drain and the child stays alive, with neither store completion nor
database-close phase. All ten blocked queries remain present. Releasing the barrier lets slots return,
the real store commit and the process close storage/exit zero. Holding slots through the deadline
yields exit one with `shutdown timeout: documents`, no completed store/database-close phase and
no INSERT attempt. Previous bytes/timestamps remain unchanged. After exit all ten backend sessions
disappear. A separate fresh child reloads width=99 or 10 via the production adapter; reads leave SQL
snapshots unchanged. This checks process-local queue loss at timeout, not automatic draft recovery.

No runtime/dependency/deadline/retry/baseline/policy changes. Feature AC/test links, generated view,
READMEs and release-readiness updated. Existing CI runs `npm run test:persistence:postgres` already;
the new cases are included by its existing config, not a new uncollected standalone command.

## Verification and development correction

- First owned PostgreSQL run: 5/5 PASS, 18.02s, container `51b6d2e04009`.
- Initial tooling typecheck failed: recursive `children: ReturnType<typeof launch>[]` inference
  because launch itself pushed into children, plus possibly-null child.stderr; implicit-any errors
  followed from the recursive inference. Moved tracking to callers and asserted the explicitly
  piped stderr. No test expectation/runtime/deadline changes. Initial lint passed.
- Final owned PostgreSQL run: 5/5 PASS, 20.43s, container `35c11ca3a4c9`.
  There were no behavioral test failures or retries; second run verifies the corrected harness.
- Main suite 795/795 PASS, 103 files, 50.68s; includes standalone child-startup rejection.
- Full typecheck, lint, arch:check, generated-doc freshness and git diff --check PASS.
  Graph unchanged: 299 modules, 1214 edges, two existing exceptions, 30 features.
- Post-commit MB-SHUTDOWN-001 policy PASS; content SHA256
  `10930fbc12f65a75c1173cb44e13f8575422d1166f3e91fb56d85f6e6f69c601`.
- Both owned containers and their test volumes removed by runner; exact container absence checked.

Build/full-stack/access/migrations/backup/pinned UI/security scans and remote CI were not rerun for
this tests/docs-only slice. Previous twelve full-stack passes belong to `40b5b8a`, not this verification.
Shared-worktree tests preserve the unrelated Penpot property-order edit and 22 untracked zz-* scripts;
none included in the commit. No live DB, old module.build changes, new capture, owner grants, push or deploy.

## Limits and next

Minimal persistence columns/constraints and trusted direct input, not production HTTP/auth/main.ts,
full migration replay or browser saved receipts. PostgreSQL/store/native drain/signal handling are real.
This controlled queue schedule is not fairness, overload admission, throughput, latency SLO or 1,000-user
evidence; ten connections are not ten users. Next local gate: an incoming WS message still awaiting
DB-backed authorization when shutdown begins. Supervisor/host failure remain separate concerns.
42 legacy owner decisions stay deferred. Canonical wiki and append-only log updated; no new cross-project
decision/theme. qmd refresh skipped because of unrelated configured git-pull hooks; search index may lag.
