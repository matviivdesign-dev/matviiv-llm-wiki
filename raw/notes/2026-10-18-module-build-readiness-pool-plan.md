# Readiness under a saturated pool — plan, 2026-10-18

User: «далі», following code 6fdf434 / wiki 872af0b.
Reuse actual main.ts, built-browser invitation/login and the owned PostgreSQL full-stack fixture.
Close the setup browser, restart once to remove setup traffic, and retain only its synthetic cookie.
In two cycles without further restart, hold session reads in a separate transaction and send ten
authenticated preference reads. Observe ten blocked PostgreSQL backends and pending HTTP responses.
Warm readiness before saturation; tolerate its documented one-second cache, then require /ready 503,
exact {ok:false}, no-store, while /health remains 200/{ok:true}. Exercise concurrent probe bursts,
including after cache expiry, with finite request timeouts and unchanged blocked-reader witnesses.
Release the barrier: readers must succeed, locks disappear and readiness returns 200 on the same
process. Verify unchanged preferences and repeat to detect stale cancellation/pending state.

Add a focused fake-clock unit regression for abort-rejected probes: shared timeout, cached false,
then fresh successful probe after cancellation settles/cache expiry. This gives exact logical call
counts; HTTP/PG observations do not expose internal driver queue length or prove SQL cancellation.
Record this boundary rather than claiming burst success proves no hidden queue growth.

No runtime changes unless a defect is reproduced; no retries, deadline changes, capacity/SLO claim,
live DB, original module.build changes, owner grants, push or deploy. Next work remains evidence-led.
