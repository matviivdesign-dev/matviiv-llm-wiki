# module.build — reconnect phase profiling, plan before code

Date: 2026-10-14. Source: current conversation and read-only inspection of
`/Users/bogdanmatviiv/module.build-next` at `9c8df3067181064f4b9d2b8d9bc2834964df746f`.

User correction, verbatim:
> Далі — окремо виміряти складові reconnect: стабільного прискорення поки не підтверджено - ти ось це хотів взяти

This resumes the promised reconnect investigation, not document versioning. The prior
`9c8df30` slice reduced temporary snapshot retention but did not demonstrate stable reconnect speedup.
No code changed before this capture. Existing Sitemap/i18n/styles/e2e edits belong to another task.

## Bounded implementation: MB-WORKLOAD-002

- Reuse the actual synthetic WS scenario, production sync/checkpoint/save paths and correctness assertions.
- Add opt-in diagnostic timestamps with exact start/end boundaries for reconnect and no-op reconnect.
- Separate connect/auth/sync convergence, checkpoint preparation and writer wait, save request/receipt,
  server save handling and injected store callback. Nested wall spans overlap: never add them as independent CPU costs.
- Record GC intervals clipped to exact phase windows; exclude unrelated later verification/cleanup.
- Retain repeatable raw spans, GC and environment/revision/workload metadata. Any CPU samples are sampling
  evidence, not exact elapsed-time decomposition. Missing attribution remains explicit, not invented.
- Separate diagnostic command/method from ordinary benchmark. Warmup excluded; fresh bounded children;
  1k/2, 10k/2 and 10k/8, three measured repetitions each. No latency pass threshold, p95/p99 or production SLO.
- Negative tests first: interval clipping/overlap, trace lifecycle, adapter errors, incompatible hooks,
  CLI failures; real WS smoke confirms data integrity, recovery-copy count and receipt hashes.
- Run test/type/architecture/docs checks and reproducible clean-checkout profiling. Production packages,
  Yjs semantics, access, queueing and DB persistence behavior remain unchanged.
- Wiki records measured bottlenecks, uncertainty and next smallest justified experiment, not an unsupported optimization.

No push, PR, deploy, live DB/private data or changes to old `module.build`. NFR and conflict-policy
questions remain open. This is project-local measurement work, not a new cross-project decision.
