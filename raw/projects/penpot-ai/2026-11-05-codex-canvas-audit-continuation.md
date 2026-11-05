# Codex canvas audit: continuation and revalidation

Date: 2026-11-05. Author: Codex. Intended implementer: Claude Code.
User request: «зафіксуй аудит типу від кодекс щоб клод міг взяти його в роботу. і продовжуй аудит».

## Scope and provenance

Committed product snapshot: a04b24bdb0bd318e9a810f6573d6a4fc3573a443, isolated at
/tmp/module-build-canvas-audit2-2026-11-05. Original audit snapshot: d51d3a2.
This adds research and portable probes; no product implementation fixes, push, PR, deployment,
production requests or task dispatch to Claude were performed. Wiki handoff commit: 5caf665.

Runtime: explicit Node v22.22.3 at /Users/bogdanmatviiv/Library Application Support/Herd/config/nvm/versions/node/v22.22.3/bin/node
(the actual path contains `Application Support` as one directory). Chromium via installed Playwright,
SwiftShader, real React Canvas and pinned WASM, synthetic documents and intercepted /api requests.
The fixture does not load a user account or production document. Font race uses locally installed Arial.ttf;
the font is not redistributed in the probe archive. On non-macOS adapt that local font path.

Dependencies were linked from /Users/bogdanmatviiv/module.build-next-release to the isolated worktree.
The linked workspace packages model/schema/application/canvas were compared against a04b24b and had
no differences. At the final review release HEAD remained a04b24b, but another session had unrelated
uncommitted dashboard/file-pinning/server changes; these were not modified or included.
The app Canvas/editor/fixture are imported from the isolated checkout. Exact source hashes below.
Pinned native build 34b5f5e6ba1f, patch f1b2fd25254d, built 2026-11-05T03:29:58Z.

## Revalidation of original IDs

- AUDIT-01..06,12,13: all eight observation helper probes still pass, confirming their bad outcomes.
- AUDIT-07: pointercancel still leaves drag active; x=100 becomes 180 after subsequent move/up.
- AUDIT-09: deep selection under locked parent still permits child keyboard move x=120 to121.
- AUDIT-11: late drop still writes the previous page and selects its id on the new page.
- AUDIT-02-native: same renderer remains alive after page switch and retains the uploaded texture.
- AUDIT-08 and10: original simple clipping and triangle-empty-corner scenarios NOW PASS desired behavior.
  They changed since d51d3a2; d28f657 contains the corresponding picking/clipping work. This is not proof
  of every mask/transform/stroke case, and no claim about deployed code is made.
- AUDIT-14 remains a rejected hypothesis: clearing pathData clears native geometry.

Thus 11 original confirmed scenarios remain reproducible; two original scenarios have passing rechecks.
Four newly confirmed scenarios below bring the open reproduced set to15 and historical findings to17.
AUDIT-14 and19 are excluded from those counts.

## Newly confirmed findings and remediation criteria

### AUDIT-15 — P1 — active Canvas erases an off-page boolean path (browser)

Create a bool and child rectangle on page B, leave page A active; update the child x via the Editor.
The non-empty bool path becomes null in the Yjs document while the active page is still A.
Canvas.tsx:994-1000 drains the global takeBools queue, filters children through the current page's
shapeById, and passes an empty path to applyBoolPath when none are resident. Editor.ts:312-316 then
persists null. EditSession.ts:229-243 queues boolean ancestors across pages without a page scope.
This is a persistent document mutation, not only a missing preview. export.ts:414-420 skips path/bool
nodes with no pathData; the resulting SVG omission is source-derived, not separately browser-exported.

Fix: compute using a renderer/scene for the owning page, or keep a page-scoped pending job; never turn
nonresident children into a semantic empty boolean. Regression: edit B while A is shown, preserve/recompute
B's path correctly, then export B and exercise undo/redo and navigation. Include nested bools.

### AUDIT-16 — P2 — off-page layout request is consumed without applying layout (browser)

A column frame on B has two 20px children at y=100 and120. With A active, change B's rowGap from0 to40.
The stored gap becomes40 but children remain [100,120]; takeReflows().size is0 after Canvas flush.
Canvas.tsx:987-991 drains the global queue and then discards ids not in shapeById for the current page.
EditSession.ts:221-224 replaces the entire queue on read. Opening B can reflow its display later;
this test does not claim that later display remains broken. It proves stale stored geometry and loss
of the queued request before B is visited, relevant to immediate off-page consumers/export.

Fix: retain/route page-specific derived work; regression must consume/export B before visiting it,
then visit B and verify persisted positions, no duplicate history step, and no silent pending-job loss.

### AUDIT-17 — P2 — late font size measurement creates a third undo step (browser)

Normalize a Hello auto-width text at14px, clear undo; set custom font+60px but hold its HTTP response.
Move another rectangle x=500 to510. There are2 user edit steps. Release the font. Geometry completion
adds a third step. Undo once leaves fontSize60 and otherX510, but restores textWidth31.
Editor.ts:618-658 stores a merge key until measureTexts; Canvas.tsx:2718-2731 writes measured size;
History.ts:134-144 merges only with the current top. The unrelated move displaced the style step.
This violates the stated same-undo-step behavior and restores inconsistent text bounds.

Fix: define how asynchronous derived geometry belongs to its semantic edit without overwriting newer
user/collaborator work. Do not simply force old entries into a new history top. Regression: hold font,
interleave another edit, release, then undo/redo both user edits with correct text bounds and order;
also cover style undo before font arrival and a newer style on the same text.

### AUDIT-18 — P2 — queued text measurement survives restore invalidation (helper)

Set a text style, restore a changed saved version via restoreInto, explicitly call forgetHistory.
History has no Undo, but takeMeasure still returns the pre-restore textstyle key.
Editor.ts:642-650 owns measures separately; forgetHistory:1585-1594 clears history and EditSession pending
queues but not measures. Feature MB-RESTORE-002 explicitly says queued renderer work is dropped;
its existing test checks reflow/bools but not text measurement. This is still queued work, not the
feature's documented limitation about already-dequeued asynchronous callbacks.

Fix: invalidate all queued text/layout work by document restore generation and clear stale measures.
Regression: after a changed restore no pre-restore key can be consumed; new post-restore measure/undo
must still work. Helper proves stale queue retention; actual production overwrite by a late callback
was not demonstrated and must not be reported as confirmed data loss.

## Rejected continuation hypothesis

AUDIT-19: initial font completion allegedly reapplies old x after moving auto-width text during loading.
A valid custom-font fixture held the request, moved x100 to300, then released it. Both model and native
textDimensions.x stayed300; the recorded native setSelrect call used300. Hypothesis NOT confirmed.
Earlier fixture attempts failed to request the font because fontId was still ZERO; corrected fixture
uses applyTextStyle to produce valid fontId. A failed fixture is not counted as a product failure.

## Verification and reproducibility

Final runs use explicit Node22. 589 tests /62 files passed:580 existing targeted tests and9 observation
probes (8 old+1 new). The probes assert observed defects, so PASS does not mean defects are fixed.
Real browser continuation asserts3 new defects and1 rejected hypothesis; original browser recheck
asserts the old scenarios including now-correct08/10. Both browser runs have0 pageerrors.
Architecture check passes:379 modules,1437 local edges,0 exact exceptions,45 features.
No new full app build, fullstack/production suite, native rebuild, real-GPU/multi-browser, multi-client
Yjs contention or long memory soak was run. Earlier630 tests belong to d51d3a2, not this new snapshot.

Commands (Node22 on PATH; dependencies installed from the snapshot lockfile):

```sh
npm run restore:render-wasm
node node_modules/vitest/vitest.mjs run packages/app/src/workspace/canvas-audit-residency.test.ts packages/app/src/workspace/canvas-audit-assets.test.ts packages/app/src/workspace/canvas-audit-offpage.test.ts packages/app/src/workspace/canvas-audit-restore.test.ts packages/canvas/src/canvas-audit-loop.test.ts architecture/restore-undo.test.ts packages/model packages/application packages/schema packages/app/src/workspace/text-resize.test.ts packages/app/src/workspace/textKeys.test.ts --reporter=verbose
node packages/e2e/canvas-audit-recheck.mjs
node packages/e2e/canvas-audit-continuation.mjs
node scripts/architecture.ts check
```

Extract the9-file archive only into a disposable a04b24b checkout. Both browser runners start their own
loopback Vite and write diagnostics to /tmp; use the app-resolved Vite/plugin versions in the runners.
Before implementing fixes, turn bad-outcome assertions into desired regressions and show red-before,
green-after on the implementation branch. Revalidate again if HEAD has moved.

Archive: `raw/projects/penpot-ai/2026-11-05-codex-canvas-continuation-probes.tar.gz`

SHA-256: `b3bbbf2cdd1576b1a3934e83c3b59b2699bc7aac3dd8df1b230aab446c542c66`

## Native build metadata

```json
{ "penpot": "2.18.3", "id": "34b5f5e6ba1f", "patch": "f1b2fd25254d", "rust": "1.91.0", "emsdk": "4.0.6", "built": "2026-11-05T03:29:58Z" }
```

## Source hashes at a04b24b

```text
7b9fbead0b16f1509ae16e6e24c9cf2bb680fc6cfbc5e88328344fb1d53bc880  packages/app/src/workspace/Canvas.tsx
18091266b5c30134d413277f5c78bcd51d95b7997eb301b919f268cba702dea6  packages/app/src/workspace/editor.ts
47e4bfd454f90bc57b291efe80c9bb03d863cc8aa8c710adb8e163b98c963f64  packages/app/src/workspace/assets.ts
e41ffe173b3bab596ec25bfa61a01134b2ce71829d5a12838a4e8a17a64dd3ce  packages/app/src/workspace/export.ts
45aa8fd14a18eb485b7d0a428ca309f3ae8998dd9a88c6ffc04409dbbb8bbe6e  packages/application/src/edit-session.ts
44fad7a258a50c0a4597a77c4e25a1686fa74e124eb486d0359bc6a5446ada3c  packages/model/src/history.ts
b30624bcd133fc14fe4b01b6fd58b7d2c6185fb2de4059ec6fbfc73d05c819b1  packages/model/src/versions.ts
181377cb09fafcab0289f0640e6336350dad4764a90735d0414aeffd2969adb3  packages/canvas/src/driver.ts
329408217e9c1b0bef4112579ad3ee4211f698b73f6f726a33a36f967a9b737f  architecture/features/restore-undo.ts
```

## Original browser recheck

```json
{
  "results": [
    {
      "id": "AUDIT-07",
      "case": "pointercancel does not cancel drag",
      "originalX": 100,
      "actualX": 180
    },
    {
      "id": "AUDIT-08",
      "case": "clipped-out region selects invisible child",
      "selected": [],
      "child": "4e84b61e-ba56-4d15-9367-7ab8f359c7d6"
    },
    {
      "id": "AUDIT-09",
      "case": "deep-select enters locked ancestor then arrow moves child",
      "selected": [
        "b8d291fb-4039-47ae-b600-a5b9a314d66e"
      ],
      "child": "b8d291fb-4039-47ae-b600-a5b9a314d66e",
      "x": 121
    },
    {
      "id": "AUDIT-10",
      "case": "empty region of triangular path bounding box selects triangle",
      "selected": [],
      "triangle": "06fd75be-ca0b-40c3-af95-9371ebe11bb3"
    },
    {
      "id": "AUDIT-14",
      "case": "cleared path retains old native geometry",
      "before": "M100,100L200,100L100,200Z",
      "model": null,
      "renderer": ""
    },
    {
      "id": "AUDIT-11",
      "case": "drop finishes on old page after navigation",
      "active": "41cd1544-1491-4b2e-936d-232f53b3b8c9",
      "oldPage": "31511c03-d99a-475c-bba7-bfdf8ca709f5",
      "oldPageChildren": [
        "28a1ee8f-d0f3-4c7b-aaeb-aeb83808d275"
      ],
      "activeChildren": [],
      "selected": [
        "28a1ee8f-d0f3-4c7b-aaeb-aeb83808d275"
      ]
    },
    {
      "id": "AUDIT-02-native",
      "before": 266240,
      "after": 266240,
      "cached": true,
      "sameRenderer": true
    }
  ],
  "errors": []
}
```

## New browser findings and rejected hypothesis

```json
{
  "results": [
    {
      "id": "AUDIT-15",
      "before": "M100 100L200 100L200 200L100 200Z",
      "after": {
        "path": null,
        "childX": 110,
        "active": "1c35353c-1b98-4a44-8885-8da4a5240fbd",
        "page": "a42ea572-6890-4480-8fed-a00fd02689e0"
      }
    },
    {
      "id": "AUDIT-16",
      "gap": 40,
      "childYs": [
        100,
        120
      ],
      "pending": 0
    },
    {
      "id": "AUDIT-17",
      "beforeSteps": 2,
      "afterSteps": 3,
      "afterUndo": {
        "fontSize": 60,
        "textWidth": 31,
        "otherX": 510,
        "canRedo": true
      }
    },
    {
      "id": "AUDIT-19-REJECTED",
      "before": {
        "modelX": 300,
        "dimensions": {
          "width": 31,
          "height": 17,
          "maxWidth": 31,
          "x": 300,
          "y": 400
        }
      },
      "after": {
        "modelX": 300,
        "dimensions": {
          "width": 32,
          "height": 17,
          "maxWidth": 32,
          "x": 300,
          "y": 400
        },
        "selrectCalls": [
          {
            "id": "b5eaf145-d819-4b8f-8b75-edba30230b05",
            "args": [
              300,
              400,
              332,
              417
            ]
          }
        ]
      }
    }
  ],
  "errors": []
}
```

## Full targeted unit output

