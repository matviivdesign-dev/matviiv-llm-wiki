# Approved real-copy adoption rehearsal — result

2026-10-17. Explicit permission «давай» captured before writes in
`2026-10-17-module-build-adoption-rehearsal-approval.md`. Runbook/code revision:
module.build-next `f42848b9b5ffbe868106539186c62f6fe500f84b`. No tracked application
changes, original DB connection, real grants, asset deletion, push or deployment.

## Performed on a new disposable restore only

Verified retained `local-media-copy-Ge2G92` dump size/SHA-256 and all copied asset
bytes against its manifest. Restored with pg_restore --no-owner --no-acl,
--single-transaction --exit-on-error into a newly labelled PG 17.6 container:
loopback random port, new credentials, 1 GiB/1 CPU, temporary storage. No .env,
app startup, mail, AI or external account access. Original service was never targeted.

Bound the private approval record to the capture hashes, asset-manifest hash, exact
three migration hashes/timestamps, code revision, script hash, reviewer/date and
generated container/port/database identity. Baseline SQL hash remained frozen at
ed09416d67b9148f7c394a354696a2700716c3c9f1f1c18017c226987737e05a.

Built an independent empty 0000 baseline DB and a separate fully migrated reference.
The restored public catalog matched the baseline: table/column properties, defaults,
constraints/indexes, RLS/trigger/policy/view/function/sequence/enum/extension definitions
covered by the previous catalog comparator. All 26 original row signatures matched
the retained capture. Both ordinary check/apply refused the untracked restore.

Under the existing advisory key (1835164789,1), a serializable stamp transaction
rechecked target/approved inputs/schema/data, required no other DB connections or
existing drizzle namespace, and exclusively locked all original tables. Exact installed
Drizzle journal DDL and frozen 0000 hash/timestamp were used, never re-executing 0000
over existing tables. A deliberate thrown error after the insert proved rollback:
no drizzle namespace and unchanged original schema/data. A separate fully revalidated
attempt committed the approved stamp. Check then reported applied=1/pending=2.

The unchanged production migrator applied actual 0001/0002. Final check and repeated
apply returned applied=3/pending=0 without changing journal or original data.
Public catalog matched the fresh current reference; journal columns/constraint/sequence
definition matched the journal created by genuine Drizzle, with the exact ordered prefix.

## Results

- All **26 original tables / 202 original columns** preserved by count/row fingerprints,
  including document and History bytes, timestamps, account/membership rows and references.
  Explicit old columns were compared: adding assets.uploaded_by changes whole-row text.
- `asset_teams` and `flow_jobs` empty; every old asset uploaded_by NULL. No owners inferred.
- SELECT-only inventory: private schema, three tracked migrations, zero pending.
  4,660 asset rows: **38 has-provenance / 42 needs-review / 4,580 unreferenced**; 96 refs.
- Asset details, document/history references and font references exactly matched the
  corrected pre-upgrade scan. Only legacy-schema/untracked-schema warnings disappeared.
  **31 orphan files and 42 untrusted-reference findings remain**; exit 2 is expected.
- Final original-column/catalog/history checks passed; retained dump/assets byte integrity
  unchanged. Temporary databases/container removed; capture and private reports retained.

Successful run: 2026-10-17 15:35:04–15:35:12 UTC. Private ignored evidence at
`/Users/bogdanmatviiv/module.build-next/test-results/adoption-rehearsal-fjlcen/`:
one-off script, approval-bound-inputs, baseline/current catalogs, original columns and
signatures, applied history, inventory and summary. Directory 0700, JSON/reports 0600.
Do not publish these metadata: they include IDs/hashes/relationships. No credentials
were written into approval/report files. This script is not a supported adoption CLI.

## Preserved unsuccessful attempt and limits

First attempt at 15:34:18 UTC stopped before stamp writes on its other-connection
assertion. postgres-js Result extends Array: Node isDeepStrictEqual(empty Result, [])
is false even with zero rows. A standalone positive control reproduced the prototype
mismatch. Corrected the one-off comparator to normalize top-level array containers,
not to skip row checks. First attempt's actual other-session count was not captured.
Recreated a fresh owned target; the second run verified zero other sessions and passed.
Original failed script/summary retained at `test-results/adoption-rehearsal-HfTLJy/`;
both attempts' owned containers were removed. No runtime migrator fix was needed.

Application/unit/access/browser/security suites were not rerun: tracked code was
unchanged, and no application was started against these real accounts. This is actual
offline migration/stamp/rollback/inventory evidence, not UI/export compatibility,
live privilege/role/cluster validation, a complete backup, off-host recovery or RPO/RTO.
The earlier capture was not writer-fenced/atomic; this successful drill does not
upgrade that guarantee. MD5 row fingerprints are diagnostic equality checks, not
cryptographic attestation. Grants for the 42 candidates remain unapproved; original
rollout, complete coordinated backup, cache cutover and deployment require separate work.
