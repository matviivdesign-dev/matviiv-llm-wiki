# Restored schema and media provenance review

2026-10-17. User: «далі», following the verified local media copy/inventory and
the proposed next step of provenance review and migration planning.

Work only on the retained diagnostic copy from local-media-copy-Ge2G92 and on
the module.build-next source code. Restore the existing dump to a new isolated
owned PostgreSQL instance, create a separate empty baseline from committed 0000,
and compare schema catalog metadata. Do not baseline-stamp or migrate the real
restored data, do not connect to the original DB, and do not assign grants.

Review the existing inventory and import/upload code for evidence locations.
Keep document/account identifiers and detailed reports in the private ignored
artifact directory; publish only aggregate conclusions. Mutable document refs,
matching timestamps or filenames alone do not establish ownership. Do not inspect
the old live module.build service, delete unclassified bytes, deploy or push.

Deliver a bounded adoption/reconciliation plan, separating observed schema drift,
candidate media relationships and independently proven origins. Record blockers
where evidence or a policy/ownership decision is still missing. Preserve existing
unrelated working-tree edits. No new product capability is assumed necessary.
