# Legacy media inventory — next approved local slice

2026-10-17. After private media implementation 191d749, user: «роби далі».
Next local implementation: a read-only inventory to prepare reviewed legacy ownership adoption.
No live DB inspection/backfill, migration, deployment, push or old module.build changes are authorized.

Build an explicit-target operator CLI, with no .env or local DB fallback. Inspect an isolated/restored
database and explicit assets directory, before or after migration 0002, in a read-only repeatable-read
transaction. Separate trusted relational grants from untrusted current/history/profile references.
Check disk existence/type/size/hash, flag orphan files and missing assets, and expose unresolved owners
without inventing grants. No apply mode, deletion, automatic mapping or readiness certification.
Bound resource use; never silently truncate a supposedly complete report. Reports omit document text,
account names/emails, tokens and connection credentials but still contain private IDs/hashes.

Tests first: disposable PostgreSQL with actual committed schema, legacy/current-schema reads, forged
references, malformed state and disk inconsistencies; independent read-only credentials; no DB/disk
mutation. CLI invalid options/targets must fail without exposing secrets. Verify type/lint/unit/arch/docs,
owned migration/persistence regressions and document evidence and limits in the canonical wiki.
The report supplies review input, not proof that editable document references establish ownership.
