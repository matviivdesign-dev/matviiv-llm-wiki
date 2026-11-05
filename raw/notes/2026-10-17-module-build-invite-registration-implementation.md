# module.build-next — invite-only registration implementation

2026-10-17. Continuation authorized by Богдан: «давай», following the decision
«Реєстрація — лише за запрошення» and sharing «як у фігмі».

Code: /Users/bogdanmatviiv/module.build-next, local commit d986c18, parent f898290.
No push, PR, deployment, live database mutation or paid API call. The unrelated
penpot-import.ts changes and untracked zz-* scripts were preserved and excluded.

## Implemented

- MB-INVITE-001: invariants, four acceptance IDs, source contracts and generated architecture docs.
- BetterAuth user-create before hook checks x-module-invitation at the account-write boundary,
  including direct auth.api calls. Missing/malformed/wrong-email/expired/revoked/rotated token:
  403 INVITATION_REQUIRED, no account/session/personal-team creation. No first-user/dev bypass.
- Existing invite page carries its token into signup; anonymous signup UI explains invite-only.
  Existing sign-in remains available. English/Ukrainian notice and rejection message.
- Signup admits an account, not team membership. Acceptance rechecks recipient/expiry, deletes
  the valid invitation and inserts membership in one PostgreSQL transaction. Competing accepts
  have one winner; membership insertion failure rolls token consumption back; existing roles
  are not elevated by reinvitation. DB clock rechecks expiry at the consuming statement.
- Revocation after registration admission does not retroactively delete an admitted account.
  The link is a bearer secret, not separate email verification. SMTP delivery, first-owner
  operator provisioning and permission to spend shared AI keys are not implemented/certified here.

## Executed evidence (Node 22, isolated fixtures)

- Before implementation: owned-PG access suite 45 passed + 3 new failures, 101.92s.
  Missing invitation and direct internal signup succeeded; concurrent acceptance had two winners.
- After implementation: owned-PG access suite 48/48 passed, 135.80s. Includes existing HTTP/WS,
  active access, crash/recovery and restore tests. Owned container and test volume removed.
- npm test: 764/764, 98 files, 61.16s. This excludes PG/browser suites; counts are not combined.
- npm run typecheck, lint, arch:check, arch:docs -- --check and git diff --check passed.
  Graph: 291 modules, 1177 local edges, 2 exact exceptions, 28 features.
- Built UI + actual main.ts + owned PostgreSQL: 3/3, 56.6s. Synthetic invitation rows bootstrap
  only test fixtures; real UI opens invite, signs up, accepts, edits, survives restart and signs
  in again. Foreign tenant and revoked session checks remain. Artifact directory:
  module.build-next/test-results/fullstack-state-i0T27Y.
- Pinned Linux ARM64 CI UI container: fresh npm ci, pinned renderer restore/build; 2 production
  smoke tests, 1 comprehensive Workspace browser regression (61.80s), 2 visual scenarios (7.8s)
  passed. Four light/dark login/invited-signup baselines were NOT regenerated. Artifact directory:
  module.build-next/test-results/ui-container-swwRkw. No live app/DB used.
- Local diagnostic logs: /tmp/module-build-invite-before.log, -after.log, -unit.log,
  -build.log, -browser.log and -ui.log (ephemeral, not repository evidence artifacts).

These runs covered the working tree. The unrelated penpot property-order edits were present during
the test runs but are not in the commit. No fresh staged-only checkout was claimed for this slice.

## Next slice: preview, not implemented by d986c18

Read-only inspection confirms documents.ts accepts share:<id> against the source file id and loads
the full document; sharedDocument.ts syncs it; Present.tsx filters pages in UI. comments/op grants
share holders access without checking the target thread/page against link.pages. assets.ts serves
bytes anonymously by UUID with immutable public caching; fonts also have public routes.

Required next work: fresh server projection/export for allowed content, no source WS admission via
preview token, no hidden/deleted Yjs history or document-wide metadata, page-scoped comment operations,
revocation/reload checks and separate source-file rights. Do not claim selected-page confidentiality
from readOnly or UI filtering. Do not migrate a full Yjs document and merely delete hidden nodes.

An additional question was presented to Богдан while verification completed: should existing direct
image/font URLs also require access (breaking previously copied anonymous URLs), or should this
slice restrict document payload only while retaining the existing public-by-id asset policy?
No answer had arrived at capture time. Closing all legacy media URLs is a compatibility/security
policy change, not silently included in invitation registration. Await the answer before rollout
semantics are changed. Already delivered/cached bytes cannot be revoked by either option.

Evidence limits: no production readiness claim, no 1000-user capacity claim, no completed architecture
claim. Preview isolation, legacy media policy, SMTP/bootstrap, AI spending, deployment/off-host restore
and approved operational targets remain separate work.
