<!-- Звірка з Penpot 2.18.3 (shortcuts), 2026-10-15: склав фоновий агент Claude Code, читаючи код Penpot (~/.cache/penpot-frontend) і module.build-next (коміт 625c05d / 138d313). Лише читання; кожен YES/PARTIAL з file:line. -->

# Keyboard shortcuts: Penpot 2.18.3 vs module.build-next

Checked 2026-10-15. module.build-next is at `625c05d`. Penpot sources are under `~/.cache/penpot-frontend/src/penpot/frontend/src/app/main/data/`. The rewrite's paths are relative to `~/module.build-next/packages/`.

The rewrite has no shortcut registry. Keys are handled in these places:

- the design canvas: `app/src/workspace/Canvas.tsx:594-790`, and `Canvas.tsx:1939-2010` while a text is being edited;
- the workspace frame: `app/src/routes/Workspace.tsx:462-484`, with the tool letters from `app/src/workspace/tools.ts:33`;
- Present: `app/src/routes/Present.tsx:331-361`;
- the dashboard: `app/src/routes/Dashboard.tsx:152-179`.

There's no shortcuts help panel. Keys appear only as hints in menus and tooltips (`keys={[...]}`).

Statuses are judged on the **design page**, which is Penpot's workspace. The Board (Excalidraw), Sitemap and Flow pages have their own small key sets. Those are mentioned only where they differ.

Mac notation: ⌘ = meta, ⌥ = alt, ⇧ = shift.

## Counts

| Source file | Total | YES | PARTIAL | NO | N/A |
|---|---:|---:|---:|---:|---:|
| workspace/shortcuts.cljs (base 104 + opacity 10 + debug 1) | 115 | 47 | 26 | 41 | 1 |
| workspace/text/shortcuts.cljs (merged into the workspace set) | 6 | 0 | 3 | 3 | 0 |
| workspace/path/shortcuts.cljs (path edit mode) | 27 | 0 | 0 | 27 | 0 |
| workspace/grid_layout/shortcuts.cljs (grid edit mode) | 8 | 0 | 0 | 8 | 0 |
| viewer/shortcuts.cljs | 13 | 0 | 4 | 8 | 1 |
| dashboard/shortcuts.cljs | 5 | 0 | 1 | 4 | 0 |
| **All** | **174** | **47** | **34** | **91** | **2** |

How to read the counts:

- **Path file:** 10 of the 27 are real node commands. The other 17 repeat global keys (undo, zoom, arrows, Esc, Enter) inside path edit mode. The rewrite has no path edit mode, so all 27 are NO.
- **Grid layout file:** all 8 are Esc, undo and zoom keys inside the on-canvas grid edit mode. The rewrite has no such mode: grid layouts are edited only in Properties.
- **Opacity:** the 10 opacity keys count as 10 NO.

---

## workspace/shortcuts.cljs

### Edit

