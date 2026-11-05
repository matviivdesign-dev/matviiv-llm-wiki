# Codex canvas audit: nested geometry and component propagation

Date: 2026-11-05. Author: Codex. Intended implementer: Claude Code.
Request: raw/notes/2026-11-05-codex-canvas-components-request.md.

## Snapshot and evidence boundaries

Audit snapshot remains a04b24bdb0bd318e9a810f6573d6a4fc3573a443 in
/tmp/module-build-canvas-audit2-2026-11-05. Product implementation was not edited.
The shared release checkout moved to e26cf4e49ed8dc2c96ead1d82b126620d53ff0f3 during testing.
Its changes are dashboard favorites/list view; git diff a04b24b for packages/model, application,
schema, canvas and app/src/workspace was empty. The new audit does not claim to certify all of e26cf4e.
No production accounts, documents, APIs, deployment, push, PR or Claude dispatch were used.

Runtime: Node v22.22.3 via the explicit executable
`/Users/bogdanmatviiv/Library/Application Support/Herd/config/nvm/versions/node/v22.22.3/bin/node`.
Real React Canvas and pinned native build34b5f5e6ba1f / patchf1b2fd25254d in headless Chromium/SwiftShader.
Fixture routes /api requests to synthetic responses. No network font or media files needed for this pass.

Three browser cases and one Editor/model case confirm four additional defects, IDs20–23.
Cumulative backlog on a04b24b:19 open reproduced cases;21 historical confirmed cases minus original08/10
which pass their original simple rechecks. IDs14/19 remain rejected hypotheses. Prior15 open cases
are carried from the prior pass on the same snapshot, not claimed freshly rerun in this pass.

## AUDIT-20 — P1 — nested boolean recomputation leaves the outer path stale

Use normal Editor commands: create rectangle at x100; bool([rectangle], union); bool([inner], union),
flushing after each. Move the leaf rectangle +100 and flush twice. The leaf and inner path now start at200,
but outer pathData and native shapeToPath still start at100. Direct fresh calculateBool([inner], union)
correctly starts at200. This establishes stale persisted AND native outer geometry after settlement,
not just a transient pending frame.

Cause: Canvas.tsx:994-1000 drains queued bools into one loop. applyBoolPath writes the inner result to the
Document, but the native child shape is not updated before calculating the outer result in that loop.
The follow-up flush sends new shapes but the queue has already been drained. Editor.ts:312-316 writes
history directly, bypassing another derived-work dependency pass.

Fix acceptance: bottom-up dependency evaluation with the newly computed child shape available to parents,
or revision-aware rescheduling to a bounded fixed point. Preserve the originating undo key. Test nested
union/difference/intersection with at least3 levels, move/resize/delete, undo/redo and export. A later manual
recalculation is not a fix; geometry must be coherent after the original operation settles.

## AUDIT-21 — P2 — a visible wide path stroke outside its box cannot be picked

A square path from100,100 to200,200 has no fill and a40px centered red stroke. Native canvas pixel at90,150
is [255,0,0,255], but clicking it selects nothing. Clicking110,150 selects the path. This is a positive
painted-pixel/inside-pick control, not only a synthetic shape with guessed visual bounds.

Cause: Canvas.tsx:1472-1474 rejects candidates using shapeHas on the geometric box before pathHas can
check actual stroke width. Thin-line tolerance only applies when the geometry's width or height is tiny.
pathHas itself considers stroke width at184-193, but that check is unreachable for this painted point.

Fix acceptance: conservative painted bounds including stroke alignment/width before exact geometry tests;
cover centered/inner/outer strokes, rotated shapes, zoom, caps/joins, hidden strokes and filled shapes.
Do not reopen old10 as if its triangle case regressed: this is a distinct untested painted-stroke case.

## AUDIT-22 — P2 — masked-out content remains deep-selectable

Create a50px mask rectangle at100,100 and a200px content rectangle at100,100, then Editor.mask([mask,content]).
Inside pixel120,120 is red [255,0,0,255]; masked-out220,220 is background [25,25,28,255]. Meta-click220,220
still selects the hidden content child. Standard maskOps created the masked group; no malformed import needed.

Cause: underPoint atCanvas.tsx:1471-1477 filters hidden ancestors and clipContent frames, but not maskedGroup
ancestors/their mask geometry. These objects exist only visually within the mask, while deep pick ignores it.

Fix acceptance: evaluate effective mask coverage in picking (and test marquee separately), including nested,
path and transformed masks. Visible masked content remains selectable. This does not invalidate old08's
passing simple frame clipping test. Alpha/image masks require separate coverage; not tested here.

## AUDIT-23 — P2 — nested component copies depend on independent batch operation order

Create component A with a red rectangle; instantiate A inside frame B, make B a component, instantiate B.
In ONE editor.apply call: (1) rename mainB; (2) recolor A's rectangle blue. The A instance inside mainB turns
blue, but the nested rectangle in B's copy stays red. Reverse these two independent edits in the batch:
both become blue. Undo returns red; Redo preserves the incorrect red nested copy for the bad order.

Cause: EditSession.syncComponents atedit-session.ts:147-173 queues mains and marks each seen once.
With B processed before A, B's copy is synced from old nested A. Processing A then changes A inside B,
but enqueue refuses B because seen already contains it. The traversal misses a second dependency update.

Fix acceptance: dependency-safe component propagation independent of unrelated operation ordering, with
cycle protection and bounded work. Test both orderings, multiple nesting levels, overrides, library links,
and undo/redo. Do not merely remove seen without handling component dependency cycles.
Evidence is a real Editor/EditSession/Document/History test with no mocks; no browser component-menu
click flow or concurrent Yjs peer contention was tested for this case.

## Verification and harness correction

Final targeted suite:95 tests in6 files PASS (94 existing tests plus1 new bad-outcome observation probe).
Browser:3 new bad-outcome assertions PASS, zero pageerrors. The probes assert defects intentionally;
passing them means reproducibility, not remediation. Before implementing, invert the bad-outcome
assertions and demonstrate red-before/green-after without weakening existing checks.

