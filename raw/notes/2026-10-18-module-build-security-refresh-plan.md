# Security gate refresh — plan, 2026-10-18

User: «далі», after readiness recovery code 5b2fb57 / wiki b14dc51.
Run the existing pinned Gitleaks history/Git-visible-tree scan and synthetic detection controls,
then the dependency audit including development dependencies. Redact findings; do not print secret
values or inspect ignored local credentials. Recheck remaining advisory paths against installed code
and authoritative upstream advisories; distinguish scanner results, conditional reachability and
production evidence. Preserve failures rather than suppress rules or lower severity thresholds.

Record current results and unresolved risks in release-readiness/runtime review and canonical wiki.
No automatic upgrades/downgrades, audit fix, live probes, remote history fetch, push or deploy.
Existing unrelated Penpot edit and zz-* scripts remain untouched. A passing gate is not a completed
security audit, proof that secrets never existed, or production release approval.