```text

 RUN  v5.0.3 /private/tmp/module-build-canvas-audit2-2026-11-05

 ✓ packages/model/src/text-read.test.ts > a page too big for one reading comes as deep as fits, its folded lines counting what they hold 213ms
 ✓ packages/model/src/penpot-export.test.ts > a file exported as Penpot's .penpot reads back through our importer the same 15ms
 ✓ packages/model/src/penpot-export.test.ts > Penpot's form of the entries: the root frame, camelCase keys, matrices, the version and migrations 2ms
 ✓ packages/model/src/penpot-export.test.ts > an svg-raw shape's markup back to Penpot's element tree 0ms
 ✓ packages/model/src/penpot-export.test.ts > a grid's cells go to Penpot and back with their ids, placement and area names; every place has its cell 2ms
 ✓ packages/model/src/penpot-export.test.ts > our own pages, variables, bindings, background blur, guides and other plugins' data come back from a .penpot 5ms
 ✓ packages/model/src/penpot-export.test.ts > the old module's plugin data reads the same keyed as the live API gives it (aichat) or as a .penpot does (shared/aichat) 1ms
 ✓ packages/model/src/penpot-export.test.ts > hidden strokes and a dashed stroke's dash and gap come back from a .penpot 2ms
 ✓ packages/model/src/penpot-export.test.ts > variables go out as Penpot's tokens too (tokens.json, applied tokens, the old module's bindings and pins); a board's pinned mode comes back; from the tokens alone, the same bindings 5ms
 ✓ packages/model/src/penpot-export.test.ts > a board's and a Nodes page's pictures go as the file's media and are found again after the import, to be pointed elsewhere 10ms
 ✓ packages/model/src/penpot-export.test.ts > a round trip keeps #rgb and #rrggbbaa fills, a #fff page background, a zIndex-only layout item, a left-to-right span and a shader (audit 2026-10-29 #9) 3ms
 ✓ packages/model/src/penpot-export.test.ts > an HTML export setting stays ours: the .penpot keeps a layer's other exports only (Penpot has no HTML export) 1ms
 ✓ packages/model/src/penpot-export.test.ts > a Display P3 file goes to Penpot (sRGB only) with its colours turned into sRGB's 1ms
 ✓ packages/model/src/penpot-export.test.ts > AUDIT-DEEP export handles 10000 nested groups and carries nearest frame 160ms
 ✓ packages/model/src/text-read.test.ts > a board is read whole by its id, under the path it sits on; a page that fits is as it was 183ms
 ✓ packages/model/src/text-read.test.ts > layers are found by name or words, each with where it sits 175ms
 ✓ packages/model/src/svg-import.test.ts > an SVG comes in as Penpot makes it: a group the viewBox's size, centred on the point, a hidden base-background first 5ms
 ✓ packages/model/src/svg-import.test.ts > a path with no fill anywhere is SVG's black; its points move with the SVG 1ms
 ✓ packages/model/src/svg-import.test.ts > a group's transform and inherited paint reach its children; groups are as big as what is in them 1ms
 ✓ packages/model/src/svg-import.test.ts > fill none stays unfilled; a stroke's round cap goes on both ends of a path (setup-stroke) 0ms
 ✓ packages/model/src/svg-import.test.ts > what has no layer of its own is an svg-raw over the whole SVG, with what it inherits around it 0ms
 ✓ packages/model/src/svg-import.test.ts > a rotated rectangle keeps its box and turns (calculate-rect-metadata); a scaled stroke scales 0ms
 ✓ packages/model/src/svg-import.test.ts > svgo's pass: class rules inlined, plain groups collapsed, hidden and empty things dropped 1ms
 ✓ packages/model/src/svg-import.test.ts > a group with one child hands it its attributes (collapseGroups); <use> is a group of what it points at 0ms
 ✓ packages/model/src/svg-import.test.ts > a filter as Penpot's renderer reads one: an offset a drop shadow (Figma's colour matrix), a blur alone a layer blur 1ms
 ✓ packages/model/src/svg-import.test.ts > pictures: an <image> is a rectangle filled with the uploaded one; a pattern of one picture an image fill 1ms
 ✓ packages/model/src/svg-import.test.ts > colours and transforms as SVG reads them 0ms
 ✓ packages/model/src/svg-import.test.ts > an outline icon (Lucide's kind): the root's fill none and currentColor stroke reach its paths 1ms
 ✓ packages/model/src/svg-import.test.ts > an element's other attributes are kept by their SVG names (Penpot's svg-attrs); its geometry, paint and names are not 0ms
 ✓ packages/model/src/svg-import.test.ts > a <use> inside what it points at draws it once, without looping 0ms
 ✓ packages/model/src/svg-import.test.ts > nested <use> that multiply past the limit are refused, not placed 45ms
 ✓ packages/model/src/svg-import.test.ts > an SVG of too many elements is refused before its CSS is applied (audit 2026-10-29 #8) 29ms
 ✓ packages/application/src/edit-session.test.ts > APP-AC4 tag cancellation includes derived changes and empty apply preserves the key 7ms
 ✓ packages/application/src/edit-session.test.ts > APP-AC4 deferred queues coalesce to latest key and drained maps are not reused 2ms
 ✓ packages/application/src/edit-session.test.ts > APP-AC4 existing variable/style stores stay live after session construction 4ms
 ✓ packages/application/src/edit-session.test.ts > APP-AC4 BATCH-AC5 invalid first batch is rejected without live changes or a new step key 1ms
 ✓ packages/application/src/edit-session.test.ts > BATCH-AC5 rejection preserves the previous key, pending queues and redo 6ms
 ✓ packages/application/src/edit-session.test.ts > BATCH-AC5 a rejected derived batch leaves earlier phases explicitly committed and undoable 1ms
 ✓ packages/application/src/edit-session.test.ts > BATCH-AC5 observer failure reports a committed operation phase and keeps its key and undo 1ms
 ✓ packages/application/src/edit-session.test.ts > every copy follows its main, however many mains one step changes 112ms
 ✓ packages/model/src/traversal-performance.test.ts > PERF-TREE1 repair preserves the existing deterministic forest for malformed parent graphs 73ms
 ✓ packages/model/src/traversal-performance.test.ts > PERF-TREE2 reversed deep trees use linear reachability checks 2ms
 ✓ packages/model/src/traversal-performance.test.ts > PERF-EXPORT1 export reuses the page index instead of scanning every node per container 9ms
stdout | packages/app/src/workspace/canvas-audit-residency.test.ts > AUDIT-01 preview success plus high-resolution failure suppresses all future retries at same view
AUDIT-01: 512px remains; 0 retries after 10 minutes plus explicit same-view update

stdout | packages/app/src/workspace/canvas-audit-residency.test.ts > AUDIT-02 disposing page owners retains textures untracked by the next page budget
AUDIT-02: six page owners retain 384 MiB of modeled raster copies; no removal

stdout | packages/app/src/workspace/canvas-audit-residency.test.ts > AUDIT-03 sequential shown thumbnails exceed retained budget without eviction
AUDIT-03: shown() retains 384 MiB, above 256 MiB retention cap; no removal

stdout | packages/app/src/workspace/canvas-audit-residency.test.ts > AUDIT-04 shown returns a successful picture callback despite all images failing
AUDIT-04: missing media accepted as successful thumbnail

 ✓ packages/app/src/workspace/canvas-audit-residency.test.ts > AUDIT-01 preview success plus high-resolution failure suppresses all future retries at same view 4ms
 ✓ packages/app/src/workspace/canvas-audit-residency.test.ts > AUDIT-02 disposing page owners retains textures untracked by the next page budget 1ms
 ✓ packages/app/src/workspace/canvas-audit-residency.test.ts > AUDIT-03 sequential shown thumbnails exceed retained budget without eviction 1ms
 ✓ packages/app/src/workspace/canvas-audit-residency.test.ts > AUDIT-04 shown returns a successful picture callback despite all images failing 1ms
 ✓ packages/app/src/workspace/canvas-audit-residency.test.ts > AUDIT-05 shown invokes old callback after page scene changes during load 51ms
 ✓ packages/model/src/components.test.ts > making a component > a board becomes the main itself: the component's id, root and main marks 5ms
 ✓ packages/model/src/components.test.ts > making a component > loose shapes go into a new board that is the main; they scale with it 2ms
 ✓ packages/model/src/components.test.ts > making a component > nothing inside a copy becomes a component 1ms
 ✓ packages/model/src/components.test.ts > making a component > names split on slashes into a path and a name 1ms
 ✓ packages/model/src/components.test.ts > a copy > is the main cloned at a place, each shape naming the main's shape it follows 1ms
 ✓ packages/model/src/components.test.ts > a copy > inside another component it is nested, not a top instance 1ms
 ✓ packages/model/src/components.test.ts > the main's changes reach the copies > a property changed in the main is set in the copy 2ms
 ✓ packages/model/src/components.test.ts > the main's changes reach the copies > geometry comes over moved by the heads' offset; the copy's own place stays 1ms
 ✓ packages/model/src/components.test.ts > the main's changes reach the copies > a child added to the main appears in the copy, in the main's order 1ms
 ✓ packages/model/src/components.test.ts > the main's changes reach the copies > a child removed from the main goes from the copy; a reorder is followed 2ms
 ✓ packages/model/src/components.test.ts > overrides > a change in a copy marks its group; the main no longer sets that group there 1ms
 ✓ packages/model/src/components.test.ts > overrides > every mark one step makes on a shape stays (the last one used to overwrite the rest) 2ms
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
 ✓ packages/model/src/components.test.ts > swap > a nested copy swapped keeps a swap slot: the sync leaves it in the main's child's place, a reset undoes the swap 4ms
 ✓ packages/model/src/components.test.ts > swap > detaching the outer copy frees a swapped nested instance of its slot but keeps it an instance 2ms
 ✓ packages/model/src/components.test.ts > swap > nothing swaps into itself or onto a main 1ms
 ✓ packages/model/src/components.test.ts > update main > a copy's overrides go to the main and from there to the other copies; the marks clear 2ms
 ✓ packages/model/src/components.test.ts > update main > a child the copy added becomes the main's and follows it; one it removed goes from the main 1ms
 ✓ packages/model/src/components.test.ts > update main > an instance the copy added, changed in the copy, keeps its links and its change in the main 3ms
 ✓ packages/model/src/components.test.ts > update main > the copy's order becomes the main's 1ms
 ✓ packages/model/src/components.test.ts > components from another file (a shared library) > with the library's main gone a copy stands in for it here, the others following; not while it is there or unlinked 1ms
 ✓ packages/model/src/components.test.ts > components from another file (a shared library) > a copy made from the library names the library; its main is found through it 0ms
 ✓ packages/model/src/components.test.ts > components from another file (a shared library) > the library's change reaches the copy when synced with the library as the source; overrides hold 1ms
 ✓ packages/model/src/components.test.ts > components from another file (a shared library) > reset against the library's main through the lookup 0ms
 ✓ packages/model/src/components.test.ts > components from another file (a shared library) > a swap to a library component names the library; nodes pasted from another file follow it 1ms
 ✓ packages/model/src/components.test.ts > a library copy's changes go to its main in the library's document; the copy stops being changed 0ms
 ✓ packages/model/src/variables.test.ts > the store > collections, modes and variables with a value per mode; names kept unique; the default mode 10ms
 ✓ packages/model/src/variables.test.ts > the store > the store's own undo takes a change back 3ms
 ✓ packages/model/src/variables.test.ts > two people in one collection at once > each edits, adds or copies another variable: everything either did stays, in its place 2ms
 ✓ packages/model/src/variables.test.ts > two people in one collection at once > a collection kept as one entry (before 2026-10-26) reads; its variables edited, copied, removed and undone one by one 2ms
 ✓ packages/model/src/variables.test.ts > binding and resolving > a bound property takes the variable's value in the node's mode: the default where no board pins one 4ms
 ✓ packages/model/src/variables.test.ts > binding and resolving > a number on a text's line height and letter spacing sets its spans and paragraphs, and follows the mode 2ms
 ✓ packages/model/src/variables.test.ts > binding and resolving > a variable's new value reaches every bound node; a type mismatch is refused; unbinding keeps the value 3ms
 ✓ packages/model/src/variables.test.ts > binding and resolving > a shape moved into a pinned board takes that board's mode; a nested board's pin wins over its parent's 2ms
 ✓ packages/model/src/variables.test.ts > binding and resolving > a binding whose variable is gone is dropped; a mode pin to a gone mode falls back to the default 2ms
 ✓ packages/model/src/variables.test.ts > references and arithmetic (Penpot's token aliases) > a value may name another variable or work numbers out; a circle, a missing name or another type gives nothing 2ms
 ✓ packages/model/src/variables.test.ts > references and arithmetic (Penpot's token aliases) > a bound shape follows a reference into another collection, in that collection's mode for the shape 2ms
 ✓ packages/model/src/variables.test.ts > the store's names, copies and imports > a name is the file's: a taken one is refused on rename and made free on add, across collections 2ms
 ✓ packages/model/src/variables.test.ts > the store's names, copies and imports > a variable and a mode duplicated: just after the original, values copied 2ms
 ✓ packages/model/src/variables.test.ts > the store's names, copies and imports > tokens: exported as sets and themes, read back as the same collections, modes and values 2ms
 ✓ packages/model/src/variables.test.ts > the store's names, copies and imports > tokens as many files (Penpot's ZIP / folder): a file per set and the themes, read back as the same collections 1ms
 ✓ packages/model/src/variables.test.ts > the store's names, copies and imports > a plain DTCG tree: one collection; group types inherited, px and font lists read, composites left out 0ms
 ✓ packages/model/src/variables.test.ts > the store's names, copies and imports > Penpot's opacity tokens (0–1, or a per cent) as a per cent, as the Opacity binding takes them 0ms
 ✓ packages/model/src/variables.test.ts > more bindings (Penpot's token inputs) > X and Y move the shape with what it holds; rotation turns it; a corner, a padding side, a stroke's width, a family 3ms
 ✓ packages/model/src/variables.test.ts > more bindings (Penpot's token inputs) > a colour with alpha gives the fill its opacity; a text's colour is its words'; several layers bound at once 1ms
 ✓ packages/model/src/variables.test.ts > a binding changed by hand (Penpot unapplies the token) > the edited value drops its binding, the others stay; a shape that only follows its board keeps its own 2ms
 ✓ packages/model/src/variables.test.ts > two people's edits that used to take each other back (audit 2026-10-29 #2) > RECORDS-AC1 a collection renamed by one while another sets a value: both stay 1ms
 ✓ packages/model/src/variables.test.ts > two people's edits that used to take each other back (audit 2026-10-29 #2) > RECORDS-AC1 Light set by one and Dark by the other, a name by a third: all three stay 1ms
 ✓ packages/model/src/variables.test.ts > two people's edits that used to take each other back (audit 2026-10-29 #2) > RECORDS-AC1 a collection kept as one entry is written as records on opening; then two deletions at once both hold 1ms
 ✓ packages/model/src/variables.test.ts > two people's edits that used to take each other back (audit 2026-10-29 #2) > tokens: a token where a group is, and a name starting with $, go out under names the tree holds; references follow 0ms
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
 ✓ packages/model/src/old-module-import.test.ts > carriers merge key by key: the newest record, a thing let go stays gone 1ms
 ✓ packages/model/src/old-module-import.test.ts > a board page: its carriers' elements and what the page itself held, the carriers not layers, pictures counted 10ms
 ✓ packages/model/src/old-module-import.test.ts > a sitemap page: its pages, a global from the project settings of before, a note 1ms
 ✓ packages/model/src/old-module-import.test.ts > a Nodes file: its kind, every page a flow, the older carrier's name, a result kept inside the node, no job 1ms
 ✓ packages/model/src/old-module-import.test.ts > a 3D file never marked: told by its scene, kept on the page itself before carriers 1ms
 ✓ packages/model/src/old-module-import.test.ts > a file's kind goes out in a .penpot and comes back 4ms
 ✓ packages/model/src/old-module-import.test.ts > a layer's animation: a key each over the lists from before, one let go gone; the board's scene settings 2ms
 ✓ packages/model/src/old-module-import.test.ts > an edited picture: its original from the stroke that kept it onto the fill, with its edits; a picture edited before 2026-10-09 counted 1ms
 ✓ packages/model/src/old-module-import.test.ts > a 3D layer: where its scene is 1ms
 ✓ packages/model/src/old-module-import.test.ts > a layer's data goes out in a .penpot in the old module's form and comes back 4ms
 ✓ packages/model/src/old-module-import.test.ts > a page's data goes back on the old module's carriers, stamped as its stores stamp a record; what they can't hold stays ours 1ms
 ✓ packages/model/src/old-module-import.test.ts > our export's carriers come back as the page's data, ours over them; the old module, which reads only its carriers, gets their records 4ms
 ✓ packages/model/src/audit-regressions.test.ts > AUDIT-UNDO peer pruning cannot erase the side data of an undone page deletion 9ms
 ✓ packages/model/src/audit-regressions.test.ts > AUDIT-TREE export includes nodes from concurrent frame parent cycles 4ms
 ✓ packages/model/src/audit-regressions.test.ts > AUDIT-TREE export includes nodes from concurrent group parent cycles 1ms
 ✓ packages/model/src/audit-regressions.test.ts > AUDIT-TREE page delete and undo include the repaired subtree 2ms
 ✓ packages/model/src/audit-regressions.test.ts > AUDIT-TREE HTML generation terminates for concurrent parent cycles 2ms
 ✓ packages/model/src/audit-regressions.test.ts > AUDIT-VARS independent variable edits survive migration=false 2ms
 ✓ packages/model/src/audit-regressions.test.ts > AUDIT-VARS independent variable edits survive migration=true 1ms
 ✓ packages/model/src/audit-regressions.test.ts > AUDIT-VARS collection rename and mode addition survive concurrency 1ms
 ✓ packages/model/src/audit-regressions.test.ts > AUDIT-UNDO redo of a new page recovers data after peer pruning 1ms
 ✓ packages/model/src/audit-regressions.test.ts > AUDIT-UNDO restoring a page keeps surviving newer side data 0ms
 ✓ packages/model/src/audit-regressions.test.ts > AUDIT-VARS late migration cannot resurrect a deleted variable and undo keeps a peer edit 1ms
 ✓ packages/model/src/safe-batches.test.ts > MB-BATCH-001 > BATCH-AC1 rejected mixed batch is invisible: missing parent 8ms
 ✓ packages/model/src/safe-batches.test.ts > MB-BATCH-001 > BATCH-AC1 rejected mixed batch is invisible: tree cycle 3ms
 ✓ packages/model/src/safe-batches.test.ts > MB-BATCH-001 > BATCH-AC1 rejected mixed batch is invisible: page under shape 2ms
 ✓ packages/model/src/safe-batches.test.ts > MB-BATCH-001 > BATCH-AC1 rejected mixed batch is invisible: shape at root 2ms
 ✓ packages/model/src/safe-batches.test.ts > MB-BATCH-001 > BATCH-AC1 rejected mixed batch is invisible: non-data value 2ms
 ✓ packages/model/src/safe-batches.test.ts > MB-BATCH-001 > BATCH-AC1 rejected mixed batch is invisible: unknown operation 1ms
 ✓ packages/model/src/safe-batches.test.ts > MB-BATCH-001 > BATCH-AC1 failures inside create/update and serialization cannot leave partial nodes 4ms
 ✓ packages/model/src/safe-batches.test.ts > MB-BATCH-001 > BATCH-AC2 rejection preserves existing merge/tag history and redo 1ms
 ✓ packages/model/src/safe-batches.test.ts > MB-BATCH-001 > BATCH-AC2 dependent operations, prefixes, deletion and page propagation keep one reversible result 2ms
 ✓ packages/model/src/safe-batches.test.ts > MB-BATCH-001 > BATCH-AC3 post-commit observer errors retain the applied entry and undo/redo do not skip other entries 1ms
 ✓ packages/model/src/safe-batches.test.ts > MB-BATCH-001 > BATCH-AC3 observers see undo already recorded before notification 0ms
 ✓ packages/model/src/safe-batches.test.ts > MB-BATCH-001 > BATCH-AC2 create-delete-recreate ordering, missing-node no-ops and copied portable properties survive undo/redo 1ms
 ✓ packages/model/src/safe-batches.test.ts > MB-BATCH-001 > BATCH-AC4 planning does not encode/clone the document and keeps live node identity and remote fields 1ms
 ✓ packages/model/src/animate.test.ts > blocks > a block gets an id, a start, a duration, an easing and a mode by default 1ms
 ✓ packages/model/src/animate.test.ts > blocks > what isn't a block is dropped 0ms
 ✓ packages/model/src/animate.test.ts > blocks > a block's times are rounded and kept within the scene 0ms
 ✓ packages/model/src/animate.test.ts > blocks > a block keeps its id up to 40 characters, its created time and a known easing 0ms
 ✓ packages/model/src/animate.test.ts > blocks > only fade, slide and grow have a mode, and it is in unless it says out 0ms
 ✓ packages/model/src/animate.test.ts > blocks > each type's own settings get defaults and limits 0ms
 ✓ packages/model/src/animate.test.ts > blocks > a scroll goes to the end unless told otherwise, and never by zero screens 0ms
 ✓ packages/model/src/animate.test.ts > blocks > normalizeBlocks keeps the blocks, drops the junk and a repeated id 0ms
 ✓ packages/model/src/animate.test.ts > blocks > normalizeBlocks gives an empty list for nothing, junk or what isn't a list 0ms
 ✓ packages/model/src/animate.test.ts > blocks > blocksEnd is when the last block ends 0ms
 ✓ packages/model/src/animate.test.ts > the scene and its stage > a scene without settings is three seconds, looping, with no stage chosen 0ms
 ✓ packages/model/src/animate.test.ts > the scene and its stage > a scene's duration is rounded and kept within limits, its loop only a boolean 0ms
 ✓ packages/model/src/animate.test.ts > the scene and its stage > a scene keeps its stage: none chosen, the board itself, or a stage made whole 0ms
 ✓ packages/model/src/animate.test.ts > the scene and its stage > parseStage tells the board itself from not chosen 0ms
 ✓ packages/model/src/animate.test.ts > the scene and its stage > parseStage keeps sizes within limits and drops what it can't use 0ms
 ✓ packages/model/src/animate.test.ts > keys > normalizeKeys keeps known properties with valid keys, in order of time 0ms
 ✓ packages/model/src/animate.test.ts > keys > normalizeKeys gives no keys for nothing or junk 0ms
 ✓ packages/model/src/animate.test.ts > keys > a key needs a value of its property's shape; hold is kept as a key's easing 1ms
 ✓ packages/model/src/animate.test.ts > keys > a track has one key at a moment (the later one wins) and no repeated ids 0ms
 ✓ packages/model/src/animate.test.ts > keys > a track holds its first value before it, goes key to key, keeps the last one's after 0ms
 ✓ packages/model/src/animate.test.ts > keys > a property without keys is as designed 0ms
 ✓ packages/model/src/animate.test.ts > keys > withKey puts a new key in eased as the one before, or changes the one there 0ms
 ✓ packages/model/src/animate.test.ts > easings > cubicBezier starts at 0, ends at 1 and stays there outside 0…1 0ms
 ✓ packages/model/src/animate.test.ts > easings > cubicBezier gives what CSS gives 0ms
 ✓ packages/model/src/animate.test.ts > easings > the named beziers that don't overshoot never go back 5ms
 ✓ packages/model/src/animate.test.ts > easings > every named easing has a label and a bezier or a function from 0 to 1 0ms
 ✓ packages/model/src/animate.test.ts > easings > normalizeEasing keeps the names it knows and drops the rest 0ms
 ✓ packages/model/src/animate.test.ts > easings > normalizeEasing keeps a bezier's times within 0…1 and its values within reason 0ms
 ✓ packages/model/src/animate.test.ts > easings > normalizeEasing fills a spring from the defaults and keeps it within limits 0ms
 ✓ packages/model/src/animate.test.ts > easings > normalizeEasing pins a curve's ends to (0, 0) and (1, 1) and keeps its points and handles within limits 0ms
 ✓ packages/model/src/animate.test.ts > easings > normalizeEasing puts a curve's middle points in order of time, inside the ends 0ms
 ✓ packages/model/src/animate.test.ts > easings > normalizeEasing keeps each handle on its point when it puts the points in order 0ms
 ✓ packages/model/src/animate.test.ts > easings > a curve with too few or too many points isn't one 0ms
 ✓ packages/model/src/animate.test.ts > easings > easingKind, easingLabel and easingBezier tell the kinds apart 0ms
 ✓ packages/model/src/animate.test.ts > easings > every kind of easing starts at 0 and ends at 1 2ms
 ✓ packages/model/src/animate.test.ts > easings > easingFn half way: linear and symmetric ones at 0.5, a curve where its point is 0ms
 ✓ packages/model/src/animate.test.ts > easings > what isn't an easing eases as smooth does 0ms
 ✓ packages/model/src/animate.test.ts > easings > a spring starts still at 0 and comes to rest at 1 0ms
 ✓ packages/model/src/animate.test.ts > easings > a loose spring swings past 1; a critically or over-damped one never does 0ms
 ✓ packages/model/src/animate.test.ts > easings > springMs is when the spring settles within 0.1% of 1 2ms
 ✓ packages/model/src/animate.test.ts > easings > a spring easing plays the spring's motion until it settles 0ms
 ✓ packages/model/src/animate.test.ts > curves through points > a curve goes through its points and stays at its ends outside 0…1 0ms
 ✓ packages/model/src/animate.test.ts > curves through points > a bezier taken as a curve follows the same path 0ms
 ✓ packages/model/src/animate.test.ts > curves through points > curveWithPoint adds a point on the curve in its longest stretch 0ms
 ✓ packages/model/src/animate.test.ts > curves through points > curveWithPoint stops at the most points a curve may have 0ms
 ✓ packages/model/src/animate.test.ts > curves through points > curveWithoutPoint drops the point the curve misses least 0ms
 ✓ packages/model/src/animate.test.ts > curves through points > curveWithoutPoint keeps the two ends 0ms
 ✓ packages/model/src/animate.test.ts > easings as CSS > easingCss writes a bezier as CSS does 0ms
 ✓ packages/model/src/animate.test.ts > easings as CSS > easingCss samples what has no bezier into linear() 1ms
 ✓ packages/model/src/animate.test.ts > what a layer looks like at a moment > a layer without blocks or keys is as designed at any moment 0ms
 ✓ packages/model/src/animate.test.ts > what a layer looks like at a moment > a layer that fades in is invisible until it does, then as designed 0ms
 ✓ packages/model/src/animate.test.ts > what a layer looks like at a moment > a layer that fades out is as designed until it does, then stays gone 0ms
 ✓ packages/model/src/animate.test.ts > what a layer looks like at a moment > a slide travels its way: in from the opposite side, out towards it 0ms
 ✓ packages/model/src/animate.test.ts > what a layer looks like at a moment > a grow goes from its scale to the design's, and out from the design's to it 0ms
 ✓ packages/model/src/animate.test.ts > what a layer looks like at a moment > moves and turns add up and stay where they end 0ms
 ✓ packages/model/src/animate.test.ts > what a layer looks like at a moment > scale and opacity go to their value and stay 0ms
 ✓ packages/model/src/animate.test.ts > what a layer looks like at a moment > a block's easing shapes its middle 0ms
 ✓ packages/model/src/animate.test.ts > what a layer looks like at a moment > opacity stays within 0…1 and scale above 0 when an easing overshoots 1ms
 ✓ packages/model/src/animate.test.ts > what a layer looks like at a moment > a layer's keys come on top of its blocks: added, multiplied for a factor 0ms
 ✓ packages/model/src/animate.test.ts > what a layer looks like at a moment > a board's scroll stops at its ends, each step of it 0ms
 ✓ packages/model/src/animate.test.ts > a layer as CSS > layerCss writes a fade as @keyframes over the whole scene 1ms
 ✓ packages/model/src/animate.test.ts > a layer as CSS > layerCss keeps only the two ends of a stretch where nothing changes 0ms
 ✓ packages/model/src/animate.test.ts > a layer as CSS > layerCss moves, then turns, then scales 0ms
 ✓ packages/model/src/animate.test.ts > a layer as CSS > layerCss keeps a held key's jump sharp 0ms
 ✓ packages/model/src/animate.test.ts > a layer as CSS > layerCss keeps a held key's jump sharp in a scene over 20 s 0ms
 ✓ packages/model/src/animate.test.ts > a layer as CSS > layerCss makes a class name out of any layer name 0ms
 ✓ packages/model/src/animate.test.ts > a key named after a built-in object key is no property and no easing (audit 2026-10-29) 0ms
 ✓ packages/app/src/workspace/canvas-audit-assets.test.ts > AUDIT-12 a limited quality map does not constrain other fills of the same shape 14ms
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
 ✓ architecture/restore-undo.test.ts > RESTORE-UNDO1 model undo cannot reuse pre-restore history without a notification 7ms
 ✓ architecture/restore-undo.test.ts > RESTORE-UNDO1 model redo cannot reuse pre-restore history without a notification 1ms
 ✓ architecture/restore-undo.test.ts > RESTORE-UNDO1 model cancel cannot reuse pre-restore history without a notification 1ms
 ✓ architecture/restore-undo.test.ts > RESTORE-UNDO1 model apply cannot reuse pre-restore history without a notification 1ms
 ✓ architecture/restore-undo.test.ts > RESTORE-UNDO2 editor drops side-store undo/redo and pending work on a restored revision 4ms
 ✓ architecture/restore-undo.test.ts > RESTORE-UNDO1 ordinary remote edits and no-op restores preserve history 2ms
 ✓ architecture/restore-undo.test.ts > RESTORE-UNDO1 revision is atomic, survives snapshots and is not restored from the source 2ms
 ✓ architecture/restore-undo.test.ts > RESTORE-UNDO2 editor invalidates variables redo before a new side edit 1ms
 ✓ architecture/restore-undo.test.ts > RESTORE-UNDO2 editor invalidates styles redo before a new side edit 1ms
 ✓ architecture/restore-undo.test.ts > RESTORE-UNDO2 a restore drains actual boolean work and keeps future step keys distinct 2ms
 ✓ packages/model/src/make.test.ts > a page marked make is a Make page 3ms
 ✓ packages/model/src/make.test.ts > paths are relative and of an app's kinds of file; anything else is turned away with a reason 1ms
 ✓ packages/model/src/make.test.ts > a new page gets the starter once; a page emptied on purpose stays empty 9ms
 ✓ packages/model/src/make.test.ts > a write is checked whole before anything changes, and is one undo step 1ms
 ✓ packages/model/src/make.test.ts > rewriting a file changes only what differs, so a peer's edit elsewhere in it survives 2ms
 ✓ packages/model/src/make.test.ts > edits replace text found exactly once, all of them or none 1ms
 ✓ packages/model/src/make.test.ts > limits: a file's size and an app's count of files 1ms
 ✓ packages/model/src/make.test.ts > a version brings a Make page's files back 1ms
 ✓ packages/model/src/make.test.ts > the agent's view lists the files with their lengths 1ms
 ✓ packages/model/src/document.test.ts > Document > creates pages under the root and shapes under pages, in order 5ms
 ✓ packages/model/src/document.test.ts > Document > update sets and removes properties but never the tree keys 1ms
 ✓ packages/model/src/document.test.ts > Document > move changes parent and position, carries the page along, refuses its own subtree 1ms
 ✓ packages/model/src/document.test.ts > Document > two peers inserting at one place at once: inserts and moves there still work 3ms
 ✓ packages/model/src/document.test.ts > Document > delete takes the subtree 1ms
 ✓ packages/model/src/document.test.ts > Document > ids resolve by unique prefix 0ms
 ✓ packages/model/src/document.test.ts > Document > one apply is one undo step; undo restores my value even over someone else's change 1ms
 ✓ packages/model/src/document.test.ts > Document > undo of a delete brings the subtree back in place, with its order 1ms
 ✓ packages/model/src/document.test.ts > Document > two documents converge after concurrent edits of one node 3ms
 ✓ packages/model/src/document.test.ts > Document > a cycle from concurrent moves is repaired on read, the same way everywhere 2ms
 ✓ packages/model/src/document.test.ts > Document > the text form lists pages and nodes with depth 1ms
 ✓ packages/model/src/document.test.ts > a merged step with a create and a later move, or an update and a later delete, undoes whole 1ms
 ✓ packages/model/src/preview.test.ts > PREVIEW-AC1 selected-page projection contains no history, private maps, cross-page references or nested metadata 15ms
 ✓ packages/model/src/preview.test.ts > PREVIEW-AC1 malformed ancestry fails closed; raw embedded data is omitted and reported 1ms
 ✓ packages/model/src/preview.test.ts > PREVIEW-AC1 allowed prototype destinations and render data survive; identical refresh does not mutate 3ms
 ✓ packages/model/src/preview.test.ts > PREVIEW-AC7 repairs selected-page cycles without importing foreign or unsupported nodes 1ms
 ✓ packages/model/src/sitemap.test.ts > sections and pages > normalizeSection fills in a new section 1ms
 ✓ packages/model/src/sitemap.test.ts > sections and pages > normalizeSection cuts long text and refuses junk 1ms
 ✓ packages/model/src/sitemap.test.ts > sections and pages > normalizeSection keeps old values the change doesn't give 0ms
 ✓ packages/model/src/sitemap.test.ts > sections and pages > normalizePage fills in a new page 0ms
 ✓ packages/model/src/sitemap.test.ts > sections and pages > normalizePage cleans its fields 0ms
 ✓ packages/model/src/sitemap.test.ts > sections and pages > a page group has no sections of its own 0ms
 ✓ packages/model/src/sitemap.test.ts > sections and pages > normalizePage keeps old values the change doesn't give 0ms
 ✓ packages/model/src/sitemap.test.ts > sections and pages > normalizePage holds at most SITE_LIMITS.sections sections 1ms
 ✓ packages/model/src/sitemap.test.ts > notes > normalizeNote rounds its place and cuts its text 1ms
 ✓ packages/model/src/sitemap.test.ts > notes > normalizeNote keeps old values the change doesn't give 0ms
 ✓ packages/model/src/sitemap.test.ts > several sitemaps > normalizeSpace fills in a new sitemap 0ms
 ✓ packages/model/src/sitemap.test.ts > several sitemaps > normalizeSpace cleans its fields and keeps old ones 0ms
 ✓ packages/model/src/sitemap.test.ts > several sitemaps > siteSpaces lists the project's own sitemap first, then the others by order 0ms
 ✓ packages/model/src/sitemap.test.ts > several sitemaps > siteSpaceById, siteSpaceOf and siteSpaceName find and call a sitemap 0ms
 ✓ packages/model/src/sitemap.test.ts > several sitemaps > siteSpaceChange writes the first sitemap's settings to the project 0ms
 ✓ packages/model/src/sitemap.test.ts > several sitemaps > findSiteSpace finds a sitemap by id or by name 0ms
 ✓ packages/model/src/sitemap.test.ts > globals and the project > normalizeGlobal cuts its text and checks its colour 0ms
 ✓ packages/model/src/sitemap.test.ts > globals and the project > normalizeProject with nothing gives the defaults 0ms
 ✓ packages/model/src/sitemap.test.ts > globals and the project > normalizeProject(null) gives the defaults, as nothing does 0ms
 ✓ packages/model/src/sitemap.test.ts > globals and the project > normalizeProject cleans its fields 0ms
 ✓ packages/model/src/sitemap.test.ts > globals and the project > normalizeProject cleans the globals and merges each with its old self 0ms
 ✓ packages/model/src/sitemap.test.ts > the tree > siteTree hangs pages under their parents in order 0ms
 ✓ packages/model/src/sitemap.test.ts > the tree > siteTree puts a page whose parent is gone, or a second top page, under the root 0ms
 ✓ packages/model/src/sitemap.test.ts > the tree > siteTree takes the first orphan as root when there is no Home 0ms
 ✓ packages/model/src/sitemap.test.ts > the tree > siteTree cuts circles of parents so every page still shows once 0ms
 ✓ packages/model/src/sitemap.test.ts > the tree > siteTree keeps each sitemap's pages apart 0ms
 ✓ packages/model/src/sitemap.test.ts > the tree > siteDescendants lists the pages under a page, each once 0ms
 ✓ packages/model/src/sitemap.test.ts > the texts > shownSection shows a section's own words, its global's, or that the global is gone 0ms
 ✓ packages/model/src/sitemap.test.ts > the texts > siteText tells the agent the project, the globals and the pages with their sections 0ms
 ✓ packages/model/src/sitemap.test.ts > the texts > siteText adds the notes and each sitemap when there are several 0ms
 ✓ packages/model/src/sitemap.test.ts > the texts > askSitemap and askPage use the sitemap's own settings and name it 1ms
 ✓ packages/model/src/sitemap.test.ts > the texts > with context files, Generate sitemap and Generate page say to read them first; the brief gives their openings 0ms
 ✓ packages/model/src/sitemap.test.ts > the texts > siteAsText writes pages and their sections as an indented outline 0ms
 ✓ packages/model/src/sitemap.test.ts > the storage > spaces and notes are written, read back and removed, each its own key 4ms
 ✓ packages/model/src/sitemap.test.ts > the storage > ensureHome gives every sitemap with no pages a Home, and leaves the rest 1ms
 ✓ packages/model/src/sitemap.test.ts > the storage > two people seeding a homeless sitemap at once meet in one Home 3ms
 ✓ packages/model/src/sitemap.test.ts > the storage > context files are kept a key each, cut to the limit, gone with their sitemap, back on undo 1ms
 ✓ packages/model/src/sitemap.test.ts > the storage > a page or a context file of a sitemap deleted meanwhile: the page is the first's, the file left out 0ms
 ✓ packages/model/src/sitemap.test.ts > the storage > a page saved before there were several sitemaps is the first's 0ms
 ✓ packages/model/src/styles.test.ts > colour styles > made from a fill, named after it or by a path; applied to fills, strokes and a text's words; a change reaches them all 7ms
 ✓ packages/model/src/styles.test.ts > colour styles > the store's own undo 2ms
 ✓ packages/model/src/styles.test.ts > selected colours > every colour in the selection and inside it, library ones apart; one change recolours each place 2ms
 ✓ packages/model/src/styles.test.ts > typographies > made from a text's first span; applied to texts; a change reaches them; detached and deleted 1ms
 ✓ packages/model/src/styles.test.ts > typographies > a library's style is applied with its file and refreshed only through the library 1ms
 ✓ packages/model/src/styles.test.ts > two people on one style at once > RECORDS-AC2 renamed by one and recoloured by the other: both stay (audit 2026-10-29 #2) 2ms
 ✓ packages/model/test/penpot-import.test.ts > Penpot import > a page per page, a node per shape, Penpot's ids and order kept 7ms
 ✓ packages/model/test/penpot-import.test.ts > Penpot import > the scene has the engine's root frame first, then parents before children 3ms
 ✓ packages/model/test/penpot-import.test.ts > Penpot import > fonts: the built-in family stays the nil uuid, others keep their reference and get a uuid from it 1ms
 ✓ packages/model/test/penpot-import.test.ts > Penpot import > a page sharing its shapes' ids with another (a duplicated page): all of both, the second's under new ids, its references with them 1ms
 ✓ packages/model/test/penpot-import.test.ts > Penpot import > other plugins' data rides along as meta 0ms
 ✓ packages/model/test/penpot-import.test.ts > Penpot import > Penpot's tokens: a theme group a collection, its themes the modes; applied tokens, the old module's bindings and a board's pinned theme its bindings and modes 1ms
 ✓ packages/model/test/penpot-import.test.ts > Penpot import > the text form of an imported page reads 2ms
 ✓ packages/model/test/penpot-import.test.ts > Penpot import > a path keeps its SVG data and svg attributes; an image fill keeps its asset 0ms
 ✓ packages/model/src/geometry.test.ts > matrices and bounds > a rotation matrix turns clockwise on screen and inverts back 1ms
 ✓ packages/model/src/geometry.test.ts > matrices and bounds > corners, bounds and the point test follow the transform 0ms
 ✓ packages/model/src/geometry.test.ts > matrices and bounds > a handle drag keeps the opposite side, Shift the ratio, Alt the centre 0ms
 ✓ packages/model/src/geometry.test.ts > matrices and bounds > a rotated node resizes along its own axes with the far side fixed 0ms
 ✓ packages/model/src/geometry.test.ts > matrices and bounds > a text's growth after a resize follows Penpot 0ms
 ✓ packages/model/src/geometry.test.ts > rotation, scaling, alignment > rotating turns each node's transform and orbits its centre; a line's points turn in place 4ms
 ✓ packages/model/src/geometry.test.ts > rotation, scaling, alignment > rotating a board turns its children with it, and a group keeps its own turned frame 3ms
 ✓ packages/model/src/geometry.test.ts > rotation, scaling, alignment > scaling about an origin scales boxes and path points, and fixes an auto text's height 1ms
 ✓ packages/model/src/geometry.test.ts > rotation, scaling, alignment > alignment moves to the selection's rectangle, or one shape to its board 1ms
 ✓ packages/model/src/geometry.test.ts > rotation, scaling, alignment > distribution makes the gaps equal, the outer two staying 1ms
 ✓ packages/model/src/geometry.test.ts > matrices from the engine > a resize matrix takes a box to another, turned or not, and nodes follow it 1ms
 ✓ packages/model/src/geometry.test.ts > matrices from the engine > geometry read off corners: a turned box comes back as itself; an affine map is found from corners 0ms
 ✓ packages/model/src/geometry.test.ts > flips > a shape mirrors in its transform and keeps its box; a second flip takes it out 1ms
 ✓ packages/model/src/geometry.test.ts > flips > several shapes mirror about their shared centre; a line's points move 1ms
 ✓ packages/model/src/prototype.test.ts > interactions > added with the defaults, changed, removed; the shape's board is never a destination 7ms
 ✓ packages/model/src/prototype.test.ts > interactions > a link drawn to a board is a click that navigates with a dissolve; drawn again it is the same one 1ms
 ✓ packages/model/src/prototype.test.ts > interactions > odd data is made whole 0ms
 ✓ packages/model/src/prototype.test.ts > flows > a flow starts at a top board, named Flow N, one per board; renamed and removed 1ms
 ✓ packages/model/src/prototype.test.ts > flows > the page's text names the flows and the interactions 1ms
 ✓ packages/model/src/prototype.test.ts > flows > Penpot's interactions and flows come through the importer 2ms
 ✓ packages/model/src/prototype.test.ts > a link dragged to a board left out of the view mode shows it there again 0ms
 ✓ packages/model/src/prototype.test.ts > Penpot's rules: a push only for Navigate, a slide's way and offset only for Navigate; Relative to and the line 1ms
 ✓ packages/model/src/prototype.test.ts > Open URL opens a web or mail address only, never a script 1ms
 ✓ packages/model/src/scene3d.test.ts > objects > normalize gives every shape its defaults 3ms
 ✓ packages/model/src/scene3d.test.ts > objects > normalize gives every light its defaults and no material 0ms
 ✓ packages/model/src/scene3d.test.ts > objects > a group has only the fields every object has 0ms
 ✓ packages/model/src/scene3d.test.ts > objects > normalize refuses junk and unknown types 1ms
 ✓ packages/model/src/scene3d.test.ts > objects > normalize clamps numbers to their range 0ms
 ✓ packages/model/src/scene3d.test.ts > objects > a box's corner radius is at most half its thinnest side 0ms
 ✓ packages/model/src/scene3d.test.ts > objects > normalize refuses values that aren't numbers or colours 2ms
 ✓ packages/model/src/scene3d.test.ts > objects > normalize accepts shorthand and tidies what it keeps 0ms
 ✓ packages/model/src/scene3d.test.ts > objects > normalize keeps a valid id and makes one otherwise 1ms
 ✓ packages/model/src/scene3d.test.ts > objects > normalize with an old object changes only the fields given 0ms
 ✓ packages/model/src/scene3d.test.ts > objects > an object's type can't change 0ms
 ✓ packages/model/src/scene3d.test.ts > objects > motion merges with the old motion and null or false removes it 0ms
 ✓ packages/model/src/scene3d.test.ts > objects > a light keeps its own fields through an update 0ms
 ✓ packages/model/src/scene3d.test.ts > the scene's settings > normalizeScene with nothing gives the defaults as a copy 0ms
 ✓ packages/model/src/scene3d.test.ts > the scene's settings > normalizeScene checks and clamps its settings 1ms
 ✓ packages/model/src/scene3d.test.ts > the scene's settings > normalizeScene merges a partial fog into the old one 0ms
 ✓ packages/model/src/scene3d.test.ts > the scene's settings > normalizeScene fills fog with defaults and turns it off with null 0ms
 ✓ packages/model/src/scene3d.test.ts > the scene's settings > normalizeScene keeps old settings that aren't given 0ms
 ✓ packages/model/src/scene3d.test.ts > the tree and the description > insideItself sees an object that is its own ancestor 0ms
 ✓ packages/model/src/scene3d.test.ts > the tree and the description > insideItself is false for an ordinary chain or a top-level object 0ms
 ✓ packages/model/src/scene3d.test.ts > the tree and the description > insideItself stops at a loop further up that doesn't pass through the object 0ms
 ✓ packages/model/src/scene3d.test.ts > the tree and the description > describeScene sums up a tiny scene 0ms
 ✓ packages/model/src/scene3d.test.ts > the tree and the description > describeScene lists at most 80 objects and counts the rest 0ms
 ✓ packages/model/src/scene3d.test.ts > the page's Blender script > is kept as written, none at first, its change one undo step 2ms
 ✓ packages/model/src/scene3d.test.ts > the page's Blender script > keeps who wrote it, and its undo takes the author back with the script 1ms
 ✓ packages/model/src/scene3d.test.ts > the page's Blender script > keeps its last frame with the page, its objects whole, outside the undo 1ms
 ✓ packages/model/src/scene3d.test.ts > objectAt > the object a point of a Blender frame shows, by its cell 0ms
 ✓ packages/model/src/scene3d.test.ts > objectAt > an empty cell takes what most cells round it show; outside the frame or a bad map, nothing 0ms
 ✓ packages/model/src/scene3d.test.ts > a size set in the Design tab is the designer's until the agent sets one 0ms
 ✓ packages/model/src/comments.test.ts > comments > a thread is numbered per file, holds its comments in order, resolves and goes 5ms
 ✓ packages/model/src/comments.test.ts > comments > threads reach another copy of the document and stay out of the undo history 4ms
 ✓ packages/model/src/comments.test.ts > comments > mentions: their ids, the text as read, the runs; who a thread concerns 1ms
 ✓ packages/model/src/comments.test.ts > comments > unread: others' comments after the last one seen; an edit keeps the time and says it was edited 1ms
 ✓ packages/model/src/comments.test.ts > comments > a thread put on a board follows the board; on the page, or with the board gone, it stays where it was put 1ms
 ✓ packages/model/src/comments.test.ts > comments > the summaries the server indexes: plain text, the page's name, who wrote when, who is concerned 1ms
 ✓ packages/model/src/comments.test.ts > a comment op, as a viewer's browser sends it, is written as the actor's; editing and deleting only what is theirs 1ms
 ✓ packages/model/src/comments.test.ts > a comment on a 3D page's Blender frame keeps the object under it, by its name 1ms
 ✓ packages/model/src/code-gen.test.ts > a selector as Penpot's: the name's first ten letters and the id's last twelve, in words joined by dashes 5ms
 ✓ packages/model/src/code-gen.test.ts > colours in the three spaces of the Inspect tab 0ms
 ✓ packages/model/src/code-gen.test.ts > a board with a rectangle: position, size, background, radius, overflow 3ms
 ✓ packages/model/src/code-gen.test.ts > a flex board and its children: display, gaps, padding, the child's flex and margins 1ms
 ✓ packages/model/src/code-gen.test.ts > a grid child's margins as logical longhands, no shorthand; an absolute one has none; a turned one is wrapped 2ms
 ✓ packages/model/src/code-gen.test.ts > HTML: a board with its children, a text with its classes, an SVG shape from the caller 1ms
 ✓ packages/model/src/code-gen.test.ts > grid cells as Penpot writes them: a named area as grid-template-areas and grid-area, a cell placed by hand or spanning as grid-column / grid-row, an auto one without 1ms
 ✓ packages/model/src/code-gen.test.ts > a layer's name cannot end the comment it is written in, nor a font name the string (audit 2026-10-29) 1ms
 ✓ packages/model/src/code-gen.test.ts > a Display P3 file's colours come out as color(display-p3 …), whatever the format 1ms
 ✓ packages/model/src/text-content.test.ts > text content > a new text is Source Sans Pro 14, black, one empty span 2ms
 ✓ packages/model/src/text-content.test.ts > text content > exported texts keep the styles of the spans they replace 0ms
 ✓ packages/model/src/text-content.test.ts > text content > a new paragraph takes the last paragraph's styles; a dropped one goes 0ms
 ✓ packages/model/src/text-content.test.ts > text content > an emptied text keeps one empty span 0ms
 ✓ packages/model/src/text-content.test.ts > History: merged and tagged entries > applies with the same merge key undo as one step 4ms
 ✓ packages/model/src/text-content.test.ts > History: merged and tagged entries > merged applies that touch different keys undo and redo together 1ms
 ✓ packages/model/src/text-content.test.ts > History: merged and tagged entries > a merged step that made a parent and its child undoes and redoes whole 1ms
 ✓ packages/model/src/text-content.test.ts > History: merged and tagged entries > cancel takes back the tagged entries on top and leaves nothing to redo 1ms
 ✓ packages/model/src/text-content.test.ts > inkFor > black on light, white on dark, black when unknown 1ms
 ✓ packages/model/src/text-content.test.ts > applyTextStyle > a family, a weight and a size reach every span; an alignment every paragraph 1ms
 ✓ packages/model/src/text-content.test.ts > styles over a range > a span is cut at the range and the inside takes the style; alike spans join again 0ms
 ✓ packages/model/src/text-content.test.ts > styles over a range > a range across paragraphs styles the tail of the first and the head of the last 0ms
 ✓ packages/model/src/text-content.test.ts > styles over a range > the word around a caret is found, and paragraph keys apply to the paragraphs touched 1ms
 ✓ packages/model/src/text-content.test.ts > text direction > rtl on every paragraph and word of a text, or of the paragraphs a range is in; null takes it off 0ms
 ✓ packages/model/src/penpot-archive.test.ts > .penpot archives > a zip's entries are read from its directory 3ms
 ✓ packages/model/src/penpot-archive.test.ts > .penpot archives > the files come back as Penpot's API gives them: pages in their order with their shapes, colours, media, the stored bytes 2ms
 ✓ packages/model/src/penpot-archive.test.ts > .penpot archives > an older file's forms are made today's: the image shape a picture fill, the commands path data, the leaf's colour, black by default, flows from the options, shadows reordered 5ms
 ✓ packages/model/src/penpot-archive.test.ts > .penpot archives > Penpot 1's binary format and things that are not archives are refused with a reason 1ms
 ✓ packages/model/src/penpot-archive.test.ts > .penpot archives > new ids for the files and images: every reference follows 0ms
 ✓ packages/model/src/sticky-notes.test.ts > a new note: the sticky's parts, the placeholder faded, the author at the foot, the kind's colours 5ms
 ✓ packages/model/src/sticky-notes.test.ts > another kind: its colours and label; typed words at full ink, emptied back to the placeholder 2ms
 ✓ packages/model/src/sticky-notes.test.ts > a note from before the sticky look takes it, its words kept 2ms
 ✓ packages/model/src/sticky-notes.test.ts > every kind of note goes to the agent, with its kind 2ms
 ✓ packages/model/src/flatten.test.ts > a rectangle's outline: its corners, rounded by its radii, reduced where two would overlap (Penpot's) 2ms
 ✓ packages/model/src/flatten.test.ts > an ellipse's outline: four curves from the top round to it 0ms
 ✓ packages/model/src/flatten.test.ts > flatten: shapes made paths in their place, their id and look kept; a group's children in one path, the board left 7ms
 ✓ packages/model/src/flatten.test.ts > flatten: a turned rectangle's outline turned with it, the path's box around it; a text as its glyphs, filled as its first run 1ms
 ✓ packages/model/src/flatten.test.ts > stroke to path: each stroke a filled path beside its shape, the stroke gone; a group's strokes in a new group beside it 1ms
 ✓ packages/model/src/guides.test.ts > ruler guides > a page keeps them; malformed ones are left out 4ms
 ✓ packages/model/src/guides.test.ts > ruler guides > let go over a board, a guide belongs to it and counts from its edge; it goes along when the board moves 2ms
 ✓ packages/model/src/guides.test.ts > ruler guides > a board's guide is not drawn outside the board, on a rotated or nested board, or with the board gone 1ms
 ✓ packages/model/src/guides.test.ts > ruler guides > moved, recoloured and removed by id; a change drops the guides of boards no longer there 1ms
 ✓ packages/model/src/guides.test.ts > ruler guides > deleting a board takes its guides (and those of boards in it) in the same step; undone, both come back 1ms
 ✓ packages/model/src/guides.test.ts > ruler guides > Penpot's guides come in: a board's at the offset from its edge, a lost board's as a free one 0ms
 ✓ packages/model/src/guides.test.ts > ruler guides > a Penpot file's page guides come through the importer 1ms
 ✓ packages/model/src/guides.test.ts > ruler guides > shapes snap to guides, which draw no snap line of their own 1ms
 ✓ packages/model/src/versions.test.ts > versions > restoring makes the live document hold the version's design: nodes back, added ones gone, edits undone; comments stay 8ms
 ✓ packages/model/src/versions.test.ts > versions > the restore reaches another copy of the document as an ordinary change, and restoring again changes nothing 2ms
 ✓ packages/model/src/library-export.test.ts > a file's libraries: its copies' and its styles' 4ms
 ✓ packages/model/src/library-export.test.ts > detached: the copy a plain board, the fill a plain colour 3ms
 ✓ packages/model/src/library-export.test.ts > merged: the main on a page named after the library, the colour among the file's, both followed locally 2ms
 ✓ packages/model/src/library-export.test.ts > merged: a main holding a copy of another of the library's components brings that main too 1ms
 ✓ packages/model/src/library-export.test.ts > merged: a copy whose main the library lost keeps the library (to be cut); a colour it lost is a plain one 1ms
 ✓ packages/model/src/grid.test.ts > Penpot's grid cell tests > defaults 1ms
 ✓ packages/model/src/grid.test.ts > Penpot's grid cell tests > add-grid-track 1ms
 ✓ packages/model/src/grid.test.ts > Penpot's grid cell tests > remove-grid-column / row 0ms
 ✓ packages/model/src/grid.test.ts > Penpot's grid cell tests > cells-seq, get-free-cells, get-cells 0ms
 ✓ packages/model/src/grid.test.ts > Penpot's grid cell tests > in-cell, cell-by-row-column, get-cell-by-position 0ms
 ✓ packages/model/src/grid.test.ts > Penpot's grid cell tests > cells-by-row / cells-by-column 0ms
 ✓ packages/model/src/grid.test.ts > Penpot's grid cell tests > free-cell-shapes, get-cell-by-shape-id, swap-shapes, remap-grid-cells 0ms
 ✓ packages/model/src/grid.test.ts > Penpot's grid cell tests > create-cells, valid-area-cells, cells-coordinates 1ms
 ✓ packages/model/src/grid.test.ts > Penpot's grid cell tests > reorder-grid-children (children bottom first; the first cell's child on top), cell-less ones keep their places 0ms
 ✓ packages/model/src/grid.test.ts > Penpot's grid cell tests > assign-cells 0ms
 ✓ packages/model/src/grid.test.ts > Penpot's grid cell tests > check-deassigned-cells 0ms
 ✓ packages/model/src/grid.test.ts > Penpot's grid cell tests > cells-in-area, shapes-by-row / column 0ms
 ✓ packages/model/src/grid.test.ts > Penpot's grid cell tests > reorder-grid-column / row 0ms
 ✓ packages/model/src/grid.test.ts > cells beyond Penpot's tests > a new grid: two by two of a fraction, a cell for each place; the children (bottom first) fill them in reading order 1ms
 ✓ packages/model/src/grid.test.ts > cells beyond Penpot's tests > a gone child's cell empties and the children after it stay, placed by hand from then on (as Penpot); a new one takes the free cell 0ms
 ✓ packages/model/src/grid.test.ts > cells beyond Penpot's tests > a child pushed into a cell by hand: placed manually there, the ones after move on 0ms
 ✓ packages/model/src/grid.test.ts > cells beyond Penpot's tests > cells merged into an area take the cells' children on, Area mode names it, Auto splits it back 0ms
 ✓ packages/model/src/grid.test.ts > cells beyond Penpot's tests > a cell resized past the grid adds tracks; a track added under an area grows it 0ms
 ✓ packages/model/src/grid.test.ts > cells beyond Penpot's tests > a row duplicated after itself: its children's copies in the new row 0ms
 ✓ packages/model/src/grid.test.ts > cells beyond Penpot's tests > moving a column with its content carries the children; without, only the track 0ms
 ✓ packages/model/src/grid.test.ts > cells beyond Penpot's tests > a grid kept before the cells were Penpot's: ids, positions and the empty places filled 0ms
 ✓ packages/model/src/grid.test.ts > cells beyond Penpot's tests > a grid made over shapes takes its tracks from them (Penpot's calculate-params) 1ms
 ✓ packages/model/src/grid.test.ts > where the tracks fall (Penpot's calc-layout-data) > fixed, percent and fractions share the board less the padding and the gaps 1ms
 ✓ packages/model/src/grid.test.ts > where the tracks fall (Penpot's calc-layout-data) > an auto track takes its child's width and the free room; a fraction track never below its child 0ms
 ✓ packages/model/src/grid.test.ts > where the tracks fall (Penpot's calc-layout-data) > centred content starts in the middle; a cell's box and the cell under a point 0ms
 ✓ packages/model/src/board-grids.test.ts > a board's layout grids (Penpot's frame grids) > read as Penpot keeps them, old colours and kebab-case too; the unknown left out 2ms
 ✓ packages/model/src/board-grids.test.ts > a board's layout grids (Penpot's frame grids) > columns by Penpot's arithmetic: stretched twelve, packed left, centred, to the right, as many as fit 1ms
 ✓ packages/model/src/board-grids.test.ts > a board's layout grids (Penpot's frame grids) > a square grid's cells and lines; the lines shapes snap to; a hidden grid pulls nothing 0ms
 ✓ packages/model/src/board-grids.test.ts > a board's layout grids (Penpot's frame grids) > added, changed, removed on a board; another kind takes its defaults; a count or a width typed, Penpot's way 4ms
 ✓ packages/model/src/board-grids.test.ts > a board's layout grids (Penpot's frame grids) > Penpot's frame grids and a page's pixel grid colour come through the importer 1ms
 ✓ packages/model/src/board-grids.test.ts > Set as default: a page's own default for a kind; new grids, a change of kind and Use the default take it; Penpot's default-grids read 1ms
 ✓ packages/model/src/history-steps.test.ts > a step in Penpot's words: new, modified (the properties), moved, deleted; the undone ones after the done 5ms
 ✓ packages/model/src/history-steps.test.ts > past the undo limit the oldest steps go; the depth still counts them 4ms
 ✓ packages/model/src/asset-groups.test.ts > paths: split, the group and the name 1ms
 ✓ packages/model/src/asset-groups.test.ts > group, rename a group, ungroup (Penpot's add-group, rename-group, ungroup) 0ms
 ✓ packages/model/src/asset-groups.test.ts > the tree by paths, groups and items sorted either way 8ms
 ✓ packages/model/src/layout-reorder.test.ts > an arrow steps a flex child along the layout (→ down the list, ← up it; reversed the other way); only layout children 5ms
 ✓ packages/model/src/layout-reorder.test.ts > in a grid an arrow swaps a child with the one in the next cell that way 1ms
 ✓ packages/model/src/layout-reorder.test.ts > a drop into a flex row lands between the layers the point is between (the layout shows the top one first) 3ms
 ✓ packages/model/src/layer-context.test.ts > the selection's context first, then its parents' (nearest first), then the page's others 5ms
 ✓ packages/model/src/layer-context.test.ts > a layer's context travels in a .penpot as the old module's plugin data, and back 4ms
 ✓ packages/model/src/media-references.test.ts > MEDIA-AC12 shader current/recent pictures survive document decoding but never widen preview scope 7ms
 ✓ packages/model/src/media-references.test.ts > MEDIA-AC12 malformed shader metadata is ignored without scanning arbitrary picture strings 0ms
 ✓ packages/model/src/media-references.test.ts > MEDIA-AC4 render refs include image fills/strokes/text and exact custom font variants, not edit sources or metadata 1ms
 ✓ packages/model/src/media-references.test.ts > MEDIA-FILE known side maps survive encode/decode resource reads without widening previews 1ms
 ✓ packages/model/src/context.test.ts > the agent's context > notes are read with their words; the file's colours and type are counted without them 7ms
 ✓ packages/model/src/context.test.ts > the agent's context > a sitemap page's notes on its canvas are context notes too 1ms
 ✓ packages/model/src/context.test.ts > the agent's context > the project's context (sitemap briefs and files) goes with a message on every other page 1ms
 ✓ packages/model/src/children-index.test.ts > children stay right as the tree changes, and a property change keeps the index 5ms
 ✓ packages/model/src/children-index.test.ts > inside a transaction and in an observer the tree is the new one; a peer's update too 3ms
 ✓ packages/app/src/workspace/text-resize.test.ts > a corner makes an auto-width text Fixed, at the size it was dragged to 6ms
 ✓ packages/app/src/workspace/text-resize.test.ts > the width alone: auto-width becomes Auto height and asks to be measured; auto height keeps it 1ms
 ✓ packages/app/src/workspace/text-resize.test.ts > a Fixed text stays Fixed, whatever is dragged 1ms
 ✓ packages/model/src/search.test.ts > Penpot's layer search > names (any case) or the texts' words, in the layers panel's order 5ms
 ✓ packages/model/src/search.test.ts > Penpot's layer search > the seven filters, any of the chosen 1ms
 ✓ packages/model/src/search.test.ts > Penpot's layer search > replace: every match without regard to case, in a name or in a text's runs (the text renamed from its words) 1ms
 ✓ packages/model/src/boards.test.ts > a page is a design page unless marked 4ms
 ✓ packages/model/src/boards.test.ts > writing keeps only the elements whose version moved on; a stale copy never overwrites a newer one 1ms
 ✓ packages/model/src/boards.test.ts > two documents converge on the same elements; the observer tells its own writes by their origin 2ms
 ✓ packages/app/src/workspace/canvas-audit-offpage.test.ts > AUDIT-13 off-page export reports success even when its original images fail 5ms
 ✓ packages/model/src/flow.test.ts > nodes and wires > newFlowNode gives each type its own default data 2ms
 ✓ packages/model/src/flow.test.ts > nodes and wires > newFlowNode refuses an unknown type 0ms
 ✓ packages/model/src/flow.test.ts > nodes and wires > new nodes and edges get distinct string ids 1ms
 ✓ packages/model/src/flow.test.ts > nodes and wires > two new nodes never share their data object 0ms
 ✓ packages/model/src/flow.test.ts > nodes and wires > normalizeFlowNode fills missing data fields and keeps the node's own 0ms
 ✓ packages/model/src/flow.test.ts > nodes and wires > normalizeFlowNode rejects junk 0ms
 ✓ packages/model/src/flow.test.ts > nodes and wires > normalizeFlowEdge keeps only the wire's fields and rejects incomplete wires 0ms
 ✓ packages/model/src/flow.test.ts > nodes and wires > canWire only joins an output to an input of the same kind 0ms
 ✓ packages/model/src/flow.test.ts > nodes and wires > canWire refuses missing nodes and ports that don't exist 0ms
 ✓ packages/model/src/flow.test.ts > nodes and wires > canWire refuses wiring a node to itself 0ms
 ✓ packages/model/src/flow.test.ts > nodes and wires > canWire refuses a wire that would close a loop 0ms
 ✓ packages/model/src/flow.test.ts > what feeds a node > flowInputOf reads the words of a wired prompt 0ms
 ✓ packages/model/src/flow.test.ts > what feeds a node > flowInputOf gives the picture an upstream node holds, or null 0ms
 ✓ packages/model/src/flow.test.ts > what feeds a node > flowInputResultOf gives the upstream result for pictures and null for words 0ms
 ✓ packages/model/src/flow.test.ts > what feeds a node > flowSettingsOf gives what each kind of node runs with 0ms
 ✓ packages/model/src/flow.test.ts > the key of a picture > flowKeyOf is the same for the same inputs and settings 0ms
 ✓ packages/model/src/flow.test.ts > the key of a picture > flowKeyOf changes when the prompt wired in changes 0ms
 ✓ packages/model/src/flow.test.ts > the key of a picture > flowKeyOf changes with the node's own settings 0ms
 ✓ packages/model/src/flow.test.ts > the key of a picture > flowKeyOf changes downstream when the picture coming in changes 0ms
 ✓ packages/model/src/flow.test.ts > the key of a picture > flowKeyOf ignores the seed a randomly seeded picture happened to use 0ms
 ✓ packages/model/src/flow.test.ts > what a run runs > planFlowRun runs the whole chain when nothing has a picture yet 0ms
 ✓ packages/model/src/flow.test.ts > what a run runs > planFlowRun skips upstream nodes whose picture is current 0ms
 ✓ packages/model/src/flow.test.ts > what a run runs > planFlowRun always runs the node asked for, even when its picture is current 0ms
 ✓ packages/model/src/flow.test.ts > what a run runs > planFlowRun reruns a stale node and everything after it 0ms
 ✓ packages/model/src/flow.test.ts > what a run runs > planFlowRun reruns when the prompt has changed since the picture was made 0ms
 ✓ packages/model/src/flow.test.ts > what a run runs > planFlowRun takes a File with a picture as ready 0ms
 ✓ packages/model/src/flow.test.ts > what a run runs > planFlowRun says what is missing before anything runs 0ms
 ✓ packages/model/src/object-bounds.test.ts > a board fitted to a plain child takes its box; a hidden one inside a group is not counted (a hidden child of the board is, as in Penpot) 5ms
 ✓ packages/model/src/object-bounds.test.ts > Penpot's margins: a stroke's √2 rounded up; a drop shadow's own box and margin when the board clips 1ms
 ✓ packages/model/src/object-bounds.test.ts > a group's bounds take its children; a blur widens by twice its value 1ms
 ✓ packages/model/src/pages.test.ts > a copy's name is Penpot's: (copy), then (copy) 2, 3… 1ms
 ✓ packages/model/src/pages.test.ts > a divider is a name of three dashes or more, with or without a label 0ms
 ✓ packages/model/src/pages.test.ts > a page's own data is copied deep: the copy changes on its own 3ms
 ✓ packages/model/src/pages.test.ts > the own data of pages that are gone is pruned, and goes to no export meanwhile (audit 2026-10-29 #15) 2ms
 ✓ packages/model/src/scale-content.test.ts > proportional scale (Penpot's scale-content): texts, corners, strokes, effects, gaps and fixed tracks with the box 5ms
 ✓ packages/model/src/path-nodes.test.ts > commands and subpaths both ways: lines, curves, a closed curve back to the start 2ms
 ✓ packages/model/src/path-nodes.test.ts > add node: a node in the middle of every segment between picked nodes, a curve split keeping its shape 1ms
 ✓ packages/model/src/path-nodes.test.ts > delete node: the path rejoined round it; a closed one stays closed; a subpath of one node goes 0ms
 ✓ packages/model/src/path-nodes.test.ts > merge nodes: each run of joined picked nodes one node at their middle 0ms
 ✓ packages/model/src/path-nodes.test.ts > join nodes: a straight segment between picked end nodes, an open line closed by it 0ms
 ✓ packages/model/src/path-nodes.test.ts > separate nodes: the segment between picked nodes goes 0ms
 ✓ packages/model/src/path-nodes.test.ts > the bar's actions the picked nodes allow (Penpot's check-enabled) 1ms
 ✓ packages/model/src/path-edit.test.ts > a path's data and its points both ways: lines, curves, a closed shape with its explicit way back 2ms
 ✓ packages/model/src/path-edit.test.ts > points move with their handles; a handle's twin is mirrored unless free 1ms
 ✓ packages/model/src/path-edit.test.ts > deleting points; a subpath left with one goes; corner and curve points 0ms
 ✓ packages/model/src/path-edit.test.ts > a point put in on a segment keeps the curve's shape; the nearest place on the path 1ms
 ✓ packages/model/src/path-edit.test.ts > the pencil: fewer points, then a smooth path through them; the box as drawn 1ms
 ✓ packages/model/src/snap.test.ts > snapping > an edge within the threshold pulls to the other shape's edge, with a guide across both 2ms
 ✓ packages/model/src/snap.test.ts > snapping > centres snap too, and the nearest match wins 0ms
 ✓ packages/model/src/snap.test.ts > snapping > both axes snap on their own; nothing beyond the threshold 0ms
 ✓ packages/model/src/snap.test.ts > snapping > a point snaps like a box's edge (drawing, resizing) 0ms
 ✓ packages/model/src/snap.test.ts > snapping > a line met by two shapes spans all of them 0ms
 ✓ packages/model/src/snap.test.ts > equal gaps > a box near the gap its neighbour repeats pulls to it, with both gaps measured 0ms
 ✓ packages/model/src/snap.test.ts > equal gaps > a box between two neighbours pulls to the middle 0ms
 ✓ packages/model/src/snap.test.ts > equal gaps > shapes that do not share the span do not count; too far does not pull 0ms
 ✓ packages/model/src/snap.test.ts > equal gaps > the same along y 0ms
 ✓ packages/model/src/image-adjust.test.ts > image adjustments > nothing set changes nothing; values are kept within -1..1 and zeros dropped 1ms
 ✓ packages/model/src/image-adjust.test.ts > image adjustments > saturation -1 makes grey; +1 pushes colours apart 0ms
 ✓ packages/model/src/image-adjust.test.ts > image adjustments > exposure is stops of light: half way is one stop (twice / half the light), the ends two; contrast spreads from the middle grey 0ms
 ✓ packages/model/src/image-adjust.test.ts > image adjustments > a brighter exposure never darkens a channel value, a darker one never brightens it 1ms
 ✓ packages/model/src/image-adjust.test.ts > image adjustments > temperature warms (more red, less blue); tint goes magenta; shadows lift the dark 0ms
 ✓ packages/model/src/image-adjust.test.ts > image adjustments > a crop stays inside the picture; the whole picture is no crop 0ms
 ✓ packages/model/src/image-adjust.test.ts > image adjustments > a turn is kept as a quarter turn clockwise; no turn and no flip is nothing; a quarter turn swaps the sides 0ms
 ✓ packages/model/src/color-profile.test.ts > colour profile > is sRGB until set, and sRGB leaves no key 3ms
 ✓ packages/model/src/color-profile.test.ts > colour profile > converts between the spaces; P3's red is past sRGB's 1ms
stdout | packages/canvas/src/canvas-audit-loop.test.ts > AUDIT-06 a native render exception strands all present and future render waiters
AUDIT-06: promise pending, no queued frame, later redraw returns same stranded promise

 ✓ packages/canvas/src/canvas-audit-loop.test.ts > AUDIT-06 a native render exception strands all present and future render waiters 2ms
 ✓ packages/model/src/password.test.ts > a password needs 8 characters, both cases, a number and a symbol, in any alphabet 2ms
 ✓ packages/app/src/workspace/canvas-audit-restore.test.ts > AUDIT-18 pending text measure survives a changed restore and explicit history invalidation 8ms
 ✓ packages/model/src/distances.test.ts > a gap between two boxes is one measure across where they face, and nothing more side by side 1ms
 ✓ packages/model/src/distances.test.ts > boxes that cross measure between their edges on both axes 0ms
 ✓ packages/model/src/distances.test.ts > a box inside another measures to the container's four sides 0ms
 ✓ packages/model/src/distances.test.ts > equal edges give no measure 0ms
 ✓ packages/app/src/workspace/textKeys.test.ts > ⌘B picks the family's bold face, keeping italic; again, back to regular 1ms
 ✓ packages/app/src/workspace/textKeys.test.ts > ⌘I picks the italic face at the same weight, else the nearest; again, upright 0ms
 ✓ packages/app/src/workspace/textKeys.test.ts > a family with no such face, or none known: the plain weight and the italic flag 0ms
 ✓ packages/app/src/workspace/textKeys.test.ts > underline and line-through toggle, one replacing the other 0ms
 ✓ packages/model/src/save-protocol.test.ts > SAVE-AC3 malformed, oversized, unknown-version messages and invalid receipts are ignored 1ms

 Test Files  62 passed (62)
      Tests  589 passed (589)
   Start at  14:10:38
   Duration  4.67s (tests 36%, import 36%, transform 26%, worker 2%)

    Isolate  62 workers spawned · ~60ms startup each (spawn + environment, per file)
             at least ~1.81s faster with isolate: false — reuses workers across files instead of one per file


```

