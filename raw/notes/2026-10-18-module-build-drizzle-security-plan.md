# Drizzle tooling security — plan, 2026-10-18

User: «далі бери самостійно в роботу», after KaTeX mitigation code 08b534f / wiki 461e839.
Inspect stable Drizzle tooling releases, the legacy loader/esbuild advisory and current migration
generation/replay contracts. Prefer the smallest compatible mitigation; no beta migration or audit's
breaking downgrade solely to clear findings. Record the selected approach before changing dependencies.
Add failing dependency/compatibility contracts, verify migration generation against existing schema
and snapshots in a disposable copy, then replay committed migrations against an owned isolated DB.
Review lockfile for unrelated changes; run audit, focused/full tests and lint/type/architecture checks.
Preserve failures, update release/runtime evidence and canonical wiki, commit locally.

No production/live DB, db:push/Studio against existing data, grants, push/deploy or schema rewrites.
Preserve unrelated Penpot edits and zz scripts. Scanner success and a library patch are not a complete
security audit, deployment certification or proof that the vulnerable serve API was exposed.
