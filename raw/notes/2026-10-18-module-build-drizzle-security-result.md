# module.build-next — Drizzle/esbuild mitigation, 2026-10-18

User: «далі бери самостійно в роботу». Plan and selected approach were captured before implementation:
`2026-10-18-module-build-drizzle-security-plan.md` and `2026-10-18-module-build-drizzle-security-approach.md`.
Local code commit: `126d39273c40ebbd2cf1448bc5269a630d665464`, previous 08b534f.
MB-SECURITY-CI-001 context fingerprint:
`5c4789b9f862fc6602f696de46ff9847338a562c29014f81a19f0890ae0db57f`.

## Choice and implementation

Registry `npm view drizzle-kit dist-tags version dependencies --json` still lists stable 0.31.11,
already installed, with deprecated esm-loader; 1.0 tags are prereleases. No beta/RC migration.
Scoped root override: `@esbuild-kit/core-utils` → esbuild 0.25.12, replacing 0.18.20.
0.25.12 was already installed as Kit's direct compiler. This is project-tested outside the adapter's
original version range, not upstream support or removal of the deprecated loader.
Semantic lock comparison: all 27 changed entries belong to core-utils' esbuild/platform binaries;
no unrelated package changes. Kit/ORM/auth/collaboration versions unchanged. Production source/schema,
SQL migrations/snapshots/journal unchanged. Existing Penpot edit and 22 zz scripts preserved.

SECURITY-AC6 checks all esbuild lock entries are patched, exact installed adapter compiler version,
core-utils sync/CJS and async/ESM transforms (fresh source paths avoid old persistent cache), and CORS
on an owned loopback dev server. The synthetic bundle remains readable locally; a foreign Origin
does not receive an Access-Control-Allow-Origin grant. This is a library fixture, not a live app probe.

SECURITY-AC7 runs actual Drizzle CLI in a disposable copy of config, schema and migration history.
Initial generation changes nothing; one synthetic teams.security_probe text column produces exactly
its ADD COLUMN SQL; previous SQL/snapshots and journal prefix remain unchanged; repeated generation
is a no-op. Narrow child environment excludes local credentials/NODE_OPTIONS, uses an unused port-1
synthetic DB URL, and no db:push/Studio command. Generated fixtures are removed, not committed migrations.
Feature invariants/ACs, generated docs, README, database operations and release/runtime review updated.

## Failures preserved

Old version failed lock and CORS tests (wildcard '*' header). Initial CLI test also failed because
bin.cjs is not an exported package subpath; resolving the installed executable path fixed that harness
error. CLI generation control then passed on old dependencies before the compiler update.
The first deeply nested override did not change the installed compiler; the direct core-utils override
with npm 10.9.4 did. Npm-generated unrelated metadata was restored by exact package-key patches.
No thresholds, expected SQL, assertions, migration snapshots or visual baselines were weakened.

## Executed verification

- New tooling tests: 4/4 PASS after patch (1.66 s).
- Full suite: 803/803 tests in 105 files PASS (40.71 s). After unique transform-path hardening,
  final tooling/schema/dependency focused set 10/10 PASS (1.59 s).
- Final lint, typecheck, arch:check, arch:docs -- --check PASS. Graph 299 modules / 1214 edges /
  2 exact exceptions / 30 features unchanged.
- `test:migrations:postgres`: 11/11 migration/inventory checks in 2 files PASS (4.55 s), owned
  PostgreSQL container 207994749f1e on loopback port 32899; removed with test volume, exact absence checked.
- Pinned clean UI copy `test-results/ui-container-mhyhbH`: npm ci/build PASS; production 2/2 (1.9 s),
  browser 2/2 (59.59 s), visual 2/2 (7.2 s, 4 unchanged baselines). Same clean Linux install separately
  ran tooling/schema tests 7/7 PASS (2.27 s), proving actual compiler installation and CLI behavior.
  UI container b1e0a3431321 removed, absence checked; synthetic reports retained.
- `security:dependencies`: exit 0; only sprintf-js advisory remains, 3 moderate affected package entries,
  0 low/high/critical. Three entries are one advisory through sprintf-js → argparse → Mammoth.
- Gitleaks 8.30.1: 229 locally available commits + Git-visible worktree, no matching secrets detected;
  synthetic security control 1/1 PASS (174 ms). Ignored credentials and remote-only history excluded.
- Existing WASM/chunk/eval/deprecation/install-script warnings retained. No full-stack/backup/access
  suite rerun, live DB/data/grants, push, remote CI or deploy. Not release/capacity certification.

## Sources and next boundary

[esbuild upstream advisory](https://github.com/evanw/esbuild/security/advisories/GHSA-67mh-4wv8-2f99)
lists >=0.25.0 patched; [Drizzle generation docs](https://orm.drizzle.team/docs/drizzle-kit-generate)
describe schema/snapshot-driven SQL generation. Registry metadata fetched 2026-10-18.
No prior exposed serve endpoint, full Studio/db:push compatibility, all schema-change classes or
upstream support for the loader is established. Sprintf/Mammoth remains investigated, not waived.
Next bounded work: assess that remaining dependency without blindly downgrading Mammoth.
Owner review remains deferred; no grants. Canonical wiki updated, qmd refresh skipped due unrelated
pull hooks, so search index may lag. Local commits only.
