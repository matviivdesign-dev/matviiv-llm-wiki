# module.build-next — KaTeX mitigation result, 2026-10-18

User continuation: «далі». Plan: `raw/notes/2026-10-18-module-build-katex-plan.md`.
Code commit: `08b534fecf43622a5e1a8b2ffc80c6ff59f0d145` (local only), previous d6e528c.
MB-SECURITY-CI-001 context fingerprint:
`1e7d5688a15b983603415fec02928010856837cea36f8ccb10c2208ef157204d`.

## Change and evidence

- Scoped override: mermaid-to-excalidraw → Mermaid → KaTeX 0.18.2 (was 0.16.47).
  Only KaTeX version/tarball/integrity changed in the final lockfile. No auth/collaboration,
  Mermaid or Excalidraw version changes. Unrelated Penpot edit and 22 zz scripts preserved.
- SECURITY-AC3 checks one KaTeX lock entry at the patched version. AC4 resolves KaTeX from Mermaid,
  rejects inherited trust, retains explicit trust/false, fraction/root output and malformed-input behavior.
- SECURITY-AC5 launches an owned loopback browser fixture using installed libraries, no backend/account.
  Actual Mermaid math rendering contains fraction/root MathML and nonzero SVG dimensions; normal KaTeX
  HTML output, invalid diagram rejection and Excalidraw flowchart labels/arrows pass.
  External browser requests are blocked. This is structural integration, not pixel-perfect math parity.
- Browser config includes the new test in the existing isolated UI CI path; release-CI contract checks
  that registration. Feature invariants, ACs, generated architecture docs and release/runtime docs updated.

## Failures retained and resolution

Before upgrade, focused tests failed twice: exact lock version was 0.16.47 and inherited trust emitted
a hyperlink despite not being an own option. The harmless example.invalid link was rendered to a string,
not navigated. This proves the library behavior, not a prior exploitable application chain.
Local npm 11.10.1 install/update attempts (including narrower overrides/workspace selection) retained
the old version; rerun node tests and browser version check stayed red. npm 10.9.4 targeted update
resolved 0.18.2; its npm ls recognized the override, while 11.10.1 reported the parent range invalid.
Unrelated npm-generated lock metadata was restored; a partial cleanup initially matched repeated
contexts incorrectly, then exact package-key cleanup restored all unrelated entries. Final semantic
comparison confirms only node_modules/katex differs from the baseline lock.
Initial typecheck caught possibly undefined array indexing in the new test; optional access fixed the
type error without weakening its length/version assertions. Explicit browser wait options were corrected.
No assertion, scanner threshold, exception or snapshot baseline was loosened.

## Verification

- `npm test`: 799/799 in 104 files PASS, 41.46 s. Final dependency/release contracts: 6/6 PASS, 428 ms.
- Final lint, typecheck, arch:check, arch:docs -- --check PASS; 299 modules / 1214 edges / 2 exceptions / 30 features.
- Initial clean pinned UI container: `test-results/ui-container-ye8USF`, npm ci/build, 2 production,
  2 browser and 2 visual tests PASS. This copy preceded final lock-metadata cleanup/wait-options fix.
- Final clean pinned UI container: `test-results/ui-container-oHLdi0`, npm ci/build PASS; 2 production
  tests (1.7 s), 2 browser tests (58.40 s, new math test 1.28 s), 2 visual tests (7.1 s) PASS.
  Four existing visual baselines unchanged. Both copies installed KaTeX 0.18.2; first container's npm
  reports 11.19.0. This validates clean lockfile installs despite local 11.10.1 resolution behavior.
  Containers b6d24c3a58b1 and f78829e42dc2 removed; exact absence checked, reports retained.
- Fresh `security:dependencies`: exit 0; 7 moderate affected package entries across TWO advisories
  (esbuild/Drizzle, sprintf/Mammoth), 0 low/high/critical. KaTeX advisory no longer appears.
- `security:secrets`: Gitleaks 8.30.1, 228 local commits + Git-visible worktree, no matching secrets;
  synthetic control 1/1 PASS, 189 ms. Ignored credentials/remote-only history remain outside scope.
- Existing WASM URL/browser-externalized module, large chunk, eval, deprecated-package and install-script
  warnings retained, not suppressed. No full-stack/PG rerun for this UI dependency change.

## Sources and boundaries

[KaTeX upstream advisory](https://github.com/KaTeX/KaTeX/security/advisories/GHSA-238p-pmpm-9mq7)
lists 0.18.2 as patched and requires prior prototype pollution or controlled option prototypes.
[Release](https://github.com/KaTeX/KaTeX/releases/tag/v0.18.2) checked. No exhaustive exploit/diagram/layout
coverage, production readiness, deployed remediation, remote CI or 1,000-user capacity claimed.
No live data, grants, push/deploy; owner review stays deferred. Next bounded work: assess supported
Drizzle tooling away from legacy esbuild with migration generation/replay compatibility; do not apply
audit's breaking parent downgrade. sprintf remains investigated, not waived.
Canonical wiki updated separately; qmd refresh skipped due unrelated pull hooks, index may lag.
