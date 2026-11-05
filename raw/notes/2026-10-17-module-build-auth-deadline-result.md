# Blocked authorization through shutdown deadline — result, 2026-10-17

User: «далі». Plan captured before implementation:
`raw/notes/2026-10-17-module-build-auth-deadline-plan.md`.
Code `/Users/bogdanmatviiv/module.build-next`, local commit
`caf1004897fc06cef33c0cbc8b1fd9400305467c`, following 4bdc515.

## Implemented / observed

SHUTDOWN-AC14 extends the existing AC12 built-browser/actual-main.ts/owned-PostgreSQL gate.
Both variants use real invited login, committed migrations, a baseline rectangle x=80 and a genuine
saved receipt as an observer control. A separate owned transaction locks the session table.
The browser sends an ArrowRight edit; forwarded Sync/update and pg_locks/pg_stat_activity witness
the sent frame and blocked session SELECT. Neither acceptance nor a new saved receipt arrives.

SIGTERM closes HTTP admission and native subscription with Reset Connection. The observed backend
PIDs still wait on the session lock after close: guard cancellation did not cancel SQL.
The release variant unlocks now and exits zero. The new timeout variant keeps the transaction held
until actual main.ts exits one, with `shutdown timeout: database` at the unchanged ten-second deadline.
Only after exit does the test unlock; it waits for the observed PostgreSQL backends to disappear.
Neither variant acknowledges the edit. Exact document bytes/updated_at/file.modified_at remain equal
to baseline; fresh backend and clean browser login reload x=80/saved, with unchanged SQL snapshot.

This adds a regression gate and executable architecture acceptance criterion, not a runtime fix.
No production code, dependency, retries, deadline, snapshots or dependency-policy changes.
The fixture now supports an explicitly expected database-phase timeout, still requiring exit one
and the exact phase log. READMEs, generated architecture and release-readiness updated.

## Verification

- Full-stack: 14/14 PASS, 4.2 min; release control 13.4s and new deadline case 24.0s including setup/reload.
  These are not shutdown latency SLOs. Evidence: `test-results/fullstack-state-qXLrSH`.
  Actual server log includes the required database-phase timeout. Existing HTTP fault socket closure
  and WS reconnect ECONNREFUSED messages while admission is closed remain visible.
- Main suite: 797/797 PASS, 104 files, 49.16s.
- Production build, typecheck, lint, arch:check, generated-doc freshness and git diff --check PASS.
  Existing WASM URL/browser-external/eval/chunk-size warnings retained.
  Graph unchanged: 299 modules, 1214 edges, two exceptions, 30 features. No failed test attempt.
- Post-commit MB-SHUTDOWN-001 context policy PASS; content SHA256
  `4ff0c54c5a8dc22ca2a33a558e67c72e3fc31616e67ef49fd89ff1efa6517d11`.
- Runner removed owned container `69138383df07` and its test volume; exact container absence checked.

Other isolated PG/access/backup/migration suites, pinned UI/security scans and remote CI not rerun.
Checks use the shared worktree including the unrelated Penpot property-order edit, not an isolated
staged build. That edit and 22 untracked zz-* scripts are preserved and excluded from the commit.
No live DB, original module.build edits, new capture, grants, push or deploy.

## Limits / next

One controlled table-lock schedule, not arbitrary SQL cancellation, automatic draft recovery, every
message/shutdown race, HTTP overload isolation, user capacity or deployed supervisor guarantees.
Next local gap: authenticated HTTP work queued behind the full production DB pool, including shutdown
behavior. Deployment monitoring/off-host restore, workload targets and deferred 42 media owner decisions
remain open. Canonical wiki updated; global log append-only. No new cross-project decision/theme.
qmd refresh skipped because of unrelated configured git-pull hooks; search index may lag.
