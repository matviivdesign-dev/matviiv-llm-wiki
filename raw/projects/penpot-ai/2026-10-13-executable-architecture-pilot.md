# module.build-next: executable architecture, first implementation

Date: 2026-10-13. Source: this implementation session, local code inspection and command outputs.
User authorization: «тоді бери в роботу і імплементовуй але перед тим зафіксуй все у wiki».
Plan captured first in `raw/notes/2026-10-13-module-build-executable-architecture.md` and wiki commit `ce7d07d`.
Code implementation committed locally as `41dcce7` in `/Users/bogdanmatviiv/module.build-next`.
No push, PR, deployment, production data mutation or edit to the old `/Users/bogdanmatviiv/module.build`.

## Implemented scope

- `architecture/system.ts`: five current components, ownership, allowed dependencies, public entry points,
  explicit scope and two exact render-wasm artifact imports. Artifact declarations are not release evidence.
- dependency-cruiser 18.6.0 extracts production imports, type-only imports, re-exports and literal dynamic imports.
  Relative cross-package imports do not bypass policy; undeclared local dependencies outside packages fail too.
- `architecture/exceptions.ts`: 14 exact rule/from/to/kind exceptions, owner/reason/review by 2026-11-13.
  Twelve model→canvas file/kind edges across 11 files, plus two directed edges in Properties↔ImageSection.
  No whole-package exemption. New, expired, stale or duplicate exceptions fail; no auto-baseline command.
- `architecture/features/restore-version.ts`: `MB-RESTORE-001`, invariants, six AC IDs, contract/flow/test links,
  evidence limits. Pilot status; no claim that all product features or NFRs are covered.
- `arch:check`, `arch:docs`, `arch:docs -- --check`, `arch:context -- MB-RESTORE-001`.
  Context includes revision, dirty status, SHA-256 of explicitly listed source/policy/reference/config files,
  one-hop graph, exact exceptions and policy errors if present. Unknown feature IDs fail.
- Generated `docs/architecture/generated.md`, usage guide, README and AGENTS.md routing; CI runs typecheck,
  architecture and generated-doc checks, then all tests. No remote is configured; required branch checks
  cannot be claimed active. The workflow configuration is local, not a completed remote CI run.
- Production/test seams `createDocumentServer` and `restoreLiveVersion`; production retains its existing
  cookie/token auth, canOpen checks, backup step, store/index/autosave behavior, debounce 1500/max10000.
  Snapshot decoding now happens before opening the direct live connection; source and connection are disposed
  on failure. This is not a redesign of authorization, backup atomicity or save acknowledgement.

## Tests and evidence

Commands used Node 22.22.3. Transport tests use loopback sockets on OS-assigned ports, independent provider
instances/Y.Docs, in-memory maps and injected test authorization. They never import the live app/DB composition.

- Seven architecture regression tests: exact baseline does not allow another source or runtime instead of type;
  expiry/staleness/duplicates; private-entry bypass; cycles/unresolved/unowned edges; exact artifact consumers;
  actual extraction of alias/relative/type/export/dynamic imports; unknown feature/broken links/docs drift.
- Five transport/helper tests covering six AC IDs: two live peers see restore; comments remain; repeat is a no-op;
  stale reconnect without offline writes cannot undo restore; further editing propagates; fresh independent
  server reloads serialized store state; rejected identity/file cannot load/write; invalid data and failures
  close resources; fault-injected storage failure is characterized separately.
- Clean isolated clone based on `bcddb3a` plus this implementation: `npm ci`, `arch:check`, docs generation and
  `--check`, full typecheck, **337 tests in 33 files passed**. No copied `.env`, database, WASM binary or app server.
  Graph: 158 production modules, 628 local edges, 14 exceptions.
- Shared working tree after the parallel guides/grids work (`f97be79`) plus this implementation:
  `arch:check`, `arch:docs`, `arch:docs -- --check`, full typecheck, **342 tests in 34 files passed**.
  Graph: 162 production modules, 646 local edges, 14 exceptions. `git diff --check` passed.
- During parallel editing the gate caught a new GuidesSection↔Properties cycle. No new exemption was added.
  The parallel commit `f97be79` places GuidesSection in Properties and explicitly notes the refused cycle.
  Subsequent checks passed. Parallel user changes were not edited or included in this implementation commit.
- `arch:context` was exercised in the shared tree and isolated copy; it returned the feature, revision,
  fingerprint, references, graph and policy result. Context is a snapshot, not a substitute for rereading code.
- `npm audit` reports **18 dependency advisories: 2 low, 10 moderate, 6 high**. No audit fix was applied.
  Dependency remediation needs separate impact review; successful installation/checks are not a security audit.

## Important remaining gap reproduced by a test

When the store callback throws, Hocuspocus catches that failure and can retain the document in memory.
Connected peers see restored state, `restoreLiveVersion` resolves, but the serialized store still holds the
old state. Thus “applied/synced” is not “durably saved”. This behavior existed in the underlying transport path;
the first slice now makes it explicit through `RESTORE-AC6`. A durable-save acknowledgement/retry/recovery
contract is **not implemented**. This matters before production rollout.

## Deferred, not silently counted as done

Shared schema extraction and renderer-independent application capabilities; actual session/HTTP/tenant tests;
concurrent restore serialization and atomic backup; offline writes policy and offline undo invalidation;
PostgreSQL crash/restart/restore and off-host backups; assets consistency; versioned contracts, migrations and
rollback; approved production SLOs/workloads; reproducible WASM releases and remote required checks.
Stateless notices can be missed offline. No test claims that restore wins over real conflicting offline edits.
Types/import graphs do not prove semantic capability reuse, authorization, undo or system-wide performance.