## Architecture check

```text
Architecture OK: 379 modules, 1437 local edges, 0 exact exceptions, 45 feature(s).

```

## Probe source: packages/app/src/workspace/canvas-audit-residency.test.ts

```typescript
import {afterEach, expect, test, vi} from 'vitest';
import type {Renderer, Shape} from '@module-build/canvas';
const f=vi.hoisted(()=>({loadImages:vi.fn(),loadFonts:vi.fn(),signal:{aborted:false}}));
vi.mock('./assets.ts',()=>({loadImages:f.loadImages,loadFonts:f.loadFonts,assetLifetime:()=>f.signal}));
import {createImageResidency} from './image-residency.ts';
const view={x:0,y:0,width:1024,height:1024,zoom:1,dpr:4};
const photo=(id:string,x=0)=>({id,type:'rect',x1:x,y1:0,x2:x+1024,y2:1024,fills:[{kind:'image',id:`img-${id}`,width:8192,height:8192}]}) as Shape;
function fixture(){
 const cached=new Map<string,number>();
 const r={disposed:false,maxImageSide:16384,renderUntilFull:async()=>{},setImageExport:vi.fn(),setImageDisplay:vi.fn(),clearImageCache:vi.fn(()=>cached.clear()),isImageCached:(id:string)=>cached.has(id),removeImage:vi.fn((id:string)=>cached.delete(id))} as unknown as Renderer;
 f.loadFonts.mockResolvedValue({failed:0});
 f.loadImages.mockImplementation(async(_r:Renderer,ss:Shape[],_draw:unknown,_scope:unknown,_view:unknown,quality?:Map<string,number>)=>{
  const ids=ss.flatMap(s=>(s.fills??[]).flatMap(f=>f.kind==='image'?[f.id]:[]));
  for(const id of ids)cached.set(id,quality?.get(id)??8192);
  return {wanted:ids.length,loaded:ids.length,failed:0,stored:ids};
 });
 return {r,cached,owner:createImageResidency(r,undefined,()=>{})};
}
afterEach(()=>{vi.resetAllMocks();vi.useRealTimers();f.signal.aborted=false;});
test('AUDIT-01 preview success plus high-resolution failure suppresses all future retries at same view',async()=>{
 vi.useFakeTimers();const {r,cached,owner}=fixture();
 f.loadImages.mockImplementationOnce(async()=>{cached.set('img-a',512);return {wanted:1,loaded:1,failed:0,stored:['img-a']};});
 f.loadImages.mockImplementationOnce(async()=>({wanted:1,loaded:0,failed:1,stored:[]}));
 await owner.update([photo('a')],view);
 expect(cached.get('img-a')).toBe(512);expect(f.loadImages).toHaveBeenCalledTimes(2);
 await vi.advanceTimersByTimeAsync(600_000);
 await owner.update([photo('a')],view);
 expect(f.loadImages).toHaveBeenCalledTimes(2);expect(r.isImageCached('img-a')).toBe(true);
 console.log('AUDIT-01: 512px remains; 0 retries after 10 minutes plus explicit same-view update');owner.dispose();
});
test('AUDIT-02 disposing page owners retains textures untracked by the next page budget',async()=>{
 const {r,cached,owner}=fixture();let current=owner;
 for(let i=0;i<6;i++){
  await current.update([photo(String(i))],view);current.dispose();
  current=createImageResidency(r,undefined,()=>{});
 }
 const bytes=[...cached.values()].reduce((n,e)=>n+e*e*4,0);
 expect(bytes).toBe(384*1024*1024);expect(r.removeImage).not.toHaveBeenCalled();
 console.log('AUDIT-02: six page owners retain 384 MiB of modeled raster copies; no removal');current.dispose();
});
test('AUDIT-03 sequential shown thumbnails exceed retained budget without eviction',async()=>{
 const {r,cached,owner}=fixture();const ss=Array.from({length:6},(_,i)=>photo(String(i),i*4000));
 await owner.update(ss,{...view,x:100_000});
 for(const s of ss)await owner.shown(s.id,4,()=>null);
 const bytes=[...cached.values()].reduce((n,e)=>n+e*e*4,0);
 expect(bytes).toBe(384*1024*1024);expect(r.removeImage).not.toHaveBeenCalled();
 console.log('AUDIT-03: shown() retains 384 MiB, above 256 MiB retention cap; no removal');owner.dispose();
});
test('AUDIT-04 shown returns a successful picture callback despite all images failing',async()=>{
 const {owner}=fixture();await owner.update([photo('a')],{...view,x:100_000});
 f.loadImages.mockResolvedValue({wanted:1,loaded:0,failed:1,stored:[]});
 const render=vi.fn(()=> 'incomplete-picture');
 expect(await owner.shown('a',1,render)).toBe('incomplete-picture');expect(render).toHaveBeenCalledOnce();
 console.log('AUDIT-04: missing media accepted as successful thumbnail');owner.dispose();
});
test('AUDIT-05 shown invokes old callback after page scene changes during load',async()=>{
 const {owner}=fixture();await owner.update([photo('a')],{...view,x:100_000});
 let release!:()=>void;
 f.loadImages.mockImplementationOnce(async()=>{await new Promise<void>(r=>release=r);return {wanted:1,loaded:0,failed:1,stored:[]};});
 const render=vi.fn(()=> 'old-id');const showing=owner.shown('a',1,render);
 await vi.waitFor(()=>expect(release).toBeTypeOf('function'));
 const update=owner.update([],view,true);release();
 expect(await showing).toBe('old-id');await update;expect(render).toHaveBeenCalledOnce();owner.dispose();
});

```

