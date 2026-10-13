# module.build — recovery materialization investigation, plan before code

Date: 2026-10-14. User: «далі», after the rejected scratch-transaction batching experiment.
Current code: `4a01a274049e0a7ad80da42b85eb9a88ceb618e1`; previous wiki evidence `c5795c2`.

Continue the bounded investigation of full Y.Doc copy/materialization cost. Do not repeat the rejected
batching claim. First verify the tempting alternative: merging encoded before + incoming bytes without
materializing a document. Existing normalization contract is not negotiable merely to obtain a speedup.

## Plan and gates

1. In isolated copies, compare direct public Yjs binary merge with the frozen normalized oracle. Find
   concrete counterexamples for deleted content, conflicts, pending/out-of-order structs, malformed
   input and future applicability, not only visible JSON equality. Archive negative evidence too.
2. Test binary merge followed by ONE materialization/normalization as a separate safe candidate.
   Any candidate must preserve both normalized snapshots byte-for-byte for the same input; keep
   failure-before-live-apply, no-op/delete-only handling, access/order and cleanup tests unchanged.
3. Only a candidate passing equivalence may enter repeated ordinary clean A/B with identical harness,
   excluded warmup and alternating order. Instrumented microprobes are diagnostic, not adoption evidence.
4. Adopt at most one small runtime change if correctness AND repeatable benefit are shown; otherwise
   retain useful regression coverage and report why avoiding materialization is not yet safe/profitable.
5. For an adopted runtime change run full tests/types/arch/docs, owned PostgreSQL persistence/access
   suites and isolated Workspace browser regression. For tests/docs-only output, run the full default
   checks and explicitly state that PG/browser were not rerun. No fake green results or timing CI gate.
6. Update canonical wiki with immutable raw results and precise revisions, method and evidence limits.

No cache/shadow Y.Doc, new persistent state, custom CRDT implementation, worker redesign, checkpoint
removal, conflict/retention/auth policy, dependency or file-format change in this slice. Such changes
would require a separate design with lifecycle/memory/invalidation evidence, not an opportunistic shortcut.
Preserve unrelated Sitemap edits. Local code/wiki commits only; no push/PR/deploy/live DB or old module.build writes.