| Penpot id | keys | what | status | where in rewrite / note |
|---|---|---|---|---|
| :undo | ⌘Z | undo | YES | Canvas.tsx:637-639; menu Workspace.tsx:605. e2e: structure.mjs (and most scripts) |
| :redo | ⇧⌘Z, ⌘Y | redo | PARTIAL | ⇧⌘Z works (Canvas.tsx:638). ⌘Y isn't bound. e2e: structure.mjs |
| :clear-undo | ⌥Q | clear undo history | NO | — |
| :copy | ⌘C | copy selection | YES | Canvas.tsx:702-705 (Clipboard API) plus the copy event at 775-780. e2e: structure.mjs |
| :copy-link | ⇧⌥C | copy a link to the selected shape | NO | — |
| :cut | ⌘X | cut | YES | Canvas.tsx:702-705, 775-780. e2e: structure.mjs |
| :paste | ⌘V | paste (handled by the paste event) | YES | Canvas.tsx:746-774: own shapes, Figma clipboard, images, SVG, plain text. e2e: structure.mjs, figma-paste.mjs, paste-svg.mjs |
| :paste-replace | ⇧⌘V | paste replacing the selection | NO | The browser's paste event does a normal paste; Shift is ignored (Canvas.tsx:746) |
| :copy-props | ⌥⌘C | copy style properties | NO | Canvas.tsx:702 excludes ⌥ |
| :paste-props | ⌥⌘V | paste style properties | NO | — |
| :delete | Del, ⌫ | delete selection | YES | Canvas.tsx:723-728. As in Penpot, a hovered guide is deleted first. e2e: edit.mjs, select.mjs, rulers-guides.mjs |
| :duplicate | ⌘D | duplicate, or add a variant | PARTIAL | Canvas.tsx:700-701 → editor.ts:545-557 duplicates. On selected variants Penpot adds a new variant (`duplicate-or-add-variant`); the rewrite makes a copy. Adding a variant is only a Properties button (Properties.tsx:460-465). e2e: components.mjs, structure.mjs |
| :start-editing | ↵ | enter the selection | PARTIAL | Only opens a text for typing (Canvas.tsx:729-730). Penpot also selects the children of a group, board or bool (and of a multi-selection) and enters path editing on other shapes. Double-click does the children part (Canvas.tsx:1743-1758) |
| :show-measure | ⌥ held (also ".") | show distances | YES | Canvas.tsx:623-631, 2245-2253. "." isn't bound. e2e: distances.mjs, transform.mjs |
| :escape | Esc | stop drawing and deselect | PARTIAL | Canvas.tsx:731-734 undoes one thing per press: editing, then tool, then selection. Penpot drops the tool and deselects in one press |
| :find | ⌘F | find layers | YES | Workspace.tsx:474 → FindPanel.tsx: layer names and texts, this page or all pages. e2e: search.mjs |
| :find-and-replace | ⌘H | find and replace | PARTIAL | Replace lives in the ⌘F panel (FindPanel.tsx:1-7, 155). ⌘H isn't bound |

### Modify layers