## Probe source: packages/app/src/workspace/canvas-audit-assets.test.ts

```typescript
import {afterEach,expect,test,vi} from 'vitest';
import type {Renderer,Shape} from '@module-build/canvas';
import {loadImages} from './assets.ts';
afterEach(()=>vi.unstubAllGlobals());
test('AUDIT-12 a limited quality map does not constrain other fills of the same shape',async()=>{
 const requested:string[]=[],uploads:{id:string,w:number}[]=[];const cached=new Set<string>();
 vi.stubGlobal('fetch',async(url:string)=>{requested.push(url);return new Response('bitmap',{headers:{'content-type':'image/png'}});});
 vi.stubGlobal('createImageBitmap',async(_blob:unknown,opts?:ImageBitmapOptions)=>({width:opts?.resizeWidth??4096,height:opts?.resizeHeight??4096,close(){}}));
 const r={disposed:false,profile:'srgb',isImageCached:(id:string)=>cached.has(id),storeImage:(_shape:string,id:string,b:{width:number})=>{cached.add(id);uploads.push({id,w:b.width});}} as unknown as Renderer;
 const shape={id:'a',type:'rect',x1:0,y1:0,x2:100,y2:100,fills:[{kind:'image',id:'preview',width:4096,height:4096},{kind:'image',id:'other',width:4096,height:4096}]} as Shape;
 await loadImages(r,[shape],()=>{},undefined,undefined,new Map([['preview',512]]));
 expect(uploads).toEqual([{id:'preview',w:512},{id:'other',w:4096}]);
 expect(requested.some(u=>u.endsWith('/other'))).toBe(true);
});

```

