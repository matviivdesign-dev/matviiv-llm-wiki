# module.build-next — security gates refresh, 2026-10-18

Requested continuation after readiness recovery. Plan recorded first in
`raw/notes/2026-10-18-module-build-security-refresh-plan.md`.
Code baseline: `5b2fb57965d13a8c2a3478ed886d13e728d2b12f`; documentation commit: `d6e528c`.
No runtime/dependency changes, automatic fixes, remote fetch, push, deploy or live probes.
Existing Penpot edits and 22 untracked zz scripts were preserved.

## Executed evidence

- Node 22; `npm run security:secrets`: Gitleaks 8.30.1, exit 0. 227 local commits,
  approximately 12.15 MB history and 10.75 MB Git-visible worktree; no matching secrets detected.
  Worktree includes Git-visible untracked files; ignored credentials and remote-only history excluded.
  Redacted scanner output; no credential values copied into this report.
- `npm run test:security`: 1/1 PASS, 177 ms. Synthetic detection/redaction and exact fixture exception
  control; does not establish exhaustive secret detection.
- `npm run security:dependencies`: exit 0, fresh npm audit including dev dependencies:
  0 high/critical, 7 moderate + 4 low affected package entries, three underlying advisories.
  Passing at the configured high threshold does not mean zero vulnerabilities.
- `npx vitest run architecture/dependency-security.test.ts architecture/release-ci.test.ts`:
  5/5 PASS in 2 files, 384 ms.
- `npm run arch:check`: PASS, 299 modules / 1214 local edges / 2 exact exceptions / 30 features.
- `npm run arch:docs -- --check`: PASS. No failed security or test commands in this slice.
- Full application/UI/build suites were not rerun for this documentation-only change; prior
  798 + 17 full-stack results belong to the readiness slice, not this refresh.

## Residual dependencies, revalidated

`npm ls` and installed source inspection confirm:

1. drizzle-kit 0.31.11 → esm-loader 2.6.5 → core-utils 3.3.2 → esbuild 0.18.20.
   [Upstream advisory](https://github.com/evanw/esbuild/security/advisories/GHSA-67mh-4wv8-2f99)
   concerns the development serve API. The installed core-utils adapter contains transform/transformSync
   but no serve reference. This does not prove all tooling unreachable; keep development endpoints private
   and validate a supported loader upgrade separately. No forced Drizzle downgrade.
2. mammoth 1.13.0 → argparse 1.0.10 → sprintf-js 1.0.3.
   [Advisory](https://github.com/advisories/GHSA-hp3w-g68c-fv3c) and
   [source report](https://github.com/alexei/sprintf.js/issues/237) concern attacker-controlled format strings.
   `packages/app/src/agent/documents.ts` uses `mammoth/mammoth.browser.js` extractRawText;
   that bundle has no argparse/sprintf references; installed argparse formatter does use sprintf.
   No app exploit path established, not an exemption. Advisory lists no patched version.
3. Excalidraw 0.18.1 → mermaid-to-excalidraw 2.2.2 → Mermaid 11.17.2 → KaTeX 0.16.47.
   [Upstream advisory](https://github.com/KaTeX/KaTeX/security/advisories/GHSA-238p-pmpm-9mq7)
   lists 0.18.2 as patched. Existing prototype pollution or controlled option prototypes are prerequisites;
   no such app chain established here. Installed version is still affected, not waived.

String searches are scoped observations, not exhaustive call-graph or exploitability proofs.
No audit threshold, scanner exception, package or lockfile changed. Runtime review and release-readiness
docs refreshed. Next bounded task: KaTeX 0.18.2 compatibility pilot with Mermaid/math rendering and
trust-regression tests before accepting an upgrade. No generic audit fix or breaking parent downgrade.

Local scanner results do not prove deployed security, remote CI success, production readiness or
capacity. Owner review remains deferred; no grants. Canonical wiki links updated separately; qmd refresh
not run because configured unrelated pull hooks remain out of scope, so search index may lag.
