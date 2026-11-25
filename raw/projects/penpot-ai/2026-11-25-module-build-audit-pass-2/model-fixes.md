# Виправлення другого прогону — model (звіт агента)

Джерело: звіт агента Claude Code, який правив гілку `fix/pass2-model` у власному worktree від main c58dea32, 2026-11-25, ~23:30–23:50. Дослівно. Хеші комітів — до перебазування на `fix/audit-pass-2` (після нього інші, див. wiki-сторінку).

---

# Audit pass 2 — model + side stores: fixes (2026-11-25)

Worktree `scratchpad/wt-model`, branch `fix/pass2-model` on origin/main c58dea32. 12 commits, one per finding (+1 test typefix). Nothing pushed, no PR.

| Finding (model.md / stores.md) | Status | Commit | Test added (file: name) |
|---|---|---|---|
| M1 one gone node drops a whole undo step | done (patch applied; plus: a replayed move whose *parent* is gone is a no-op too) | c6240d39 | audit-regressions.test.ts: "AUDIT-UNDO a step that moved several layers is undone for the ones left when a peer deleted one, or its old parent" |
| M2 delete from the page tree (ghost child, O(page) per delete after a create) | done (patch applied; plus: on a page delete, orphan roots are walked first so their subtrees stay under them on undo) | 5ce87717 | audit-regressions.test.ts: "AUDIT-TREE delete takes a child a peer put in from another page along, and undo brings it back under its group" |
| M3 / S1 scene3d bake kills the next undo | done — letters under `letters:<id>`, merged in `read()`, removed with the object in `write()` | fb6ae39c | scene3d.test.ts: "a text's baked letters never cost the next undo its step" |
| M4 loop guards: guidesAfterDeleteOps, detachOps, objectBounds, strokesToPathsOps' descendants | done (guides + flatten reuse `subtreeNodes`; components + object-bounds keep a `seen` set) | 8e4f9c66 | audit-regressions.test.ts: "AUDIT-TREE the walks behind Delete, Detach, bounds and Stroke to path end on concurrent parent cycles" |
| M4 / S5 flow: planFlowRun on a wire circle | done — `visiting` set, throws "The wires go round in a circle: take one out." | 95a7eb38 | flow.test.ts: "planFlowRun says so when the wires go round in a circle (two people closed it at once)" |
| M5 stale page after two concurrent moves | done (patch applied: `setPageOfSubtree` on every move) | fa6b6c4c | audit-regressions.test.ts: "AUDIT-TREE two moves of one group at once, one across pages, leave it and its child on the winner's page" (test.each ×2) |
| M6 unwrapOps order | done (patch applied) | 5fcbf1c4 | structure.test.ts: "ungrouping several groups at once keeps every child in its own group's slot" |
| M7 duplicate/paste/page copy keep ids of the originals | done — `relinkOps` in cloneOps, duplicateOps (full map, for links between roots), pasteOps; `editor.duplicatePage` remaps `flows[].startingBoard` and `guides[].frame`; shapeRef untouched | 3f662fba | structure.test.ts: "a duplicate's and a paste's prototype links point into the copy, not at the originals" (the editor part: typecheck + eslint only) |
| M7 / S6 scene3d copyInto events[].target | done | 064facb3 | scene3d.test.ts: "a duplicate's events aim at the copied objects, not at the originals" |
| M8 / S4 sitemap ensureHome re-seeds as a tracked step | done — `write(pageId, changes, origin = ORIGIN)`, seed passes `"sitemaps-seed"` | c5eca4f7 | sitemap.test.ts: "the Home put back after an undo is no step of its own: redo still brings the rest back" |
| M9 / S2 scene3d ungroup with inner group | done — only the outermost picked groups open | d5cd963b | scene3d.test.ts: "ungrouping a group together with its inner group opens the outer one only; the inner comes out whole" |
| M10 / S3 one JSON value per page/node/object (lost update) | skipped — no small fix; owner's decision (sections as own keys, flow words as `node:<id>:text`) | — | — |
| Nice to have: copiesOf / document.all() per main in syncComponents | skipped (perf memo; `byShapeRef` map in the mains memo) | — | — |
| test typefix for the new tests | — | 2ff9d67a | — |

Verification (from the worktree): `npx vitest run packages/model packages/application` → 58 files, 661 tests passed (baseline 649 + 12 new); every new test was also run against the unfixed code and failed there. `npm run typecheck` in packages/model, packages/application and packages/app: exit 0. `npx eslint` on the 15 changed files `--max-warnings 0`: clean. `npm run arch:check`: Architecture OK (497 modules). The auditors' probes (probe1 a/b/d, probe3, probe4, probe6, stores p1–p5) run against the worktree all come out right; probe2 (10,000 layers): 1000 × (delete, create) 308 ms (was ~8 s).

Deviations from the auditor's patch (operation-plan.ts): (1) in `move`, a replay (op with `indexKey`) whose target parent is gone is a no-op as well — the same root cause (A moves a layer out of a board, B deletes the board, A undoes); (2) on a page delete, nodes whose parent is missing are walked before the rest, so an orphan subtree keeps its shape on undo. Everything else is the patch verbatim.

Risks the owner must know:
- "Replay" is keyed on `indexKey`; `relocateOps` (layers-panel drag) also sets it, so a drag onto a target a peer deleted meanwhile now silently does nothing instead of throwing "no parent".
- Every move now writes `page` on its whole subtree: per the auditor's probe7 about +30 ms / +80 KB per drop of a 10,000-layer frame (~1 ms / 1.5 KB for 200 layers).
- Sitemap: the seeded Home is no longer an undo step (intended). Residual Yjs wart: a tracked step whose only change was the Home key cannot be undone after an untracked re-seed, and Command + Z then moves on to the previous step; before, redo died for the session.
- scene3d: new `letters:<id>` keys in the scenes page map; old files keep `paths/baked` inside the object until the page bakes again (read() merges the companion over the object, both work); readers of raw `obj:` keys (e2e scripts) are unaffected.
- `editor.duplicatePage` (packages/app) was not covered by a test run (app tests were outside the allowed lane); typecheck and eslint only.
