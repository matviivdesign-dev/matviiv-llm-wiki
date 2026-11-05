# module.build audit fixes — 2026-11-02

## Authorization and isolation

User follow-up, verbatim: «виправ», «окей роби те що можеш», «роби».
Scope: local implementation and tests of the seven findings captured in
`raw/projects/penpot-ai/2026-11-02-module-build-bug-audit.md`.
No production requests, real database credentials, push, PR or deployment.

Original repository: `/Users/bogdanmatviiv/module.build-next`, base `7459fdf`.
Separate worktree: `/Users/bogdanmatviiv/module.build-next-audit-fixes`.
Branch: `fix/audit-access-and-data`; local commit: `b7265dc7fb5874d7bc661517762b0eb5077a7ba3`.
The original dirty `packages/model/src/penpot-import.ts` and untracked `packages/e2e/zz-*` were left untouched.
The separate legacy `/Users/bogdanmatviiv/module.build` was not modified.

## Implementation and changed behavior

1. Email-based file grants require `users.emailVerified=true` in `teams.accessRows`.
   Team invitation acceptance reads the database recipient under a share lock, checks the verified address,
   then consumes the invitation and creates membership transactionally. Sender-known invite tokens do not
   confirm a mailbox. InvitePage offers mailbox confirmation; new UI strings have Ukrainian translations.
2. Whole-project move/trash/restore/delete and whole-workspace trash clear/restore require owner/admin.
   This is an explicit policy change: editors retain individual visible-file actions, duplication and pinning,
   but cannot perform those global actions even for a currently public project. Dashboard controls agree.
3. Trash listing uses `seenBy(userId)` and does not list a project solely through its hidden deleted files.
   Positive controls show the workspace owner can restore and clear trash.
4. Unscoped design-asset reads no longer use any workspace membership as a blanket grant.
   Uploader-owned assets, explicit shared fonts/library/avatar resources, authorized thumbnails and workspace
   managers retain appropriate direct access. Ordinary editor media requests carry the file scope;
   shader/export/copy URLs were brought onto the existing assetUrl helper.
5. History captures deleted page side maps, restores missing maps with node undo in the same transaction,
   retains newer surviving side data, and covers redo after a peer prunes a newly created page.
6. Canonical pageTree moved into node-tree, without a new dependency exception. Rendering, subtree deletion,
   Penpot export and HTML use repaired parents/children. Group and frame parent cycles are tested; shapeJson
   also bounds ancestor walking. Deleting a page removes cyclic children and undo recreates repaired parents.
7. Variables/collection metadata use stable root field deltas over plain legacy baselines, one value per mode.
   Two simultaneous migrations no longer allocate competing nested Y.Maps. Deletion tombstones prevent late
   migration resurrection and remain undoable. Field deltas are indexed once per collection read/write pass.
   The existing test of an empty physical root now checks an empty logical store, absence of live records,
   and working undo: retained tombstones are part of the new storage contract, not undeleted variables.

## Regression evidence

Tests were introduced before fixes. Model regressions: 6 failed, 1 passed on the unfixed implementation.
The original three access regressions failed as expected (move 204 instead of 403; private trash entry visible;
unverified recipient read 200 instead of 404). The separate media regression failed (200 instead of 404).
Owned access fixtures now confirm ordinary accounts through the actual verify-email endpoint using the isolated
mailbox. The adversarial registration stays unverified until the positive mailbox-confirmation control.

| Check, Node 22.22.3 | Result |
|---|---|
| npm test at b7265dc | 1072 passed, 165 test files; 47.29 s |
| test:access:postgres | 86 passed, 102.25 s; owned Docker PostgreSQL removed |
| Targeted access after recipient locking/trash query changes | 6 passed (AUDIT + INVITE-AC2/3), 80 deliberately not selected |
| test:persistence:postgres | 5 passed; owned database removed |
| test:persistence:browser | 3 passed initially; documents test timed out at 30 s |
| Isolated documents browser retry, no code/test relaxation | 1 passed in 2.31 s; all four browser scenarios have successful runs |
| test:fullstack -- --grep INVITE-AC4\|MEDIA-AC5 | 2 passed, 36.6 s; built UI, actual main.ts, real sessions/mail confirmation and owned PostgreSQL |
| build:app and test:production at b7265dc | PASS; 6 production-build smoke tests passed (local, not production deployment) |
| typecheck / lint / arch:check / arch:docs -- --check | PASS; architecture 374 modules, 1568 edges, 42 features, zero exceptions |
| Focused model/import/export/i18n after field-index refinement | 50 passed |
| git diff --check | PASS; product worktree clean after commit |