## Probe source: packages/app/src/workspace/canvas-audit-offpage.test.ts

```typescript
import {afterEach,expect,test,vi} from 'vitest';
const f=vi.hoisted(()=>({loadImages:vi.fn(),loadFonts:vi.fn(),r:{clearDrawingCache:vi.fn(),setShapes:vi.fn(),renderShapePixels:vi.fn(()=>({bytes:new Uint8Array([1]),width:1,height:1})),dispose:vi.fn()}}));
vi.mock('@module-build/canvas',()=>({Renderer:{init:()=>f.r}}));
vi.mock('./assets.ts',()=>({loadImages:f.loadImages,loadFonts:f.loadFonts}));
vi.mock('./engine.ts',()=>({freshEngine:async()=>({})}));
vi.mock('./renderers.ts',()=>({getRenderer:()=>null,pictureScope:()=>({fileId:'file-a'}),shapeOf:()=>null,whenFlushed:async()=>{}}));
import {Document,ROOT} from '@module-build/model';
import {shapePixels} from './offpage.ts';
afterEach(()=>{vi.useRealTimers();vi.unstubAllGlobals();});
test('AUDIT-13 off-page export reports success even when its original images fail',async()=>{
 vi.useFakeTimers();vi.stubGlobal('window',{document:{createElement:()=>({})},setTimeout,clearTimeout});
 const d=new Document();d.apply([{op:'create',id:'p',parent:ROOT,node:{type:'page'}},{op:'create',id:'r',parent:'p',node:{type:'rect',width:100,height:100,fills:[{kind:'image',id:'missing'}]}}]);
 f.loadImages.mockResolvedValue({wanted:1,loaded:0,failed:1});f.loadFonts.mockResolvedValue({wanted:0,loaded:0,failed:0});
 const output=await shapePixels(d,'r',1);
 expect(output?.bytes).toHaveLength(1);expect(f.r.renderShapePixels).toHaveBeenCalledOnce();
 await vi.runAllTimersAsync();d.doc.destroy();
});

```

