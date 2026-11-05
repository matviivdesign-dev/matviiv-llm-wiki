# HTTP work under a saturated database pool — plan, 2026-10-18

User: «далі», following code caf1004 / wiki 8950f5d.
Extend the owned full-stack gate, not the live application. Use actual main.ts, production max:10
pool, committed migrations and a real invited browser session. Close the browser after taking its
synthetic cookie to avoid background traffic. Lock session reads with a separate owned SQL transaction.
Ten authenticated HTTP reads must occupy ten distinct PostgreSQL backends waiting on that lock.
Send an eleventh authenticated preferences PATCH directly to the owned HTTP listener. Native HTTP
100 Continue witnesses header admission, not successful authorization or SQL execution. Keep all ten
queries blocked, verify no final response/preferences mutation, then send SIGTERM.

Release control: new TCP admission closes, release the lock, all requests complete successfully,
PATCH persists before exit zero and fresh-process/browser read returns the new preference.
Deadline: hold the lock until the unchanged overall shutdown deadline, expect HTTP/maintenance-phase
exit one, no successful final response, unchanged preference row and fresh reload of the prior value.
After exit release the barrier and wait for the observed PG backends to disappear.

This observes admitted HTTP work while the DB pool is full; it is not an internal pool queue-length
probe, fairness/load shedding, an atomic request-admission proof, 1,000-user capacity or an SLO.
Add executable acceptance/limits and preserve first failures. Change runtime only if a defect is found.
No live data, owner grants, original module.build edits, retries/deadline increases, push or deploy.
