# Authorization-pending shutdown — result, 2026-10-17

User: «далі». Plan captured first: `raw/notes/2026-10-17-module-build-auth-shutdown-plan.md`.
Code `/Users/bogdanmatviiv/module.build-next`, local commit
`4bdc5156c120f0340673b3a0f1d11845ef6bebd9`, following d940800.

## Implemented / observed

SHUTDOWN-AC12 is a built-browser/actual-main.ts/owned-PostgreSQL gate, reusing real invitations,
sessions and committed migrations. Seed a rectangle x=80, load it, observe a genuine saved receipt
as a positive control. A separate test-owned transaction locks the session table ACCESS EXCLUSIVE.
The browser selects the layer and presses ArrowRight. A pass-through observer forwards unchanged
frames and counts an outbound Sync/update; pg_locks joined to pg_stat_activity witnesses a session
SELECT waiting for the lock. There is no positive SyncStatus, new saved receipt or prior close.

Send SIGTERM, verify new HTTP TCP connections refuse while child remains alive. Require protocol
CLOSE reason exactly `Reset Connection`, not guard verification-unavailable timeout. Only after
native close does the test roll back the controlling transaction, releasing DB verification.
Shutdown exits zero; no acceptance/save acknowledges the attempted edit. SQL document bytes,
updated_at and file.modified_at equal the baseline exactly. Discard the original browser context,
restart the backend, sign in fresh and verify x=80/saved; reads leave SQL snapshots unchanged.
No real auth/store replies or browser interactions are replaced.

SHUTDOWN-AC13 separately observes the exact incoming Sync/update hook in a real loopback WS/native
server with an isolated gated authorizer and in-memory store. Begin with a genuine baseline save,
then edit width 10→99 while authorization is held. Live state remains 10. Native destroy must report
Reset Connection and the original inbound hook must reject before the authorizer is released.
Resolve authorization as allow or access-denied: both leave live state and every stored snapshot
at width=10, with zero loaded documents and successful coordinator completion. The hook wrapper
only observes/calls the original handler; it does not substitute the guard. No fake timers.

These gates complement each other: in AC12 idle/inbound checks may share the same DB query;
AC13 establishes the exact pending-hook/late-result mechanism, but uses isolated authorization.
Guard cancellation does not establish cancellation of the underlying SQL query. This slice releases
that query before the overall shutdown deadline and does not prove a late DB callback returned allow.

No production runtime, dependency, deadlines, retries, snapshot baselines or dependency policies changed.
AC/test links, generated architecture, READMEs and release-readiness updated.

## Verification

- Focused native tests: 2/2 PASS, 1.32s; after strengthening the close-reason assertion, 2/2 PASS, 1.73s.
  No behavioral/typecheck failures in this slice; no retry policy enabled.
- Full-stack: 13/13 PASS, 3.7 min; new AC12 9.6s including setup/reload, not a shutdown latency SLO.
  Server evidence `test-results/fullstack-state-6VRXQI`. Existing blocked-HTTP proxy socket-hang-up
  remains visible and expected in that earlier fault case.
- Main suite: 797/797 PASS, 104 files, 49.74s.
- Production build, full typecheck, lint, arch:check, generated-doc freshness and git diff --check PASS.
  Existing upstream WASM URL/browser-external/eval/chunk-size warnings retained.
  Graph unchanged: 299 modules, 1214 edges, two existing exceptions, 30 features.
- Post-commit MB-SHUTDOWN-001 context policy PASS; content SHA256
  `d948ea3314868b5efb2dfb0eacd23a8c8f8047b774b45c97bf71f2c01a8ffc02`.
- Runner removed owned container `4b8f83ee7a72` and its test volume; exact container absence checked.

Other isolated PG/access/backup/migration suites, pinned UI/security scans and remote CI were not rerun.
Shared-worktree checks preserve the unrelated Penpot property-order change and 22 untracked zz-* scripts;
none are in this commit. No live DB, original module.build changes, new capture, owner grants, push or deploy.

## Limits / next

No universal message/shutdown ordering, post-close delivery erasure, automatic recovery of unaccepted
drafts, user-capacity claim or production supervisor evidence. Next local gate: keep the authorization
SQL blocked through the overall shutdown deadline; measure actual exit phase and verify unchanged data.
Deployment monitoring/off-host restore, workload targets and deferred legacy owner decisions remain open.
Canonical wiki updated, global log append-only; no new cross-project decision/theme. qmd refresh skipped
because of unrelated configured git-pull hooks; search index may lag.
