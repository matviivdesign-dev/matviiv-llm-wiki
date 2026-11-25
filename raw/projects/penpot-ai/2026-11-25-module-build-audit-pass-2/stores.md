# Аудит module.build-next, другий прогін — stores

Джерело: read-only звіт агента-аудитора (Claude Code) по `~/module.build-next` main c58dea32, 2026-11-25, ~23:00. Дослівно, без правок.

---

All probes are in; nothing else to request. Findings, most important first.

## 1. scene3d: the page's `bake()` makes the next ⌘Z undo the wrong step
**What this is.** `Scenes.bake()` rewrites the whole `obj:<id>` value with no origin (`scene3d.ts:1204-1209`), meant as "not an undo step". ScenePage runs it after every text add/word/font change (`ScenePage.tsx:230-235`). But the UndoManager (`scene3d.ts:1242-1250`) then finds the key overwritten by an untracked item and refuses to restore it (`node_modules/yjs/dist/yjs.mjs:9700-9709`), and `popStackItem` keeps popping until some step performs a change (`yjs.mjs:3480-3528`).
**Problem.** Probe `p1_bake_undo.ts`: add box, add text, page bakes, ⌘Z → `after ⌘Z: ['txt1']` (the box vanished, the text stayed, undo stack 0). Colour a ball, change a text's words, page bakes, ⌘Z → `text: Bye (expected Hello) | ball colour: #ffffff (expected #ff0000)`. Every text edit on a 3D page silently breaks the next undo. No test covers bake + undo.
**Fix.** Keep letters under their own key, as flows keep `:result`: `bake` sets `OBJ+id+":letters"` → `{paths, baked}`; `read()` (`1035-1039`) skips those keys and merges `m.get(k+":letters")` over `v` before `objectOf`; `write()`'s remove loop (`1059`) also deletes the companion key. (`ignoreRemoteMapChanges: true` is not a fix: the "add then bake" case fails on the insertion side regardless.)
**If we skip it.** ⌘Z on a scene page destroys unrelated earlier work whenever a text was touched; the user cannot tell why.