| Penpot id | keys | what | status | where in rewrite / note |
|---|---|---|---|---|
| :rename | ⌥N | rename selected layer | YES | Canvas.tsx:684-687 → Layers.tsx:78-85. Needs exactly one selected layer and the Layers tab mounted. e2e: shape-ops.mjs |
| :group | ⌘G | group | YES | Canvas.tsx:651-659. e2e: structure.mjs, group-frame.mjs |
| :ungroup | ⇧G | ungroup | YES | Canvas.tsx:660-661. ⇧⌘G also ungroups (Canvas.tsx:655). e2e: group-frame.mjs, structure.mjs |
| :mask | ⌘M | mask | YES | Canvas.tsx:673-679. e2e: shape-ops.mjs |
| :unmask | ⇧⌘M | unmask | YES | Canvas.tsx:675. e2e: shape-ops.mjs |
| :create-component-variant | ⌘K | create component, or variant | PARTIAL | Canvas.tsx:688-699: makes a component, and mains become a variant set. Two differences from Penpot: (1) on selected variants Penpot adds a new variant, while the rewrite wraps them in a new component; (2) the rewrite turns several mains into one variant set, while Penpot does that only for a single main. e2e: components.mjs |
| :detach-component | ⇧⌘K | detach instance | YES | Canvas.tsx:691. e2e: components.mjs |
| :flip-vertical | ⇧V | flip vertical | YES | Canvas.tsx:670-672. e2e: shape-ops.mjs |
| :flip-horizontal | ⇧H | flip horizontal | YES | Canvas.tsx:670-672. e2e: shape-ops.mjs, group-frame.mjs |
| :bring-forward | ⌘↑ | move one step up | YES | Canvas.tsx:706-708 (also ⌘]). e2e: structure.mjs |
| :bring-backward | ⌘↓ | move one step down | YES | Canvas.tsx:706-708 (also ⌘[). e2e: structure.mjs |
| :bring-front | ⇧⌘↑ | bring to front | YES | Canvas.tsx:706-708. e2e: structure.mjs |
| :bring-back | ⇧⌘↓ | send to back | YES | Canvas.tsx:706-708. e2e: structure.mjs |
| :move-fast-up | ⇧↑ (⇧⌥↑) | nudge up by the big step | PARTIAL | Canvas.tsx:720-722 always shifts x/y by 10. Penpot reorders a child of a flex or grid layout instead of moving it (transforms.cljs:1131-1148), and reads the step from the profile (`:nudge {:big 10 :small 1}`) |
| :move-fast-down | ⇧↓ (⇧⌥↓) | nudge down by the big step | PARTIAL | Same as :move-fast-up |
| :move-fast-right | ⇧→ (⇧⌥→) | nudge right by the big step | PARTIAL | Same as :move-fast-up |
| :move-fast-left | ⇧← (⇧⌥←) | nudge left by the big step | PARTIAL | Same as :move-fast-up |
| :move-unit-up | ↑ (⌥↑) | nudge up by 1 | PARTIAL | Same as :move-fast-up, with a step of 1. e2e: select.mjs (→) |
| :move-unit-down | ↓ (⌥↓) | nudge down by 1 | PARTIAL | Same as :move-unit-up |
| :move-unit-left (bound to →) | → (⌥→) | nudge right by 1 | PARTIAL | Same as :move-unit-up. Penpot's id says left but the key and action are right |
| :move-unit-right (bound to ←) | ← (⌥←) | nudge left by 1 | PARTIAL | Same as :move-unit-up |
| :artboard-selection | ⌥⌘G | put a board around the selection | YES | Canvas.tsx:652-654. e2e: structure.mjs |
| :toggle-layout-flex | ⇧A | add or remove a flex layout | PARTIAL | Canvas.tsx:662-669 → editor.ts:579-610 matches Penpot (wraps the selection or adds the layout to a board). Exception: on a board with a **grid** layout, Penpot removes the layout, but the rewrite adds flex on top. e2e: layout.mjs |
| :toggle-layout-grid | ⇧⌘A | add or remove a grid layout | NO | ⇧⌘A selects all in the rewrite (Canvas.tsx:649 doesn't check Shift). A grid layout can only be added from Properties (Properties.tsx:903) |

### Tools

| Penpot id | keys | what | status | where in rewrite / note |
|---|---|---|---|---|
| :draw-frame | F (also B, A) | board tool | PARTIAL | F works (tools.ts:33). B and A aren't bound. e2e: tools.mjs |
| :move | V | move tool | YES | tools.ts:33 |
| :draw-rect | R | rectangle | YES | tools.ts:33. e2e: tools.mjs |
| :draw-ellipse | E | ellipse | PARTIAL | The rewrite uses **O** (tools.ts:14, 33). E isn't bound on design pages. e2e: tools.mjs, shape-ops.mjs (with "o") |
| :draw-text | T | text tool, or edit the selected text | PARTIAL | T only picks the Text tool (tools.ts:33). Penpot's T on a selected text starts editing it. e2e: text-props.mjs, text-range.mjs |
| :draw-path | P | path (pen) tool | NO | P picks the Pen item on the rail (tools.ts:21, 33), but the canvas doesn't draw with it: the pointer code at Canvas.tsx:1009-1025 handles only hand, comment, image and draw tools. tools.ts:4-5 says the pens "wait for their stages" |
| :draw-line | L | line | YES | Canvas.tsx:1322-1356. e2e: tools.mjs, shape-ops.mjs, stroke.mjs |
| :draw-arrow | ⇧L | arrow | YES | tools.ts:33. e2e: tools.mjs. Penpot binds ⇧L twice (see :toggle-lock-size) |
| :draw-curve | ⇧C | curve (pencil) | NO | ⇧C isn't bound. The Pencil (⇧P) is a rail item that doesn't draw |
| :add-comment | C | comments tool | YES | tools.ts:33, Workspace.tsx:727. e2e: comments.mjs, comments-full.mjs |
| :toggle-comments-visibility | ⇧⌘C | show or hide comments | NO | — |
| :insert-image | ⇧K | insert an image | PARTIAL | **I** picks the Image tool, then a click opens the file picker (Canvas.tsx:1020-1024). ⇧K isn't bound. e2e: tools.mjs |
| :toggle-visibility | ⇧⌘H | hide or show the selection | YES | Canvas.tsx:709-710. e2e: structure.mjs |
| :toggle-lock | ⇧⌘L | lock or unlock the selection | YES | Canvas.tsx:711-712. e2e: structure.mjs |
| :toggle-lock-size | ⇧L | lock proportions | NO | The only ratio lock is the "Keep the ratio" toggle in Properties (Properties.tsx:612, 784), which isn't saved with the shape. ⇧L is the arrow tool, and Penpot binds ⇧L to both |
| :scale | K | scale tool (scales text and strokes) | NO | No scale mode |
| :open-color-picker | I | eyedropper for the selected shape | NO | I is the Image tool in the rewrite (tools.ts:33). The eyedropper is a button inside ColorPopover.tsx:356-413 |
| :toggle-focus-mode | ⇧F | focus mode | NO | No focus mode |

### Alignment

| Penpot id | keys | what | status | where in rewrite / note |
|---|---|---|---|---|
| :align-left | ⌥A | align left | YES | Canvas.tsx:187, 713-714 → model structure.ts:469-493. A single shape aligns to its board, as in Penpot. e2e: transform.mjs |
| :align-right | ⌥D | align right | YES | Same as :align-left. e2e: transform.mjs |
| :align-top | ⌥W | align top | YES | Same as :align-left |
| :align-hcenter | ⌥H | align horizontal centre | YES | Same as :align-left |
| :align-vcenter | ⌥V | align vertical centre | YES | Same as :align-left |
| :align-bottom | ⌥S | align bottom | YES | Same as :align-left |
| :h-distribute | ⇧⌘⌥H | distribute horizontally | YES | Canvas.tsx:715-716 → structure.ts:497. e2e: transform.mjs |
| :v-distribute | ⇧⌘⌥V | distribute vertically | YES | Same as :h-distribute |

### Main menu

| Penpot id | keys | what | status | where in rewrite / note |
|---|---|---|---|---|
| :toggle-rulers | ⇧⌘R | rulers | PARTIAL | The rewrite uses **⇧R** (Workspace.tsx:475, menu 610). ⇧⌘R falls through to the browser's hard reload. e2e: rulers-guides.mjs |
| :select-all | ⌘A | select all (siblings of the selection, or the whole page) | YES | Canvas.tsx:649-650, 871-880. e2e: select.mjs |
| :toggle-guides | ⌘' (also ⌘[ via keycode 219; ⇧⌘\ via `on-display-guides-keydown`) | show or hide guides | YES | Workspace.tsx:476. The other bindings aren't. e2e: rulers-guides.mjs |
| :toggle-alignment | ⌘\ | dynamic alignment (snapping) on or off | NO | ⌘\ collapses the panels in the rewrite (Workspace.tsx:468-471). Snapping can only be suspended by holding ⌘ while dragging (Canvas.tsx:1231) |
| :thumbnail-set | ⇧T | use the selected board as the file thumbnail | NO | The thumbnail is captured automatically from the first page (Workspace.tsx:412-421) |
| :show-pixel-grid | ⇧, | pixel grid | PARTIAL | The rewrite uses **⇧'** (Workspace.tsx:477, menu 609). e2e: guides-grids.mjs |
| :snap-pixel-grid | , | snap to the pixel grid | NO | — |
| :export-shapes | ⇧⌘E | export dialog | YES | Workspace.tsx:473. e2e: export.mjs |
| :toggle-snap-ruler-guide | ⇧⌘G | snap to ruler guides | NO | ⇧⌘G ungroups in the rewrite (Canvas.tsx:655) |
| :toggle-snap-guides | ⇧⌘' | snap to guides | NO | — |
| :show-shortcuts | ? | shortcuts panel | NO | There's no shortcuts panel |

### Panels

| Penpot id | keys | what | status | where in rewrite / note |
|---|---|---|---|---|
| :toggle-layers | ⌥L | Layers tab | NO | Left tabs can only be clicked |
| :toggle-assets | ⌥I | Assets tab | NO | — |
| :toggle-history | ⌥⌘H | history panel | NO | Opened from the main menu (Workspace.tsx:600). On macOS the system takes ⌥⌘H |
| :toggle-colorpalette | ⌥P | colour palette bar | NO | There's no bottom palette. Colours are in the Assets tab |
| :toggle-textpalette | ⌥T | typography palette bar | NO | There's no bottom palette |
| :hide-ui | \ | hide the whole UI | PARTIAL | **⌘\\** collapses both side panels; the rail and the top bar stay (Workspace.tsx:468-471). Plain \ isn't bound |

### Zoom

| Penpot id | keys | what | status | where in rewrite / note |
|---|---|---|---|---|
| :increase-zoom | + = | zoom in | PARTIAL | ×1.25 around the middle of the view (Canvas.tsx:640). Penpot zooms ×1.3 around the pointer (zoom.cljs:51). The Sitemap, Flow and Board pages already use 1.3 |
| :decrease-zoom | - _ | zoom out | PARTIAL | Same as :increase-zoom (Canvas.tsx:641) |
| :reset-zoom | ⇧0 | zoom to 100% | PARTIAL | The design page uses plain **0** (Canvas.tsx:642, menu Workspace.tsx:613). ⇧0 isn't bound there. The Sitemap and Flow pages do use ⇧0 (SitemapPage.tsx:800, FlowPage.tsx:924). Plain 0 is also Penpot's opacity 100% |
| :fit-all | ⇧1 | zoom to fit all | YES | Canvas.tsx:643-645 |
| :zoom-selected | ⇧2 (also @, ") | zoom to the selection | YES | Canvas.tsx:646-648 (also @) |
| :zoom-lense-increase | Z held | zoom lens, in | YES | Canvas.tsx:613-622, 1003-1007. e2e: zoom-lens.mjs |
| :zoom-lense-decrease | ⌥Z held | zoom lens, out | YES | Canvas.tsx:616, 629. e2e: zoom-lens.mjs |

### Navigation

| Penpot id | keys | what | status | where in rewrite / note |
|---|---|---|---|---|
| :open-viewer | G V | open view mode | PARTIAL | **⌘↵** opens Present (Workspace.tsx:472). No G sequences exist anywhere |
| :open-inspect | G I | view mode, Inspect | NO | The rewrite has no Inspect mode |
| :open-comments | G C | view mode, Comments | NO | No key from the workspace. Present has C (see the viewer table) |
| :open-dashboard | G D | go to the dashboard | NO | — |
| :select-prev | ⇧Tab | select the previous shape | NO | Tab moves browser focus (theme-a11y.mjs) |
| :select-next | Tab | select the next shape | NO | Same as :select-prev |
| :select-parent-layer | ⇧↵ | select the parent | YES | Canvas.tsx:717-719 |

### Shape (boolean)

| Penpot id | keys | what | status | where in rewrite / note |
|---|---|---|---|---|
| :bool-union | ⌥⌘U | union | YES | Canvas.tsx:189, 680-683. e2e: shape-ops.mjs |
| :bool-difference | ⌥⌘D | difference | YES | Same as :bool-union. e2e: shape-ops.mjs |
| :bool-intersection | ⌥⌘I | intersection | YES | Same as :bool-union |
| :bool-exclude | ⌥⌘E | exclude | YES | Same as :bool-union |

### Theme, plugins, debug

| Penpot id | keys | what | status | where in rewrite / note |
|---|---|---|---|---|
| :toggle-theme | ⌥M | switch light/dark theme | NO | Theme is picked in the main menu (Workspace.tsx:615-618) |
| :plugins | ⌥⌘P | plugin manager | NO | The Plugins rail item has no key (tools.ts:25) |
| :preview-frame | ⌥⌘↵ | preview the selected board (Penpot debug builds only, `*assert*`) | N/A | Debug-only in Penpot. In the rewrite ⌥⌘↵ is caught by the ⌘↵ handler (Workspace.tsx:472, no ⌥ check) and presents the page |

### Opacity (opacity-shortcuts)

| Penpot id | keys | what | status | where in rewrite / note |
|---|---|---|---|---|
| :opacity-0 | 0 / num0 | opacity 100% | NO | 0 is zoom to 100% in the rewrite (Canvas.tsx:642) |
| :opacity-1 | 1 / num1 | opacity 10% | NO | — |
| :opacity-2 | 2 / num2 | opacity 20% | NO | — |
| :opacity-3 | 3 / num3 | opacity 30% | NO | 3 is the 3D tool in the rewrite (tools.ts:33). e2e: pen3d-layers.mjs |
| :opacity-4 | 4 / num4 | opacity 40% | NO | — |
| :opacity-5 | 5 / num5 | opacity 50% | NO | — |
| :opacity-6 | 6 / num6 | opacity 60% | NO | — |
| :opacity-7 | 7 / num7 | opacity 70% | NO | — |
| :opacity-8 | 8 / num8 | opacity 80% | NO | — |
| :opacity-9 | 9 / num9 | opacity 90% | NO | — |

---

## workspace/text/shortcuts.cljs

Penpot applies these keys to every selected text layer (and to text inside selected groups) without entering the text. The rewrite has them only while a text is open for typing (`Canvas.tsx:1939-1957`).

| Penpot id | keys | what | status | where in rewrite / note |
|---|---|---|---|---|
| :underline | ⌘U | toggle underline | PARTIAL | Works only while editing (Canvas.tsx:1949-1956). Does nothing with text layers selected. e2e: text-range.mjs |
| :line-through | ⌥⇧5 (the tooltip says ⌥⇧⌘5) | toggle strikethrough | NO | — |
| :font-size-inc | ⇧⌘. (shown as ⇧⌘>) | font size +1 | NO | — |
| :font-size-dec | ⇧⌘, (shown as ⇧⌘<) | font size −1 | NO | — |
| :bold | ⌘B | toggle bold | PARTIAL | Works only while editing. It sets weight 400 or 700; Penpot picks the font's own bold or black variant. e2e: text-range.mjs |
| :italic | ⌘I | toggle italic | PARTIAL | Works only while editing. It sets an italic flag; Penpot picks the font's italic variant. e2e: text-range.mjs |

---

## workspace/path/shortcuts.cljs

Penpot uses these keys in path edit mode, which it enters with ↵ or a double-click on a path, or while drawing with the pen. The rewrite has no path edit mode and no pen drawing. A double-click opens only texts and groups (Canvas.tsx:1743-1758). So every row is NO, including the ones that only repeat a global key inside the mode.

| Penpot id | keys | what | status | where in rewrite / note |
|---|---|---|---|---|
| :move-nodes | M | node move mode | NO | — |
| :draw-nodes | P | node draw mode | NO | — |
| :add-node | ⇧+ | add a node | NO | — |
| :delete-node | Del, ⌫ | delete a node | NO | — |
| :merge-nodes | ⌘J | merge nodes | NO | — |
| :join-nodes | J | join nodes | NO | — |
| :separate-nodes | K | separate nodes | NO | — |
| :make-corner | X | make a corner | NO | — |
| :make-curve | C | make a curve | NO | — |
| :snap-nodes | ⌘' | snap nodes | NO | — |
| :escape | Esc, V | leave path editing | NO | Mode-scoped |
| :start-editing | ↵ | leave path editing | NO | Mode-scoped |
| :undo | ⌘Z | undo within the path | NO | Mode-scoped (global ⌘Z exists) |
| :redo | ⇧⌘Z, ⌘Y | redo within the path | NO | Mode-scoped |
| :increase-zoom | + | zoom in | NO | Mode-scoped (global key exists) |
| :decrease-zoom | - | zoom out | NO | Mode-scoped |
| :reset-zoom | ⇧0 | 100% | NO | Mode-scoped |
| :fit-all | ⇧1 | fit all | NO | Mode-scoped |
| :zoom-selected | ⇧2 | fit selection | NO | Mode-scoped |
| :move-fast-up | ⇧↑ | move nodes by 10 | NO | Mode-scoped |
| :move-fast-down | ⇧↓ | move nodes by 10 | NO | Mode-scoped |
| :move-fast-right | ⇧→ | move nodes by 10 | NO | Mode-scoped |
| :move-fast-left | ⇧← | move nodes by 10 | NO | Mode-scoped |
| :move-unit-up | ↑ | move nodes by 1 | NO | Mode-scoped |
| :move-unit-down | ↓ | move nodes by 1 | NO | Mode-scoped |
| :move-unit-left (bound to →) | → | move nodes by 1 | NO | Mode-scoped |
| :move-unit-right (bound to ←) | ← | move nodes by 1 | NO | Mode-scoped |

---

## workspace/grid_layout/shortcuts.cljs

Penpot uses these keys in the on-canvas grid edit mode, where you edit cells on the board. The rewrite edits a grid layout only in Properties (`Properties.tsx:223`, `903`; e2e grid.mjs) and has no such mode.

| Penpot id | keys | what | status | where in rewrite / note |
|---|---|---|---|---|
| :escape | Esc, ↵, V | leave grid editing | NO | — |
| :undo | ⌘Z | undo | NO | Mode-scoped (global exists) |
| :redo | ⇧⌘Z, ⌘Y | redo | NO | Mode-scoped |
| :increase-zoom | + | zoom in | NO | Mode-scoped |
| :decrease-zoom | - | zoom out | NO | Mode-scoped |
| :reset-zoom | ⇧0 | 100% | NO | Mode-scoped |
| :fit-all | ⇧1 | fit all | NO | Mode-scoped |
| :zoom-selected | ⇧2 | fit selection | NO | Mode-scoped |

---

## viewer/shortcuts.cljs

The rewrite's view mode is Present (`routes/Present.tsx`). It always fits the board to the screen and always runs the interactions. It has no zoom, no Inspect and no fullscreen.

| Penpot id | keys | what | status | where in rewrite / note |
|---|---|---|---|---|
| :increase-zoom | + | zoom in | NO | Present only fits to the screen (Present.tsx:179, 184) |
| :toggle-theme | ⌥M | switch theme | NO | — |
| :decrease-zoom | - | zoom out | NO | — |
| :select-all | ⌘A | select all shapes of the board (for Inspect) | NO | No Inspect mode; ⌘A is the browser's |
| :reset-zoom | ⇧0 | 100% | NO | — |
| :toggle-zoom-style | F | switch between fit and fill | NO | — |
| :toggle-fullscreen | ⇧F, ⌥↵ | fullscreen | NO | `requestFullscreen` isn't used anywhere |
| :prev-frame | ←, ↑, ⇧↵, PageUp, ⇧Space | previous board | PARTIAL | Only ← and PageUp work (Present.tsx:352). ⇧Space goes **forward**, because line 351 matches Space without checking Shift |
| :next-frame | →, ↓, ↵, PageDown, Space | next board | PARTIAL | →, Space and PageDown work (Present.tsx:351). ↓ and ↵ don't. e2e: slides.mjs, prototype.mjs |
| :open-inspect | G I | Inspect | NO | No Inspect mode |
| :open-comments | G C | Comments section | PARTIAL | **C** toggles commenting in Present (Present.tsx:349) |
| :open-interactions | G V | Interactions section | N/A | Present has no separate interactions section; it always runs the prototype (Present.tsx:269-329) |
| :open-workspace | G W | back to the workspace | PARTIAL | **Esc** goes back to the file once no overlay is open (Present.tsx:354-357) |

---

## dashboard/shortcuts.cljs

| Penpot id | keys | what | status | where in rewrite / note |
|---|---|---|---|---|
| :toggle-theme | ⌥M | switch theme | NO | Theme is picked from a menu (Dashboard.tsx:208) |
| :go-to-drafts | G D | Drafts | NO | Drafts can only be clicked (Dashboard.tsx:258) |
| :go-to-libs | G L | Libraries | NO | — |
| :go-to-search | ⌘F | search | PARTIAL | **⌘K** focuses the search field (Dashboard.tsx:156-160, hint at 238) |
| :create-new-project | + | new project | NO | — |

---

## Keys that do something else in the rewrite

| key | Penpot | rewrite |
|---|---|---|
| I | eyedropper (:open-color-picker) | Image tool (tools.ts:33) |
| 0 | opacity 100% | zoom to 100% (Canvas.tsx:642) |
| 3 | opacity 30% | 3D tool (tools.ts:33) |
| ⌘\ | dynamic alignment on or off | collapse the side panels (Workspace.tsx:468) |
| ⇧⌘G | snap to ruler guides | ungroup (Canvas.tsx:655) |
| ⇧⌘A | grid layout | select all (Canvas.tsx:649) |
| ⇧Space (Present) | previous board | next board (Present.tsx:351) |

Keys the rewrite added that Penpot doesn't have: H (hand), O (ellipse), N (note), ⇧P (pencil), 3 (3D), ⌘[ and ⌘] (reorder), ⌘↵ (present), ⌘N (new file, menu hint).

---

## Missing, grouped

NO and PARTIAL items grouped into work packages, ordered by how much a designer using the app every day would miss them.

1. **Opacity number keys** (10 NO). 1–9 set 10–90% and 0 sets 100% on the selection. This needs zoom-100% moved off plain 0 (see 7) and the 3D tool moved off 3.
2. **Copy and paste style, paste-replace** (3 NO). ⌥⌘C / ⌥⌘V copy and paste fill, stroke, effects and text style between layers; ⇧⌘V pastes in place of the selection.
3. **Text formatting on selected text layers** (3 PARTIAL, 3 NO). ⌘B, ⌘I and ⌘U should work with text layers selected, not only while editing, and pick the font's real bold and italic variants. Add strikethrough ⌥⇧5 and font size ±1 with ⇧⌘> and ⇧⌘<.
4. **Tool letters** (4 PARTIAL, 1 NO). E for ellipse (O works now), I for the eyedropper (I is Image now), ⇧K to insert an image, T on a selected text starts editing, and B and A as board aliases.
5. **Selection navigation** (2 PARTIAL, 2 NO). ↵ on a group, board or multi-selection selects the children; Tab and ⇧Tab move to the next or previous sibling; Esc drops the tool and deselects in one press.
6. **Pen and path editing** (2 NO tools, 27 NO path keys). P and ⇧C should actually draw (pen and curve). ↵ on a path should open node editing with Penpot's node keys: M, P, ⇧+, Del, ⌘J, J, K, X, C, ⌘', and arrows that move nodes.
7. **Arrow keys in auto-layout, and nudge amounts** (8 PARTIAL). In a flex or grid layout the arrow keys should reorder the child rather than shift its x/y. The small and big steps should be user settings instead of fixed 1 and 10.
8. **Zoom keys** (3 PARTIAL). Use ⇧0 for 100% on the design page, like the Sitemap and Flow pages, which frees 0 for opacity. Zoom ×1.3 around the pointer instead of ×1.25 around the centre.
9. **Variants from the keyboard** (2 PARTIAL). ⌘D and ⌘K on selected variants add a new variant to the set. ⌘K turns only a single main into a variant set.
10. **Layout keys** (1 PARTIAL, 1 NO). ⇧⌘A toggles a grid layout (today it selects all). ⇧A on a grid board removes the layout instead of adding flex.
11. **View and snapping toggles** (2 PARTIAL, 7 NO). ⇧⌘R for rulers (⇧R now) and ⇧, for the pixel grid (⇧' now). Missing: `,` snap to pixel grid, ⌘\ dynamic alignment (clashes with the panel toggle), ⇧⌘G snap to ruler guides (clashes with ungroup), ⇧⌘' snap to guides, ⇧L lock proportions (only a Properties toggle exists, not saved with the shape), ⇧⌘C show or hide comments, K scale tool.
12. **Panels and UI toggles** (1 PARTIAL, 9 NO). ⌥L Layers, ⌥I Assets, ⌥⌘H history, ⌥P and ⌥T palettes (no bottom palettes exist), \ hides all the UI (⌘\ collapses only the side panels), ⇧F focus mode, ? shortcuts panel, ⌥M theme, ⌥⌘P plugins.
13. **Present (view mode) keys** (2 PARTIAL, 8 NO). ↵ and ↓ for next; ↑ and ⇧↵ for previous; fix ⇧Space, which goes forward; +, − and ⇧0 zoom; F fit or fill; ⇧F and ⌥↵ fullscreen; ⌥M theme. G I and ⌘A need an Inspect mode.
14. **G-sequences and the dashboard** (4 PARTIAL, 7 NO). Workspace G V, G I, G C and G D (only ⌘↵ for present exists), viewer G C (C works) and G W (Esc works), dashboard G D, G L, + new project and ⌘F search (⌘K works now), and dashboard ⌥M theme.
15. **Grid layout edit mode** (8 NO). An on-canvas grid cell editor; its 8 keys are Esc, undo and zoom inside that mode.
16. **Aliases and rarely used keys** (2 PARTIAL, 3 NO). ⌘Y redo, ⌘H find and replace (it's inside the ⌘F panel now), ⌥Q clear undo history, ⇧T set file thumbnail (the rewrite captures it automatically), ⇧⌥C copy link to shape.