The first isolated worktree unit run skipped the optional untracked token-starter-kit archive.
The known local fixture was then copied from the original checkout (no network fetch); final 1072 tests include it.
Build retains existing large-chunk and vendored render-wasm eval warnings. Browser first-run timeout is recorded;
resource contention is a possible explanation, not a proven diagnosis. SMTP and external services were isolated.

## Remaining risks and rollout conditions

- Media fix closes the demonstrated unscoped URL bypass, not every same-team binary laundering path.
  Trusted provenance remains `asset_teams`, so a fabricated reference to another private file's known asset
  in the same team remains a source-level risk for scoped reads/export. Complete file-level resource provenance
  needs a migration and trusted adoption of existing assets; client-authored references cannot safely establish it.
  This media finding is therefore partially remediated; it must not be called complete file isolation.
- New Variables field deltas are not understood by old clients. Collaborators must update together; no mixed-version
  compatibility claim. Legacy styles still have their separate first-write nested-map migration race.
- Permission checks and subsequent mutations are not universally atomic against concurrent role changes.
- PostgreSQL fixtures construct the current schema; this work adds no SQL migration and does not prove migration
  history or production compatibility. New model tests use synchronized Yjs documents, not a new live load/SLO test.
- No deployment, push, PR or live-data modification. The original checkout does not contain these branch changes.

## Evidence files

Local logs: `output/audits/module-build-fixes-2026-11-02/`, not tracked in git.
Full-stack runtime evidence: `/Users/bogdanmatviiv/module.build-next-audit-fixes/test-results/fullstack-state-H5Y8ZY` (local only).
Regression sources in product commit: `packages/model/src/audit-regressions.test.ts`,
`packages/server/test/access.postgres.test.ts`, and the mailbox-confirming `packages/e2e/fullstack.test.ts`.
Feature invariants, acceptance IDs and limitations updated in MB-ACCESS-001, MB-INVITE-001, MB-MEDIA-001,
MB-BATCH-001 and MB-MODEL-RECORDS-001, plus generated architecture docs.

SHA-256 of preserved local logs:

```json
{
  "model-red.log": "e646c49ec6b87f4331ed0e07ac9e7a287e44ca9dc4d2bae5fd0069506c5e28d5",
  "access-red.log": "9edcb5b9c3c1d16a5858c766c6cec8aa096d12450a45bfc9a818a84a3f857791",
  "media-red.log": "b2f7a7ea7f0a05ed894e31067dfd2160245adf34c991017ea26e7ff57592d11a",
  "head-unit.log": "2da2a1972a3af408f012f9f5e05c16242621fe1df1dc163f75bc753bac311797",
  "access-green.log": "5888e2ab36d158cb59787fe8515d1eae262179aa3e24bd3709321f5a940a4118",
  "access-final2.log": "b3c96f268a98a82562bb3a635fa9091f744bd70e051a3e0d6da96d889ab2a135",
  "persistence.log": "92f26ab645147abe57136696b10a37ac9e85417324f07eb604f2ce6aff27712f",
  "browser.log": "3c14ba59c04de18f8527f3b0c57121b0dc9b76c64e04bfe259e47f431c24c0ef",
  "documents-retry.log": "f4610731c8e58e978d4073524c51cc3ae6d59fc8c7754c1e1037f9dda10c7063",
  "fullstack.log": "56dabab7cd26738e4fb85b1863ac8003345dfb4e81eaee6076a7cb98c5b4dabb",
  "head-build.log": "961d8a33d5a83668b6569bae167f9d37687697788a0d3fbf08761dc718820a07",
  "head-production.log": "d22a012ff88fc581e0e16446bb01295f04ee3efeb7d679a667dc5d58f4f04acf",
  "types-verified.log": "007bb476ca211eb4d04162214672899684a6cb09d869736ab905f4850b9e33e8",
  "lint-last.log": "d0f5e827b80dea5a90da8aa1464e02fc1d2e119331dfc941f7a72227165c8f9b",
  "arch-final.log": "d5c25a3040a029ef5d52cd3e3a4f3396d039999823ce8cfc9ece8ad486f332ab",
  "docs-final.log": "aae4f231e9c40e30542d3ed8db78750162b8da990de4f2d2e56cb9cc46c94378",
  "focused-verified2.log": "f34f5c2d2fadb347cca3e7c8f53a0b664578c12d1053bba618c9d68f9ec1db37"
}
```
