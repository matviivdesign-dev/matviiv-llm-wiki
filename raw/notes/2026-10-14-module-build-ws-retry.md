# module.build-next — real WS retry opportunity, plan before code

Date: 2026-10-14. User: «продовжуй», after clarification that the target is faster reconnect without
weakening recovery/data protection. Baseline code fffd7e3; previous result wiki 43a5662.

Continue MB-WORKLOAD-003 with an isolated real-loopback WebSocket diagnostic, not production activation.
Use current createDocumentServer, Hocuspocus providers and checkpointMerge unchanged. Observe the actual
beforeSync document/payload and invoke the existing prepared-byte memo in shadow at checkpoint writer entry;
compare its snapshots exactly to the production algorithm. Every real attempt still reaches the original
test writer, whose first call intentionally fails. No replacement of auth/queue/apply/receipt semantics.
This duplicates preparation and therefore must not report its durations as performance or speedup evidence.

Cases: active peer keeps the document loaded; another peer edits between attempts; the disconnected client
edits its retained draft; last-client natural unload/reload; retry delayed beyond an explicitly shortened
diagnostic TTL. Retry must use the same retained client document and explicit detach/re-attach behavior.
Record actual server document identity, update/before hashes, cache entries/hits/misses, transaction/destroy
observations, elapsed delay and load counts. Distinguish identical-input opportunity from an actual hit;
do not invent a hit rate or silently relax invalidation when transport activity evicts an entry.

Verify failed attempt never applies the offline edit, draft survives, each checkpoint writer runs, successful
retry converges and receives a valid save receipt. Fresh synthetic auth and memory persistence only; check
denied retry cannot reach the writer/apply path. This is not real database/session/browser evidence.
Bounded fresh CLI children, supported dependency versions/composition checked, adapter cleanup and original
receivers/errors preserved. Reuse current fixture/census helpers. No forced unload or document pin just to
manufacture cache hits; post-cleanup tracked objects must return to child baseline.

Extend feature ACs and add RED-first tests, then implementation, clean full test/type/arch/docs checks and
repeated 1k/10k diagnostics. Retain raw report, source revision/fingerprints, limits and canonical wiki outcome.
Keep production cache disconnected regardless of a favorable synthetic result; activation needs a separate
ownership/global-budget design and owned PG/access/browser/lifecycle evidence. No production SLO/conflict
decision, push/PR/deploy/live DB or writes to old module.build. Preserve unrelated Sitemap/uk/styles edits.
