# KaTeX dependency mitigation — plan, 2026-10-18

User: «далі», continuing security refresh code d6e528c / wiki 88b6bee.
Inspect the installed Mermaid/Excalidraw integration and upstream KaTeX 0.18.2 patch.
Add failing lock-resolution and trust-regression tests before a scoped dependency override;
check ordinary formula output, malformed input and actual Mermaid/math integration in a browser.
Review lockfile diff to prevent unrelated dependency churn. Run focused tests, dependency audit,
architecture checks, lint/typecheck, build and relevant regression suites. Record failures and limits.
If compatibility cannot be established, do not claim the upgrade ready.

No audit fix/parent downgrades, live data, grants, push or deployment. Preserve unrelated Penpot edits
and zz scripts. A library regression test is not proof of an exploitable app attack chain or release readiness.
