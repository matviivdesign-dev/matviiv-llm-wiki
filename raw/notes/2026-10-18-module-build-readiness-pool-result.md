# Readiness under a saturated pool — result, 2026-10-18

User: «далі». Plan captured first: `raw/notes/2026-10-18-module-build-readiness-pool-plan.md`.
Code `/Users/bogdanmatviiv/module.build-next`, local commit
`5b2fb57965d13a8c2a3478ed886d13e728d2b12f`, following 6fdf434.

## Implemented / observed

HEALTH-AC5 joins actual main.ts/production max:10 pool/committed migrations with real invited browser
credentials and owned PostgreSQL. The setup browser closes; one setup-only backend restart eliminates
its background traffic. Two saturation/recovery cycles then run without another restart.
Each cycle holds session reads using an owned SQL transaction, issues ten authenticated HTTP preference
reads and witnesses ten distinct PostgreSQL backends waiting on the session table with HTTP still pending.

A warm readiness success may remain cached for its documented one-second TTL. After expiry, /ready
must become 503. Two concurrent bursts of twenty probes per cycle, including one explicitly after cache
expiry, return exactly {ok:false}/no-store while /health returns 200/{ok:true}. The same ten blocked
query PIDs remain and preference rows are unchanged. Each HTTP probe has a five-second harness bound.
Unlocking completes all ten readers with expected preferences, removes the session waits and restores
/ready to 200/{ok:true}/no-store on the same server. The second cycle verifies recovery is reusable.

A separate fake-clock HEALTH-AC2 test makes a probe reject when aborted. Twenty callers share one
probe/timeout; false stays cached. After cancellation settles and cache expires, a fresh successful
probe is allowed, exactly two total calls and zero timers. Existing stuck-probe tests remain intact.
This establishes logical single-flight behavior in isolation. Full-stack HTTP/PG observations do not
expose internal driver queue length or prove arbitrary SQL cancellation; no capacity/SLO claim.

No runtime defect reproduced; tests and executable architecture criteria/limits added, with generated
docs/READMEs/release-readiness updated. No runtime/dependency/deadline/retry/snapshot policy changes.

## Verification

- Focused readiness: 5/5 PASS, 113ms. Main suite: 798/798 PASS, 104 files, 41.09s.
- Full-stack: 17/17 PASS, 4.1 min; new case 18.9s including setup/cache waits, not latency SLO.
  Evidence `test-results/fullstack-state-SEthzT`; owned container d995b4f1d9a4 and test volume removed,
  exact container absence checked. No failed test attempt or retries.
- Build/typecheck (including final architecture/e2e typecheck)/lint/arch/generated-doc freshness and
  git diff --check PASS. Graph unchanged: 299 modules, 1214 edges, two exceptions, 30 features.
  Existing WASM/browser-external/eval/chunk-size warnings and expected shutdown proxy errors retained.
- Post-commit MB-HEALTH-001 context policy PASS; SHA256
  `f12ca399f6f7922a3c908fe4ee2dcffd519920da7248736b5da30e7a7f0227be`.

Other isolated PG/access/backup/migration suites, pinned UI/security scans and remote CI not rerun.
Shared-worktree checks include the unrelated Penpot property-order edit, not an isolated staged build;
that edit and 22 untracked zz-* scripts remain outside the commit. No live DB, original module.build
changes, owner grants, push or deploy.

## Next / limits

Next independent local work: refresh secret/dependency security gates and reassess unresolved dependency
reachability, without automatic upgrades or live probes. Production proxy/monitoring/supervisor/off-host
restore, approved workload budgets and deferred media owners remain separate. Readiness is not a write,
disk, external-service or universal availability guarantee. Canonical wiki updated; no new cross-project
decision/theme. qmd refresh skipped due to unrelated git-pull hooks; search index may lag.
