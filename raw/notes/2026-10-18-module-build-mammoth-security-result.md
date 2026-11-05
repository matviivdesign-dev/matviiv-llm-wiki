# Mammoth dependency mitigation — result, 2026-10-18

User: «роби». Plan and selected approach captured before dependency changes in the companion
`2026-10-18-module-build-mammoth-security-plan.md` and `...-approach.md`.
Code commit: `552c434a68dac4c9c4f5132a035780eb5c422a0b`, previous 126d392.
MB-SECURITY-CI-001 fingerprint:
`ef153bf27671d2f3d9a078566f8bd473b899823bd377906836e3f6d825760642`.

## Change and limits

Root override scoped to Mammoth: argparse 1.0.10 → 2.0.1, removing sprintf-js 1.0.3.
Mammoth stays 1.13.0; the app's browser bundle import/extractor and production source remain unchanged.
Only two lock package entries differ: argparse replacement and sprintf removal. Npm 10.9.4 update
resolved the override; unrelated generated metadata was restored with exact package-key patches.
`npm ls` with npm 10.9.4 confirms Mammoth 1.13.0 → argparse 2.0.1 overridden, no sprintf.
Argparse package license metadata changes MIT → Python-2.0; distributed notices must remain available.

Version 2 retains v1 aliases used by Mammoth's actual CLI; version 3 removed them. This override is
outside the parent's declared range, project-tested rather than upstream-supported. Deprecation warnings
remain. Installed 2.0.1 int conversion uses Number/Number.isInteger, not the regex implementation
discussed in the 3.0.3 changelog. This is source inspection, not a complete parser security audit.
See upstream sources in the approach note. No patched sprintf release was listed; no downgrade,
vulnerability suppression, custom converter, node_modules patch or package metadata concealment.

SECURITY-AC8 adds three tests: lock/installed chain; actual CLI help/rejected arguments; actual CLI
HTML/Markdown extraction with Unicode/table/format-like text, file/directory output, style maps and
corrupt-file failure. Children use an owned temporary directory and narrow synthetic environment.
SECURITY-AC9 joins the existing isolated browser CI suite: real app readDocument/filesBlock with small
synthetic DOCX archives. It checks exact Unicode/paragraph/table text and message escaping, empty and
corrupt rejection, 120000-character returned-text cap, and successful extraction after a failed input.
Fixture permits only its loopback server; no accounts/backend/AI. Feature references, generated
architecture, README and release/runtime review updated. No new architecture exceptions.

This does not cover all Word features, embedded image/layout parity or arbitrary hostile archives.
DOC_MAX truncates after extraction; decompression/CPU/memory budgets remain an independent gap.
No prior app-level exploit chain is asserted. Zero known npm findings is not zero vulnerabilities.

## Executed evidence

- Before replacement: new version guard failed with installed/locked 1.0.10, two actual CLI tests
  passed; browser Word control passed separately (1/1, 1.26 s). No assertion/threshold weakened.
- After replacement: new CLI/dependency tests 3/3 PASS (1.01 s); full main suite 806/806 in 106
  files PASS (52.67 s). Lint/typecheck/arch:check/arch:docs -- --check PASS. Graph unchanged:
  299 modules / 1214 local edges / 2 exact exceptions / 30 features.
- Pinned clean UI copy `test-results/ui-container-iGMfH1`: npm ci/build PASS; production 2/2
  (2.2 s), browser 3/3 (62.92 s, new Word case 1.88 s), visual 2/2 (8.6 s, four unchanged baselines).
  The same clean Linux installation separately passed the three dependency/CLI tests (2.88 s).
  Owned container 44e7d06ee022 removed, exact absence verified; synthetic reports retained.
- Fresh `security:dependencies`: exit zero, found 0 vulnerabilities. Gitleaks 8.30.1 scanned
  230 locally available commits and Git-visible worktree with no matching secrets; synthetic
  detection control 1/1 PASS (264 ms suite). Ignored credentials/remote history excluded.
- Build WASM/module/eval/chunk-size warnings, deprecated-package warnings, install-script approval
  notices and existing visual envFile warning retained. No retries or visual baseline updates.

No PG/access/full-stack/backup rerun for this browser/CLI dependency slice; no live DB, grants,
push/PR/deploy or remote CI. Tests included preserved unrelated Penpot edits and 22 local zz scripts;
only our 14 files committed. Existing owner decisions remain deferred, no blanket grants.
Next bounded local investigation: attachment/archive resource limits, separately from deployment,
off-host restore, product SLO and legacy ownership decisions. Canonical wiki updated; no new
cross-project decision/theme. Qmd refresh skipped due unrelated collection pull hooks; index may lag.