## Probe source: packages/app/src/workspace/canvas-audit-restore.test.ts

```typescript
import {expect,test} from 'vitest';
import {Document,History,ROOT,defaultText,restoreInto} from '@module-build/model';
import {Editor} from './editor.ts';

test('AUDIT-18 pending text measure survives a changed restore and explicit history invalidation',()=>{
 const d=new Document();
 d.apply([{op:'create',id:'p',parent:ROOT,node:{type:'page'}},{op:'create',id:'t',parent:'p',node:{type:'text',width:100,height:20,text:defaultText('auto-width','Hello')}}]);
 const version=Document.fromUpdate(d.encode());
 const editor=new Editor(d,new History(d));
 try {
  editor.setTextStyle('t',{fontSize:60});
  expect(restoreInto(d.doc,version.doc)).toBeGreaterThan(0);
  editor.forgetHistory();
  expect(editor.history.canUndo).toBe(false);
  expect(editor.takeMeasure('t')).toMatch(/^textstyle:t:/);
 } finally {version.doc.destroy();d.doc.destroy();}
});

```

## Probe source: packages/canvas/src/canvas-audit-loop.test.ts

```typescript
import {afterEach,expect,test,vi} from 'vitest';
import {Renderer,type WasmModule} from './driver.ts';
afterEach(()=>vi.unstubAllGlobals());
test('AUDIT-06 a native render exception strands all present and future render waiters',async()=>{
 const frames:FrameRequestCallback[]=[];
 vi.stubGlobal('requestAnimationFrame',(f:FrameRequestCallback)=>frames.push(f));
 const r=new Renderer({_render:()=>{throw new Error('native failure');}} as unknown as WasmModule,{} as HTMLCanvasElement,{} as WebGL2RenderingContext,0);
 const first=r.renderUntilFull();let settled=false;void first.then(()=>settled=true,()=>settled=true);
 expect(()=>frames.shift()!(0)).toThrow('native failure');await Promise.resolve();
 expect(settled).toBe(false);expect(r.renderUntilFull()).toBe(first);expect(frames).toHaveLength(0);
 console.log('AUDIT-06: promise pending, no queued frame, later redraw returns same stranded promise');
});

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
import {Editor} from './src/workspace/editor';
import './src/styles.css';
const d=new Document(), page=crypto.randomUUID(),page2=crypto.randomUUID();
d.apply([page,page2].map((id,i)=>({op:'create',id,parent:ROOT,node:{type:'page',name:`Page ${i}`}})));
const editor=new Editor(d,new History(d,'audit'));
function App(){
 const [pid,setPage]=useState(page),[selection,setSelection]=useState<string[]>([]),[view,setView]=useState({x:0,y:0,zoom:1});
 Object.assign(window,{audit:{defaultText,applyTextStyle,d,editor,page,page2,pid,selection,setSelection,setPage,setView}});
 return <div className="workspace" style={{position:'relative',width:1000,height:700}}><Canvas document={d} pageId={pid} selection={selection} onSelect={setSelection} view={view} onView={setView} editor={editor} tool="move" boardNames={false} guides={false} pixelGrid={false} insets={{top:0,bottom:0,left:0,right:0}} /></div>;
}
createRoot(document.getElementById('root')!).render(<BrowserRouter><App/></BrowserRouter>);

```

