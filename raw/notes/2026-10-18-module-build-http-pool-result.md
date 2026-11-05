# HTTP work under a saturated database pool — result, 2026-10-18

User: «далі». Plan captured before implementation:
`raw/notes/2026-10-18-module-build-http-pool-plan.md`.
Code `/Users/bogdanmatviiv/module.build-next`, local commit
`6fdf434eccf069b393ee38339d239f04e9c67c40`, following caf1004.

## Implemented / observed

SHUTDOWN-AC15 adds release/deadline variants to the existing owned full-stack CI gate.
Actual main.ts, committed migrations, production max:10 pool, real invitation/browser login.
Seed light-theme preferences through authenticated HTTP, copy synthetic browser cookies, then close
the browser to remove polling/WS competition. A separate owned SQL transaction locks session reads.
Ten direct loopback HTTP GET /api/me/prefs requests occupy ten distinct PostgreSQL PIDs whose session
SELECTs wait on the lock. An eleventh authenticated PATCH /api/me/prefs requests dark theme.
Native HTTP 100 Continue witnesses header admission; the same ten queries remain blocked, no final
response arrives and the preference row remains exactly unchanged. This is not an internal queue hook.

SIGTERM closes new TCP admission while the process remains alive. Release the lock: all eleven
requests return HTTP 200, the PATCH returns/persists dark theme, process exits zero.
Hold the lock until exit: unchanged ten-second overall deadline reports http-and-maintenance timeout,
exit one; all eleven requests fail ECONNRESET without final responses and exact prior preferences remain.
Release only after this exit, wait for observed PG backends to disappear. Both variants start a new
backend and clean browser login, reread preferences over authenticated HTTP, verify expected dark/light
and exact unchanged post-exit SQL rows. No production auth/store/HTTP reply is mocked.

No runtime fix needed. Added tests, AC/test reference, evidence limits, generated architecture and
READMEs/release-readiness. Fixture exposes only its owned direct HTTP URL; authorization is unchanged.
No dependency, deadline, retry, snapshot or dependency-policy changes.

## Verification

- Initial full-stack: 16/16 PASS, 3.9 min; new release/deadline 3.2/13.1s, evidence
  `test-results/fullstack-state-Hj4M7n`, owned container d6e2e281e6cb removed with test volume.
- Error-response observation was strengthened to retain a received HTTP status even if its body fails.
  Final full-stack: 16/16 PASS, 3.9 min; new cases 4.3/13.3s, evidence
  `test-results/fullstack-state-9ouaxd`, owned container e690f6bf3f88 removed with test volume.
  Exact absence of both containers checked; actual logs include HTTP/maintenance timeout.
  No failed test attempt or retries. Durations include setup/reload, not latency SLOs.
- Main suite: 797/797 PASS, 104 files, 46.63s.
- Build, typecheck, lint, arch:check, generated-doc freshness and git diff --check PASS.
  Graph unchanged: 299 modules, 1214 edges, two exceptions, 30 features.
  Existing WASM/browser-external/eval/chunk-size warnings and shutdown proxy errors retained.
- Post-commit context policy PASS, SHA256
  `d7c02d464815581450ef4a9946cf9e9395456b448251de324f6e93fed2e18fff`.

Other isolated PG/access/backup/migration suites, pinned UI/security scans and remote CI not rerun.
Checks use the shared worktree, including the unrelated Penpot property-order edit, not an isolated
staged build. That edit and 22 untracked zz-* scripts remain outside this commit.
No live DB, original module.build changes, owner grants, push or deploy.

## Limits / next

One session-table lock and preference endpoint, not internal queue-length instrumentation, fairness,
load shedding, arbitrary endpoint cancellation, general query cancellation or concurrent-user capacity.
Next independent local gate: readiness/liveness under a full pool, recovery and bounded probe work.
Production monitoring/supervisor/off-host restore, workload targets and deferred media owner decisions
remain open. Canonical wiki reconciled; no new cross-project decision/theme. qmd refresh skipped due
to unrelated configured git-pull hooks; search index may lag.
