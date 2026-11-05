# Mammoth dependency mitigation — plan, 2026-10-18

User: «роби», continuing the remaining sprintf-js review after code 126d392 / wiki e57c091.
Registry still lists Mammoth 1.13.0 and sprintf-js 1.1.3. The advisory lists no patched sprintf
release. App uses Mammoth's prebuilt browser extractRawText; its Node CLI separately uses argparse.
Assess a Mammoth-scoped argparse replacement without changing the converter or audit policy.
Argparse 2 retains v1 compatibility aliases; 3 removes them. Check the recent argparse int-parser
security change before choosing a version; do not replace one known flaw with another for a green audit.

Before dependency edits: add a failing installed/lock resolution test, CLI compatibility coverage
and browser tests of the actual app Word attachment path. Cover text, Unicode, table text, malformed
and empty documents, truncation and literal format-like strings. Use synthetic local fixtures only.
Validate narrow lock diff, audit, full tests, lint/type/architecture and clean pinned UI installation.
Record failures, exact limits and results in canonical wiki; local commits only.

No live data/accounts/DB, converter rewrite, audit suppression, forced parent downgrade, push or deploy.
Preserve unrelated Penpot edits and zz scripts. Successful audit is not comprehensive security proof;
post-extraction text truncation does not bound archive expansion or conversion CPU/memory.