## Probe source: packages/e2e/canvas-audit-recheck.mjs

```javascript
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(new URL('../app/package.json',import.meta.url));
const {default:react}=await import(require.resolve('@vitejs/plugin-react'));
const {createServer}=await import(require.resolve('vite'));
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const vite=await createServer({configFile:false,envFile:false,root:new URL('../app',import.meta.url).pathname,plugins:[react()],cacheDir:'/tmp/module-canvas2-vite-cache',server:{host:'127.0.0.1',port:0}});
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
 // A cancelled pointer is followed by movement without buttons and then an unrelated click.
 const id=await rect();await flush();
 console.log('fixture',await p.locator('canvas.engine').boundingBox(),await p.evaluate(()=>({view:window.__mb.view,shapes:window.__mb.sceneShapes.map(s=>({id:s.id,x:s.x1,y:s.y1})),at:document.elementFromPoint(150,150)?.outerHTML.slice(0,200)})));
 await p.mouse.move(150,150);await p.mouse.down();await p.mouse.move(180,150);
 await p.locator('canvas.engine').dispatchEvent('pointercancel',{pointerId:1,clientX:180,clientY:150,pointerType:'mouse',bubbles:true});
 await p.mouse.move(230,150);await p.mouse.up();await flush();
 const after=await p.evaluate(id=>window.audit.d.get(id).x,id);
 results.push({id:'AUDIT-07',case:'pointercancel does not cancel drag',originalX:100,actualX:after});console.log(results.at(-1));
 await reset();
 const board=await rect({type:'frame',x:100,y:100,width:100,height:100,clipContent:true});
 const outside=await rect({x:180,y:120,width:150,height:50},board);await flush();
 await p.keyboard.down('Meta');await p.mouse.click(260,140);await p.keyboard.up('Meta');await flush();
 const selected=await p.evaluate(()=>window.audit.selection);
 results.push({id:'AUDIT-08',case:'clipped-out region selects invisible child',selected,child:outside});assert.ok(!selected.includes(outside));
 await reset();
 const locked=await rect({type:'frame',x:100,y:100,width:200,height:200,locked:true});
 const child=await rect({x:120,y:120,width:50,height:50},locked);await flush();
 await p.keyboard.down('Meta');await p.mouse.click(140,140);await p.keyboard.up('Meta');await flush();
 const lockedSelection=await p.evaluate(()=>window.audit.selection);
 await p.keyboard.press('ArrowRight');await flush();
 results.push({id:'AUDIT-09',case:'deep-select enters locked ancestor then arrow moves child',selected:lockedSelection,child,x:await p.evaluate(id=>window.audit.d.get(id).x,child)});
 // Inspect actual outcome rather than assuming parent lock contract.
 await reset();
 const triangle=await rect({type:'path',x:100,y:100,width:100,height:100,pathData:'M100 100 L200 100 L100 200 Z'});await flush();
 await p.mouse.click(190,190);await flush();
 const triangleSelection=await p.evaluate(()=>window.audit.selection);
 results.push({id:'AUDIT-10',case:'empty region of triangular path bounding box selects triangle',selected:triangleSelection,triangle});assert.ok(!triangleSelection.includes(triangle));
 const oldPath=await p.evaluate(id=>window.__mb.renderer.shapeToPath(id),triangle);
 await p.evaluate(id=>window.audit.editor.apply([{op:'update',id,node:{pathData:null}}]),triangle);await flush();
 const cleared=await p.evaluate(id=>({model:window.audit.d.get(id).pathData??null,renderer:window.__mb.renderer.shapeToPath(id)}),triangle);
 results.push({id:'AUDIT-14',case:'cleared path retains old native geometry',before:oldPath,...cleared});
 // Gate actual Image.onload measurement, then switch pages before continuing the dropped image.
 await reset();
 await p.evaluate(()=>{
  const NativeImage=window.Image;window.auditNativeImage=NativeImage;window.auditReleaseMeasures=[];
  window.Image=class extends NativeImage{
   set onload(fn){super.onload=()=>window.auditReleaseMeasures.push(()=>fn.call(this));}
  };
  const canvas=document.createElement('canvas');canvas.width=32;canvas.height=32;
  canvas.toBlob(blob=>{const dt=new DataTransfer();dt.items.add(new File([blob],'audit.png',{type:'image/png'}));document.querySelector('canvas.engine').dispatchEvent(new DragEvent('drop',{dataTransfer:dt,clientX:400,clientY:400,bubbles:true}));});
 });
 await p.waitForFunction(()=>window.auditReleaseMeasures.length>0);
 await p.evaluate(()=>window.audit.setPage(window.audit.page2));await flush();
 await p.evaluate(()=>window.auditReleaseMeasures.splice(0).forEach(f=>f()));
 await p.waitForFunction(()=>window.audit.d.childrenOf(window.audit.page).length>0);
 await flush();
 results.push(await p.evaluate(()=>({id:'AUDIT-11',case:'drop finishes on old page after navigation',active:window.audit.pid,oldPage:window.audit.page,oldPageChildren:window.audit.d.childrenOf(window.audit.page),activeChildren:window.audit.d.childrenOf(window.audit.page2),selected:window.audit.selection})));
 await p.evaluate(()=>{window.Image=window.auditNativeImage;});
 // Native WebGL textures survive a page switch, independent of the mocked budget probe.
 const residency=await p.evaluate(async()=>{
  const a=window.audit,r=window.__mb.renderer;
  const c=new OffscreenCanvas(256,256);c.getContext('2d').fillRect(0,0,256,256);
  const bitmap=await createImageBitmap(c),img=crypto.randomUUID();
  const id=crypto.randomUUID();a.editor.apply([{op:'create',id,parent:a.page2,node:{type:'rect',x:10,y:10,width:256,height:256}}]);
  await new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok)));
  r.storeImage(id,img,bitmap);bitmap.close();
  const before=r.imageTextureBytes;a.setPage(a.page);
  await new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok)));
  return {id:'AUDIT-02-native',before,after:r.imageTextureBytes,cached:r.isImageCached(img),sameRenderer:r===window.__mb.renderer};
 });results.push(residency);
 await p.screenshot({path:'/tmp/module-canvas-audit.png'});
 console.log(JSON.stringify({results,errors},null,2));
 await writeFile('/tmp/module-canvas2-recheck.json',JSON.stringify({results,errors},null,2));
}finally{await browser?.close();await vite.close();}

```