## 2. scene3d: ungrouping a group together with its inner group leaves objects nobody can edit
**What this is.** `Scenes.ungroup()` (`scene3d.ts:1193-1200`) frees each group's children to `g.parent` and removes all picked groups; ScenePage passes every selected group (`ScenePage.tsx:428-434`, e.g. ⌘A then Ungroup). `write()` validates nothing, unlike `add/update/updateMany` (`1075-1077, 1087, 1172`).
**Problem.** Probe `p3_ungroup_nested.ts` (outer ⊃ inner ⊃ box): result `boxA parent=outer1 pos=[1.5,0,0]` — parent is a removed group, position is in that gone group's frame; then `update` and `updateMany` on boxA both throw `parent "outer1" isn't a group in this scene`, so the gizmo and every property change on it fail until someone clears its parent by hand. No test.
**Fix.** Ungroup only the outermost picked groups: `const picked = new Set(groups ids); groups = groups.filter(g => { for (let p = g.parent; p; p = byId.get(p)?.parent ?? null) if (picked.has(p)) return false; return true; })` — an inner picked group comes out as a group with a correct pose; ungroup it next.
**If we skip it.** Select-all + Ungroup strands objects with a dead parent and wrong placement, and they stay un-editable.

## 3. All four stores: one JSON value per page/object/node, so two people on the same item lose one edit whole
**What this is.** A sitemap page (name, description, pos, all sections) is one value under `page:<id>` (`sitemap.ts:563, 574`); a flow node's place and typed words one value under `node:<id>` (`flow.ts:326, 339`); a scene object one under `obj:<id>` (`scene3d.ts:1058`); `MODELS` and Make's `from` are whole arrays (`scene3d.ts:1142`, `make.ts:328`). Each write re-reads locally and replaces the value.
**Problem.** Probe `p7_blob_lost_update.ts`: A renames section 1 while B describes section 2 of the same sitemap page → `['Hero Header:""', 'FAQ:""']`, B's text gone. A drags a prompt node while B types in it → `at 300 200 text ""`. The flow header's "edits to different nodes never clash" is true; the same node clashes. With 5–20 people and an agent regenerating pages, this is the likeliest data loss in these stores.
**Fix.** No one-liner. Realistic smallest: sections as their own keys (`page:<id>:sec:<sid>`, page value keeps only its own fields and section order) and flow words as `node:<id>:text` next to `:result`. Scene objects: accept, or split `material` out the same way.
**If we skip it.** Lost renames/descriptions/positions whenever two people touch one card or node in the same moment; nobody is told.

## 4. sitemap: `ensureHome` re-seeds Home as a tracked step, wiping redo and trapping ⌘Z
**What this is.** `ensureHome` writes Home through `write()` with the tracked origin (`sitemap.ts:584-589, 572-576`). SitemapPage calls it 300 ms after any state with no pages (`SitemapPage.tsx:401-409`), including right after ⌘Z removed Home. A new tracked transaction clears the UndoManager's redo stack.
**Problem.** Probe `p2_home_redo.ts`: Home, About, ⌘Z, ⌘Z → `redo stack: 2`; the page re-seeds → `redo stack: 0 | ⌘⇧Z gives: null` — About is gone for good, and each further ⌘Z just removes Home again. Tests `sitemap.test.ts:379, 392` cover ensureHome without undo.
**Fix.** `write(pageId, changes, origin: unknown = ORIGIN)`; `ensureHome` passes `"sitemaps-seed"` (untracked, like Makes' `SEED`). Redo then skips the dead Home step and restores About (checked against `redoItem`'s rule).
**If we skip it.** On every sitemap page, undoing past the first step kills redo for the session.

## 5. flow: two people closing a circle at once makes Run crash
**What this is.** `canWire` prevents loops only against the caller's local edges (`flow.ts:158-165`); `planFlowRun`'s `visit` marks a node only after visiting its inputs (`206-235`, `fresh.set` at 225/229), no in-progress guard; `read()` keeps both wires (`309`).
**Problem.** Probe `p5_wire_loop.ts`: both clients pass `canWire`, after sync `wires: ['nodeX→nodeY', 'nodeY→nodeX']`, `planFlowRun(…, "nodeY")` → `RangeError: Maximum call stack size exceeded`. Run on either node dies on every tab until a wire is removed. No test.
**Fix.** `const visiting = new Set()`; in `visit`: `if (visiting.has(nodeId)) throw new Error("The wires go round in a circle: take one out."); visiting.add(nodeId);` (3 lines).
**If we skip it.** A rare but permanent-looking breakage: Run does nothing, console shows a stack overflow.

## 6. scene3d: duplicates keep their events' targets pointing at the originals
**What this is.** `copyInto` gives copies fresh ids and remaps `parent` (`scene3d.ts:1229-1240`) but not `events[].target` (`697-701`), which names an object id.
**Problem.** Probe `p4_duplicate_targets.ts`: duplicate a group whose button opens its lid → `copied button's click target: lid1` (the original lid), not the copied one. In Preview/on a site the copy animates the original. Test `scene3d.test.ts:494` covers copy count only.
**Fix.** In `copyInto`, note `const start = specs.length` and after `copy(...)`: `for (const s of specs.slice(start)) if (Array.isArray(s.events)) s.events = s.events.map(e => e.target && fresh.has(e.target) ? { ...e, target: fresh.get(e.target) } : e);`.
**If we skip it.** Every duplicated interactive group is wired to the wrong objects; fixing by hand means re-picking targets.

Checked, no finding: no outer `doc.transact` wraps a store write (only `editor.ts:717/732/757`, around `makePageData`/`copyPageData`); the server never creates an UndoManager (`seed()` skips `undo()`); page delete → peer prune → undo gives a fresh map and a fresh manager, earlier steps on that page lost but nothing corrupted (`p6_prune_undo.ts`); ⌘Z handlers skip inputs (`FlowPage.tsx:1072`, `SitemapPage.tsx:853`); drags write once per gesture (`scene3dView.ts:1952-1967`, `FlowPage.tsx:1139`); `copyPageData`'s verbatim ids (flow `layer`, make `from`) point at design-page layers on other pages, so a duplicate keeps pointing right; animate.ts keeps data on nodes under the main History and its normalizers/math held up. Probes live in `/private/tmp/claude-501/-Users-bogdanmatviiv-matviiv-llm-wiki/99f99e00-334f-4c0f-a28e-da1518b764be/scratchpad/pass2/stores/`.

Not checked: SceneProperties' sliders (whether each input event is its own undo step), FlowPage's run path after `planFlowRun`, the `boards` map (boards.ts, out of scope), in-session memory growth of the unbounded side-store undo stacks, and the one Yjs race where a peer's prune lands after the deleter's undo (would lose the page's data; needs ms timing).
