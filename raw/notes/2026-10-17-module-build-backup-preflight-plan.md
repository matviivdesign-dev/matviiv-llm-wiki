# Backup restore preflight — plan, 2026-10-17

User: «переходь до наступної задачі». Ownership review of 42 legacy assets is deferred,
not approved. No grants, original DB connection, real-data restore, push or deployment.

Next independent architecture slice: MB-BACKUP-001 negative restore gates on synthetic data.
Existing generic manifest tests detect changed/missing/extra files and symlinks. Inspection found
that hard-linked regular files are accepted, and an internally consistent manifest can describe
an incomplete bundle (for example, omit the entire fonts root). Generic hash equality is not
proof of complete recovery inputs.

Plan before implementation:

- Reject hard-linked files in the existing manifest helper, without claiming protection against
  hostile concurrent filesystem mutation.
- Add a restore-specific preflight over the existing verifier: nonempty database.dump, data root,
  all eight staged disk/config directories and settings/ai-limits.json must be present.
- Add failing unit tests first; wire the owned PG drill through the same preflight for negative
  and positive cases. Corrupt/missing/extra/linked/incomplete inputs must fail before creating
  the target database or restored file tree; a valid bundle must still recover SQL and bytes.
- Run unit, owned backup PG, lint, types, architecture and generated-doc checks; record actual
  evidence and failures. This does not install an off-host service or production restore CLI.

Baseline code f42848b; unrelated penpot-import.ts ordering and zz scripts will be preserved.