## Probe source: packages/e2e/canvas-audit-continuation.mjs

```javascript
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(new URL('../app/package.json',import.meta.url));
const {default:react}=await import(require.resolve('@vitejs/plugin-react'));
const {createServer}=await import(require.resolve('vite'));
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const vite=await createServer({configFile:false,envFile:false,root:new URL('../app',import.meta.url).pathname,plugins:[react()],cacheDir:'/tmp/module-canvas2-new-vite-cache',server:{host:'127.0.0.1',port:0}});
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

 // AUDIT-15: edits to an off-page boolean are derived from the currently shown page's renderer.
 const boolIds=await p.evaluate(()=>{
  const a=window.audit,b=crypto.randomUUID(),c=crypto.randomUUID();
  a.d.apply([{op:'create',id:b,parent:a.page2,node:{type:'bool',name:'Other page bool',boolType:'union',x:100,y:100,width:100,height:100,pathData:'M100 100L200 100L200 200L100 200Z'}},{op:'create',id:c,parent:b,node:{type:'rect',x:100,y:100,width:100,height:100}}]);
  return {b,c};
 });await flush();
 const beforeBool=await p.evaluate(({b})=>window.audit.d.get(b).pathData,boolIds);
 await p.evaluate(({c})=>window.audit.editor.apply([{op:'update',id:c,node:{x:110}}]),boolIds);await flush();
 const afterBool=await p.evaluate(({b,c})=>({path:window.audit.d.get(b).pathData??null,childX:window.audit.d.get(c).x,active:window.audit.pid,page:window.audit.d.get(b).page}),boolIds);
 results.push({id:'AUDIT-15',before:beforeBool,after:afterBool});assert.equal(afterBool.path,null);
 // AUDIT-16: off-page layout requests are consumed without applying or retaining them.
 const layout=await p.evaluate(()=>{
  const a=window.audit,f=crypto.randomUUID(),one=crypto.randomUUID(),two=crypto.randomUUID();
  const flex={dir:'column',rowGap:0,columnGap:0,padding:[0,0,0,0],alignItems:'start',justifyContent:'start',alignContent:'start'};
  a.d.apply([{op:'create',id:f,parent:a.page2,node:{type:'frame',x:400,y:100,width:100,height:200,flex}},...[[one,100],[two,120]].map(([id,y])=>({op:'create',id,parent:f,node:{type:'rect',x:400,y,width:100,height:20}}))]);
  return {f,one,two,flex};
 });await flush();
 await p.evaluate(({f,flex})=>window.audit.editor.apply([{op:'update',id:f,node:{flex:{...flex,rowGap:40}}}]),layout);await flush();
 results.push(await p.evaluate(({f,one,two})=>({id:'AUDIT-16',gap:window.audit.d.get(f).flex.rowGap,childYs:[one,two].map(id=>window.audit.d.get(id).y),pending:window.audit.editor.takeReflows().size}),layout));
 assert.equal(results.at(-1).gap,40);assert.deepEqual(results.at(-1).childYs,[100,120]);assert.equal(results.at(-1).pending,0);
 // AUDIT-17: font-dependent geometry arrives after another edit, creating an extra undo step.
 let releaseFont;let requested=false;
 const fontBytes=await (await import('node:fs/promises')).readFile('/System/Library/Fonts/Supplemental/Arial.ttf');
 await p.route('**/api/fonts/custom-11111111-1111-4111-8111-111111111111/**',async route=>{requested=true;await new Promise(r=>releaseFont=r);await route.fulfill({body:fontBytes,contentType:'font/ttf'});});
 const text=await p.evaluate(async()=>{
  const {defaultText}=window.audit;
  const a=window.audit,id=crypto.randomUUID();
  a.d.apply([{op:'create',id,parent:a.page,node:{type:'text',name:'Hello',x:100,y:100,width:100,height:20,text:defaultText('auto-width','Hello')}}]);return id;
 });await flush();
 const other=await rect({x:500,y:300});await flush();
 await p.evaluate(id=>{const a=window.audit,dim=window.__mb.renderer.textDimensions(id);a.editor.setSize(id,dim.width,dim.height);},text);await flush();
 await p.evaluate(id=>{window.audit.editor.clearUndo();window.audit.editor.setTextStyle(id,{fontRef:'custom-11111111-1111-4111-8111-111111111111',fontSize:60});},text);
 await flush();
 for(let i=0;i<100&&!requested;i++)await new Promise(r=>setTimeout(r,10));assert.ok(requested);
 await p.evaluate(id=>window.audit.editor.moveBy([id],10,0),other);await flush();
 const beforeFont=await p.evaluate(()=>window.audit.editor.steps());
 releaseFont();await p.waitForFunction(id=>window.audit.d.get(id).width>100,text);await flush();
 const afterFont=await p.evaluate(()=>window.audit.editor.steps());
 await p.evaluate(()=>window.audit.editor.undo());await flush();
 const afterUndo=await p.evaluate(({text,other})=>({fontSize:window.audit.d.get(text).text.paragraphs[0].spans[0].fontSize,textWidth:window.audit.d.get(text).width,otherX:window.audit.d.get(other).x,canRedo:window.audit.editor.history.canRedo}),{text,other});
 results.push({id:'AUDIT-17',beforeSteps:beforeFont.done,afterSteps:afterFont.done,afterUndo});
 assert.equal(beforeFont.done,2);assert.equal(afterFont.done,3);assert.equal(afterUndo.fontSize,60);assert.equal(afterUndo.otherX,510);assert.ok(afterUndo.textWidth<40);
 // AUDIT-19: initial font completion reuses the scene captured before a text was moved.
 let releaseInitial;let initialRequested=false;
 await p.route('**/api/fonts/custom-22222222-2222-4222-8222-222222222222/**',async route=>{initialRequested=true;await new Promise(r=>releaseInitial=r);await route.fulfill({body:fontBytes,contentType:'font/ttf'});});
 const initialText=await p.evaluate(()=>{
  const a=window.audit,id=crypto.randomUUID(),text=a.applyTextStyle(a.defaultText('auto-width','Hello'),{fontRef:'custom-22222222-2222-4222-8222-222222222222'});
  a.d.apply([{op:'create',id,parent:a.page2,node:{type:'text',x:100,y:400,width:100,height:20,text}}]);
  a.setPage(a.page2);return id;
 });
 for(let i=0;i<1000&&!initialRequested;i++)await new Promise(r=>setTimeout(r,10));assert.ok(initialRequested);await flush();
 await p.evaluate(id=>{window.audit.editor.moveBy([id],200,0);const r=window.__mb.renderer,original=r.setSelrect.bind(r);window.auditSelrectCalls=[];r.setSelrect=(id,...args)=>{window.auditSelrectCalls.push({id,args});return original(id,...args);};},initialText);await flush();
 const movedText=await p.evaluate(id=>({modelX:window.audit.d.get(id).x,dimensions:window.__mb.renderer.textDimensions(id)}),initialText);
 releaseInitial();await p.waitForFunction(()=>window.__mb.pending===0);await flush();
 const afterInitial=await p.evaluate(id=>({modelX:window.audit.d.get(id).x,dimensions:window.__mb.renderer.textDimensions(id),selrectCalls:window.auditSelrectCalls.filter(c=>c.id===id)}),initialText);
 results.push({id:'AUDIT-19-REJECTED',before:movedText,after:afterInitial});
 assert.equal(afterInitial.modelX,300);assert.equal(afterInitial.dimensions.x,300);assert.ok(afterInitial.selrectCalls.every(c=>c.args[0]===300));assert.deepEqual(errors,[]);
 // Serializing complete results makes the findings portable independently of this running fixture.
 console.log(JSON.stringify({results,errors},null,2));
 await writeFile('/tmp/module-canvas2-new-browser.json',JSON.stringify({results,errors},null,2));
}finally{await browser?.close();await vite.close();}

```