The first95-test run had94 pass and1 failure in APP-AC1: graph extraction saw only2 application files
and missed packages/model/src/document.ts. Root node_modules had been linked wholesale to the release
checkout, so workspace package paths escaped the isolated root. This was a harness setup failure, not
an implementation failure. Only the isolated node_modules was changed: third-party packages remain
linked, while @module-build/* now resolves to this worktree's packages. The unchanged test then passes.
The final architecture check reports379 modules,1602 local edges,0 exceptions,45 features. Previous1437
edges were measured with the external workspace links; this difference is resolution coverage, not165
new code dependencies. Earlier architecture PASS alone should not be treated as complete local graph coverage.

An initial browser attempt used an invalid flat stroke fixture instead of Stroke.fill and crashed the
renderer. The fixture was corrected to the documented stroke schema, then the whole browser process
was restarted. That malformed fixture failure is excluded from product findings. An initial helper
attempt also passed a scalar instead of a roots array to subtreeNodes; corrected before evidence collection.

No full app build, fullstack/database or production suite, Safari/Firefox/real GPU, long soak, or native
rebuild was run. No claim of release readiness or exhaustive bug discovery is made.

## Reproduce

Extract the four-file archive into a disposable a04b24b checkout with Node22, dependencies installed
from its lockfile and hash-verified pinned renderer (`npm run restore:render-wasm`). Keep workspace
package links local to that checkout. The archive includes synthetic fixture only, no dependency or user data.

```sh
node node_modules/vitest/vitest.mjs run packages/app/src/workspace/canvas-audit-components.test.ts packages/model/src/components.test.ts packages/model/src/structure.test.ts packages/model/src/variants.test.ts packages/application/src/edit-session.test.ts architecture/application-edits.test.ts --reporter=verbose
node packages/e2e/canvas-audit-components.mjs
node scripts/architecture.ts check
```

The browser runner starts its own loopback Vite server and writes /tmp/module-canvas3-browser.json.
Snapshot/source attribution is essential when another implementation session moves the release HEAD.

Archive: `raw/projects/penpot-ai/2026-11-05-codex-canvas-components-probes.tar.gz`

SHA-256: `c06281057c7bca7750c0fdf5928b2a5e4a2324b939a2ddfe86dd16719c9eafd6`

## Source SHA-256

```text
7b9fbead0b16f1509ae16e6e24c9cf2bb680fc6cfbc5e88328344fb1d53bc880  packages/app/src/workspace/Canvas.tsx
18091266b5c30134d413277f5c78bcd51d95b7997eb301b919f268cba702dea6  packages/app/src/workspace/editor.ts
45aa8fd14a18eb485b7d0a428ca309f3ae8998dd9a88c6ffc04409dbbb8bbe6e  packages/application/src/edit-session.ts
3435cb1298e940aab61a973ea6b1a27d23c115f2865bec144b67b79dbb54e106  packages/model/src/components.ts
4dd86c60b4b027d348115176c128539f06dc19f49109566c70ae7383188b53a3  packages/model/src/structure.ts
181377cb09fafcab0289f0640e6336350dad4764a90735d0414aeffd2969adb3  packages/canvas/src/driver.ts
6bd5687b3812adb60f93943d9986392bbf6828c3e5a56729e45bad4932dc80b0  packages/schema/src/design.ts
```

## Browser results

```json
{
  "results": [
    {
      "id": "AUDIT-20",
      "before": {
        "leafX": 100,
        "innerPath": "M100,100L200,100L200,200L100,200Z",
        "outerPath": "M100,100L200,100L200,200L100,200Z",
        "innerBox": {
          "x": 100,
          "y": 100,
          "width": 100,
          "height": 100
        },
        "outerBox": {
          "x": 100,
          "y": 100,
          "width": 100,
          "height": 100
        },
        "nativeOuterBox": {
          "x": 100,
          "y": 100,
          "width": 100,
          "height": 100
        },
        "freshOuterBox": {
          "x": 100,
          "y": 100,
          "width": 100,
          "height": 100
        }
      },
      "after": {
        "leafX": 200,
        "innerPath": "M200,100L300,100L300,200L200,200Z",
        "outerPath": "M100,100L200,100L200,200L100,200Z",
        "innerBox": {
          "x": 200,
          "y": 100,
          "width": 100,
          "height": 100
        },
        "outerBox": {
          "x": 100,
          "y": 100,
          "width": 100,
          "height": 100
        },
        "nativeOuterBox": {
          "x": 100,
          "y": 100,
          "width": 100,
          "height": 100
        },
        "freshOuterBox": {
          "x": 200,
          "y": 100,
          "width": 100,
          "height": 100
        }
      }
    },
    {
      "id": "AUDIT-21",
      "stroke": "82bfeb7f-48d3-4b84-8a62-c815683739bc",
      "paintedPixel": [
        255,
        0,
        0,
        255
      ],
      "selected": [],
      "insideSelected": [
        "82bfeb7f-48d3-4b84-8a62-c815683739bc"
      ]
    },
    {
      "id": "AUDIT-22",
      "masked": "8c66ee63-8254-460e-a729-6f8d76f5f221",
      "content": "111d2cb8-9a67-4430-b717-9255791d285f",
      "visiblePixel": [
        255,
        0,
        0,
        255
      ],
      "invisiblePixel": [
        25,
        25,
        28,
        255
      ],
      "selected": [
        "111d2cb8-9a67-4430-b717-9255791d285f"
      ]
    }
  ],
  "errors": []
}
```

## Final targeted unit results

```text

 RUN  v5.0.3 /private/tmp/module-build-canvas-audit2-2026-11-05

 ✓ packages/application/src/edit-session.test.ts > APP-AC4 tag cancellation includes derived changes and empty apply preserves the key 7ms
 ✓ packages/application/src/edit-session.test.ts > APP-AC4 deferred queues coalesce to latest key and drained maps are not reused 2ms
 ✓ packages/application/src/edit-session.test.ts > APP-AC4 existing variable/style stores stay live after session construction 4ms
 ✓ packages/application/src/edit-session.test.ts > APP-AC4 BATCH-AC5 invalid first batch is rejected without live changes or a new step key 1ms
 ✓ packages/application/src/edit-session.test.ts > BATCH-AC5 rejection preserves the previous key, pending queues and redo 6ms
 ✓ packages/application/src/edit-session.test.ts > BATCH-AC5 a rejected derived batch leaves earlier phases explicitly committed and undoable 1ms
 ✓ packages/application/src/edit-session.test.ts > BATCH-AC5 observer failure reports a committed operation phase and keeps its key and undo 1ms
 ✓ packages/application/src/edit-session.test.ts > every copy follows its main, however many mains one step changes 109ms
 ✓ packages/model/src/components.test.ts > making a component > a board becomes the main itself: the component's id, root and main marks 5ms
 ✓ packages/model/src/components.test.ts > making a component > loose shapes go into a new board that is the main; they scale with it 2ms
 ✓ packages/model/src/components.test.ts > making a component > nothing inside a copy becomes a component 1ms
 ✓ packages/model/src/components.test.ts > making a component > names split on slashes into a path and a name 0ms
 ✓ packages/model/src/components.test.ts > a copy > is the main cloned at a place, each shape naming the main's shape it follows 1ms
 ✓ packages/model/src/components.test.ts > a copy > inside another component it is nested, not a top instance 1ms
 ✓ packages/model/src/components.test.ts > the main's changes reach the copies > a property changed in the main is set in the copy 2ms
 ✓ packages/model/src/components.test.ts > the main's changes reach the copies > geometry comes over moved by the heads' offset; the copy's own place stays 1ms
 ✓ packages/model/src/components.test.ts > the main's changes reach the copies > a child added to the main appears in the copy, in the main's order 2ms
 ✓ packages/model/src/components.test.ts > the main's changes reach the copies > a child removed from the main goes from the copy; a reorder is followed 2ms
 ✓ packages/model/src/components.test.ts > overrides > a change in a copy marks its group; the main no longer sets that group there 1ms
 ✓ packages/model/src/components.test.ts > overrides > every mark one step makes on a shape stays (the last one used to overwrite the rest) 1ms
 ✓ packages/model/src/components.test.ts > overrides > moving a top instance is not an override; moving a shape inside it is; under a pixel is nothing 1ms
 ✓ packages/model/src/components.test.ts > overrides > a copy moved as a whole (its head and shapes by the same distance) is not an override 1ms
 ✓ packages/model/src/components.test.ts > overrides > a child added to or removed from a copy marks shapes-group; then the main's children are not followed there 1ms
 ✓ packages/model/src/components.test.ts > overrides > reset puts a copy back to its main: overrides gone, children as in the main 1ms
 ✓ packages/model/src/components.test.ts > overrides > a text's letters changed in a copy keep their letters when the main's style changes 2ms
 ✓ packages/model/src/components.test.ts > overrides > and the other way: a restyled copy takes the main's new letters 1ms
 ✓ packages/model/src/components.test.ts > overrides > textDiff and mergedText by themselves 0ms
 ✓ packages/model/src/components.test.ts > nesting > a change to the inner main reaches the outer copy through the outer main 1ms
 ✓ packages/model/src/components.test.ts > nesting > detaching the outer copy keeps the inner instance, promoted and following Button's main directly 1ms
 ✓ packages/model/src/components.test.ts > detaching, duplicating, restoring > a detached copy is plain shapes 1ms
 ✓ packages/model/src/components.test.ts > detaching, duplicating, restoring > a duplicated main is a copy of it; a duplicated copy is another copy of the same main 2ms
 ✓ packages/model/src/components.test.ts > detaching, duplicating, restoring > a move re-roots: a copy's inner shape taken out is detached, a top instance moved into an instance is nested 1ms
 ✓ packages/model/src/components.test.ts > detaching, duplicating, restoring > with the main gone a copy stands in for it, and the other copies follow that one 1ms
 ✓ packages/model/src/components.test.ts > detaching, duplicating, restoring > a Penpot file's component marks come through the importer 2ms
 ✓ packages/model/src/components.test.ts > detaching, duplicating, restoring > the document's text names mains and instances 1ms
 ✓ packages/model/src/components.test.ts > swap > a top copy swapped takes the other component, in the old one's place and slot, with its layout item 1ms
 ✓ packages/model/src/components.test.ts > swap > a nested copy swapped keeps a swap slot: the sync leaves it in the main's child's place, a reset undoes the swap 2ms
 ✓ packages/model/src/components.test.ts > swap > detaching the outer copy frees a swapped nested instance of its slot but keeps it an instance 2ms
 ✓ packages/model/src/components.test.ts > swap > nothing swaps into itself or onto a main 1ms
 ✓ packages/model/src/components.test.ts > update main > a copy's overrides go to the main and from there to the other copies; the marks clear 1ms
 ✓ packages/model/src/components.test.ts > update main > a child the copy added becomes the main's and follows it; one it removed goes from the main 1ms
 ✓ packages/model/src/components.test.ts > update main > an instance the copy added, changed in the copy, keeps its links and its change in the main 3ms
 ✓ packages/model/src/components.test.ts > update main > the copy's order becomes the main's 1ms
 ✓ packages/model/src/components.test.ts > components from another file (a shared library) > with the library's main gone a copy stands in for it here, the others following; not while it is there or unlinked 1ms
 ✓ packages/model/src/components.test.ts > components from another file (a shared library) > a copy made from the library names the library; its main is found through it 0ms
 ✓ packages/model/src/components.test.ts > components from another file (a shared library) > the library's change reaches the copy when synced with the library as the source; overrides hold 1ms
 ✓ packages/model/src/components.test.ts > components from another file (a shared library) > reset against the library's main through the lookup 0ms
 ✓ packages/model/src/components.test.ts > components from another file (a shared library) > a swap to a library component names the library; nodes pasted from another file follow it 1ms
 ✓ packages/model/src/components.test.ts > a library copy's changes go to its main in the library's document; the copy stops being changed 0ms
 ✓ packages/model/src/variants.test.ts > a variant set > made of one main: a container around it, two variants with Property 1 = Value 1 / Value 2, named after the set 8ms
 ✓ packages/model/src/variants.test.ts > a variant set > made of several mains: values from their names after the set's name 1ms
 ✓ packages/model/src/variants.test.ts > a variant set > a copy of a variant carries no variant marks; the sync never sets them 2ms
 ✓ packages/model/src/variants.test.ts > a variant set > a copy of a variant remembers its set and values; its main gone, Restore puts it back in the set below the others 4ms
 ✓ packages/model/src/variants.test.ts > a variant set > Restore of a variant's copy whose set is gone makes a plain main where it is 2ms
 ✓ packages/model/src/variants.test.ts > switching a copy between variants > picks the main whose values match and swaps the copy to it in place 2ms
 ✓ packages/model/src/variants.test.ts > switching a copy between variants > keeps the copy's overrides by the layers' names, geometry aside 2ms
 ✓ packages/model/src/variants.test.ts > the set's properties > a value set, a property renamed across the set, added with values, removed 2ms
 ✓ packages/model/src/variants.test.ts > the set's properties > a variant added is a duplicate below with a fresh value; the container grows 2ms
 ✓ packages/model/src/variants.test.ts > the set's properties > unmade, the mains are plain components named after their values 9ms
 ✓ packages/model/src/variants.test.ts > the set's properties > the importer brings a Penpot set over, with the values from the components map 3ms
 ✓ packages/model/src/variants.test.ts > variant problems and the properties' order > a typed name is read only when every part is Prop=Value; duplicates and kept bad names are found; a property moves in every main 1ms
 ✓ packages/model/src/variants.test.ts > two people on one set at once (audit 2026-10-29 #8) > RECORDS-AC3 properties reordered by one while the other adds a variant: a rename by place renames the same property everywhere 5ms
 ✓ packages/model/src/structure.test.ts > groups > a group takes the slot above the topmost member, the box around them, and the members in order 5ms
 ✓ packages/model/src/structure.test.ts > groups > ungrouping puts the children back in the group's slot and removes it 2ms
 ✓ packages/model/src/structure.test.ts > groups > a board can be opened too, and a layout's item settings leave its children 2ms
 ✓ packages/model/src/structure.test.ts > groups > one undo step takes a group apart and brings it back 1ms
 ✓ packages/model/src/structure.test.ts > groups > a group's box follows its children; one left empty goes, and its parent group refits 1ms
 ✓ packages/model/src/structure.test.ts > duplicates and order > a duplicate sits right above its original with the same name; boards go 50 px to the right 1ms
 ✓ packages/model/src/structure.test.ts > duplicates and order > forward, backward, front and back keep the chosen ones' order 1ms
 ✓ packages/model/src/structure.test.ts > duplicates and order > relocating puts nodes at a position of a parent's list without them, in their order; never into themselves 1ms
 ✓ packages/model/src/structure.test.ts > duplicates and order > z order runs bottom to top, parents before children 1ms
 ✓ packages/model/src/structure.test.ts > the clipboard > the payload carries the subtrees parents first, and pastes as new ids in place 1ms
 ✓ packages/model/src/structure.test.ts > the clipboard > with nothing selected the corner lands at the pointer, in the board under it 0ms
 ✓ packages/model/src/structure.test.ts > the clipboard > with a shape selected the content goes above it: at the pointer, or onto it 0ms
 ✓ packages/model/src/structure.test.ts > the clipboard > with a board selected the content goes inside: centred from the page, in place from another board 0ms
 ✓ packages/model/src/structure.test.ts > the clipboard > a board pasted onto itself, or one of its size, goes next to it 0ms
 ✓ packages/model/src/structure.test.ts > a turned group's own frame > the box around points in a turned frame is the box they were turned from 0ms
 ✓ packages/model/src/structure.test.ts > a turned group's own frame > turned with its children, a group keeps the turn; a child moved later refits it in its own frame 1ms
 ✓ packages/model/src/structure.test.ts > a turned group's own frame > a masked group takes its mask's frame, turn and all 1ms
 ✓ packages/model/src/structure.test.ts > a turned group's own frame > flipped, a turned group's frame turns the other way and still fits its mirrored children 1ms
 ✓ packages/model/src/structure.test.ts > put where there is no layout, a shape loses its layout-item settings but a layout board's own hug; a board put in a board leaves the view mode (Penpot's relocate) 0ms
 ✓ packages/model/src/structure.test.ts > nothing goes into a component's copy and nothing in one moves out (Penpot's has-any-copy-parent?) 0ms
 ✓ packages/model/src/structure.test.ts > FREE-SPOT a new box lands where wanted when that is free, else beside what it would cover, in line with it 0ms
 ✓ packages/model/src/structure.test.ts > ARRANGE layers go into rows in the order given, each with everything inside it (a path's points too) 2ms
stdout | packages/app/src/workspace/canvas-audit-components.test.ts > AUDIT-23: nested component propagation depends on batch operation order
[{"reverse":false,"nested":[{"name":"Leaf","fill":{"kind":"solid","color":"#0000ff"},"shapeRef":"leaf"}],"copy":[{"name":"Leaf","fill":{"kind":"solid","color":"#ff0000"},"shapeRef":"a0cd82e1-26c2-4203-bfeb-a74594f4bcf4"}],"undoCopy":[{"name":"Leaf","fill":{"kind":"solid","color":"#ff0000"},"shapeRef":"a0cd82e1-26c2-4203-bfeb-a74594f4bcf4"}],"redoCopy":[{"name":"Leaf","fill":{"kind":"solid","color":"#ff0000"},"shapeRef":"a0cd82e1-26c2-4203-bfeb-a74594f4bcf4"}]},{"reverse":true,"nested":[{"name":"Leaf","fill":{"kind":"solid","color":"#0000ff"},"shapeRef":"leaf"}],"copy":[{"name":"Leaf","fill":{"kind":"solid","color":"#0000ff"},"shapeRef":"a34dbb9f-c9e1-4acd-977c-acd98fe8e7f9"}],"undoCopy":[{"name":"Leaf","fill":{"kind":"solid","color":"#ff0000"},"shapeRef":"a34dbb9f-c9e1-4acd-977c-acd98fe8e7f9"}],"redoCopy":[{"name":"Leaf","fill":{"kind":"solid","color":"#0000ff"},"shapeRef":"a34dbb9f-c9e1-4acd-977c-acd98fe8e7f9"}]}]

 ✓ packages/app/src/workspace/canvas-audit-components.test.ts > AUDIT-23: nested component propagation depends on batch operation order 13ms
 ✓ architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC2 APP-AC3 Editor: group refit, empty batch, merged gesture and tag 10ms
 ✓ architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC2 APP-AC3 Editor: grid leaving/entering, delete and boolean queues 5ms
 ✓ architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC2 APP-AC3 Editor: component sync, user override and internal write 3ms
 ✓ architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC2 APP-AC3 Editor: variables and styles reuse existing stores after mode/reparent 2ms
 ✓ architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC2 APP-AC3 application: group refit, empty batch, merged gesture and tag 2ms
 ✓ architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC2 APP-AC3 application: grid leaving/entering, delete and boolean queues 2ms
 ✓ architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC2 APP-AC3 application: component sync, user override and internal write 2ms
 ✓ architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC2 APP-AC3 application: variables and styles reuse existing stores after mode/reparent 1ms
 ✓ architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC1 real graph, manifest and fresh headless process exclude app/canvas 1173ms
 ✓ architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC1 runtime/type directions and private-entry bypasses are rejected 1ms

 Test Files  6 passed (6)
      Tests  95 passed (95)
   Start at  14:26:30
   Duration  2.23s (tests 47%, transform 28%, import 24%)
```

## Initial architecture test failure

```text

 RUN  v5.0.3 /private/tmp/module-build-canvas-audit2-2026-11-05

 ✓ packages/application/src/edit-session.test.ts > APP-AC4 tag cancellation includes derived changes and empty apply preserves the key 7ms
 ✓ packages/application/src/edit-session.test.ts > APP-AC4 deferred queues coalesce to latest key and drained maps are not reused 2ms
 ✓ packages/application/src/edit-session.test.ts > APP-AC4 existing variable/style stores stay live after session construction 4ms
 ✓ packages/application/src/edit-session.test.ts > APP-AC4 BATCH-AC5 invalid first batch is rejected without live changes or a new step key 1ms
 ✓ packages/application/src/edit-session.test.ts > BATCH-AC5 rejection preserves the previous key, pending queues and redo 6ms
 ✓ packages/application/src/edit-session.test.ts > BATCH-AC5 a rejected derived batch leaves earlier phases explicitly committed and undoable 1ms
 ✓ packages/application/src/edit-session.test.ts > BATCH-AC5 observer failure reports a committed operation phase and keeps its key and undo 1ms
 ✓ packages/application/src/edit-session.test.ts > every copy follows its main, however many mains one step changes 113ms
 ✓ packages/model/src/components.test.ts > making a component > a board becomes the main itself: the component's id, root and main marks 5ms
 ✓ packages/model/src/components.test.ts > making a component > loose shapes go into a new board that is the main; they scale with it 2ms
 ✓ packages/model/src/components.test.ts > making a component > nothing inside a copy becomes a component 1ms
 ✓ packages/model/src/components.test.ts > making a component > names split on slashes into a path and a name 0ms
 ✓ packages/model/src/components.test.ts > a copy > is the main cloned at a place, each shape naming the main's shape it follows 1ms
 ✓ packages/model/src/components.test.ts > a copy > inside another component it is nested, not a top instance 1ms
 ✓ packages/model/src/components.test.ts > the main's changes reach the copies > a property changed in the main is set in the copy 2ms
 ✓ packages/model/src/components.test.ts > the main's changes reach the copies > geometry comes over moved by the heads' offset; the copy's own place stays 1ms
 ✓ packages/model/src/components.test.ts > the main's changes reach the copies > a child added to the main appears in the copy, in the main's order 1ms
 ✓ packages/model/src/components.test.ts > the main's changes reach the copies > a child removed from the main goes from the copy; a reorder is followed 1ms
 ✓ packages/model/src/components.test.ts > overrides > a change in a copy marks its group; the main no longer sets that group there 1ms
 ✓ packages/model/src/components.test.ts > overrides > every mark one step makes on a shape stays (the last one used to overwrite the rest) 2ms
 ✓ packages/model/src/components.test.ts > overrides > moving a top instance is not an override; moving a shape inside it is; under a pixel is nothing 1ms
 ✓ packages/model/src/components.test.ts > overrides > a copy moved as a whole (its head and shapes by the same distance) is not an override 1ms
 ✓ packages/model/src/components.test.ts > overrides > a child added to or removed from a copy marks shapes-group; then the main's children are not followed there 1ms
 ✓ packages/model/src/components.test.ts > overrides > reset puts a copy back to its main: overrides gone, children as in the main 1ms
 ✓ packages/model/src/components.test.ts > overrides > a text's letters changed in a copy keep their letters when the main's style changes 1ms
 ✓ packages/model/src/components.test.ts > overrides > and the other way: a restyled copy takes the main's new letters 1ms
 ✓ packages/model/src/components.test.ts > overrides > textDiff and mergedText by themselves 0ms
 ✓ packages/model/src/components.test.ts > nesting > a change to the inner main reaches the outer copy through the outer main 1ms
 ✓ packages/model/src/components.test.ts > nesting > detaching the outer copy keeps the inner instance, promoted and following Button's main directly 1ms
 ✓ packages/model/src/components.test.ts > detaching, duplicating, restoring > a detached copy is plain shapes 0ms
 ✓ packages/model/src/components.test.ts > detaching, duplicating, restoring > a duplicated main is a copy of it; a duplicated copy is another copy of the same main 1ms
 ✓ packages/model/src/components.test.ts > detaching, duplicating, restoring > a move re-roots: a copy's inner shape taken out is detached, a top instance moved into an instance is nested 1ms
 ✓ packages/model/src/components.test.ts > detaching, duplicating, restoring > with the main gone a copy stands in for it, and the other copies follow that one 1ms
 ✓ packages/model/src/components.test.ts > detaching, duplicating, restoring > a Penpot file's component marks come through the importer 2ms
 ✓ packages/model/src/components.test.ts > detaching, duplicating, restoring > the document's text names mains and instances 1ms
 ✓ packages/model/src/components.test.ts > swap > a top copy swapped takes the other component, in the old one's place and slot, with its layout item 1ms
 ✓ packages/model/src/components.test.ts > swap > a nested copy swapped keeps a swap slot: the sync leaves it in the main's child's place, a reset undoes the swap 2ms
 ✓ packages/model/src/components.test.ts > swap > detaching the outer copy frees a swapped nested instance of its slot but keeps it an instance 1ms
 ✓ packages/model/src/components.test.ts > swap > nothing swaps into itself or onto a main 1ms
 ✓ packages/model/src/components.test.ts > update main > a copy's overrides go to the main and from there to the other copies; the marks clear 1ms
 ✓ packages/model/src/components.test.ts > update main > a child the copy added becomes the main's and follows it; one it removed goes from the main 1ms
 ✓ packages/model/src/components.test.ts > update main > an instance the copy added, changed in the copy, keeps its links and its change in the main 1ms
 ✓ packages/model/src/components.test.ts > update main > the copy's order becomes the main's 1ms
 ✓ packages/model/src/components.test.ts > components from another file (a shared library) > with the library's main gone a copy stands in for it here, the others following; not while it is there or unlinked 1ms
 ✓ packages/model/src/components.test.ts > components from another file (a shared library) > a copy made from the library names the library; its main is found through it 0ms
 ✓ packages/model/src/components.test.ts > components from another file (a shared library) > the library's change reaches the copy when synced with the library as the source; overrides hold 1ms
 ✓ packages/model/src/components.test.ts > components from another file (a shared library) > reset against the library's main through the lookup 0ms
 ✓ packages/model/src/components.test.ts > components from another file (a shared library) > a swap to a library component names the library; nodes pasted from another file follow it 1ms
 ✓ packages/model/src/components.test.ts > a library copy's changes go to its main in the library's document; the copy stops being changed 0ms
 ✓ packages/model/src/variants.test.ts > a variant set > made of one main: a container around it, two variants with Property 1 = Value 1 / Value 2, named after the set 7ms
 ✓ packages/model/src/variants.test.ts > a variant set > made of several mains: values from their names after the set's name 1ms
 ✓ packages/model/src/variants.test.ts > a variant set > a copy of a variant carries no variant marks; the sync never sets them 2ms
 ✓ packages/model/src/variants.test.ts > a variant set > a copy of a variant remembers its set and values; its main gone, Restore puts it back in the set below the others 2ms
 ✓ packages/model/src/variants.test.ts > a variant set > Restore of a variant's copy whose set is gone makes a plain main where it is 1ms
 ✓ packages/model/src/variants.test.ts > switching a copy between variants > picks the main whose values match and swaps the copy to it in place 1ms
 ✓ packages/model/src/variants.test.ts > switching a copy between variants > keeps the copy's overrides by the layers' names, geometry aside 2ms
 ✓ packages/model/src/variants.test.ts > the set's properties > a value set, a property renamed across the set, added with values, removed 1ms
 ✓ packages/model/src/variants.test.ts > the set's properties > a variant added is a duplicate below with a fresh value; the container grows 2ms
 ✓ packages/model/src/variants.test.ts > the set's properties > unmade, the mains are plain components named after their values 8ms
 ✓ packages/model/src/variants.test.ts > the set's properties > the importer brings a Penpot set over, with the values from the components map 3ms
 ✓ packages/model/src/variants.test.ts > variant problems and the properties' order > a typed name is read only when every part is Prop=Value; duplicates and kept bad names are found; a property moves in every main 1ms
 ✓ packages/model/src/variants.test.ts > two people on one set at once (audit 2026-10-29 #8) > RECORDS-AC3 properties reordered by one while the other adds a variant: a rename by place renames the same property everywhere 4ms
 ✓ packages/model/src/structure.test.ts > groups > a group takes the slot above the topmost member, the box around them, and the members in order 5ms
 ✓ packages/model/src/structure.test.ts > groups > ungrouping puts the children back in the group's slot and removes it 2ms
 ✓ packages/model/src/structure.test.ts > groups > a board can be opened too, and a layout's item settings leave its children 2ms
 ✓ packages/model/src/structure.test.ts > groups > one undo step takes a group apart and brings it back 1ms
 ✓ packages/model/src/structure.test.ts > groups > a group's box follows its children; one left empty goes, and its parent group refits 1ms
 ✓ packages/model/src/structure.test.ts > duplicates and order > a duplicate sits right above its original with the same name; boards go 50 px to the right 1ms
 ✓ packages/model/src/structure.test.ts > duplicates and order > forward, backward, front and back keep the chosen ones' order 1ms
 ✓ packages/model/src/structure.test.ts > duplicates and order > relocating puts nodes at a position of a parent's list without them, in their order; never into themselves 1ms
 ✓ packages/model/src/structure.test.ts > duplicates and order > z order runs bottom to top, parents before children 1ms
 ✓ packages/model/src/structure.test.ts > the clipboard > the payload carries the subtrees parents first, and pastes as new ids in place 1ms
 ✓ packages/model/src/structure.test.ts > the clipboard > with nothing selected the corner lands at the pointer, in the board under it 0ms
 ✓ packages/model/src/structure.test.ts > the clipboard > with a shape selected the content goes above it: at the pointer, or onto it 0ms
 ✓ packages/model/src/structure.test.ts > the clipboard > with a board selected the content goes inside: centred from the page, in place from another board 0ms
 ✓ packages/model/src/structure.test.ts > the clipboard > a board pasted onto itself, or one of its size, goes next to it 0ms
 ✓ packages/model/src/structure.test.ts > a turned group's own frame > the box around points in a turned frame is the box they were turned from 0ms
 ✓ packages/model/src/structure.test.ts > a turned group's own frame > turned with its children, a group keeps the turn; a child moved later refits it in its own frame 1ms
 ✓ packages/model/src/structure.test.ts > a turned group's own frame > a masked group takes its mask's frame, turn and all 1ms
 ✓ packages/model/src/structure.test.ts > a turned group's own frame > flipped, a turned group's frame turns the other way and still fits its mirrored children 1ms
 ✓ packages/model/src/structure.test.ts > put where there is no layout, a shape loses its layout-item settings but a layout board's own hug; a board put in a board leaves the view mode (Penpot's relocate) 1ms
 ✓ packages/model/src/structure.test.ts > nothing goes into a component's copy and nothing in one moves out (Penpot's has-any-copy-parent?) 1ms
 ✓ packages/model/src/structure.test.ts > FREE-SPOT a new box lands where wanted when that is free, else beside what it would cover, in line with it 1ms
 ✓ packages/model/src/structure.test.ts > ARRANGE layers go into rows in the order given, each with everything inside it (a path's points too) 4ms
stdout | packages/app/src/workspace/canvas-audit-components.test.ts > AUDIT-23: nested component propagation depends on batch operation order
[{"reverse":false,"nested":[{"name":"Leaf","fill":{"kind":"solid","color":"#0000ff"},"shapeRef":"leaf"}],"copy":[{"name":"Leaf","fill":{"kind":"solid","color":"#ff0000"},"shapeRef":"c0277be5-d9bd-4c3e-a6b3-ee961ca0169b"}]},{"reverse":true,"nested":[{"name":"Leaf","fill":{"kind":"solid","color":"#0000ff"},"shapeRef":"leaf"}],"copy":[{"name":"Leaf","fill":{"kind":"solid","color":"#0000ff"},"shapeRef":"e3f22e57-4af2-42a6-8f7d-014bd1de8307"}]}]

 ✓ packages/app/src/workspace/canvas-audit-components.test.ts > AUDIT-23: nested component propagation depends on batch operation order 12ms
 ✓ architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC2 APP-AC3 Editor: group refit, empty batch, merged gesture and tag 10ms
 ✓ architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC2 APP-AC3 Editor: grid leaving/entering, delete and boolean queues 5ms
 ✓ architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC2 APP-AC3 Editor: component sync, user override and internal write 3ms
 ✓ architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC2 APP-AC3 Editor: variables and styles reuse existing stores after mode/reparent 2ms
 ✓ architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC2 APP-AC3 application: group refit, empty batch, merged gesture and tag 1ms
 ✓ architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC2 APP-AC3 application: grid leaving/entering, delete and boolean queues 2ms
 ✓ architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC2 APP-AC3 application: component sync, user override and internal write 2ms
 ✓ architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC2 APP-AC3 application: variables and styles reuse existing stores after mode/reparent 1ms
 × architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC1 real graph, manifest and fresh headless process exclude app/canvas 960ms
   → expected [ …(2) ] to include 'packages/model/src/document.ts'
 ✓ architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC1 runtime/type directions and private-entry bypasses are rejected 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  architecture/application-edits.test.ts > MB-APPLICATION-001 > APP-AC1 real graph, manifest and fresh headless process exclude app/canvas
AssertionError: expected [ …(2) ] to include 'packages/model/src/document.ts'
 ❯ architecture/application-edits.test.ts:60:19
     58|   test("APP-AC1 real graph, manifest and fresh headless process exclud…
     59|     const { files, edges } = await extractGraph(["packages/application…
     60|     expect(files).toContain("packages/model/src/document.ts");
       |                   ^
     61|     expect(files.filter(file => /^packages\/(app|canvas)\//.test(file)…
     62|     expect(edges.filter(edge => edge.unresolved)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 5 passed (6)
      Tests  1 failed | 94 passed (95)
   Start at  14:24:41
   Duration  2.04s (tests 40%, transform 34%, import 25%)
```

## Architecture check with local workspace links

```text
Architecture OK: 379 modules, 1602 local edges, 0 exact exceptions, 45 feature(s).
```

## Probe source: packages/app/audit-canvas.html

```html
<!doctype html><html><body style="margin:0"><div id="root"></div><script type="module" src="/audit-canvas.tsx"></script></body></html>
```

## Probe source: packages/app/audit-canvas.tsx

```typescript
import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router';
import {Document,History,ROOT,defaultText,applyTextStyle} from '@module-build/model';
import {Canvas} from './src/workspace/Canvas';
import {pathBox} from '@module-build/canvas';
import {Editor} from './src/workspace/editor';
import './src/styles.css';
const d=new Document(), page=crypto.randomUUID(),page2=crypto.randomUUID();
d.apply([page,page2].map((id,i)=>({op:'create',id,parent:ROOT,node:{type:'page',name:`Page ${i}`}})));
const editor=new Editor(d,new History(d,'audit'));
function App(){
 const [pid,setPage]=useState(page),[selection,setSelection]=useState<string[]>([]),[view,setView]=useState({x:0,y:0,zoom:1});
 Object.assign(window,{audit:{pathBox,defaultText,applyTextStyle,d,editor,page,page2,pid,selection,setSelection,setPage,setView}});
 return <div className="workspace" style={{position:'relative',width:1000,height:700}}><Canvas document={d} pageId={pid} selection={selection} onSelect={setSelection} view={view} onView={setView} editor={editor} tool="move" boardNames={false} guides={false} pixelGrid={false} insets={{top:0,bottom:0,left:0,right:0}} /></div>;
}
createRoot(document.getElementById('root')!).render(<BrowserRouter><App/></BrowserRouter>);
```

## Probe source: packages/app/src/workspace/canvas-audit-components.test.ts

```typescript
import {expect,test} from 'vitest';
import {Document,History,ROOT,subtreeNodes} from '@module-build/model';
import {Editor} from './editor.ts';

function fixture(){
 const d=new Document();
 d.apply([{op:'create',id:'p',parent:ROOT,node:{type:'page'}},{op:'create',id:'a',parent:'p',node:{type:'frame',x:0,y:0,width:100,height:100,name:'A'}},{op:'create',id:'leaf',parent:'a',node:{type:'rect',name:'Leaf',x:10,y:10,width:20,height:20,fills:[{kind:'solid',color:'#ff0000'}]}},{op:'create',id:'b',parent:'p',node:{type:'frame',name:'B',x:200,y:0,width:100,height:100}}]);
 const e=new Editor(d,new History(d));
 e.createComponent(['a']);
 const nested=e.instantiate(d.get('a')!.componentId!,{parent:'b',x:200,y:0})!;
 e.createComponent(['b']);
 const copy=e.instantiate(d.get('b')!.componentId!,{parent:'p',x:400,y:0})!;
 return {d,e,nested,copy};
}

test('AUDIT-23: nested component propagation depends on batch operation order',()=>{
 const outputs=[];
 for(const reverse of [false,true]){
  const {d,e,nested,copy}=fixture();
  try{
   const ops=[{op:'update' as const,id:'b',node:{name:'B updated'}},{op:'update' as const,id:'leaf',node:{fills:[{kind:'solid' as const,color:'#0000ff'}]}}];
   e.apply(reverse?ops.reverse():ops);
   const leaves=(id:string)=>subtreeNodes(d,[id]).filter(n=>n.type==='rect').map(n=>({name:n.name,fill:n.fills?.[0],shapeRef:n.shapeRef}));
   const result={reverse,nested:leaves(nested),copy:leaves(copy),undoCopy:[] as ReturnType<typeof leaves>,redoCopy:[] as ReturnType<typeof leaves>};
   expect(e.undo()).toBe(true);result.undoCopy=leaves(copy);
   expect(e.redo()).toBe(true);result.redoCopy=leaves(copy);
   outputs.push(result);
  }finally{d.doc.destroy();}
 }
 console.log(JSON.stringify(outputs));
 expect(outputs[0]!.nested[0]!.fill).toMatchObject({color:'#0000ff'});
 expect(outputs[0]!.copy[0]!.fill).toMatchObject({color:'#ff0000'});
 expect(outputs[1]!.nested[0]!.fill).toMatchObject({color:'#0000ff'});
 expect(outputs[1]!.copy[0]!.fill).toMatchObject({color:'#0000ff'});
 expect(outputs[0]!.undoCopy[0]!.fill).toMatchObject({color:'#ff0000'});
 expect(outputs[0]!.redoCopy[0]!.fill).toMatchObject({color:'#ff0000'});
 expect(outputs[1]!.redoCopy[0]!.fill).toMatchObject({color:'#0000ff'});
});
```

## Probe source: packages/e2e/canvas-audit-components.mjs

```javascript
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(new URL('../app/package.json',import.meta.url));
const {default:react}=await import(require.resolve('@vitejs/plugin-react'));
const {createServer}=await import(require.resolve('vite'));
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const vite=await createServer({configFile:false,envFile:false,root:new URL('../app',import.meta.url).pathname,plugins:[react()],cacheDir:'/tmp/module-canvas3-vite-cache',server:{host:'127.0.0.1',port:0}});
let browser;
const results=[],errors=[];
try{
 await vite.listen();browser=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await browser.newPage({viewport:{width:1000,height:700}});
 p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/api/**',r=>r.fulfill({json:[]}));
 await p.goto(`http://127.0.0.1:${vite.httpServer.address().port}/audit-canvas.html`);
 await p.waitForFunction(()=>window.__mb?.renderer && window.__mb?.pending===0,null,{timeout:60000});
 const flush=()=>p.evaluate(async()=>{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));await window.__mb.render();});
 const reset=async()=>{await p.evaluate(()=>{const a=window.audit;a.setSelection([]);for(const id of a.d.childrenOf(a.page))a.editor.remove([id]);});await flush();};
 const rect=async(props={},parent)=>p.evaluate(({props,parent})=>{const a=window.audit,id=crypto.randomUUID();a.editor.apply([{op:'create',id,parent:parent??a.page,node:{type:'rect',name:'Audit',x:100,y:100,width:100,height:100,fills:[{kind:'solid',color:'#ff0000',opacity:1}],...props}}]);return id;},{props,parent});

 // AUDIT-20 : derived nested bool geometry consumes a stale child path.
 const leaf=await rect();await flush();
 const inner=await p.evaluate(id=>window.audit.editor.bool([id],'union'),leaf);await flush();
 const outer=await p.evaluate(id=>window.audit.editor.bool([id],'union'),inner);await flush();
 const boolState=()=>p.evaluate(({leaf,inner,outer})=>{const a=window.audit;return {leafX:a.d.get(leaf).x,innerPath:a.d.get(inner).pathData,outerPath:a.d.get(outer).pathData,innerBox:a.pathBox(a.d.get(inner).pathData??''),outerBox:a.pathBox(a.d.get(outer).pathData??''),nativeOuterBox:a.pathBox(window.__mb.renderer.shapeToPath(outer)),freshOuterBox:a.pathBox(window.__mb.renderer.calculateBool([inner],'union'))};},{leaf,inner,outer});
 const boolBefore=await boolState();
 await p.evaluate(id=>window.audit.editor.moveBy([id],100,0),leaf);await flush();await flush();
 const boolAfter=await boolState();
 results.push({id:'AUDIT-20',before:boolBefore,after:boolAfter});
 assert.equal(boolBefore.outerBox.x,100);assert.equal(boolAfter.innerBox.x,200);assert.equal(boolAfter.outerBox.x,100);assert.equal(boolAfter.nativeOuterBox.x,100);assert.equal(boolAfter.freshOuterBox.x,200);
 await reset();
 // AUDIT-21 : painted outside stroke is rejected by the shape bounding prefilter.
 const stroke=await rect({type:'path',x:100,y:100,width:100,height:100,pathData:'M100 100L200 100L200 200L100 200Z',fills:[],strokes:[{fill:{kind:'solid',color:'#ff0000',opacity:1},width:40,align:'center',capStart:'none',capEnd:'none'}]});await flush();
 const pixel=async(x,y)=>p.evaluate(({x,y})=>{const source=document.querySelector('canvas.engine'),c=document.createElement('canvas');c.width=source.width;c.height=source.height;const ctx=c.getContext('2d');ctx.drawImage(source,0,0);const b=source.getBoundingClientRect();return [...ctx.getImageData(Math.floor((x-b.x)*source.width/b.width),Math.floor((y-b.y)*source.height/b.height),1,1).data];},{x,y});
 const strokePixel=await pixel(90,150);
 await p.mouse.click(90,150);await flush();
 results.push({id:'AUDIT-21',stroke,paintedPixel:strokePixel,selected:await p.evaluate(()=>window.audit.selection)});
 assert.deepEqual(strokePixel,[255,0,0,255]);assert.deepEqual(results.at(-1).selected,[]);
 await p.mouse.click(110,150);await flush();results.at(-1).insideSelected=await p.evaluate(()=>window.audit.selection);assert.ok(results.at(-1).insideSelected.includes(stroke));
 await reset();
 // AUDIT-22 : masked-out child participates in deep picking.
 const mask=await rect({x:100,y:100,width:50,height:50});
 const content=await rect({x:100,y:100,width:200,height:200});await flush();
 const masked=await p.evaluate(ids=>window.audit.editor.mask(ids),[mask,content]);await flush();
 const visiblePixel=await pixel(120,120),invisiblePixel=await pixel(220,220);
 await p.keyboard.down('Meta');await p.mouse.click(220,220);await p.keyboard.up('Meta');await flush();
 results.push({id:'AUDIT-22',masked,content,visiblePixel,invisiblePixel,selected:await p.evaluate(()=>window.audit.selection)});
 assert.deepEqual(visiblePixel,[255,0,0,255]);assert.notDeepEqual(invisiblePixel,visiblePixel);assert.ok(results.at(-1).selected.includes(content));assert.deepEqual(errors,[]);
 console.log(JSON.stringify({results,errors},null,2));
 await writeFile('/tmp/module-canvas3-browser.json',JSON.stringify({results,errors},null,2));
}finally{await browser?.close();await vite.close();}
```
