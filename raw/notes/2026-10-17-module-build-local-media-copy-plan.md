# Authorized local media copy and inventory

2026-10-17. User replied «давай» to the explicit request to prepare an isolated
copy of the local module.build-next database and images for inventory, without
migrating the original or deploying. This authorizes copying/reading this local
source, not ownership assignment, original schema changes, production access,
stopping unrelated services or access to the separate module.build checkout.

Identified source: modulebuild-next-postgres-1, postgres:17.6, loopback port 5433,
database modulebuild; configured assets root packages/server/data/assets in
/Users/bogdanmatviiv/module.build-next. The local next server is running on
5180/5181. Do not interrupt it. Use a transactionally consistent pg_dump plus
before/after asset manifests, verify the copied bytes, restore to a distinct
owned loopback-only PostgreSQL target and run media:inventory read-only there.
Without a writer fence this is a diagnostic capture, not an atomic DB+disk
backup or a production restore certification. Stop on detected source changes.

Retain the sensitive dump/assets/report only in a private ignored local folder;
do not commit rows, document content, account data, IDs, credentials or binaries.
Wiki receives aggregate results and limits only. No automatic ownership mapping,
baseline adoption, migration, backfill, deployment or push. Clean up only the
explicitly owned temporary database container/volume after the scan.
