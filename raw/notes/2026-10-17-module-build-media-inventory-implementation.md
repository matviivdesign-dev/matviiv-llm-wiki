# Read-only legacy media inventory — implementation evidence

2026-10-17. User: «роби далі», following private media 191d749.
Plan before code: raw/notes/2026-10-17-module-build-media-inventory-plan.md.
Code: /Users/bogdanmatviiv/module.build-next, main, local commit 744e5da (parent 191d749).
No push, deployment, live DB/disk inventory, ownership backfill or migration; old module.build untouched.

## Implemented

`npm run media:inventory -- --restored-copy --assets-dir <absolute directory>`, with explicit DATABASE_URL.
No .env loading, fallback URL, automatic migration, grant writes, orphan deletion or apply mode.
JSON stdout; use npm --silent for machine-readable capture. Exit 0 = no findings within limited scan,
2 = review findings, 1 = scan failed/no complete report. Protect output: private IDs, relationships and hashes.
The restored-copy flag is operator acknowledgment, not a technical proof of target isolation.

The offline tool reads known pre/post-0002 schemas using a repeatable-read/read-only transaction and
read-only connection default. SELECT-only credentials suffice. Tracked migration prefixes are validated;
untracked DBs are reported, never adopted. Current and retained History snapshots (including trash) and
profile-image references supply untrusted hints. Existing explicit grants, team-font/library/photo/live-
thumbnail relations remain separate. Foreign UUIDs are warnings, never new ownership.

Disk inventory hashes regular UUID-named files and identifies missing bytes/rows, orphan bytes, size
mismatch, symlinks/hardlinks and unexpected entries. It does not follow links or disclose unexpected names.
Malformed documents and absent team font families are findings, not silent empty results. Reports omit
document text, names/emails, font filenames and connection credentials; IDs/hashes remain sensitive.

Bounds: 20k rows/query, entries, image refs and font refs; 32 MiB/snapshot, 256 MiB encoded snapshots,
2 GiB hashed disk bytes. Exceeding bounds aborts without a supposedly complete report. Query 15 s,
connection 10 s, lock 3 s deadlines are tooling parameters, not a total runtime/decoded-memory bound.
Run untrusted/large restored archives in a resource-limited isolated process. No runtime app module changed.

## Executed evidence

- Tests-first: architecture/media-inventory.test.ts failed to load missing scripts/media-inventory.ts;
  no behavioral tests ran in that initial check. /tmp/module-build-media-inventory-before.log.
- Focused unit tests: 2 passed, 1.97 s; links, hashes, limits, unsafe CLI inputs and secret redaction.
- Initial PG inventory/migration suite: 9 passed, 3.42 s. An intermediate typecheck caught the PostgreSQL
  default_transaction_read_only option as string rather than boolean; fixed to true without assertion changes.
- Final PG migration/inventory suite: 9 tests / 2 files passed, 4.14 s;
  /tmp/module-build-media-inventory-pg-verified.log. Actual previous-schema install then 0002 upgrade;
  foreign profile/document refs, history-only missing asset, bad/missing/orphan disk bytes, missing font,
  malformed document, independent SELECT-only role, real CLI exit 2, and DB-auth failure exit 1 without
  user/password leakage. Snapshot/grant rows and source disk bytes remain unchanged by inventory.
- Owned persistence PG: 3 passed, 2.29 s; /tmp/module-build-media-inventory-persistence.log.
- Full unit/contract suite: 773 tests / 102 files passed, 57.27 s;
  /tmp/module-build-media-inventory-all.log. Final added auth-failure assertion is in the separate PG suite.
- Final typecheck and lint passed; /tmp/module-build-media-inventory-types-verified.log and lint-verified.log.
- arch:check / generated docs check passed: 299 modules, 1,214 local edges, two existing exceptions,
  30 features. MB-MEDIA-001 gained operator invariant, flow reference and AC10/11; context regenerated.
- git diff --check passed. No access/full-stack/UI rerun: this is offline tooling, no runtime/UI changes.
  Prior 191d749 evidence remains historical, not newly claimed. Disposable test containers/volumes removed.

Tests used the shared worktree; unrelated penpot-import property-order edits and 22 zz scripts remained
untouched and excluded from commit. Not exact pristine-commit/remote-CI certification.

## Remaining work and limits

No real old assets have been inventoried or assigned owners. Need an identified, authorized isolated
restored DB plus matching assets directory and independent import/upload provenance. Current document or
profile contents alone cannot establish ownership. Review mappings separately before any apply tooling.
Migration 0002, cache cutover and deployment still require a controlled approved rollout.

DB snapshot and disk hash scan are not atomic: quiescent trusted staging is required. Filesystem checks
are not a sandbox against malicious concurrent writers/ancestor paths. Known structured fields only;
opaque plugin URLs, external images, browser drafts and historical ownership changes are not inferred.
Font-family existence does not prove exact-face/render correctness. Exit 0 and hashes are not provenance,
DRM, deployment readiness or a capacity result. Runtime access/transfer/cache policies stay as in 191d749.

Wiki: update canonical architecture, project hub/log, me, waiting, index and append-only global log.
No new cross-project decision/theme. qmd refresh skipped because configured updates invoke unrelated
git pulls; file wiki updated, search index may lag. Validate changed frontmatter/new links/raw references,
raw immutability and whitespace; commit locally only.
