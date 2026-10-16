<!-- Повторна звірка (menus), 2026-10-15: склав фоновий агент Claude Code, читаючи код старого модуля (Penpot 2.18.3 + латка + плагін ~/module.build/plugins/module.build-src) і module.build-next (коміт d726f1f). Лише читання, нічого не запускалось; кожен рядок з file:line. Базова звірка — 2026-10-15-parity-*.md (коміт 625c05d). -->

# Menu-action parity: the old module vs module.build-next (re-audit, 2026-10-15)

Read-only re-audit of every menu action, from scratch, against current code. Baseline: `raw/projects/penpot-ai/2026-10-15-parity-menus.md` (353 rows at 625c05d: 115 YES / 52 PARTIAL / 170 NO / 16 N/A).

- **Old module (the parity target)**: Penpot 2.18.3 frontend at `~/.cache/penpot-frontend/src/penpot` (HEAD ff7a66f is stock; the working tree carries the module's patch `~/module.build/plugins/module.build-src/penpot-frontend/penpot-2.18.3.patch`) plus the plugin code `~/module.build/plugins/module.build-src/src/`. Line numbers are working-tree lines (`ui/…` = `frontend/src/app/main/ui/…`). Flags the old module runs with: Penpot's defaults plus `enable-smtp enable-mcp enable-admin-console` (`~/module.build/docker-compose.yaml:45`); items behind flags it leaves off (webhooks, user-feedback, custom-shortcuts, subscriptions…) are not shown by it and are N/A here.
- **New app**: `~/module.build-next` at commit d726f1f, read from a `git archive d726f1f` snapshot (the working tree carries another session's uncommitted lint edits, so its lines may shift). Paths are `packages/app/src/…` unless they say `server` (`packages/server/src/…`) or `e2e` (`packages/e2e/…`). `decisions.md` = `docs/decisions.md`, cited by heading. `packages/model/src/…` was read from the working tree, where the only uncommitted change is `penpot-import.ts`, which no row cites (so the cited model lines are d726f1f's).
- **Status**: YES = the same action in the same menu (same submenu), under the same conditions, and its handler really does it. PARTIAL = the action exists but differs (another place, other conditions, less behaviour; the row says what). NO = not found. N/A = the old module does not show it (flag off, patch removed it, Penpot SaaS/debug), or a deliberate non-port recorded in decisions.md, or one of the non-ports pending the owner's confirmation (Plugins / plugin API, MCP server menu, "What's new 2.18" modal, onboarding questionnaire, Subscription / Integrations, webhooks), marked "(pending owner's confirmation)".
- `[added]` marks an old-module item the baseline missed (patch or plugin additions, or stock items it skipped). New-app-only items are listed per area as notes and not counted.
- Overlaps settled while merging: the old home-icon menu (New design / 3D / Nodes file, Duplicate file, Modules…) is counted once, in area 2; the folded-Pages page switcher once, in area 3. The old module hides Penpot's bottom colour/typography palette (plugin `src/engine/chrome.js:259-261`), so its View-menu items and palette menus are N/A; the new app's palettes are new-app-only. Area 4a counts naming-only differences ("Untitled" vs "New File N") as notes, not PARTIAL; the other areas follow the same rule.

## Counts

| area | YES | PARTIAL | NO | N/A | rows | of them [added] |
|---|---|---|---|---|---|---|
| 1. Canvas / layer context menu | 56 | 16 | 3 | 1 | 76 | 3 |
| 2. Workspace main menu | 27 | 12 | 1 | 10 | 50 | 7 |
| 2b. Workspace header, comments and version history | 28 | 7 | 6 | 0 | 41 | 2 |
| 3. Layers, pages, assets (+ variables, palettes) | 48 | 16 | 7 | 11 | 82 | 26 |
| 4a. Dashboard: navigation, projects, files, trash, fonts | 43 | 17 | 2 | 4 | 66 | 14 |
| 4b. Dashboard: teams, members, invitations, profile menu | 19 | 4 | 4 | 8 | 35 | 2 |
| 4c. Dashboard Sources: Icon Library and Ref Library (old module's own pages) | 21 | 7 | 0 | 0 | 28 | 28 |
| 5. Viewer (view mode) and share links | 23 | 5 | 5 | 0 | 33 | 0 |
| 6. Account and settings | 6 | 3 | 2 | 13 | 24 | 0 |
| **Total** | **271** | **87** | **30** | **47** | **435** | **82** |

## 1. Canvas / layer context menu
Old module: `ui/workspace/context_menu.cljs` (working tree = stock 2.18.3 + the module's patch; shape menu 208-779, page menu 800-835, viewport 837-861, grid 863-997, guides 1000-1045, read-only switch 1074-1082), component entries `ui/workspace/sidebar/assets/common.cljs:395-590`, plugin `src/board.js:678-713` (page right-click), patch `shortcuts.cljs` (focus mode on ⇧F, F = board tool). Flag-gated: Copy id (debug `show-ids`), Stroke to path (render-wasm + `stroke-path`, both default-on). Note: Penpot passes `:disable-flatten?`/`:disable-booleans?` but the menu reads keys without `?` (data/workspace.cljs:1274 vs context_menu.cljs:763), so those never apply — the conditions below are the effective ones.
New app (d726f1f): shape and empty-canvas menu `packages/app/src/workspace/Canvas.tsx:3172-3418`, opened by `onContextMenu` Canvas.tsx:2073-2085; page menu `Layers.tsx:499-541`; grid menus `GridEditor.tsx:349-389`; guide menu `Guides.tsx:497-514`. Sitemap, Animate and Board-page own menus are out of scope here.
| label | what | old-module source | status now | evidence in new app; for PARTIAL/NO what differs |
|---|---|---|---|---|
| Copy id | Copies the shape's UUID (debug flag `show-ids` only) | ui/workspace/context_menu.cljs:223-226 | N/A | debug-only, the old module does not show it (flag `show-ids` off) |
| Copy | Copies the selection (⌘C) | ui/workspace/context_menu.cljs:227 | YES | Canvas.tsx:3232 → copyToClipboard (Canvas.tsx:2036-2047, editor.copy). e2e context-menu.mjs |
| Copy link | Copies the current workspace address (Penpot: `rt/get-current-href`, data/workspace/clipboard.cljs:1153) | ui/workspace/context_menu.cljs:231 | YES | Canvas.tsx:3233 → copyLink (Canvas.tsx:373-378): this page's URL with `?page=`, which opens that page (Workspace.tsx:264). ⇧⌥C too |
| Cut | Copy + delete | ui/workspace/context_menu.cljs:235 | YES | Canvas.tsx:3234 → copyToClipboard(true) |
| Paste | Pastes the clipboard | ui/workspace/context_menu.cljs:239 | YES | Canvas.tsx:3235 → pasteFromClipboard (Canvas.tsx:2050-2062): payload or plain text |
| Duplicate | Duplicates; when every selected shape is a variant, adds a new variant to its set instead (`duplicate-or-add-variant`, data/workspace/variants.cljs:535-560) | ui/workspace/context_menu.cljs:243 | PARTIAL | Canvas.tsx:3236 → editor.duplicate (editor.ts:695-705). On a variant it makes a plain copy instance (`asInstancesOps` strips `variantId`, model components.ts:372-413), not a new variant in the set; same for ⌘D (Canvas.tsx:998-999) |
| Copy/Paste as… › Copy as CSS | Selection's CSS | ui/workspace/context_menu.cljs:250 | YES | Canvas.tsx:3238 → copyAsCss (Canvas.tsx:386-391, generateStyle) |
| Copy/Paste as… › Copy as CSS (nested layers) | CSS of selection and children | ui/workspace/context_menu.cljs:252 | YES | Canvas.tsx:3239 (withChildren) |
| Copy/Paste as… › Copy as SVG | SVG markup to clipboard | ui/workspace/context_menu.cljs:254 | YES | Canvas.tsx:3240 → copyAsSvg (Canvas.tsx:379-384, svgOf). e2e layer-menu.mjs |
| Copy/Paste as… › Copy as image | Board as PNG; shown only when a board is selected, disabled with several | ui/workspace/context_menu.cljs:256-260 | YES | Canvas.tsx:3241 same conditions → copyAsImage (Canvas.tsx:392-398, PNG 2×). e2e layer-menu.mjs |
| Copy/Paste as… › Copy as text | Plain text of the selection's texts | ui/workspace/context_menu.cljs:264 | YES | Canvas.tsx:3243 → copyAsText (Canvas.tsx:399-408) |
| Copy/Paste as… › Copy properties | Copies one shape's style; disabled with several | ui/workspace/context_menu.cljs:267-271 | YES | Canvas.tsx:3244 (disabled when ≠1) → extractProps + clipboard |
| Copy/Paste as… › Paste properties | Applies copied style (Chrome: disabled when the clipboard has none) | ui/workspace/context_menu.cljs:272-276 | YES | Canvas.tsx:3245 → pasteStyle (Canvas.tsx:319-331). Never disabled (no-op when nothing copied). e2e layer-menu.mjs |
| Select layer › (layers under the pointer) | Submenu of overlapping layers (when >1); entries show layer-type icons, hovering one highlights it on the canvas | ui/workspace/context_menu.cljs:302-312 | PARTIAL | Canvas.tsx:3248-3254 (list from underPoint at the right-click, Canvas.tsx:2084); picks and ticks the selected. Missing: canvas highlight while pointing at an entry (Item has no pointer-enter, ui/Menu.tsx:82) and the layer-type icons. e2e layer-menu.mjs |
| Bring forward | Z-order up one | ui/workspace/context_menu.cljs:314 | YES | Canvas.tsx:3255 → editor.reorder |
| Bring to front | Z-order top | ui/workspace/context_menu.cljs:318 | YES | Canvas.tsx:3256 |
| Send backward | Z-order down one | ui/workspace/context_menu.cljs:322 | YES | Canvas.tsx:3257 |
| Send to back | Z-order bottom | ui/workspace/context_menu.cljs:326 | YES | Canvas.tsx:3258 |
| Flip vertical | Mirror vertically (hidden when only variant sets are selected) | ui/workspace/context_menu.cljs:342, 768-769 | YES | Canvas.tsx:3262 → editor.flip. Edge: hidden only when one variant set is selected (`variantBox`, Canvas.tsx:3203); several variant sets still show it |
| Flip horizontal | Mirror horizontally | ui/workspace/context_menu.cljs:347 | YES | Canvas.tsx:3263 (same edge note) |
| Set as thumbnail / Remove thumbnail | One board → the file's dashboard picture | ui/workspace/context_menu.cljs:356-370 | YES | Canvas.tsx:3266-3271 (one board) → `mb:toggle-thumbnail` → editor.toggleThumbnail (editor.ts:656-663) + uploadThumbnail of that board (Workspace.tsx:541-573). e2e context-menu.mjs |
| Rename | Starts renaming (one shape) | ui/workspace/context_menu.cljs:383 | YES | Canvas.tsx:3273 (one) → `mb:rename` → Layers.tsx:116-122 setRenaming |
| Ungroup | Ungroups group/bool/mask/board — not component heads (main or copy) nor variant sets ("components can't be ungrouped") | ui/workspace/context_menu.cljs:398-425 | PARTIAL | Canvas.tsx:3276 → editor.ungroup (model structure.ts:189-207). Shown for any group/bool/board incl. a component main head or a copy head (canOpen, Canvas.tsx:3178; inCopyTree checks ancestors only), where it dissolves the component; Penpot hides it there |
| Group | Groups selection (not inside a copy, not on variants) | ui/workspace/context_menu.cljs:426 | YES | Canvas.tsx:3277-3285 (same block condition, Canvas.tsx:3274) |
| Mask | Several shapes, or one unmasked group, or one bool | ui/workspace/context_menu.cljs:430-435 | YES | Canvas.tsx:3286-3294 same condition → editor.mask |
| Unmask | Removes mask | ui/workspace/context_menu.cljs:436-440 | YES | Canvas.tsx:3295 |
| Selection to board | Wraps selection in a board | ui/workspace/context_menu.cljs:443 | YES | Canvas.tsx:3296-3303 → frameAroundSelection |
| Focus on / Focus off | Focus mode (old module key ⇧F, patch shortcuts.cljs) | ui/workspace/context_menu.cljs:452-463 | YES | Canvas.tsx:3307 (⇧F) → `mb:focus-mode` → Workspace.tsx:305-320; canvas draws only focus (Canvas.tsx:227-244), Layers header (Layers.tsx:168-180, 543-548). e2e context-menu.mjs |
| Edit | Start editing: text, path nodes, group children (one, not a board) | ui/workspace/context_menu.cljs:506-510 | YES | Canvas.tsx:3308 (one, not frame) → startEditingSelected (Canvas.tsx:2090-2099): text, path/rect/ellipse nodes, children. e2e context-menu.mjs |
| Flatten | Shapes → path (not for boards or paths) | ui/workspace/context_menu.cljs:512-515 | YES | Canvas.tsx:3309 same condition → editor.flatten (model flatten.ts). e2e context-menu.mjs |
| Stroke to path | Strokes → filled paths (render-wasm + stroke-path, default on) | ui/workspace/context_menu.cljs:517-521 | YES | Canvas.tsx:3310 (hasStrokes incl. children) → editor.strokesToPaths. e2e context-menu.mjs |
| Path › Union / Difference / Intersection / Exclude | Bool on several; one group → bool; one bool → change type (no boards) | ui/workspace/context_menu.cljs:523-543 | YES | Canvas.tsx:3311-3330: editor.bool / groupToBool / changeBoolType. Deviation per decisions "The shape menu in Penpot's order…": group→bool gets a new id. e2e context-menu.mjs |
| Path › Flatten (on a bool) | Flattens one bool | ui/workspace/context_menu.cljs:545-548 | YES | Canvas.tsx:3331-3336 |
| Show / Hide | All hidden → Show (unhide all); else Hide (hide all) | ui/workspace/context_menu.cljs:561-570 | PARTIAL | Canvas.tsx:3338 → editor.toggle (editor.ts:987-995) flips each shape on its own: with a mixed selection "Hide" shows the hidden ones and hides the visible ones |
| Lock / Unlock | All locked → Unlock all; else Lock all | ui/workspace/context_menu.cljs:571-580 | PARTIAL | Canvas.tsx:3339 → editor.toggle(…"locked"): same per-shape flip with a mixed selection |
| Flow start | One board, Prototype mode, no flow yet | ui/workspace/context_menu.cljs:599-601 | YES | Canvas.tsx:3340 (`prototype` = Prototype tab, Workspace.tsx:749) → editor.addFlow |
| Delete flow start | One board starting a flow, Prototype mode | ui/workspace/context_menu.cljs:597-598 | YES | Canvas.tsx:3340 → editor.removeFlow |
| Add flex layout | Adds flex (board) or wraps in a flex board; not inside copies; any shape incl. a path | ui/workspace/context_menu.cljs:651-657 | PARTIAL | Canvas.tsx:3346-3349 → editor.addLayout. Hidden for one selected path (`layoutable`, Canvas.tsx:3195), Penpot shows it and wraps the path in a flex board |
| Add grid layout | Same for grid | ui/workspace/context_menu.cljs:658-662 | PARTIAL | Canvas.tsx:3350 → editor.addGrid; same single-path condition |
| Remove flex layout / Remove grid layout | One board with a layout | ui/workspace/context_menu.cljs:640-649 | YES | Canvas.tsx:3342-3345 → editor.removeLayout |
| Create component | Shown when every shape is valid: no main inside it, not inside a copy (a copy head itself may be wrapped) | ui/workspace/context_menu.cljs:691-696 (`valid-shape-for-component?`, common types/container.cljc:438) | PARTIAL | Canvas.tsx:3353-3363 → editor.createComponent. Condition `plain` (Canvas.tsx:3183) only looks at the selected nodes: hidden when a copy head is selected (Penpot allows it), shown when a selected board contains a main (Penpot hides it) |
| Create multiple components | One component per shape (several selected) | ui/workspace/context_menu.cljs:697-699 | PARTIAL | Canvas.tsx:3364 works; same `plain` condition difference as Create component |
| Show in assets panel | Reveals the component (main, variant set, or same-variant selection) in Assets | ui/workspace/sidebar/assets/common.cljs:556-558 | NO | not in Canvas.tsx; no such action anywhere in packages/app/src |
| Create annotation | Annotation on a local main without one | ui/workspace/sidebar/assets/common.cljs:559-561 | NO | no annotations in the app or model |
| Detach instance / Detach instances | Copies → plain layers (not inside another copy) | ui/workspace/sidebar/assets/common.cljs:562-567 | YES | Canvas.tsx:3368 (canDetach, Canvas.tsx:3211) → editor.detach. e2e components.mjs |
| Reset overrides | Touched copies back to main | ui/workspace/sidebar/assets/common.cljs:568-570 | YES | Canvas.tsx:3369 → editor.resetOverrides. e2e components.mjs, library.mjs |
| Restore main component | Restores the deleted main from the file's deleted components (several copies, local or linked-library) and shows it | ui/workspace/sidebar/assets/common.cljs:571-576 | PARTIAL | Canvas.tsx:3370 → restoreMainOps (model components.ts:658-684): the selected copy becomes the new main; one local copy head only; no library copies. e2e components.mjs |
| Restore variant | Restores a deleted variant into its set | ui/workspace/sidebar/assets/common.cljs:573-575 | NO | not found; restoreMainOps does not rebuild a variant |
| Show main component | Goes to the main: local selects it; library opens the library file in a new window at the main's page with the component selected | ui/workspace/sidebar/assets/common.cljs:577-579 (data/workspace/libraries.cljs:727-741) | PARTIAL | local: Canvas.tsx:3371 → `mb:goto-node` (Workspace.tsx:412-423). Library copies get "Open the library" (Canvas.tsx:3372): `/file/<id>` in a new tab, no page, no selection, other label |
| Update main component | Push one copy's overrides to its main; library copies: confirm, then update the library | ui/workspace/sidebar/assets/common.cljs:580-582 (confirm 486-501) | PARTIAL | Canvas.tsx:3373 → editor.updateMain (editor.ts:1100-1102): local mains only, hidden for library copies (no confirm dialog, no remote update). e2e components.mjs |
| Create variant | One main → variant set (transform-in-variant); a variant → add a variant to its set; also on a variant set (variant container) and on several variants of one set | ui/workspace/sidebar/assets/common.cljs:583-586; ui/workspace/context_menu.cljs:709-717 | PARTIAL | Canvas.tsx:3374-3384: only one non-variant main → editor.makeVariants. Missing on a variant, on a variant set and on several same-set variants (editor.addVariant exists, editor.ts:1195, used only by Properties.tsx:778/904) |
| Combine as variants | Several mains, none a variant | ui/workspace/context_menu.cljs:719-724 | YES | Canvas.tsx:3385-3396 same condition → editor.makeVariants |
| Clear board guides | Removes guides of selected boards that have some | ui/workspace/context_menu.cljs:728-743 | YES | Canvas.tsx:3397-3402 → editor.clearBoardGuides (editor.ts:1151-1155). e2e rulers-guides.mjs |
| Delete | Deletes selection | ui/workspace/context_menu.cljs:754 | YES | Canvas.tsx:3403-3411 |
| Empty canvas › Paste | Paste (not read-only) | ui/workspace/context_menu.cljs:847-851 | YES | Canvas.tsx:3224 |
| Empty canvas › Show / Hide UI | Toggles all workspace UI | ui/workspace/context_menu.cljs:852-855 | PARTIAL | Canvas.tsx:3225 → `mb:hide-ui` → setUiHidden(true) only (Workspace.tsx:654-658): the item hides but cannot bring the UI back; only \ toggles (Workspace.tsx:665-668). e2e layer-menu.mjs |
| Empty canvas › Focus off | Leaves focus mode (only in focus) | ui/workspace/context_menu.cljs:857-861 | YES | Canvas.tsx:3226 |
| Grid track › Duplicate column / row | Duplicates a track | ui/workspace/context_menu.cljs:900, 907 | YES | GridEditor.tsx:360 (track header right-click, GridEditor.tsx:238-243) → editor.duplicateGridTrack. e2e grid-edit.mjs |
| Grid track › Add 1 column to the left / row above | Inserts before | ui/workspace/context_menu.cljs:901, 908 | YES | GridEditor.tsx:361 |
| Grid track › Add 1 column to the right / row below | Inserts after | ui/workspace/context_menu.cljs:902, 909 | YES | GridEditor.tsx:362 |
| Grid track › Delete column / row | Removes a track | ui/workspace/context_menu.cljs:903, 910 | YES | GridEditor.tsx:363 |
| Grid track › Delete column / row and shapes | Removes track with its children | ui/workspace/context_menu.cljs:904, 911 | YES | GridEditor.tsx:364 (withShapes) |
| Grid cells › Merge cells | Several cells → area (disabled if not a rectangle) | ui/workspace/context_menu.cljs:974-977 | YES | GridEditor.tsx:381 (cell right-click GridEditor.tsx:415-421) → editor.mergeGridCells. e2e grid-edit.mjs |
| Grid cells › Create area | One cell as an area | ui/workspace/context_menu.cljs:979-981 | YES | GridEditor.tsx:382 |
| Grid cells › Create board | Board spanning the cells | ui/workspace/context_menu.cljs:983-985 | YES | GridEditor.tsx:383 → editor.createCellBoard |
| Grid cells › Copy rows / Copy columns | Copies full tracks (disabled unless complete) | ui/workspace/context_menu.cljs:987-993 | YES | GridEditor.tsx:385-386 |
| Grid cells › Paste | Pastes copied tracks | ui/workspace/context_menu.cljs:995-997 | YES | GridEditor.tsx:387 → editor.pasteGridTracks |
| Guide › Guide color | One of 8 colours | ui/workspace/context_menu.cljs:1027-1038 | YES | Guides.tsx:504-509 "Guide colour"; first swatch #f0567a vs Penpot's #ff3277 (model guides.ts:20). e2e rulers-guides.mjs |
| Guide › Remove guide | Deletes the guide | ui/workspace/context_menu.cljs:1040-1042 | YES | Guides.tsx:511 "Delete guide" |
| Page row › Delete | Deletes the page with confirm (not the last page) | ui/workspace/context_menu.cljs:825-827 | YES | Layers.tsx:515 (pages>1) → askDelete → confirm popover Layers.tsx:533-540. e2e pages.mjs |
| Page row › Delete pages | Several selected pages, the only entry | ui/workspace/context_menu.cljs:819-823 | YES | Layers.tsx:510-512 |
| Page row › Rename | Renames the page | ui/workspace/context_menu.cljs:829 | YES | Layers.tsx:516 |
| Page row › Duplicate | Duplicates the page | ui/workspace/context_menu.cljs:831 | YES | Layers.tsx:517-520 → editor.duplicatePage (editor.ts:527-540). Edge: hidden on a divider (Penpot shows it there) |
| [added] Page row › Add divider below | Divider page right under this one, its label field open (module patch) | ui/workspace/context_menu.cljs:833-834; data/workspace/pages.cljs:187-207 | YES | Layers.tsx:521 → editor.addDivider (editor.ts:549-554) + rename field. e2e pages.mjs |
| [added] Page row › Make board page / Make design page | Switches a page's kind; not on dividers, not on sitemap pages, not in 3D/Nodes files (plugin) | plugin src/board.js:678-713 | PARTIAL | Layers.tsx:522-526 → editor.setPageKind. Shown on sitemap, Nodes, 3D and Make pages too ("Make board page" turns them into board pages); the old module hides it on sitemap pages and in 3D/Nodes files |
| [added] Read-only canvas menu | A read-only user (viewer role) gets only the viewport menu: Show / Hide UI, Focus off (no Paste, no shape menu, no page menu) | ui/workspace/context_menu.cljs:1074-1076, 847, sidebar/sitemap.cljs:187 | PARTIAL | A team viewer gets the full shape and page menus (Canvas.tsx:2073-2085, Layers.tsx:451-453 only check `editor`, which exists with readOnly, Workspace.tsx:205-208); their edits are silently dropped (editor.ts:108-111) |
### New-app-only items (note, not counted)
- Shape menu: "Open the library" for library copies (Canvas.tsx:3372) as its own label.
- Page row: Make board page / Make design page also on Nodes, 3D, Make page kinds (new page kinds that are separate files in the old module).
- Grid editor: "+" add-track buttons and a "Done" bar (GridEditor.tsx:342-348, 478-481), not menu items.

## 2. Workspace main menu
Old module: `ui/workspace/main_menu.cljs` (working tree = stock 2.18.3 + patch: About module.build in Help & info, Power up removed; MCP submenu shows because enable-mcp is on; Plugins submenu because plugins/runtime is a default feature), `data/exports/*.cljs`, `ui/brand.cljs`; plugin `src/engine/file-header.js` (the home-icon menu and the chevron after the file name), `src/engine/modules-window.js`, `src/pen3d/dashboard.js`.
New app (d726f1f snapshot): `packages/app/src/routes/Workspace.tsx` (Apps menu 802-811, main menu 836-891), `workspace/Canvas.tsx`, `workspace/viewPrefs.ts`, `workspace/Palettes.tsx`, `workspace/ExportDialog.tsx`, `workspace/HistoryTab.tsx`, `workspace/Layers.tsx`, `ui/AboutDialog.tsx`, `packages/server/src/api.ts`. "Viewers" = the team role `viewer` (`readOnly`, Workspace.tsx:205); the new main menu has no read-only conditions at all (836-891).
| label | what | old-module source | status now | evidence in new app; for PARTIAL/NO what differs |
|---|---|---|---|---|
| File › Add as Shared Library | Publishes the file as a team library after a confirm dialog; editors only | ui/workspace/main_menu.cljs:702-708, handler 612-617 (`dcm/show-shared-dialog`) | PARTIAL | Workspace.tsx:839 → `toggleShared` 253-256 → `api.setShared` (PATCH /files/:id, server api.ts:460-465). Differs: no confirm dialog (publishes at once); shown to viewers too, and the server lets any member who can open the file change it (`canOpen` only, api.ts:461). e2e main-menu.mjs:79 (labels only) |
| File › Unpublish Library | Unpublishes after the `delete-shared-libraries` warning (how many files use it); editors only | main_menu.cljs:694-700, handler 593-606 | PARTIAL | same toggle Workspace.tsx:839 (label switches on `file.isShared`). Differs: no warning/confirm, no linked-files count; shown to viewers; server has no role check (api.ts:460-465) |
| File › Pin this version | Saves a named version now (label = date), name open for editing; editors only | main_menu.cljs:710-719, handler 639-642 → data/workspace/versions.cljs:62-80 | PARTIAL | Workspace.tsx:841 → `pinVersion` 638-642 → HistoryTab.tsx:58-65 `save()`, name open. Differs: shown to viewers (old: inside `when can-edit`); a viewer can pin (POST /files/:id/versions checks `canOpen` only, server api.ts:554-559; HistoryTab renders on `rightTab === "history"`, Workspace.tsx:1045). e2e main-menu.mjs:199 |
| File › Version history | Toggles the version-history panel (⌥⌘H); editors only | main_menu.cljs:721-727, handler 626-630 | PARTIAL | Workspace.tsx:842 opens the right panel's History tab. Differs: shown to viewers (old: `when can-edit`). e2e main-menu.mjs:186 |
| File › Export | Export dialog of the selected shapes' export settings, or, with nothing selected, every layer on the page with export settings (⇧⌘E) | main_menu.cljs:729-736 → data/exports/assets.cljs:71-100 | PARTIAL | Workspace.tsx:844 → ExportDialog.tsx:14-32 mode "file". Differs: ignores the selection (the `selection` prop is used only in PDF mode, 22-24); always lists the page's layers with settings plus every visible top board without settings (PNG 1×, 27-31) — old lists only layers with export settings. Disabled off design pages. e2e export.mjs |
| File › Download Penpot file (.penpot) | Downloads the file as binfile v3; when it uses shared libraries a dialog asks: with libraries / merge / detach | main_menu.cljs:738-745, handler 662-665 → data/exports/files.cljs:36-57, ui/exports/files.cljs:66-160 | PARTIAL | Workspace.tsx:845 "Download module.build file (.penpot)" → `downloadPenpot` 644-650 → GET /teams/:id/export.penpot (server api.ts:347-363, model penpot-export.ts). Differs: no libraries dialog (all / merge / detach) and no progress modal; only the file itself is written (manifest `relations` empty). e2e main-menu.mjs:199, dashboard-organise.mjs |
| File › Export boards as PDF | One multi-page PDF of the selected top boards, else all top boards; item shown only when the page has top boards | main_menu.cljs:747-753, frames 584-586, handler 676-679 | PARTIAL | Workspace.tsx:846 → ExportDialog.tsx:18-24, 40-48 (`mergePdfs`, one PDF named after the page). Differs: shown (enabled) on every design page, also with no boards (old hides it) |
| Edit › Select all | Selects everything on the page | main_menu.cljs:529-536 | YES | Workspace.tsx:849 → `mb:select-all` → Canvas.tsx:421, 427 `onSelect(selectAll())` |
| Edit › Find | Opens the layers search (⌘F) | main_menu.cljs:538-543 | YES | Workspace.tsx:850 → `openSearch("find")` 166-171 → Layers.tsx:104 `openFind`. e2e search.mjs |
| Edit › Find and Replace | Layers search with the replace field: text content or layer names | main_menu.cljs:545-550 | YES | Workspace.tsx:851 → Layers.tsx:104; scopes 640-646 (Text content / Layer names), Replace / Replace all 648-655 → `replaceIn` 190-195. e2e main-menu.mjs:186, search.mjs |
| Edit › Undo | Undo; editors only | main_menu.cljs:553-561 | PARTIAL | Workspace.tsx:852 (editor / 3D / Make undo). Differs: shown to viewers (old: `when can-edit`) |
| Edit › Redo | Redo; editors only | main_menu.cljs:564-572 | PARTIAL | Workspace.tsx:853. Differs: shown to viewers (old: `when can-edit`) |
| View › Show / Hide rulers | Toggles rulers (⇧⌘R) | main_menu.cljs:385-396 | YES | Workspace.tsx:856. e2e penpot-toggles.mjs:146 |
| View › Show / Hide guides | Toggles ruler guides | main_menu.cljs:399-410 | YES | Workspace.tsx:857 → Canvas `guides` prop |
| View › Lock / Unlock guides | Guides can't be dragged | main_menu.cljs:412-423 | YES | Workspace.tsx:858 → `lockGuides` → Canvas.tsx:2675 (`guidesActive` false). e2e main-menu.mjs:99 |
| View › Show / Hide comments | Comment pins on the canvas outside comment mode (⇧⌘C) | main_menu.cljs:426-436 | YES | Workspace.tsx:859 → `displayComments` → CommentsLayer shown when `displayComments \|\| tool === "comment"` (782). e2e main-menu.mjs:105 |
| View › Show / Hide color palette | Bottom colour palette (⌥P); not for read-only | main_menu.cljs:438-449 (`when-not read-only?`) | N/A | the old module hides the palette itself (`palette-wrapper {display:none}`, plugin src/engine/chrome.js:259-261, "removed, Bogdan's call"): the item toggles nothing visible. The new app has a working palette (Workspace.tsx:862 → Palettes.tsx:43-49), a new-app-only feature |
| View › Show / Hide fonts palette | Bottom typography palette (⌥T); not for read-only | main_menu.cljs:450-461 | N/A | same: hidden in the old module (plugin src/engine/chrome.js:261); new app has it (Workspace.tsx:863 → Palettes.tsx) |
| View › Show / Hide board names | Board titles on the canvas | main_menu.cljs:463-474 | YES | Workspace.tsx:866 → Canvas.tsx:2846 `boardNames &&`. e2e main-menu.mjs:99 |
| View › Show / Hide pixel grid | Pixel grid at high zoom (⇧,) | main_menu.cljs:476-486 | YES | Workspace.tsx:867 → Canvas.tsx:2841. e2e penpot-toggles.mjs:146 |
| View › Show / Hide UI | Hides the whole interface (\\) | main_menu.cljs:488-497 | YES | Workspace.tsx:868 `setUiHidden(true)`; styles.css:799 hides both columns, rail, pills, minimap. e2e penpot-toggles.mjs:80 |
| Preferences › Enable / Disable proportional scale | Scale mode (K): resize scales strokes, text, radii… | main_menu.cljs:250-263 | YES | Workspace.tsx:871 → Canvas.tsx:1610, 1940 → editor.ts:371 `scaleContentOps`. e2e main-menu.mjs:123 |
| Preferences › Snap to ruler guides | Toggle snapping to ruler guides (⇧⌘G) | main_menu.cljs:265-276 | YES | Workspace.tsx:872 → Canvas.tsx:1233, 1253 (`snaps.guides`). e2e penpot-toggles.mjs:125 |
| Preferences › Snap to guides | Toggle snapping to boards' layout grids (⇧⌘') | main_menu.cljs:278-289 | YES | Workspace.tsx:873 → Canvas.tsx:1233, 1243 (`snaps.grids`). e2e penpot-toggles.mjs:125 |
| Preferences › Enable / Disable dynamic alignment | Toggle snapping to other shapes (⌘\\) | main_menu.cljs:291-302 | YES | Workspace.tsx:874 → Canvas.tsx:1233-1234 (`snaps.shapes`). e2e penpot-toggles.mjs:90 |
| Preferences › Enable / Disable snap to pixel | Whole-pixel landing (,) | main_menu.cljs:304-315 | YES | Workspace.tsx:875 → Canvas.tsx:225 `pixelSnap()` used in move 1601 and resize 1635. e2e penpot-toggles.mjs:101-105 |
| Preferences › Nudge amount | Small/big nudge dialog, kept in the profile | main_menu.cljs:317-325 → ui/workspace/nudge.cljs:30-37, data/workspace.cljs:682 `update-nudge` (profile props) | PARTIAL | Workspace.tsx:876 → NudgeDialog; arrows use `getNudge()` Canvas.tsx:1032. Differs: kept in this browser's localStorage (viewPrefs.ts:55-70), not in the account profile. e2e main-menu.mjs:136 |
| Preferences › Switch to light / system / dark theme | One item cycling dark → light → system (⌥M), kept in the profile | main_menu.cljs:327-339 → data/profile.cljs:169 `toggle-theme` | PARTIAL | Workspace.tsx:877 `cycleTheme` 627-630. Differs: kept in localStorage per browser (ui/theme.ts:19, 47), not in the profile. e2e main-menu.mjs:154 |
| Preferences › Enable / Disable WebGL rendering | Switches SVG ↔ render-wasm (flag render-switch, default on) | main_menu.cljs:341-350 | N/A | deliberate: decisions.md "The main menu, the shortcuts panel and Penpot's remaining keys" ("the WebGL switch is left out (the engine is the only renderer here)") |
| [added] Help & info › About module.build | Dialog: build tag (Version), Penpot version + commit, patch hash, build date, MPL credit; links Source code, Licenses, Penpot | patch main_menu.cljs:148-155 → ui/brand.cljs:76-127 | PARTIAL | Workspace.tsx:885 → ui/AboutDialog.tsx:10-41. Differs: shows only "Penpot 2.18.3" and the credit; no app version/build tag, no build date, no Source code or Licenses links (only Penpot and the MPL text). e2e main-menu.mjs:88 |
| Help & info › Help Center | Opens help.penpot.app | main_menu.cljs:157-164 | YES | Workspace.tsx:886-888 with HELP_LINKS 74-82 (same URL). Baseline N/A; the old module shows it |
| Help & info › Community | Opens community.penpot.app | main_menu.cljs:166-173 | YES | Workspace.tsx:886-888, 76 |
| Help & info › Tutorials | Opens Penpot's YouTube | main_menu.cljs:175-182 | YES | Workspace.tsx:886-888, 77 |
| Help & info › Release notes | Penpot's release-notes modal of the version (⌥⌘-click: onboarding) | main_menu.cljs:184-191, handler 128-139 | N/A | pending non-port "What's new 2.18" modal (pending owner's confirmation). New item exists (Workspace.tsx:886-888) but opens github.com/penpot/penpot/releases in a tab (78); decisions.md "The main menu, the shortcuts panel and Penpot's remaining keys" |
| Help & info › Libraries & Templates | Opens penpot.app/libraries-templates | main_menu.cljs:193-200 | YES | Workspace.tsx:886-888, 79 |
| Help & info › Github repository | Opens github.com/penpot/penpot | main_menu.cljs:202-209 | YES | Workspace.tsx:886-888, 80 |
| Help & info › Terms of service | Opens penpot.app/terms | main_menu.cljs:211-218 | YES | Workspace.tsx:886-888, 81 |
| Help & info › Shortcuts | Opens the shortcuts panel in the left sidebar (?) | main_menu.cljs:220-228, handler 120-127 | YES | Workspace.tsx:889 → ShortcutsPanel in the left column (903). e2e main-menu.mjs:172 |
| Help & info › Give feedback | Contact-us form | main_menu.cljs:230-238 (`when :user-feedback`) | N/A | old module doesn't show it (flag user-feedback off, docker-compose.yaml:45) |
| Plugins › Plugins manager | Install / open Penpot plugins | main_menu.cljs:755-774, entry 1073-1083 | N/A | pending non-port Plugins menu / plugin API (pending owner's confirmation); decisions.md "The main menu, the shortcuts panel and Penpot's remaining keys" ("Plugins waits for the plugin-API decision") |
| Plugins › (installed plugin list) | Starts an installed plugin | main_menu.cljs:778-821 | N/A | same (pending owner's confirmation) |
| MCP › Connect / Disconnect | Connects the file to Penpot's MCP server (shown when enabled with a valid token) | main_menu.cljs:874-882, entry 1087-1109 (flag mcp on in the old module) | N/A | pending non-port MCP server menu (pending owner's confirmation); nothing in Workspace.tsx |
| MCP › MCP Server Enabled / Disabled | Opens /#/settings/integrations in a new window | main_menu.cljs:884-891 | N/A | same (pending owner's confirmation) |
| Main menu › Power up your plan | Subscription upsell | patch main_menu.cljs:1131-1133 (removed) | N/A | old module doesn't show it (removed by the patch) |
| [added] File-name chevron › main menu | A ⌄ after the file name opens the main menu (Penpot's ⋮ hidden) | plugin src/engine/file-header.js:209-233 | YES | Workspace.tsx:833-836 chevron button after the file name opens the main menu |
| [added] Home menu › New design file | New design file in this project, named "New File N", opened | file-header.js:124 → pen3d/dashboard.js:96-101 | YES | Workspace.tsx:805 → `newFile()` 523-527 → server api.ts:398. Note: named "Untitled" (old: "New File N") |
| [added] Home menu › New 3D file | New 3D file "Untitled 3D", opened; only while the pen3d module is on | file-header.js:125 → pen3d/dashboard.js:23-30 | YES | Workspace.tsx:806 `newFile("3d")`. Note: named "Untitled"; always shown (no module switch, see Modules…) |
| [added] Home menu › New Nodes file | New Nodes file "Untitled Nodes", opened | file-header.js:126 → pen3d/dashboard.js:33-40 | YES | Workspace.tsx:807 `newFile("flow")`. Note: named "Untitled" |
| [added] Home menu › Duplicate file | Copy in this project ("<name> (copy)", same kind), opened | file-header.js:128, 106-115 | YES | Workspace.tsx:810 → `duplicateFile` 529-534 → POST /files/:id/duplicate (server api.ts:473). e2e duplicate.mjs |
| [added] Home menu › Modules… | Window listing module.build's modules with switches; Apply and reload (per browser) | file-header.js:130 → engine/modules-window.js, core/modules.js | NO | no modules window or module switches anywhere in packages/app/src (no `Modules`, `moduleOn`) |

### New-app-only items (note, not counted)
- Preferences › language list (English / Ukrainian), Workspace.tsx:879-881 (decisions.md says it stays here until an account settings page takes it; Settings.tsx now exists).
- Apps menu › New Make file, Workspace.tsx:808.

## 2b. Workspace header, comments and version history
Old module: `ui/workspace/left_header.cljs`, `right_header.cljs`, `workspace/comments.cljs`, `comments.cljs`, `workspace/sidebar.cljs`, `sidebar/versions.cljs`, `sidebar/history.cljs` (none patched: working tree = stock lines), `data/comments.cljs`, `data/workspace/versions.cljs`; plugin `engine/file-header.js` (home menu, file name, status, project link), `engine/people.js`, `engine/zoom-pill.js`, `engine/right-tabs.js` (History as a right-panel tab with Versions / Actions; Penpot's header History button hidden, `engine/chrome.js:462`), `engine/browser-pane.js`, `engine/mode-switch.js`, `board.js:785-800`.
New app (d726f1f): `packages/app/src/routes/Workspace.tsx`, `workspace/Comments.tsx`, `workspace/HistoryTab.tsx`, `workspace/People.tsx`, `routes/VersionView.tsx`, `workspace/Layers.tsx`, `workspace/Canvas.tsx`; server `packages/server/src/versions.ts`.
| label | what | old-module source | status now | evidence in new app; for PARTIAL/NO what differs |
|---|---|---|---|---|
| logo › Go to dashboard | back to the dashboard (old module: the logo opens the home menu, its first item) | plugin src/engine/file-header.js:122 (Penpot `workspace/left_header.cljs:92`) | YES | Apps ▾ › Go to dashboard, `packages/app/src/routes/Workspace.tsx:803` (navigate("/")); also G D (`Workspace.tsx:680`) |
| project name | opens the project's files in the dashboard | `workspace/left_header.cljs:81-84,96-99`; plugin src/engine/file-header.js:249-253,308-315 (same tab) | NO | project name is a plain `<span>` in the status line, no handler (`Workspace.tsx:893-894`) |
| file name | rename the file (old module: single click; Penpot: double click) | plugin src/engine/file-header.js:233-243; `workspace/left_header.cljs:112` | YES | click the name → inline input (`Workspace.tsx:816-831`), `rename()` → `api.renameFile` (`Workspace.tsx:517-522`) |
| Saving / Saved / Error on saving | save state | `workspace/left_header.cljs:113-131`; plugin src/engine/file-header.js:72-98 ("· ● saved / saving / not saved") | YES | status line dot + text (`Workspace.tsx:893-897`); "Retry saving" toast on failure (`Workspace.tsx:785-788`) |
| active users (list) | who is in the file: avatars, a chevron (or a click on the avatars) opens everyone, you first "(You)" | plugin src/engine/people.js:37-133; Penpot `workspace/presence.cljs` | YES | People pill + chevron → "In this file" list, me first, each with their page (`packages/app/src/workspace/People.tsx:23-60`); differs: a click on the avatars themselves does not open it (only the chevron, `People.tsx:37`); initials only, no profile photos (no photos in the app) |
| Zoom ▾ › Zoom out | zoom out | `workspace/right_header.cljs:87`; plugin src/engine/zoom-pill.js:43 (pill −) | YES | zoom pill − (`Workspace.tsx:1069`) |
| Zoom ▾ › Zoom in | zoom in | `workspace/right_header.cljs:92`; plugin src/engine/zoom-pill.js:44 (pill +) | YES | zoom pill + (`Workspace.tsx:1075`) |
| Zoom ▾ › Reset | zoom to 100% | `workspace/right_header.cljs:97,128` | YES | click on the % pill → `zoomTo(1)` (`Workspace.tsx:1072`); ⇧0 (`packages/app/src/workspace/Canvas.tsx:901`). The % no longer opens a dropdown (see next rows) |
| Zoom ▾ › Zoom to fit all | fit the page (⇧1) | `workspace/right_header.cljs:98-104,130` | PARTIAL | ⇧1 only (`Canvas.tsx:912-914`); no zoom dropdown and no menu item anywhere (`fitPage` at `Workspace.tsx:604` is defined but never used; the View menu no longer has Zoom to fit) |
| Zoom ▾ › Zoom to selected | fit the selection (⇧2) | `workspace/right_header.cljs:105-111,131` | PARTIAL | ⇧2 only (`Canvas.tsx:915-917`); no menu item |
| Comments (C) + unread dot | toggle comments mode; dot when the file has unread threads | `workspace/right_header.cljs:218-228` | YES | `Workspace.tsx:1002-1007` (`unreadComments`, `Workspace.tsx:195`) |
| History | open version history (old module: a History tab in the right panel; Penpot's header button hidden) | plugin src/engine/right-tabs.js:21,81-84; `engine/chrome.js:462`; Penpot `workspace/right_header.cljs:230-238` | YES | right-panel History tab (`Workspace.tsx:88,1045-1046`), hidden for read-only like Penpot (`Workspace.tsx:1016`); also File › Version history (`Workspace.tsx:842`) |
| History › Actions | this session's undo steps; a click on one undoes back to it, an entry expands to its details | plugin src/engine/right-tabs.js:102-110 (Versions / Actions); `workspace/sidebar.cljs:240-243,265-267`; `workspace/sidebar/history.cljs:306-388` (`undo-to-index`) | NO | History tab has versions only (`packages/app/src/workspace/HistoryTab.tsx:156-192`); decisions.md "Version history (2026-10-13…)" lists it under "Not done" |
| Share | invite people to the team (shown for a non-default team to its owner/admins) | `workspace/right_header.cljs:147-150,195-199,240-244` (`check-and-invite-members`) | NO | no Share in the workspace header (`Workspace.tsx:991-1013`: globe placeholder, Comments, Present); `InviteDialog` (`routes/TeamPages.tsx:207`) is opened only from the dashboard (`routes/Dashboard.tsx:795-796`) |
| View mode (G V) | open the viewer | `workspace/right_header.cljs:152-158,246-248` | YES | Present button (`Workspace.tsx:1008-1011`), ⌘↵ (`:688`), G V (`:677`) |
| new comment | click the canvas in comments mode to start a thread | `comments.cljs:796-874` | YES | `Canvas.tsx:1345` onCommentAt → draft → `comments.create(...)` pinned to the board under it (`Comments.tsx:476-484`) |
| Comments ▾ › Show all comments | filter: all threads | `workspace/comments.cljs:51-58` | YES | "All" (`Comments.tsx:524-527`); a segmented control in the panel head, not a dropdown |
| Comments ▾ › Show only your comments | filter: threads I take part in | `workspace/comments.cljs:59-64`; `data/comments.cljs:637-638` (participants) | PARTIAL | "Yours" (`Comments.tsx:528-531`) uses `participantsOf` = owner + writers + mentioned (model `comments.ts:81-83`): also threads where I am only mentioned. Whether Penpot's participants include mentioned people: not verified (backend not in the checkout) |
| Comments ▾ › Show only your mentions | filter: threads that mention me | `workspace/comments.cljs:65-70`; `data/comments.cljs:640-641` | NO | no mentions-only filter (`Comments.tsx:522-536`) |
| Comments ▾ › Hide resolved comments | toggle resolved threads | `workspace/comments.cljs:72-77` | YES | "Resolved (n)" checkbox, inverted (`Comments.tsx:533-536`) |
| Comments list › thread row | go to the thread's page and open it | `workspace/comments.cljs:118-124` (`navigate-to-comment`) | YES | `Comments.tsx:545` → `openThreadAt` (`Workspace.tsx:427-443`) |
| Thread › resolve checkbox | resolve / reopen | `comments.cljs:883-888,926-930` | YES | `Comments.tsx:277-281` (`comments.setResolved`) |
| Thread ⋯ › Delete thread | delete the thread after "Delete conversation" confirm (thread owner only) | `comments.cljs:896-911,931-941` | PARTIAL | owner-only trash in the thread head (`Comments.tsx:282-288`) and the first comment's ⋯ "Delete thread" (`Comments.tsx:308-316`) delete at once, no confirmation |
| Comment ⋯ › Edit | edit my comment | `comments.cljs:965-970,1011-1015` | YES | `Comments.tsx:302-307,323-324` (`comments.edit`, marked "edited") |
| Comment ⋯ › Delete comment | delete my reply (not the first comment) | `comments.cljs:972-975,1016-1019` | YES | `Comments.tsx:308-319` (`removeComment` for replies) |
| Reply | reply in the thread | `comments.cljs:703-735` | YES | `Comments.tsx:333` (`comments.reply`) |
| Mention (@) | mention a team member | `comments.cljs:469-599` | YES | Composer @ list (`Comments.tsx:130-250`, list at `:246`); e-mail notice now too (decisions.md "The account's letters…"); e2e `comments-full.mjs` |
| drag bubble | move the thread | `comments.cljs:1234-1340` | YES | `Comments.tsx:345-391`, re-pinned to the board under it (`Comments.tsx:455-458`); e2e `comments-full.mjs` |
| Versions › Save version | pin the current state as a named version, name field open | `sidebar/versions.cljs:424-430`; `data/workspace/versions.cljs:62-80` | YES | `HistoryTab.tsx:162-166` → `save()` (`:45-57`, "Version N", rename open); File › Pin this version (`Workspace.tsx:841`); e2e `versions.mjs` |
| Versions › All versions / My versions / %s's versions | filter versions by author | `sidebar/versions.cljs:390-415` | NO | no filter in `HistoryTab.tsx` |
| Version ⋯ › Rename | rename (creator only) | `sidebar/versions.cljs:225-229` (`im-the-owner?`) | PARTIAL | shown to everyone (`HistoryTab.tsx:128`, also double-click `:110`); server has no creator check (`packages/server/src/versions.ts:96-101`) |
| Version ⋯ › Preview version | look at the version | `sidebar/versions.cljs:231-234` | YES | Show → read-only page with Restore / Back (`HistoryTab.tsx:126`, `routes/VersionView.tsx:59-86`) |
| Version ⋯ › Restore | restore after a confirm | `sidebar/versions.cljs:236-239`; `data/workspace/versions.cljs:229-251` | YES | confirm row, state before kept as autosave (`HistoryTab.tsx:127,138-152,72-87`) |
| Version ⋯ › Lock / Unlock | Lock: creator only, when unlocked; Unlock: whoever locked it | `sidebar/versions.cljs:241-252` | PARTIAL | Lock offered to anyone on any named version not locked by another (`HistoryTab.tsx:129`); server allows it (`versions.ts:102-105`). Unlock matches |
| Version ⋯ › Delete | delete (when unlocked or locked by me) | `sidebar/versions.cljs:254-258` (`can-delete?`) | YES | `HistoryTab.tsx:130` (hidden when locked by another); server `versions.ts:111-115` |
| Autosaves (expand) | show autosaves | `sidebar/versions.cljs:299-303`; `ds/product/milestone_group.cljs:72-78` | YES | "Autosaved versions (n)" (`HistoryTab.tsx:179-190`); one group, not one per day |
| Autosave ⋯ › Preview version | look at an autosave | `sidebar/versions.cljs:310-314` | YES | Show (`HistoryTab.tsx:126`) |
| Autosave ⋯ › Restore version | restore an autosave | `sidebar/versions.cljs:315-319` | YES | `HistoryTab.tsx:127` |
| Autosave ⋯ › Pin version | keep an autosave for good, name open | `sidebar/versions.cljs:320-324`; `data/workspace/versions.cljs:142-157` | YES | "Keep with a name" (`HistoryTab.tsx:128`); server pins it (`versions.ts:100`) |
| [added] Header › Browser (globe) | opens the bridge's headless browser docked on the right, resizable; screenshots onto the canvas | plugin src/engine/browser-pane.js:1-5,161-183 (called from `engine/tick.js:186`) | NO | globe button disabled, "Pick from a site (later)" (`Workspace.tsx:996-1000`) |
| [added] Edit / Preview switch | at the top of a 3D file and of the Animate mode: Preview = hide UI + all module overlays, selection handles, guides, board names, 3D gizmos; \ and Esc too | plugin src/engine/mode-switch.js:1-10,94-97 | PARTIAL | no switch; only View › Show / Hide UI (\) (`Workspace.tsx:868,670`); whether it also hides selection handles, guides and 3D gizmos: not verified |

### New-app-only items (note, not counted)
- Apps ▾ › New Make file (`Workspace.tsx:808`).
- People list shows each person's current page; people on another page are dimmed (`People.tsx:26,48,57`).
- Comments panel: "Mark all as read" (`Comments.tsx:514-520`); Penpot's workspace comments list has none (its dashboard has).
- Version Show opens a separate read-only page (`/file/:id/versions/:vid`) instead of Penpot's in-place preview banner.
- G I / G C open the viewer at Inspect / Comments (`Workspace.tsx:678-679`).

## 3. Layers, pages, assets (+ variables, palettes)
Old module: `ui/workspace/sidebar/layer_item.cljs`, `layer_name.cljs`, `layers.cljs`, `sitemap.cljs` (patched), `sidebar/assets/*.cljs`, `ui/workspace/assets.cljs`/`libraries.cljs`, the patch's `ui/workspace/variables.cljs` (Variables tab + panel, replacing Penpot's Tokens tab: `ui/workspace/sidebar.cljs:157,212`; `tokens-sidebar-tab*` is no longer rendered anywhere), `colorpicker/color_tokens.cljs` (patched), plugin `src/board.js` (Pages "+" menu, folded Pages head), plugin `src/engine/chrome.js:259-261` (hides Penpot's bottom palette). New app (d726f1f): `packages/app/src/workspace/Layers.tsx`, `ComponentsTab.tsx`, `AssetsTab.tsx`, `AssetGroups.tsx`, `VariablesWindow.tsx`, `Palettes.tsx`, `ColorPopover.tsx`, `Properties.tsx`, `Canvas.tsx`; model `packages/model/src/{search,structure,pages,variables}.ts`.
| label | what | old-module source | status now | evidence in new app; for PARTIAL/NO what differs |
|---|---|---|---|---|
| Layers › click / Shift+click / ⌘-click | select, range-select, toggle-select | layer_item.cljs:314-333 | YES | Layers.tsx:368-384, 690 (Shift: range over visible rows; ⌘/Ctrl toggles) |
| Layers › right-click a row | the shape context menu on that layer | layer_item.cljs:357-365 | YES | Layers.tsx:692-698 selects it if not selected, fires `mb:shape-menu` → Canvas.tsx:412-415 opens the canvas menu; e2e layer-menu.mjs:70 |
| Layers › eye | show / hide | layer_item.cljs:186-191 | YES | Layers.tsx:755-764 → `editor.setProps(hidden)` |
| Layers › lock | lock / unlock | layer_item.cljs:192-199 | YES | Layers.tsx:745-754 → `editor.setProps(locked)` |
| Layers › disclosure arrow (Shift: collapse all; Alt: expand subtree) | fold / unfold children | layer_item.cljs:278-293 | YES | Layers.tsx:707-720 (Shift on an open one folds all; Alt on a folded one opens its subtree); e2e layer-menu.mjs:169 |
| Layers › double-click name | rename inline | layer_name.cljs:53-59 | YES | Layers.tsx:691, 735-736 → `editor.rename` (Layers.tsx:236-241) |
| Layers › Tab / Shift+Tab while renaming | rename the next / previous sibling | layer_item.cljs:442-458, layer_name.cljs:84-98 | NO | inline-rename handles only Enter / Escape (Layers.tsx:736); Tab just leaves the field |
| Layers › double-click layer icon | zoom to the layer | layer_item.cljs:142-153, 419-424 | YES | Layers.tsx:724-731 (select + `mb:zoom-to`) → Canvas.tsx:417-420 fits the box; e2e layer-menu.mjs:163 |
| Layers › hover a row | highlight the shape on canvas | layer_item.cljs:335-355 | YES | Layers.tsx:699-700 `mb:hover-layer` → Canvas.tsx:416 setHover, outline drawn (Canvas.tsx:2601); e2e layer-menu.mjs:163 |
| Layers › drag rows | reorder / reparent by drag | layer_item.cljs:367-440 | PARTIAL | Layers.tsx:310-364 → Editor.relocate (editor.ts:964-976), e2e layers.mjs. Differs: Penpot makes rows inside a component copy non-draggable (`has-any-copy-parent?`, layer_item.cljs:438-440); new has no such guard (Layers.tsx:311-315, model structure.ts:554-563) |
| Layers › Search layers | filter the list by name | layers.cljs:573-579 | YES | Layers.tsx:551-570, 608-612; e2e search.mjs:73 |
| Layers › Filter menu (Boards, Groups, Masks, Components, Texts, Images, Shapes) | filter by layer type, chips to remove | layers.cljs:580-585, 636-746 | YES | Layers.tsx:571-591 (menu), 658-678 (chips); e2e search.mjs:87 |
| Layers › Search and replace (Replace, Replace all, prev/next) | replace in texts or layer names | layers.cljs:586-590, 594-635 | YES | Layers.tsx:593-657, 190-196 → model search.ts:79-93 (Layer names renames, Text content edits texts); e2e search.mjs:104-125 |
| Layers › search scope Text content / Layer names | where the search looks | layers.cljs:616-625 | YES | Layers.tsx:640-647 |
| Layers › focus-mode header (back) | leave focus mode | layers.cljs:843-856 | YES | Layers.tsx:543-548 → `onExitFocus` = toggleFocus (Workspace.tsx:925-926) |
| Pages › "+" › Design page (Add page) | new design page | plugin src/board.js:654-668 (Penpot's own create-page, sitemap.cljs:317-343) | YES | Layers.tsx:412-425, 419, addPage 213-218. Minor: new opens the page; Penpot's create-page does not navigate (data/workspace/pages.cljs:209-231) |
| Pages › click / Shift+click / ⌘-click a page | open; range or toggle multi-select without opening | sitemap.cljs:80-119 | YES | Layers.tsx:246-261, 445 (dividers ignore clicks); e2e pages.mjs:107 |
| Pages › double-click a page | rename | sitemap.cljs:131-138 | YES | Layers.tsx:447, 433-437 |
| Pages › drag a page | reorder | sitemap.cljs:165-179 | YES | Layers.tsx:278-306, 448-450 → editor.movePage; e2e pages.mjs:129 |
| Pages › trash icon on row | delete page after confirm (not the last page) | sitemap.cljs:121-129, 256-265 | YES | Layers.tsx:473-487 (pages.length > 1, not on dividers) → confirm Delete/Keep 532-540 → deletePages 262-271; e2e pages.mjs:58, 88 |
| Pages › fold the pages block | collapse / expand Pages | sitemap.cljs:328-333; plugin src/board.js:726, 741-764 (fold button, state remembered in localStorage) | PARTIAL | Layers.tsx:407-411 folds. Differs: the folded state is `useState(false)` (Layers.tsx:69), not remembered across reloads as the old module's (`ai-chat-pages-folded`) |
| [added] Pages › "+" › Board page | new whiteboard page "Board N", opened | plugin src/board.js:664-668, 49-56 | YES | Layers.tsx:420, 213-218 |
| [added] Pages › "+" › Sitemap page | new sitemap page "Sitemap (N)", opened | plugin src/board.js:669, site.js:43-51 | YES | Layers.tsx:421, 216 |
| [added] Pages › "+" › Divider | empty "---" page at the end, its label field opened | plugin src/board.js:670-671, 75-88 | PARTIAL | no Divider in the "+" menu (Layers.tsx:418-425); a divider can only be made from a page's menu "Add divider below" (Layers.tsx:521) |
| [added] Pages › divider rows | "--- Label" drawn as a labelled line; click opens nothing; double-click edits the label alone; emptied → plain line | patch sitemap.cljs:73-75, 141-152, 225-236, 249-251 | YES | Layers.tsx:236-244, 431-468; model pages.ts:24-26; e2e pages.mjs:139-150 |
| [added] Pages › folded head › page switcher menu | folded Pages show the current page; ⇕ lists pages (tick on current), dividers as menu separators | plugin src/board.js:776-797 | PARTIAL | Layers.tsx:390-400 lists pages with the current one selected. Differs: divider pages are listed as items (named "---…", a click opens them) instead of separators |
| Assets › Components › Rename | rename component (one, local) | assets/components.cljs:645-648 | YES | ComponentsTab.tsx:341 (single only) |
| Assets › Components › Duplicate main | duplicate the main(s) (not for variants) | assets/components.cljs:649-652, 381-391 | PARTIAL | ComponentsTab.tsx:342 → editor.duplicateMain; e2e assets-groups.mjs:141. Differs: hidden when several components are picked (`!multi`); Penpot duplicates every picked component in one undo step |
| Assets › Components › Group | put picked components into a named group (dialog) | assets/components.cljs:654-657 | YES | ComponentsTab.tsx:343 → GroupNameDialog (AssetGroups.tsx:66-101); e2e assets-groups.mjs:129 |
| Assets › Components › Show main component | go to the main (local) or open the library file (linked library) | assets/components.cljs:659-662, 563-571 | PARTIAL | local: ComponentsTab.tsx:344 → goToMain (151, `mb:goto-node`). Differs: linked-library cards have no context menu (ComponentsTab.tsx:395, double-click opens the library instead); item hidden when several picked (Penpot shows it unless other asset types are picked) |
| Assets › Components › Combine as variants | variant set from picked components (same page) | assets/components.cljs:663-669 | YES | ComponentsTab.tsx:345 (multi, no variants, disabled unless same page) → editor.makeVariants |
| Assets › Components › Delete | delete component(s) | assets/components.cljs:671-674 | YES | ComponentsTab.tsx:346-356 → editor.remove(mains) |
| Assets › Components › List view / Grid view | thumbnails grid vs list | assets/components.cljs:594-605 | YES | ComponentsTab.tsx:241, AssetGroups.tsx:141-152 (kept per browser); e2e assets-groups.mjs:105 |
| Assets › Colors › Rename | rename colour | assets/colors.cljs:253-256 | YES | AssetsTab.tsx:239 (single; local only, 178) |
| Assets › Colors › Edit | edit colour value | assets/colors.cljs:257-260 | YES | AssetsTab.tsx:241-250 → ColorPopover (255) |
| Assets › Colors › Duplicate | duplicate colour | assets/colors.cljs:261-264 | YES | AssetsTab.tsx:240 → styles.addColor(same fill, same path/name) |
| Assets › Colors › Delete | delete colour(s) | assets/colors.cljs:265-267 | YES | AssetsTab.tsx:252 (picked set) |
| Assets › Colors › Group | group colours (dialog) | assets/colors.cljs:268-271 | YES | AssetsTab.tsx:251 → GroupNameDialog; e2e assets-groups.mjs:182 |
| Assets › Typographies › Rename | rename typography | assets/typographies.cljs:460-463 | YES | AssetsTab.tsx:360 |
| Assets › Typographies › Edit | edit typography | assets/typographies.cljs:465-468 | YES | AssetsTab.tsx:362 → TypographyEditor (384-414) |
| Assets › Typographies › Duplicate | duplicate typography | assets/typographies.cljs:470-473 | YES | AssetsTab.tsx:361 |
| Assets › Typographies › Delete | delete typography(ies) | assets/typographies.cljs:475-477 | YES | AssetsTab.tsx:364 |
| Assets › Typographies › Group | group typographies | assets/typographies.cljs:479-482 | YES | AssetsTab.tsx:363 |
| [added] Assets › linked library's typography › "show info" | right-click a library typography: menu with "show info" (read-only details) | assets/typographies.cljs:484-489 | NO | library rows get no menu (`if (!local) return`, AssetsTab.tsx:295) |
| Assets › group header › Rename | rename an assets group | assets/groups.cljs:66-68 | YES | AssetGroups.tsx:31-63 (right-click or ⋯); ComponentsTab.tsx:189, AssetsTab.tsx:191, 307; e2e assets-groups.mjs:129 |
| Assets › group header › Ungroup | dissolve the group | assets/groups.cljs:69-71 | YES | ComponentsTab.tsx:190, AssetsTab.tsx:192, 308 |
| Assets › group header › Delete group | delete group and its assets after confirm | assets/groups.cljs:72-76, common.cljs:217-235 | YES | ComponentsTab.tsx:191, AssetsTab.tsx:193, 309 → DeleteGroupDialog (AssetGroups.tsx:104-129); e2e assets-groups.mjs:156 |
| Assets › group header › Combine as variants | variant set from a components group | assets/groups.cljs:78-82, components.cljs:210-214 | YES | ComponentsTab.tsx:193 (≥2 non-variant mains on one page) |
| Assets › Libraries (dialog) | link / unlink team libraries, accept updates | assets.cljs:176-186; libraries.cljs:330-440, 520-624 | PARTIAL | ComponentsTab.tsx:220-229 (book) → LibrariesPopover 446-475 (link/unlink), LibraryUpdates 428-444 (Update per library); e2e library.mjs. Differs: no search over shared libraries (libraries.cljs:388-415); no sample libraries with "Add" when the team has none (136-172, 424-433); no per-component "see all changes" list (602-624); publish/unpublish not in it (main menu has it) |
| [added] Assets › toolbox Filter menu (All assets / Components / Colors / Typographies) | show one assets section | assets.cljs:156-169, 189-208 | YES | AssetsTab.tsx:60-70 (All / Colors / Typographies); Components live in their own tab by design (decisions "The assets panels as Penpot's: groups, sort, list or grid, its menus") |
| Colour palette › File library / Recent colors / (shared libs) | choose the bottom palette's source | color_palette_ctx_menu.cljs:85-133 | N/A | old module hides Penpot's bottom palette entirely (plugin src/engine/chrome.js:259-261, `display: none`); new has one anyway (see notes) |
| Fonts palette › File library / (shared libs) | choose typographies for the bottom palette | text_palette_ctx_menu.cljs:35-70 | N/A | same: old module hides the bottom palette (plugin src/engine/chrome.js:261) |
| Tokens › token pill menu (Apply to Fill / Stroke / Radius / …) | apply a token to selection attributes | tokens/management/context_menu.cljs:98-342 | N/A | old module replaced Penpot's Tokens tab with Variables (ui/workspace/sidebar.cljs:157, 212); token pills not reachable. Replacement: [added] "Design tab › variable icon" row |
| Tokens › Edit token | edit token value | tokens/management/context_menu.cljs:351 | N/A | not reachable in old module (Tokens tab replaced); replacement: [added] "value per mode" row |
| Tokens › Duplicate token | copy a token | tokens/management/context_menu.cljs:365 | N/A | not reachable; replacement: [added] "variable row ⋯ › Duplicate" |
| Tokens › Copy token path | copy token name | tokens/management/context_menu.cljs:368 | N/A | not reachable in old module |
| Tokens › Delete token | delete token | tokens/management/context_menu.cljs:371 | N/A | not reachable; replacement: [added] "variable row ⋯ › Delete" |
| Tokens › token group menu (Rename / Duplicate / Delete) | act on a token group | tokens/management/node_context_menu.cljs:101-111 | N/A | not reachable in old module |
| Tokens › set menu (Add set to group / Rename / Duplicate / Delete) | manage token sets | tokens/sets/context_menu.cljs:62-66 | N/A | not reachable; sets are collections' modes; replacement: [added] collection / mode rows |
| Tokens › themes (Create one / Edit) | theme management, active theme | tokens/themes.cljs:44-52 | N/A | not reachable; replacement: [added] modes (default mode, board's Variable modes) |
| Tokens / Variables › Import… / Export… | token JSON (DTCG) in / out | old module: Variables tab bottom TOOLS (variables.cljs:461 → tokens/sidebar.cljs:83-136) and Variables panel ⋯ menu (variables.cljs:324-332) | NO | none in new (no import/export anywhere; decisions "Variables with modes, a part of the model" lists it under "Not in this slice") |
| Libraries › Import tokens (from a linked library) | import a library's tokens (variables) | libraries.cljs:352-353, 371-378 (flag token-import-from-library, default on) | NO | LibrariesPopover has no import (ComponentsTab.tsx:446-475) |
| Tokens › Token settings (base font size) | rem base for tokens | tokens/sidebar.cljs:139-143 | N/A | old module doesn't show (flag token-base-font-size off) |
| [added] Variables tab › "+" New collection (also "Create collection", panel head "+") | new collection, opened in the panel | variables.cljs:434-450, 323 | YES | VariablesWindow.tsx:40-52 (tab "+"); panel's is in its ⋯ menu (156); e2e variables.mjs:74 |
| [added] Variables tab › collection row | open the panel on that collection | variables.cljs:452-459 | YES | VariablesWindow.tsx:62-71 (click toggles) |
| [added] Variables panel › collection dropdown › (collection list) | switch collection (tick on current) | variables.cljs:310-319 | YES | VariablesWindow.tsx:128-130 (Drop picker) |
| [added] Variables panel › collection dropdown › Rename collection | rename (also double-click) | variables.cljs:312, 320 | PARTIAL | rename works: double-click (VariablesWindow.tsx:128) and ⋯ › Rename collection (155). Differs: item is in the ⋯ menu, not in the collection dropdown |
| [added] Variables panel › collection dropdown › Delete collection | delete collection | variables.cljs:321 | PARTIAL | ⋯ › Delete collection (VariablesWindow.tsx:158-165). Differs: in the ⋯ menu, not in the collection dropdown |
| [added] Variables panel › mode header right-click › Rename | rename mode (also double-click) | variables.cljs:356-368 | PARTIAL | double-click renames (VariablesWindow.tsx:227); no right-click menu on the mode header |
| [added] Variables panel › mode header right-click › Duplicate | new mode with this mode's values | variables.cljs:369 | NO | no duplicate mode in UI or model (model variables.ts:212-240 has add/rename/remove/setDefault only) |
| [added] Variables panel › mode header right-click › Make default | make the default mode (hidden on the default) | variables.cljs:370 | PARTIAL | star button in the header (VariablesWindow.tsx:231-235); no menu |
| [added] Variables panel › mode header right-click › Delete | delete mode (only with >1 modes) | variables.cljs:371 | PARTIAL | × in the header, same condition (VariablesWindow.tsx:236-240); no menu |
| [added] Variables panel › "+" New mode | add a mode | variables.cljs:372-373 | YES | VariablesWindow.tsx:145-149 → addMode copies the default's values (variables.ts:212-218); e2e variables.mjs:91 |
| [added] Variables panel › variable row ⋯ › Rename | focus the name for typing | variables.cljs:394-399 | PARTIAL | name is an always-editable field (VariablesWindow.tsx:189) as in old; no row ⋯ menu |
| [added] Variables panel › variable row ⋯ › Duplicate | copy the variable with its values | variables.cljs:400 | NO | no duplicate variable in UI or model (variables.ts:242-273) |
| [added] Variables panel › variable row ⋯ › Delete | delete the variable | variables.cljs:401 | PARTIAL | × button at the row's end (VariablesWindow.tsx:198); no row ⋯ menu |
| [added] Variables panel › "Create variable ⌄" (Color / Number / String / Boolean) | new variable of a type | variables.cljs:405-421 | YES | "+ Variable" menu (VariablesWindow.tsx:134-143) → addVariable; e2e variables.mjs:82, 107. Minor: old opens the new name for typing, new doesn't |
| [added] Variables panel › value cell per mode | edit a value per mode | variables.cljs:374-385, 144-160 | YES | ValueCell (VariablesWindow.tsx:192-195, 247-264); e2e variables.mjs:87, 142 |
| [added] Colour picker › variables (tokens) list | the picker's tokens tab lists colour variables by collection; a click binds | colorpicker.cljs:421-441, colorpicker/color_tokens.cljs:36-90 | PARTIAL | colour popover has only Ramp / Harmony / HSBA tabs (ColorPopover.tsx:423, 704-726); colour variables bind only from the Fill / Stroke section's hexagon (Properties.tsx:1320, 1380) |
| [added] Colour picker › "+" on a set | a new colour variable in that collection, panel opened on it | patch colorpicker/color_tokens.cljs:145-156, 181 | NO | no variables in the colour popover |
| [added] Design tab › field's variable icon (bind) | bind a variable: font family, font size, text (String), visibility (Boolean), colour rows, every numeric field with Penpot's token icon (Number) | sidebar/options/rows/variable_bind.cljs:46-150; patch README "Variables as Figma's" | PARTIAL | VarButton (Properties.tsx:143, 985-990, 1049, 1320, 1380, 1612); bindable keys only fill, stroke, width, height, radius, opacity, fontSize, text, visible (model variables.ts:57-67). Missing: font family (String), layout gap/padding (decisions "Variables with modes" Not in this slice), other numeric fields (exact old list not verified) |
| [added] Design tab › board's Variable modes (Auto / a mode per collection) | the mode a board's layers show | sidebar/options/menus/variable_modes.cljs:20-45 | YES | Properties.tsx:1174-1185; e2e variables.mjs:134-139 |
### New-app-only items (note, not counted)
- Pages "+" also offers Nodes page, 3D scene page, Make page (Layers.tsx:422-424).
- Bottom colour / typography palette bar with its source menu (Recent colors, File library, libraries), ⌥P / ⌥T (Palettes.tsx:92-160): the old module hides Penpot's bottom palette (plugin src/engine/chrome.js:259-261).
- Components have their own tab; a card's "+" inserts a copy (ComponentsTab.tsx:292-305); components "+" adds components from images (243-250, Penpot's Add component).
- Variables window ⋯ › New collection (VariablesWindow.tsx:156); the default mode shown as a star.
- Out of area 3, for the page-row-menu fork: new shows "Make board page" on a sitemap page (Layers.tsx:522-526); the old module skips sitemap pages and dividers (plugin src/board.js:691-693).

## 4a. Dashboard: navigation, projects, files, trash, fonts
Old module: Penpot `ui/dashboard/{sidebar,projects,files,project_menu,file_menu,grid,deleted,placeholder,templates,comments,fonts}.cljs` (working tree, unpatched here) reshaped by plugin `src/dashboard.js` (Recent, every project in the sidebar, Pinned Projects hidden, Sources as full-window sections, Recent/Deleted in the head), `src/sources.js` (Ref/Icon Library entries), `src/pen3d/dashboard.js` (New file kinds menus), `src/fonts-page.js` (the Fonts page over Penpot's hidden table), `src/engine/labels.js` ("UI Libraries"). New app: `packages/app/src/routes/Dashboard.tsx`, `FontsPage.tsx`, `ImportDialog.tsx`; server `packages/server/src/api.ts`, `teams.ts`.
Rule used here: differences only in toasts, default names ("Untitled" vs Penpot's "New File N"/"New Project N") or where the page lands after an action are noted but do not make a row PARTIAL. The viewer-role condition (Penpot hides edit items for viewers) is one cross-cutting row at the end, not repeated per row.
| label | what | old-module source | status now | evidence in new app; for PARTIAL/NO what differs |
|---|---|---|---|---|
| Sidebar › Search… | find files by name across the team (search page, file menu without rename/move/delete) | ui/dashboard/sidebar.cljs:231-301, ui/dashboard/search.cljs; ⌘K plugin src/dashboard.js:466-485 | YES | field Dashboard.tsx:449-460; team-wide search api.search → server api.ts:386-390, teams.ts:421-432; results with actions("search") Dashboard.tsx:693-699; ⌘K/⌘F 302-347; e2e dashboard-organise.mjs ("the search shows the team's files from every project") |
| Sidebar › All Projects (Penpot "Projects") | all team projects with their files | ui/dashboard/sidebar.cljs:1126-1132; label plugin src/dashboard.js:57 | YES | Dashboard.tsx:506, 701-748 |
| Sidebar › Drafts | the default project's files | ui/dashboard/sidebar.cljs:1134-1139 | YES | Dashboard.tsx:507, 750-755 |
| Sidebar › Sources › Fonts | team fonts page | ui/dashboard/sidebar.cljs:1146-1152; plugin src/fonts-page.js | YES | Dashboard.tsx:36-41, 599-601, 760-761 → FontsPage.tsx |
| Sidebar › Sources › UI Libraries (Penpot "Libraries") | the team's shared libraries as cards with the file menu (no Move/Delete) | ui/dashboard/sidebar.cljs:1153-1159, libraries.cljs; label plugin src/engine/labels.js:6-7 | YES | Dashboard.tsx:599-601, 372-376, 766-773 (actions("library"): 1183-1194 hide Move/Delete as Penpot's is-lib-page?); server api.ts:608-612; e2e dashboard-organise.mjs ("Add as Shared Library puts it on the Libraries page") |
| Sidebar › Pinned Projects | short list of pinned projects | ui/dashboard/sidebar.cljs:1161-1180 | N/A | old module hides it (`[data-testid="pinned-projects"] {display:none}`, plugin src/dashboard.js:632) and shows every project instead (row "[added] Sidebar › Projects list") |
| [added] Sidebar › Recent | files this person opened in this team, newest first (up to 60); until anything was opened, the team's 12 last edited, with a note | plugin src/dashboard.js:230-242, 560-625 (MAX_RECENT :53, FALLBACK :54) | PARTIAL | Dashboard.tsx:505, 749: `recent.slice(0, 12)` from GET /recent (server teams.ts:289-300, limit 20) — not filtered to the team shown (all the person's teams), at most 12, no fallback to recently edited files and no "Files you open will show up here" note when nothing was opened |
| [added] Sidebar › Projects list | every non-Drafts project as a folder; click opens, double-click renames in place | plugin src/dashboard.js:250-302, 304-336 | YES | Dashboard.tsx:509-589 (click 544, double-click rename 544/528-542); pinned first (526) is new |
| [added] Sidebar › Projects "+" | new project, name ready to type | plugin src/dashboard.js:258-262, 490-501 | YES | Dashboard.tsx:515-519 → newProject 179-185 (renaming opens) |
| [added] Sidebar › project ⋯ › Rename / Delete | rename in place; delete to Penpot's trash | plugin src/dashboard.js:292-301, 338-344 | YES | Dashboard.tsx:548-583 (Rename 558-565; Delete asks first 577-583 → trash 289-296; old plugin deleted without asking) |
| [added] Sidebar › Projects / Sources titles (fold) | fold a section; kept in this browser | plugin src/dashboard.js:432-466 | PARTIAL | Dashboard.tsx:511, 592 fold, but state is `useState(true)` (69-70): not kept across reloads (old: localStorage `ai-dashboard-folded`) |
| [added] Sidebar › Sources › Ref Library / Icon Library | open the team's Ref / Icon library pages | plugin src/sources.js:533-563 | YES | Dashboard.tsx:36-41, 599-601, 762-765 (page menus: fork H) |
| [added] Sources section head › Dashboard (back) | Fonts / UI Libraries / Ref / Icon open full-window without the dashboard sidebar; a head button goes back to the last dashboard page | plugin src/dashboard.js:348-385 | PARTIAL | sources render in the main column with the sidebar still shown (Dashboard.tsx:759-776); no full-window section, no back button (navigation through the sidebar instead) |
| Notifications › View notifications (bell) | team's unread comment threads; a row opens the file at the thread | ui/dashboard/comments.cljs:44, 61-66 | YES | Dashboard.tsx:441-447, 855-942; row → `/file/<id>?thread=` handled Workspace.tsx:443-452 |
| Notifications › Mark all as read | clear unread comments | ui/dashboard/comments.cljs:95 | YES | Dashboard.tsx:883-887, 933; server api.ts:502 |
| All Projects head › + New project | create a project, name editable | ui/dashboard/projects.cljs:63-67 | YES | Dashboard.tsx:646-651 → 179-185 (name "Untitled", rename in the sidebar); also shown on Drafts/project pages (new) |
| Project row "+" / project page "New file" | new file in that project; old module: menu Design file / 3D file / Nodes file | ui/dashboard/projects.cljs:258-265, files.cljs:103-112; plugin src/pen3d/dashboard.js:60-83 | YES | row "+" menu Dashboard.tsx:716-725 (Design/Nodes/3D/Make); page head "New file" 653-669 is a split button: the main part makes a design file at once, ▾ opens the kinds (+ Import) |
| Project row › Show all files | open the project's page | ui/dashboard/projects.cljs:307-316 | YES | Dashboard.tsx:736-742 (shown above 4 files; Penpot: above one row's width) |
| Project page header › project name (double-click) | rename the project inline | ui/dashboard/files.cljs:83-96 | PARTIAL | header `<h1>` has no handler (Dashboard.tsx:610); rename only via sidebar row double-click (544), sidebar ⋯ Rename (558), pencil on All Projects (727-733) |
| [added] All Projects head › New file | menu Design / 3D / Nodes file, made in Drafts and opened | plugin src/pen3d/dashboard.js:104-128 | YES | Dashboard.tsx:653-669 (split button, see above); newFile → Drafts on All Projects 161-166 |
| [added] All Projects project row › pin button, ⋯ Options, right-click on the name | pin toggle; Penpot's project menu (Rename, Duplicate, Pin/Unpin, Move to, Import, Delete) | ui/dashboard/projects.cljs:235, 252-256, 267-283 | PARTIAL | group header has only "+" (716) and a Rename pencil (727-733); no pin button, no ⋯, no right-click; the project menu exists only on the sidebar row ⋯ (557-583) |
| [added] Project page header › pin button and ⋯ (project menu; on Drafts: Import only) | pin; project menu from the project's own page | ui/dashboard/files.cljs:113-136 | PARTIAL | head card (Dashboard.tsx:609-684) has no pin and no ⋯; same menu via the sidebar row ⋯; Drafts import via New file ▾ (668) |
| Team hero › Team up! / Invite members | banner on All Projects of a non-personal team for those who can invite; Invite, link to Members, close (remembered) | ui/dashboard/projects.cljs:69-101, 377-380 | NO | no hero in packages/app/src (grep "team up"/hero: none) |
| Empty project › Create new file / Import a file / Add a Library or a Template | three cards while the team has nothing else; a single "+" once it has | ui/dashboard/placeholder.cljs:21-62, 83-134 | YES | Dashboard.tsx:1097-1121, hasOther 397 (same rule); e2e dashboard-templates.mjs |
| Project menu › Rename | rename project | ui/dashboard/project_menu.cljs:89 | YES | Dashboard.tsx:558-565 (sidebar ⋯) |
| Project menu › Duplicate | copy the project with its files | ui/dashboard/project_menu.cljs:93 | YES | Dashboard.tsx:566 → 289-296 → server api.ts:741-764 (copies files' states); stays on the page (Penpot opens the copy); e2e dashboard-organise.mjs |
| Project menu › Pin/Unpin | pin the project | ui/dashboard/project_menu.cljs:97 | YES | Dashboard.tsx:567 → server api.ts:749, teams.ts:396; pinned shown first + mark (526, 547) |
| Project menu › Move to | move the project to another team | ui/dashboard/project_menu.cljs:102 | NO | no item, no route; decisions.md "The dashboard's trash and organising, as Penpot's" says "Not here: moving projects or files to another team (one team)" — teams exist since "Teams, roles and invitations as Penpot's" |
| Project menu › Import Penpot files | import .penpot/.zip into the project | ui/dashboard/project_menu.cljs:110 | YES | Dashboard.tsx:568-575 → pickImport 174-177 → ImportDialog (845); server api.ts:405 |
| Project menu › Delete | project to the trash, asked first | ui/dashboard/project_menu.cljs:116, 60-74 | YES | Dashboard.tsx:577-583 → server api.ts:741-748 trashProject |
| File menu › Open file in a new tab | open in a new tab | ui/dashboard/file_menu.cljs:297 | YES | Dashboard.tsx:1182 → 212 |
| File menu › Rename | rename file (not on the search page) | ui/dashboard/file_menu.cljs:301 | YES | Dashboard.tsx:1183, 1237-1255 → api.renameFile → server api.ts:460-471 |
| File menu › Duplicate | copy the file in its project (not on search) | ui/dashboard/file_menu.cljs:306 | YES | Dashboard.tsx:1184 → 199-203 → server api.ts:473-486 |
| File menu › Move to | move to another project of this team, or ▸ Move to other team ▸ team ▸ project (warns before taking shared libraries to another team) | ui/dashboard/file_menu.cljs:314, 243-258, 147-160 | PARTIAL | Dashboard.tsx:1185-1191 lists only the current team's other projects; no "Move to other team" submenu (server api.ts:338-341 refuses a project of another team); decision note as for Project menu › Move to |
| File menu › Add as Shared Library / Unpublish Library | publish (confirm dialog) / unpublish (warning about files using it) | ui/dashboard/file_menu.cljs:321, 324, 173-185 | PARTIAL | Dashboard.tsx:1192 → share 225-229 toggles at once: no "Add as Shared Library" dialog, no unpublish warning (Penpot `:delete-shared-libraries` modal) |
| File menu › Download Penpot file (.penpot) | export the binary file; when it uses shared libraries a dialog offers Export shared libraries / Include as file assets / Treat as basic objects | ui/dashboard/file_menu.cljs:330; data/exports/files.cljs:36-57; ui/exports/files.cljs:118-160 | PARTIAL | Dashboard.tsx:1194 → 244-250 → server api.ts:347-364: one archive of the file only, no libraries dialog, linked libraries not exported/merged/detached (not verified in model/penpot-export.ts beyond the file's own library); e2e dashboard-organise.mjs (round trip) |
| File menu › Delete | file to the trash after a confirm; a shared library gets the library warning instead | ui/dashboard/file_menu.cljs:338, 102-128 | PARTIAL | Dashboard.tsx:1198, 1210-1215 → filesAction trash (server api.ts:329-337); confirm yes, but no special warning for shared libraries |
| File card › Options / right-click | open the file menu | ui/dashboard/grid.cljs:371-376, 418-450 | YES | ⋯ Dashboard.tsx:1219-1228; right-click 1263-1267 |
| File menu (multi) › Duplicate N files | duplicate the selection | ui/dashboard/file_menu.cljs:273 | YES | Dashboard.tsx:1163 → 214-218 |
| File menu (multi) › Move N files to | move the selection (also offered on the libraries and search pages; other teams too) | ui/dashboard/file_menu.cljs:278 | PARTIAL | Dashboard.tsx:1164-1170: only this team's projects and only in mode "files" (not on UI Libraries or search results) |
| File menu (multi) › Download N Penpot files | export the selection | ui/dashboard/file_menu.cljs:282 | PARTIAL | Dashboard.tsx:1171 → one archive; no shared-libraries dialog (as single Download) |
| File menu (multi) › Unpublish N files | unpublish the selection (warning) | ui/dashboard/file_menu.cljs:287 | PARTIAL | Dashboard.tsx:1172 (same condition: first file shared); unpublishes at once, no warning |
| File menu (multi) › Delete N files | delete the selection, asked (also on the search page) | ui/dashboard/file_menu.cljs:293 | PARTIAL | Dashboard.tsx:1173-1178, 1212-1213: confirm yes; absent on search results (mode "search"); no shared-library warning |
| Grid › double-click | open the file | ui/dashboard/grid.cljs:466, 498 | YES | Dashboard.tsx:1261 (Enter 359-362) |
| Grid › shift-click | add/remove one file to the selection (⇧+arrows extend it) | ui/dashboard/grid.cljs:290-299, 401-407 | PARTIAL | Dashboard.tsx:260-271: ⇧ picks the run from the last picked (Penpot: ⇧ toggles one file); ⌘ toggles one; no ⇧+arrow keys |
| Grid › drag files onto a project | move files by drag | ui/dashboard/grid.cljs:311; sidebar.cljs:107-219 | N/A | old module hides the only drop targets (Penpot's pinned-projects rows, plugin src/dashboard.js:632) and its own project rows take no drop (dashboard.js:281-302); new app has it (Dashboard.tsx:273-288, 1268-1273) — new-only |
| Header › List view / Grid view | switch the file layout | ui/dashboard/layout_toggle.cljs:22-30 | YES | Dashboard.tsx:638-645, kept 58/137 |
| Trash › Deleted (tab) | trash page: deleted projects and files | ui/dashboard/deleted.cljs:191-219 (tabs moved into the head by plugin src/dashboard.js:696-705) | YES | Dashboard.tsx:621-630, 700, TrashPage 1312-1383; e2e dashboard-templates.mjs, dashboard-organise.mjs |
| Trash › Restore file | restore a deleted file, asked first ("Continue") | ui/dashboard/file_menu.cljs:265, 204-213 | PARTIAL | Dashboard.tsx:1158 → restore 237-242 at once, no confirmation |
| Trash › Delete file (permanently) | delete forever, asked | ui/dashboard/file_menu.cljs:268, 214-223 | YES | Dashboard.tsx:1159, 1204-1209 → server api.ts:335 |
| Trash › Restore project | restore a deleted project, asked | ui/dashboard/deleted.cljs:87, 41-48 | YES | Dashboard.tsx:1361, 1364-1368 → server api.ts:748 |
| Trash › Delete project (forever) | delete a project forever, asked | ui/dashboard/deleted.cljs:90, 52-58 | YES | Dashboard.tsx:1362, 1369-1373 → server api.ts:766-773 |
| Trash › Restore All | restore everything, asked | ui/dashboard/deleted.cljs:317, 278-283 | YES | Dashboard.tsx:1333, 1339-1343 → server api.ts:372-376 |
| Trash › Clear trash | empty the trash, asked | ui/dashboard/deleted.cljs:322, 266-271 | YES | Dashboard.tsx:1336, 1344-1348 → server api.ts:378-383 |
| Templates › Libraries & Templates › Add to your project | import a builtin template into the project shown (Drafts elsewhere); Hide/Show | ui/dashboard/templates.cljs:132, 65-92; ui/dashboard.cljs:79-80, 111, 131 | YES | Dashboard.tsx:969-1048, 778-780, 400; server api.ts:424-450; e2e dashboard-templates.mjs |
| Fonts › Add font (Penpot "Add custom font" + Upload) | pick font files, uploaded at once | plugin src/fonts-page.js:340, 462, 272-302 | YES | FontsPage.tsx:263, 343, 353; drop files 281; e2e fonts.mjs |
| Fonts › Upload all / Dismiss all / dismiss / name before upload | pending-upload list | ui/dashboard/fonts.cljs:231-271 | N/A | old module hides the queue and presses Upload all itself (plugin src/fonts-page.js:64, 272-302) |
| Fonts › Edit (rename a family) | rename an installed family | ui/dashboard/fonts.cljs:281 | N/A | old module hides Penpot's table (plugin src/fonts-page.js:64); decisions.md "Fonts: one card per font, families that share a first word together": not ported |
| Fonts › Download | old module: download one style's file from the font's page (Penpot's family zip hidden) | plugin src/fonts-page.js:389 | YES | FontsPage.tsx:420-421; e2e fonts.mjs ("each with a download link") |
| Fonts › Delete font | delete all the font's families, two clicks | plugin src/fonts-page.js:393, 463-490 | YES | FontsPage.tsx:322, 402-403; e2e fonts.mjs ("Delete font (twice)") |
| Fonts › Delete this style | delete one style, two clicks | plugin src/fonts-page.js:389, 463-490 | YES | FontsPage.tsx:321, 425-426; e2e fonts.mjs |
| Fonts › Search fonts | filter fonts by name | plugin src/fonts-page.js:349 | YES | sidebar search passed as `query` (Dashboard.tsx:761 → FontsPage.tsx:259), not a field on the page; e2e fonts.mjs |
| [added] Fonts › category chips All / Sans Serif / Serif / Display / Monospace | filter by measured category | plugin src/fonts-page.js:29-35, 453 | YES | FontsPage.tsx:23-29, 333-334; e2e fonts.mjs |
| [added] Fonts › font card → font page; "Fonts /" back | a font's own page with every style | plugin src/fonts-page.js:321-336, 440-451, 461 | YES | FontsPage.tsx:363, 304 |
| [added] Fonts › Add styles (on a font's page) | upload more files | plugin src/fonts-page.js:340 | YES | FontsPage.tsx:316 |
| [added] Viewer role hides edit actions (can-edit) | for a team viewer Penpot hides file-menu Rename/Duplicate/Move/Add-Unpublish/Delete, project "+"/⋯/right-click, New project, New file, the Deleted tab, templates, dragging | ui/dashboard/file_menu.cljs:271-338; projects.cljs:63, 235, 258, 267, 276, 339; files.cljs:103, 120; ui/dashboard.cljs:79-82; grid.cljs:463 | PARTIAL | Dashboard.tsx shows all of them to a viewer (role used only at 99, 496-498, 632); the server refuses the change with 403 (server api.ts:70-77, e2e teams.mjs) |

### New-app-only items (note, not counted)
- Recent cards carry the full file menu and selection (old Recent cards only open on a click, plugin src/dashboard.js:530-556).
- Middle click / ⌘ double-click opens a file in a new tab (Dashboard.tsx:1261-1262).
- Files dragged onto Drafts or a sidebar project move there (Dashboard.tsx:273-288, 507, 544).
- "Make file" kind and "Import .penpot…" in the New file ▾ menu (Dashboard.tsx:666-668); New project button also on Drafts / project pages (646).
- Bell has an All / Yours filter (Dashboard.tsx:892-901).
- Pinned projects listed first with a mark in the sidebar (Dashboard.tsx:526, 547).
- Fonts: drop font files anywhere on the page (FontsPage.tsx:281).

## 4b. Dashboard: teams, members, invitations, profile menu

Old module: `ui/dashboard/sidebar.cljs` (working tree, with the patch's "About module.build" at 1474-1483), `ui/dashboard/team.cljs`, `ui/dashboard/team_form.cljs`, `ui/brand.cljs`; plugin src/dashboard.js (restyles the sidebar head; hides the organizations row at :869). Flags: admin-console ON (teams list filtered by organization, "Teams" heading), webhooks and user-feedback OFF, smtp ON.
New app (d726f1f): `packages/app/src/routes/Dashboard.tsx` (account menu 413-439, team switcher 462-499, dialogs 783-844), `routes/TeamPages.tsx`, `ui/AboutDialog.tsx`; server `packages/server/src/api.ts` (teams 107-205, invitations 256-300), `teams.ts`, `invitations.ts`, `mail.ts`. e2e: `teams.mjs`, `password.mjs`.
| label | what | old-module source | status now | evidence in new app; for PARTIAL/NO what differs |
|---|---|---|---|---|
| Team switcher › Personal Projects / (team names) | switch the current team (ticked; "Teams" heading under admin-console) | ui/dashboard/sidebar.cljs:435-472 (on-team-click 426-431 → go-to-dashboard-recent) | YES | Dashboard.tsx:475-487 (Personal Projects, "Teams" heading, ticked team), chooseTeam 141-155 (kept in localStorage, opens All Projects); e2e teams.mjs:67, 105. Old shows each team's photo in the list; new shows names only (see Team photo row) |
| Team switcher › Create new team | name modal, creates and opens the team | ui/dashboard/sidebar.cljs:474-477, handler 416-423 (check-and-create-team → team_form.cljs:58-63, 38) | YES | Dashboard.tsx:488 → TeamNameDialog 783-794 → api.createTeam, chooseTeam; server api.ts:107-112; e2e teams.mjs:74 |
| Team menu (⋯, non-default team) › Members | team members page | ui/dashboard/sidebar.cljs:576-581 | YES | Dashboard.tsx:469-473 (⋯ only for non-default team, as old), 492 → MembersPage (TeamPages.tsx:23); also tabs Dashboard.tsx:612-620; e2e teams.mjs:77, 80 |
| Team menu › Invitations | pending invitations page | ui/dashboard/sidebar.cljs:582-585 | YES | Dashboard.tsx:493 → InvitationsPage (TeamPages.tsx:134) |
| Team menu › Webhooks | webhooks page | ui/dashboard/sidebar.cljs:587-590 (flag webhooks) | N/A | old module doesn't show (flag webhooks off); decisions.md "Teams, roles and invitations as Penpot's": "Webhooks are not ported: the old module does not show them" |
| Team menu › Settings | team settings page | ui/dashboard/sidebar.cljs:592-595 | YES | Dashboard.tsx:494 → TeamSettingsPage (TeamPages.tsx:261) |
| Team menu › Rename | rename the team (owner or admin) | ui/dashboard/sidebar.cljs:598-602 (can-rename? 489-490) → team_form.cljs:68-72 | YES | Dashboard.tsx:496 (canManage = owner/admin) → TeamNameDialog 807-818 → api.renameTeam; server api.ts:118-127 (owner/admin, not personal); e2e teams.mjs:161 |
| Team menu › Leave team | leave; last member deletes the team; owner promotes someone first | ui/dashboard/sidebar.cljs:604-620 (leave-and-close 558-569, leave-as-owner 547-556, confirm 537-546) | YES | Dashboard.tsx:497 → LeaveTeamDialog (TeamPages.tsx:392-452: last member → team deleted; owner → pick a member, "Promote and leave"; else confirm); server api.ts:182-205; e2e teams.mjs:155 |
| Team menu › Delete team | delete the team (owner only), confirm | ui/dashboard/sidebar.cljs:622-626 (check-and-delete-team, data/team.cljs:139-170) | YES | Dashboard.tsx:498 (role owner) → Confirm 820-832 → api.deleteTeam; server api.ts:129-137; e2e teams.mjs:171 |
| Organizations › Create org / Go to Admin Console / Leave org / org switch | Penpot organizations (admin-console) | ui/dashboard/sidebar.cljs:1114-1116, 305-405, 628-715, 717-890 | N/A | old module doesn't show: plugin src/dashboard.js:869 hides `organizations-container` (the org row with "+ Create new organization"); needs Penpot's licensed admin console anyway |
| Profile menu › Your account | open Settings › Profile | ui/dashboard/sidebar.cljs:1440-1444 (:settings-profile) | YES | Dashboard.tsx:420 → navigate("/settings/profile") (routes/Settings.tsx); e2e password.mjs:65, 71 |
| Profile menu › Help & Learning › Help Center / Learning Center / Penpot hub | Penpot help links (old module keeps them) | ui/dashboard/sidebar.cljs:1203-1219 | YES | Dashboard.tsx:422-426, same URLs, new tab via visit() 74-77 (baseline had N/A; the old module shows them) |
| Profile menu › Help & Learning › Give feedback | Contact us form | ui/dashboard/sidebar.cljs:1221-1224 (flag user-feedback) | N/A | old module doesn't show (flag user-feedback off) |
| Profile menu › Community & Contributions › Github repository / Community | Penpot links | ui/dashboard/sidebar.cljs:1246-1256 | YES | Dashboard.tsx:427-430, same URLs |
| [added] Profile menu › About module.build | the module's About dialog: build tag, Penpot version + commit, patch hash, build date, MPL credit, Source code / Licenses / Penpot links; the item shows the build tag | ui/dashboard/sidebar.cljs:1474-1483 (patch), ui/brand.cljs:76-130 | PARTIAL | Dashboard.tsx:431 → AboutDialog (ui/AboutDialog.tsx:10-41): shows only "Penpot 2.18.3", a credit and Penpot / License links. Missing: the app's version/build tag (also beside the menu label), Penpot commit, patch hash, build date, "Source code" and "Licenses" links |
| Profile menu › About Penpot › Version %s notes | Penpot's release-notes modal (What's new 2.18) | ui/dashboard/sidebar.cljs:1286-1289 (show-release-notes 1262-1268) | N/A | pending owner's confirmation (What's new 2.18 modal); decisions.md "The account menu and Your account as the old module's" ("Not ported, deliberately"); new item opens the GitHub release page instead (Dashboard.tsx:433) |
| Profile menu › About Penpot › Penpot Changelog / Terms of service | Penpot links | ui/dashboard/sidebar.cljs:1291-1301 | YES | Dashboard.tsx:434-435, same URLs; e2e password.mjs:68 |
| Profile menu › Logout | sign out | ui/dashboard/sidebar.cljs:1500-1505 | YES | Dashboard.tsx:438 → signOut 297-300 (authClient.signOut, /login) |
| Members › Viewer / Editor / Admin | change a member's role (owner/admin; not the owner's; not own when owner) | ui/dashboard/team.cljs:384-433 (conditions 397-410) | YES | TeamPages.tsx:54, 70-81 (same conditions) → api.setMemberRole; server api.ts:148-166; e2e teams.mjs:140-147 |
| Members › Owner | promote to owner (owner only), confirm | ui/dashboard/team.cljs:434-437, promote confirm 484-494 | YES | TeamPages.tsx:82 (mine owner, not you) → Confirm "New team owner" 101-112 → setMemberRole owner, reload; server api.ts:158-162. No e2e |
| Members › Remove member | remove from the team (owner/admin, not self, not the owner), confirm | ui/dashboard/team.cljs:465-468 (452) | YES | TeamPages.tsx:55, 93, Confirm 114-127 → api.removeMember; server api.ts:168-178. No e2e |
| Members › Leave team | leave from your own row | ui/dashboard/team.cljs:460-464 | YES | TeamPages.tsx:56, 92 → onLeave → LeaveTeamDialog (Dashboard.tsx:756, 834-844) |
| Invitations › Invite people (emails, role) | send e-mail invitations with a role (header button on Members / Invitations, modal) | ui/dashboard/team.cljs:142-160, modal 183-313 | YES | Dashboard.tsx:632-636 (owner/admin) → InviteDialog TeamPages.tsx:207-257 (comma list, viewer/editor/admin) → api.invite; server api.ts:263+, mail.ts (SMTP or outbox); e2e teams.mjs:89-93. Old shows the button disabled with a tooltip to non-managers; new hides it |
| Invitations › Resend invitation | resend the selected invitations (checkbox selection, "N selected" bar, confirm listing them) | ui/dashboard/team.cljs:1197-1207, confirm modal 863-904 | PARTIAL | TeamPages.tsx:194: per-row ⋯ "Resend invitation", one at a time, no row selection, no confirm; server api.ts:291 (…/resend). No e2e |
| Invitations › Copy link | copy one invitation's link (row icon) | ui/dashboard/team.cljs:716-767 (dtm/copy-invitation-link) | NO | no copy-link action on invitation rows (TeamPages.tsx:189-197 has Resend and Delete only) |
| Invitations › Delete invitation | delete the selected invitations, confirm | ui/dashboard/team.cljs:1208-1211, on-confirm-delete 1084-1095, on-delete 1096-1100, confirm 863-904 | PARTIAL | TeamPages.tsx:195: per-row, deletes at once with no confirm, no multi-select; server api.ts:285 |
| Invitations › (role select on a row) | change a pending invitation's role (expired rows: fixed label) | ui/dashboard/team.cljs:671-714 (pending only: 692-698) | PARTIAL | TeamPages.tsx:177-186 → api.setInvitationRole (server api.ts:277): works, but also offered on expired invitations |
| Invitations › Order by role / Order by status | sort the invitations table | ui/dashboard/team.cljs:1214-1231 | NO | header cells are plain text (TeamPages.tsx:157-162), no sort |
| Webhooks › Create webhook | add a webhook | ui/dashboard/team.cljs:1412-1421 (flag webhooks) | N/A | old module doesn't show (flag webhooks off); decisions.md "Teams, roles and invitations as Penpot's" |
| Webhooks › Edit | edit a webhook | ui/dashboard/team.cljs:1436-1437 | N/A | same |
| Webhooks › Delete | delete a webhook | ui/dashboard/team.cljs:1438-1439 | N/A | same |
| Webhooks › Is active | webhook on/off | ui/dashboard/team.cljs:1398 | N/A | same |
| Team settings › (team photo) | upload the team image (owner/admin) | ui/dashboard/team.cljs:1651-1660 (on-image-click 1610) | NO | initials only (TeamPages.tsx:268); no upload route |
| Team settings › Team info / Team members / Team projects | name, owner, member count, project and file counts | ui/dashboard/team.cljs:1661-1733 | YES | TeamPages.tsx:269-296; server api.ts:139-144, teams.ts:124-129 (Drafts not counted, as old `dec`); owner shown with initials, not photo |
| [added] Team settings › Team organization (Add to an organization / Change / Remove) | team's organization block (admin-console flag) | ui/dashboard/team.cljs:1667-1704 | NO | not in TeamSettingsPage. Without a licensed admin console the old module shows only "This team is not part of any organization" (not verified on the running instance); the old module hides organizations elsewhere (plugin src/dashboard.js:869) — likely a non-port to confirm |
### New-app-only items (note, not counted)
- Invitation rows have a per-row ⋯ menu (Resend invitation / Delete invitation) instead of Penpot's checkbox selection and bulk bar (TeamPages.tsx:189-197).
- The team shown is remembered per browser (Dashboard.tsx:25-33) rather than carried in the URL's team-id.
- plugin src/plugins-card.js concerns the workspace Plugins window, not the dashboard or settings — out of this area.

## 4c. Dashboard Sources: Icon Library and Ref Library (old module's own pages)

Old module: plugin pages `plugin src/icons-page.js`, `plugin src/refs-page.js`, and the shared set/folder tree with its row menu `plugin src/sources.js:398-450` (menus via `menu()`). New app: `packages/app/src/routes/IconsPage.tsx`, `RefsPage.tsx`; decisions "The Icon Library…" and "The Ref Library…". e2e: `icons.mjs`, `refs.mjs`. None of these were in the baseline.


| label | what | old-module source | status now | evidence in new app; for PARTIAL/NO what differs |
|---|---|---|---|---|
| [added] Icons › Add icons ▾ › SVG files… | pick SVG files into the open set | plugin src/icons-page.js:1225-1226 | YES | IconsPage.tsx:748-749 |
| [added] Icons › Add icons ▾ › A folder of SVGs… | a folder becomes a set | plugin src/icons-page.js:1227 | YES | IconsPage.tsx:750 |
| [added] Icons › Add icons ▾ › New set | a new set named in its row | plugin src/icons-page.js:1228 | YES | IconsPage.tsx:751 |
| [added] Icons › Add icons ▾ › Open-source sets… | Iconify catalogue | plugin src/icons-page.js:1230 | YES | IconsPage.tsx:753 |
| [added] Icons › set row (right-click) › Rename | rename the set in place | plugin src/sources.js:428-431 (tree from icons-page.js:155-170) | YES | IconsPage.tsx:803-806, 1005 → renameSet 456 |
| [added] Icons › set row › New set inside | nested set | plugin src/sources.js:432-439 | YES | IconsPage.tsx:1006 |
| [added] Icons › set row › Delete | delete set, its icons and sub-sets | plugin src/sources.js:441; confirm icons-page.js:243-251 | PARTIAL | IconsPage.tsx:1008 "Delete set" → deleteSet 469-483 deletes at once (Undo in the status line), no confirm dialog |
| [added] Icons › open-source set row (right-click) › Remove <set> | drop an added open-source set | plugin src/icons-page.js:193-196; confirm 1111-1117 | PARTIAL | IconsPage.tsx:853-856, 1002 → removeOpenSet 484+ removes at once, no confirm, no undo |
| [added] Icons › open set styles ▾ › All styles / <style> | filter an open-source set by style | plugin src/icons-page.js:625-634 | YES | IconsPage.tsx:726, StylePick 1064-1078 |
| [added] Icons › icon (right-click, one) › Copy SVG | SVG to the clipboard | plugin src/icons-page.js:1021 | YES | IconsPage.tsx:992 → copySvg 347-356; e2e icons.mjs |
| [added] Icons › icon (one) › Download SVG | download the file | plugin src/icons-page.js:1022 | YES | IconsPage.tsx:993 → download 357-362 |
| [added] Icons › icon (one, team icon) › Rename | focus the inspector's name | plugin src/icons-page.js:1023 | PARTIAL | not in the menu; renaming only by the inspector's name field (IconsPage.tsx:977) |
| [added] Icons › icon(s) › Add to / Remove from favorites | star or unstar the selection | plugin src/icons-page.js:1013, 1026 | YES | IconsPage.tsx:994 → favorite 363-369 |
| [added] Icons › icon(s), team › Delete / Delete N icons | delete after a confirm | plugin src/icons-page.js:1028; askDelete 885-893 | PARTIAL | IconsPage.tsx:995-996 → remove 404+: deletes at once with Undo, no confirm dialog |
| [added] Icons › open-source icon (one) › Copy SVG / Download SVG | as for team icons | plugin src/icons-page.js:1012 | YES | IconsPage.tsx:992-993 (same menu; Delete hidden when only open icons, 995) |
| [added] Icons › open-source icon(s) › favorites | star/unstar | plugin src/icons-page.js:1013 | YES | IconsPage.tsx:994 |
| [added] Icons › open-source icon(s) › Add to a team set… | upload as the team's own (focuses the inspector's set picker) | plugin src/icons-page.js:1014 | PARTIAL | not in the menu; only the inspector's "Add to a team set" (IconsPage.tsx:1254) |
| [added] Refs › Sort ▾ › Newest first / Oldest first / Name / Rating / File size | wall order | plugin src/refs-page.js:474-480 | YES | RefsPage.tsx:43-49, 722-731 |
| [added] Refs › image (right-click, one) › Preview | lightbox | plugin src/refs-page.js:822 | YES | RefsPage.tsx:952 |
| [added] Refs › image (one) › Copy image | image to the clipboard | plugin src/refs-page.js:822 | YES | RefsPage.tsx:953 → copyImage 525 |
| [added] Refs › image(s) › Download / Download N images | download | plugin src/refs-page.js:823 | YES | RefsPage.tsx:954 → download 518 |
| [added] Refs › image (one, with a link) › Open source link | open the source URL | plugin src/refs-page.js:824 | YES | RefsPage.tsx:955 |
| [added] Refs › image(s) › Move to trash | soft delete | plugin src/refs-page.js:828, 832-838 | YES | RefsPage.tsx:963 → trashSelected 542-547 |
| [added] Refs › image(s) in Trash › Restore | undelete | plugin src/refs-page.js:827 | YES | RefsPage.tsx:959 |
| [added] Refs › image(s) in Trash › Delete forever | purge after "can't be undone" confirm | plugin src/refs-page.js:827; purge 840-846 | PARTIAL | RefsPage.tsx:960 → purge 558-567 purges at once from the menu (only the inspector's button asks "Click again", 942, 1252) |
| [added] Refs › folder row (right-click) › Rename | rename the folder | plugin src/sources.js:428-431 (tree from refs-page.js:366-384) | YES | RefsPage.tsx:793-796, 969 |
| [added] Refs › folder row › New folder inside | nested folder | plugin src/sources.js:432-439 | YES | RefsPage.tsx:970 |
| [added] Refs › folder row › Delete | delete folder (images stay) after a confirm | plugin src/sources.js:441; refs-page.js:427-434 | PARTIAL | RefsPage.tsx:972 "Delete folder" → deleteFolder 602-613 deletes at once, no confirm |

### New-app-only items (note, not counted)
- Menu entries carry icons and descriptions (IconsPage.tsx:748-753); the set/folder Delete entries are labelled "Delete set" / "Delete folder".

## 5. Viewer (view mode) and share links

Old module: the viewer is stock Penpot (the patch does not touch `ui/viewer/**`; the plugin only adds live 3D layers in View mode, `plugin src/features.js:15`); `inspect-styles` is a default flag, so Inspect shows Styles / Computed / Code. Old paths are `frontend/src/app/main/ui/…` (working tree). New app: `packages/app/src/routes/Present.tsx`, `routes/SharePopover.tsx`, `workspace/InspectTab.tsx`, `workspace/Comments.tsx` (ViewerComments), server `packages/server/src/share.ts`, `api.ts:224-245`. e2e: `viewer.mjs`, `share.mjs`, `inspect.mjs`.


| label | what | old-module source | status now | evidence in new app; for PARTIAL/NO what differs |
|---|---|---|---|---|
| Logo (module.build mark) | back to the dashboard (team members only) | ui/viewer/header.cljs:312-318 | NO | the bar has no dashboard link; Esc, G W and the pencil go to the workspace (Present.tsx:497-519, 896-900) |
| Sitemap: file / page ▾ | page dropdown, switches the viewed page | ui/viewer/header.cljs:229-262 (list 245-258) | YES | page Drop in the bar, Present.tsx:827-831 → toPage 532-546 (first board / first flow, URL follows); shown only when the file (or the link) has more than one page; no project/file name shown |
| Current board ▾ / "N boards" thumbnails | strip of board pictures; click jumps to a board; expand to a grid | ui/viewer/header.cljs:258-262; ui/viewer/thumbnails.cljs:24-151 | YES | frame pill toggles it (Present.tsx:822-826); strip with count, expand, close, click → board (788-820). No ‹ › scroll buttons (thumbnails.cljs:66-69); the strip scrolls natively |
| Previous / Next | on-screen arrow buttons step boards | ui/viewer.cljs:101-113 | PARTIAL | no on-screen buttons; only keys ← → ↑ ↓ Space Enter PageUp/Down (Present.tsx:513-514) and click-to-advance on non-prototype pages (582) |
| Reset (first board) + "n / N" | button back to the first board, counter | ui/viewer.cljs:114-120 | PARTIAL | counter is in the frame pill (823-826); "start over" only by R and only on prototype pages (515 → restart 464-469); no button |
| Interactions (%s) | prototype play section | ui/viewer/header.cljs:328-333 | YES | Present.tsx:833-835, G V (497-499); interactions run 396-414 |
| Flows ▾ | pick the flow to start from | ui/viewer/interactions.cljs:193-239 | YES | Drop Present.tsx:844-857 → restart(id) |
| Don't show interactions | hotspots never shown | ui/viewer/interactions.cljs:262-269 | YES | mode Drop Present.tsx:858-871; showHints 604. Shown only on prototype pages (Penpot: always in the interactions section) |
| Show interactions | hotspots always highlighted | ui/viewer/interactions.cljs:271-277 | YES | same Drop; showHints 604 |
| Show interactions on click | flash hotspots on a missed click (default) | ui/viewer/interactions.cljs:280-290 | YES | default "click" (240); flash 583-585 |
| Comments (%s) | comments section in the viewer | ui/viewer/header.cljs:335-342 | YES | Present.tsx:836-839 (canComment 214), C / G C; ViewerComments 733 (Comments.tsx:574+); e2e comments-full.mjs |
| Comments ▾ › Show all comments | filter: everyone's threads | ui/viewer/comments.cljs:78-86 | PARTIAL | everyone's threads on the shown board are drawn, but there is no comments dropdown at all (Present.tsx:733) |
| Comments ▾ › Show only your comments | filter: threads I take part in | ui/viewer/comments.cljs:87-95 | NO | no filter in the viewer |
| Comments ▾ › Hide resolved comments | toggle resolved threads | ui/viewer/comments.cljs:99-107 | PARTIAL | resolved always hidden (`showResolved={false}`, Present.tsx:733; filter Comments.tsx:584-585); cannot show them |
| Comments ▾ › Show comments list | right sidebar listing the threads | ui/viewer/comments.cljs:111-119, 283-298; ui/viewer.cljs:133-138 | NO | no list in the viewer |
| Inspect (%s) | inspect / handoff section | ui/viewer/header.cljs:344-351 | YES | Present.tsx:840-842, G I; layers tree left (740-779), InspectTab right (781-785), click/⇧-click picks (575-581); e2e viewer.mjs, inspect.mjs. Through a link with "inspect: all" an anonymous visitor inspects directly (canInspect 215); Penpot asks to log in first (header.cljs:274-292) |
| Inspect › Styles / Computed / Code + HEX/RGBA/HSLA | inspect tabs and colour space | ui/inspect/right_sidebar.cljs:94-118, 160-180 | YES | InspectTab.tsx:383-391 |
| Inspect › Copy all code · copy CSS · copy HTML | generated code of the selection | ui/inspect/code.cljs:281-283 (+ code blocks) | YES | InspectTab.tsx:328-348 (also an SVG/HTML switch) |
| Inspect › Export | export the selected layers from Inspect (Styles tab) | ui/inspect/styles.cljs:275-277; ui/inspect/exports.cljs:150-217 | NO | InspectTab has no export block (grep "xport" InspectTab.tsx: only the svgOf import); export only via the workspace's File › Export (ExportDialog.tsx) |
| Zoom ▾ › − / + | zoom out / in | ui/viewer/header.cljs:84-95 | YES | Present.tsx:877-885 (×1.3), keys + − (511-512) |
| Zoom ▾ › Reset | zoom 100% | ui/viewer/header.cljs:96-98 | YES | Present.tsx:886-888, ⇧0 |
| Zoom ▾ › Fit - Scale down to fit | fit board in window | ui/viewer/header.cljs:100-106 | YES | Present.tsx:891 (zoomFor 280-283; kept in ?zoom=) |
| Zoom ▾ › Fill - Scale to fill | fill the window | ui/viewer/header.cljs:107-113 | YES | Present.tsx:892 |
| Zoom ▾ › Full screen / header Full Screen button | browser full screen | ui/viewer/header.cljs:114-120, 195-199 | YES | Present.tsx:893, 908-910; toggleFullscreen 477-480; ⇧F, ⌥Enter |
| Edit in workspace (pencil) | back to the workspace (team members) | ui/viewer/header.cljs:190-193 | YES | Present.tsx:896-900 (shown when not through a link, or to a team member) |
| Share | opens the share-link dialog (team members) | ui/viewer/header.cljs:201-204 | YES | Present.tsx:901-907 → SharePopover; shown to owner/admin/editor only (Penpot: any team member; whether Penpot's backend lets a viewer create a link: not verified) |
| Share › Get link | create a public prototype link | ui/viewer/share_link.cljs:217-222 | YES | SharePopover.tsx:63-69 → api.createShareLink → server share.ts:34, api.ts:232; e2e share.mjs |
| Share › Copy link | copy the link | ui/viewer/share_link.cljs:180-190 | YES | SharePopover.tsx:52-61 (toast-like note "Link copied successfully") |
| Share › Destroy link | revoke after a confirm | ui/viewer/share_link.cljs:195-215 | YES | SharePopover.tsx:111-128 → api.deleteShareLink (api.ts:242) |
| Share › Pages shared · Select All | which pages the link shows | ui/viewer/share_link.cljs:236-295 (toggle 90-101) | PARTIAL | SharePopover.tsx:77-93: page checkboxes and count work, but "Select All" is a button that only selects; Penpot's is a checkbox that toggles back to the current page alone |
| Share › Can comment: Only team members / All users | link comment permission | ui/viewer/share_link.cljs:297-306 | YES | SharePopover.tsx:95-101; enforced Present.tsx:214, server api.ts:515-520 |
| Share › Can inspect code: Only team members / All users | link inspect permission | ui/viewer/share_link.cljs:307-316 | YES | SharePopover.tsx:102-108; Present.tsx:215 |
| Log in or sign up | log in from a shared link (also asked before Comments / Inspect) | ui/viewer/header.cljs:206-208; ui/viewer/login.cljs:26-142 | NO | anonymous visitors of a link get no login button or dialog; Comments is simply hidden for them (Present.tsx:214). decisions "The viewer as Penpot's…" ends "Not yet: the viewer's share link and login (stage 6)" — the link has since been done ("Share prototypes…"), the login has not |

### New-app-only items (note, not counted)
- ⌥M switches the theme inside the viewer; ⌘A in Inspect picks the board's layers (Present.tsx:505, 500-501).
- Slides-tab Present opens fitted (`&zoom=fit`), per decisions "The viewer as Penpot's…".
- Old module's live 3D layers in View mode (plugin features.js:15) have a counterpart: Live3dLayers (Present.tsx:673) — not a menu item.

## 6. Account and settings

Old module: `ui/settings/sidebar.cljs` (Profile, Password, Notifications, Shortcuts [flag custom-shortcuts, off], Settings, Subscription [shown: admin-console on], Integrations [shown: mcp on; its access-tokens section needs flag access-tokens, off], Release notes, Contact us [flag user-feedback, off]), `profile.cljs`, `change_email.cljs`, `delete_account.cljs`, `password.cljs`, `notifications.cljs`, `options.cljs` (WebGL switch shown: render-switch is a default flag), `integrations.cljs`. No plugin changes to the settings pages found.
New app (d726f1f): `packages/app/src/routes/Settings.tsx` (sidebar 22-60: Profile, Password, Notifications, Settings, Release notes), `routes/PasswordForm.tsx`, `routes/notify.ts`; server `packages/server/src/auth.ts`, `api.ts` (/me 81-99), `prefs.ts`, `comment-mail.ts`. e2e: `password.mjs`, `account.mjs`.
| label | what | old-module source | status now | evidence in new app; for PARTIAL/NO what differs |
|---|---|---|---|---|
| Profile › Your name + Save settings | edit the display name | ui/settings/profile.cljs:62, 78 | YES | Settings.tsx:112-130 → authClient.updateUser({name}); e2e password.mjs:78 |
| Profile › Change email | new address twice, verification link to it | ui/settings/profile.cljs:65, 74-75; change_email.cljs:90-117 | YES | Settings.tsx:124 → ChangeEmailDialog 142-186 → authClient.changeEmail; server auth.ts:25-31 (changeEmail enabled, letters via mail.ts); e2e account.mjs:100-104 |
| Profile › Update (photo) | upload a profile photo | ui/settings/profile.cljs:123 | NO | initials avatar only (Settings.tsx:111); no upload route |
| Profile › Delete (photo) | delete the profile photo, confirm | ui/settings/profile.cljs:115-117, 128-130 | NO | none |
| Profile › Want to remove your account? / Yes, delete my account | delete the account | ui/settings/profile.cljs:84-86; delete_account.cljs:110 | YES | Settings.tsx:131 → DeleteAccountDialog 189-225 → api.deleteMe; server api.ts:81-92 (refused while owning a team with others, as Penpot); e2e account.mjs:112, 135 |
| Password › Change password | old, new, confirm | ui/settings/password.cljs:106, 120 | YES | Settings.tsx:76-81 → PasswordForm (routes/PasswordForm.tsx); adds "Sign out other devices"; e2e password.mjs:97-126 |
| Notifications › Dashboard: File comments (All / Only mentions and replies / None) | what the bell shows | ui/settings/notifications.cljs:53-59 (saved to the profile, :25-27) | PARTIAL | Settings.tsx:251-260 → setNotifyMode: kept in this browser's localStorage (notify.ts:7-24), not in the account (old: profile props, follows the person to every browser) |
| Notifications › Email: File comments | comment e-mails (All / partial / None) | ui/settings/notifications.cljs:63-69 | YES | Settings.tsx:261-270 → api.setPrefs (server api.ts:93-98, prefs.ts); letters comment-mail.ts; e2e account.mjs:76-88 |
| Notifications › Email: Invites and requests | invite / access-request e-mails (All / None) | ui/settings/notifications.cljs:73-79 | YES | Settings.tsx:271-279 → prefs.emailInvites (decisions.md "The account's letters, Change email, Remove account, Request access"). No e2e for None on invites |
| Shortcuts › (edit / disable a shortcut) | personalize keys | ui/settings/shortcuts.cljs:168; sidebar.cljs:108-112 (flag custom-shortcuts) | N/A | old module doesn't show (flag custom-shortcuts off) |
| Shortcuts › search / All / Personalized / Disabled | browse the shortcut list | ui/settings/shortcuts.cljs:44, 286-291 | N/A | old module doesn't show (flag custom-shortcuts off) |
| Shortcuts › Restore All | reset custom shortcuts | ui/settings/shortcuts.cljs:53 | N/A | old module doesn't show (flag custom-shortcuts off) |
| Shortcuts › Import / Export | shortcuts file in or out | ui/settings/shortcuts.cljs:518-530 | N/A | old module doesn't show (flag custom-shortcuts off) |
| Settings › Select UI language | UI language, saved to the profile | ui/settings/options.cljs:61-66 | PARTIAL | Settings.tsx:303-313 → setLang: English and Ukrainian only (i18n/index.ts:16-19; old has Penpot's 49 translations), kept per browser (i18n/index.ts:23, 59), not in the account; e2e i18n.mjs |
| Settings › Select theme (Dark / Light / System) | UI theme, saved to the profile | ui/settings/options.cljs:71-78 | PARTIAL | Settings.tsx:314-327 → themes.set: works, but kept per browser (ui/theme.ts:19, 47), not in the account (another browser shows the default); e2e password.mjs:92 |
| Settings › WebGL rendering (Enabled / Disabled) | SVG or WebGL renderer | ui/settings/options.cljs:105-116, 135 (flag render-switch, default on) | N/A | decisions.md "The main menu, the shortcuts panel and Penpot's remaining keys": "the WebGL switch is left out (the engine is the only renderer here)" |
| Integrations › Create new access token (Name, Expiration date) | personal API token | ui/settings/integrations.cljs:610; section gated :634, 659 (flag access-tokens) | N/A | old module doesn't show (flag access-tokens off; only the MCP section shows) |
| Integrations › Copy to clipboard (token) | copy a new token | ui/settings/integrations.cljs:68 | N/A | old module doesn't show the token section (flag access-tokens off); the MCP key's copy is under the MCP key row |
| Integrations › Delete (token) | delete a token | ui/settings/integrations.cljs:370 | N/A | old module doesn't show (flag access-tokens off) |
| Integrations › MCP Server Enabled / Disabled | let outside MCP clients drive files | ui/settings/integrations.cljs:483-518 (flag mcp, on) | N/A | pending owner's confirmation (Integrations / MCP server); decisions.md "The account menu and Your account as the old module's": "Not ported: Penpot's Subscription and Integrations" |
| Integrations › Generate / Regenerate MCP key (+ copy) | key for outside MCP clients | ui/settings/integrations.cljs:535-575, 253-335 | N/A | pending owner's confirmation (same heading) |
| Settings sidebar › Release notes | Penpot's release-notes modal | ui/settings/sidebar.cljs:138-140 | N/A | pending owner's confirmation (What's new 2.18 modal); decisions.md "The account menu and Your account as the old module's"; new links to the GitHub 2.18.3 release page (Settings.tsx:29, 57-59) |
| Settings sidebar › Contact us | feedback form | ui/settings/sidebar.cljs:142-147 (flag user-feedback); feedback.cljs:102-138 | N/A | old module doesn't show (flag user-feedback off) |
| Settings sidebar › Subscription | Penpot plans | ui/settings/sidebar.cljs:120-126 (shown: admin-console on) | N/A | pending owner's confirmation (Subscription); decisions.md "The account menu and Your account as the old module's" |
### New-app-only items (note, not counted)
- Password: "Sign out other devices" (on by default) in PasswordForm (e2e password.mjs:112-122).

## Gaps to port

Every PARTIAL and NO row above, as a task. Old-module paths: `ui/…` = `~/.cache/penpot-frontend/src/penpot/frontend/src/app/main/ui/…` (working tree, patched); `plugin src/…` = `~/module.build/plugins/module.build-src/src/…`.

### 1. Canvas / layer context menu

- [PARTIAL] Shape menu › Duplicate: when every selected shape is a variant, add a new variant to its set (per shape, one undo step) instead of a copy instance; same for ⌘D — old: ui/workspace/context_menu.cljs:243, data/workspace/variants.cljs:535-560
- [PARTIAL] Shape menu › Select layer: highlight the shape on the canvas while an entry is pointed at (dehighlight on leave/close) and show each layer's type icon — old: ui/workspace/context_menu.cljs:302-312
- [PARTIAL] Shape menu › Ungroup: hide it when a selected group/board is a component main head, a copy head or a variant set — old: ui/workspace/context_menu.cljs:398-425
- [PARTIAL] Shape menu › Show / Hide and Lock / Unlock: menu sets one value for all (every hidden → show all, else hide all; same for lock) instead of flipping each — old: ui/workspace/context_menu.cljs:556-580
- [PARTIAL] Shape menu › Add flex layout / Add grid layout: also show for a single path (wrap it in a layout board) — old: ui/workspace/context_menu.cljs:651-662
- [PARTIAL] Shape menu › Create component / Create multiple components: show-condition = every shape has no main in its subtree and no copy ancestor (a copy head may be wrapped) — old: ui/workspace/context_menu.cljs:691-699, common types/container.cljc:438-445
- [NO] Shape menu › Show in assets panel: for one main, one variant set, or several variants of one set — open Assets, unfold to the component and select it — old: ui/workspace/sidebar/assets/common.cljs:503-507, 556-558
- [NO] Shape menu › Create annotation: on one local main without an annotation, open an annotation editor stored on the component — old: ui/workspace/sidebar/assets/common.cljs:509-510, 559-561
- [PARTIAL] Shape menu › Restore main component: restore the deleted main (kept on component delete) to its place for one or several copies, local or from a linked library, then show it — old: ui/workspace/sidebar/assets/common.cljs:544-554, 571-576
- [NO] Shape menu › Restore variant: when the restorable copies' components are deleted variants whose set still exists, restore them into the set — old: ui/workspace/sidebar/assets/common.cljs:460-475, 573-575
- [PARTIAL] Shape menu › Show main component (library copy): label "Show main component", open the library file in a new tab at the main's page with the component selected — old: data/workspace/libraries.cljs:727-741, assets/common.cljs:532-542
- [PARTIAL] Shape menu › Update main component (library copy): show for copies of a linked library's component; confirm dialog ("Update a component in a shared library"), then write the overrides into the library file — old: ui/workspace/sidebar/assets/common.cljs:483-501, 580-582
- [PARTIAL] Shape menu › Create variant: also on a variant (add a variant to its set), on a selected variant set (add a variant) and on several variants of one set — old: ui/workspace/sidebar/assets/common.cljs:512-521, 583-586; ui/workspace/context_menu.cljs:709-717
- [PARTIAL] Empty canvas › Show / Hide UI: make the item toggle (bring the UI back when hidden), as \ does — old: ui/workspace/context_menu.cljs:832-855
- [PARTIAL] Page row › Make board page / Make design page: hide on sitemap pages (and decide for Nodes/3D/Make pages, which were separate file kinds in the old module) — old: plugin src/board.js:693-697
- [PARTIAL] Read-only (viewer role): right-click on the canvas shows only Show / Hide UI and Focus off; no shape menu, no page-row menu — old: ui/workspace/context_menu.cljs:1074-1076, sidebar/sitemap.cljs:181-192

### 2. Workspace main menu

- [PARTIAL] File › Add as Shared Library: show Penpot's "add shared library" confirm before publishing; hide the item for viewers; make PATCH /files/:id isShared require edit rights (canEditFile) — old: ui/workspace/main_menu.cljs:612-617, 702-708.
- [PARTIAL] File › Unpublish Library: show the delete-shared-libraries warning (how many files use it, Unpublish / Cancel) and unpublish on accept; hide for viewers — old: main_menu.cljs:593-606, 694-700.
- [PARTIAL] Viewer role: hide File › Pin this version and Version history, Edit › Undo and Redo when `readOnly`; make POST /files/:id/versions refuse viewers — old: main_menu.cljs:553-572, 710-727, 438-461.
- [PARTIAL] File › Export: with a selection, list only the selected shapes' export settings; with none, only layers that have export settings (no default top boards at PNG 1×) — old: data/exports/assets.cljs:71-100.
- [PARTIAL] File › Download .penpot: when the file links shared libraries, show Penpot's files-download dialog (export with libraries / merge into the file / detach) and write the chosen form — old: ui/exports/files.cljs:66-160, data/exports/files.cljs:36-57.
- [PARTIAL] File › Export boards as PDF: show the item only when the page has top-level boards — old: main_menu.cljs:747-753.
- [PARTIAL] Preferences › Nudge amount and the theme item: keep them in the account profile (server) rather than localStorage — old: ui/workspace/nudge.cljs:35-37, data/profile.cljs:169.
- [PARTIAL] Help & info › About module.build: add the app's version/build tag, build date and Source code / Licenses links — old: ui/brand.cljs:80-127.
- [NO] Apps menu › Modules…: a window listing the optional modules (3D, Nodes…) with switches, Apply and reload, kept per browser; New 3D file shown only while 3D is on — old: plugin src/engine/file-header.js:125, 130; src/engine/modules-window.js; src/core/modules.js.

### 2b. Workspace header, comments and version history

- [PARTIAL] Zoom pill › % : a click opens a dropdown (as the old module's, upward from the pill) with − % +, Reset, Zoom to fit all ⇧1 (call the unused `fitPage`, `Workspace.tsx:604`), Zoom to selected ⇧2 (fit the selection; disabled with nothing selected) — old: `ui/workspace/right_header.cljs:39-111`, plugin src/engine/zoom-pill.js:8.
- [NO] Header › project name: make it a link that opens the project's page in the dashboard (`/` at that project) — old: plugin src/engine/file-header.js:249-253,308-315.
- [NO] History › Actions: a second part of the History tab (Versions / Actions) listing this session's undo steps by name, newest first; a click undoes/redoes back to that step; an entry expands to its details — old: plugin src/engine/right-tabs.js:102-110, `ui/workspace/sidebar/history.cljs:306-388`.
- [NO] Header › Share: a button for a non-personal team's owner/admins that opens the existing `InviteDialog` (TeamPages.tsx:207) for the file's team — old: `ui/workspace/right_header.cljs:147-150,240-244`.
- [PARTIAL] Comments › Show only your comments: "Yours" = threads I wrote in (owner or a comment); keep mention-only threads for the new Mentions filter (check Penpot's backend participants first) — old: `ui/workspace/comments.cljs:59-64`, `data/comments.cljs:637-638`.
- [NO] Comments › Show only your mentions: a third filter, threads whose comments mention me (`mentionedIn`, model comments.ts:85) — old: `ui/workspace/comments.cljs:65-70`, `data/comments.cljs:640-641`.
- [PARTIAL] Thread › Delete thread: ask first ("Delete conversation" / its message / Delete) from both the head's trash and the first comment's ⋯ — old: `ui/comments.cljs:896-911`.
- [NO] History › version filter: a select "All versions / My versions / <name>'s versions" (authors of named versions), filtering named versions by creator — old: `ui/workspace/sidebar/versions.cljs:390-415`.
- [PARTIAL] Version ⋯ › Rename: only for the version's creator, in the menu and the double-click, and refused by the server for others — old: `ui/workspace/sidebar/versions.cljs:225-229`.
- [PARTIAL] Version ⋯ › Lock: only for the version's creator when unlocked (Unlock stays: whoever locked it); server to refuse others — old: `ui/workspace/sidebar/versions.cljs:241-252`.
- [NO] Header › Browser (globe): open a docked browser pane (resizable, a third/half of the window), screenshot onto the canvas — old: plugin src/engine/browser-pane.js; or record a non-port.
- [PARTIAL] Edit / Preview switch on 3D pages and in Animate: Preview hides the UI and every overlay (selection handles, guides, board names, gizmos, minimap, zoom pill, people); \ and Esc toggle back — old: plugin src/engine/mode-switch.js.

### 3. Layers, pages, assets (+ variables, palettes)

- [NO] Layers › Tab / Shift+Tab while renaming: in the inline rename field (Layers.tsx:736) Tab commits and starts renaming the next sibling below (visually), Shift+Tab the one above; siblings under the same parent only — old: layer_item.cljs:442-458, layer_name.cljs:84-98.
- [PARTIAL] Layers › drag rows: refuse dragging a row whose shape sits inside a component copy (Penpot's `has-any-copy-parent?`), so a copy's structure can't change; add the guard in Layers.tsx:311 and model relocateOps — old: layer_item.cljs:438-440.
- [PARTIAL] Pages › fold: remember the folded state per browser (localStorage), restored on load — old: plugin src/board.js:726, 741-747, 755-764.
- [PARTIAL] Pages "+" › Divider: add a separator and "Divider" to the "+" menu (Layers.tsx:418-425): an empty "---" page at the end of the list, its label field opened (Editor.addDivider already exists) — old: plugin src/board.js:670-671, 75-88.
- [PARTIAL] Pages › folded page switcher: list divider pages as menu separators (none at the ends, never two in a row), not as openable items — old: plugin src/board.js:784-796; new Layers.tsx:396-400.
- [PARTIAL] Assets › Components › Duplicate main: show it with several components picked too (hide only if a variant is among them) and duplicate each in one undo step — old: assets/components.cljs:649-652, 381-391.
- [PARTIAL] Assets › Components › Show main component: give linked-library cards a right-click menu with "Show main component" (opens the library file at that main); also show the item when several are picked (acts on the clicked one) — old: assets/components.cljs:659-662, 563-571.
- [NO] Assets › library typography › "show info": right-click a linked library's typography → menu "show info" that expands its read-only details — old: assets/typographies.cljs:484-489.
- [PARTIAL] Libraries dialog: add search over the team's shared libraries; when the team has none, list sample libraries with "Add" (clone as shared library); a per-library "see all changes" list for updates — old: libraries.cljs:388-440, 136-172, 602-624.
- [NO] Variables › Import… / Export…: token JSON (DTCG) import/export mapped to collections and modes, in the Variables tab's bottom TOOLS menu and the Variables window's ⋯ menu — old: tokens/sidebar.cljs:83-136, variables.cljs:324-332, 461.
- [NO] Libraries › Import tokens: for a linked library that has variables, a button in the libraries list importing its collections into this file — old: libraries.cljs:352-353, 371-378.
- [PARTIAL] Variables window › collection dropdown: put Rename collection and Delete collection under the collections list in the collection picker's menu — old: variables.cljs:310-321.
- [PARTIAL] Variables window › mode header right-click menu: Rename, Make default (hidden on the default), Delete (only with >1 modes) — old: variables.cljs:356-371.
- [NO] Variables window › mode menu › Duplicate: a new mode carrying this mode's values (model `duplicateMode`) — old: variables.cljs:369.
- [PARTIAL] Variables window › variable row ⋯ menu: Rename (focus the name), Delete — old: variables.cljs:394-401.
- [NO] Variables window › variable row ⋯ › Duplicate: copy with all mode values, unique name (model `duplicateVariable`) — old: variables.cljs:400.
- [PARTIAL] Colour popover › variables: a tab listing colour variables by collection for fills / strokes / selection colours, a click binds — old: colorpicker.cljs:421-441, colorpicker/color_tokens.cljs:36-90.
- [NO] Colour popover › "+" on a collection: creates a colour variable in it and opens the Variables window on it — old: colorpicker/color_tokens.cljs:145-156, 181.
- [PARTIAL] Design tab › variable binding: extend BINDINGS (model variables.ts:57-67) with font family (String) and the numeric fields old exposes through Penpot's token icon (layout gap / padding at least; full list not verified) — old: sidebar/options/rows/variable_bind.cljs:46-150.

### 4a. Dashboard: navigation, projects, files, trash, fonts

- [PARTIAL] Sidebar › Recent: list only the shown team's opened files (filter /recent by team), show up to 60, and when none were opened show the team's 12 last edited with the note "Files you open will show up here…" — old: plugin src/dashboard.js:560-625.
- [PARTIAL] Sidebar › Projects / Sources fold: keep the folded state in localStorage — old: plugin src/dashboard.js:432-452.
- [PARTIAL] Sources (Fonts, UI Libraries, Ref, Icon) as full-window sections without the dashboard sidebar, with a "Dashboard" head button back to the last dashboard page — old: plugin src/dashboard.js:348-385.
- [PARTIAL] Project page header: double-click the project title to rename inline (not for Drafts) — old: ui/dashboard/files.cljs:83-96.
- [PARTIAL] All Projects project rows: add the pin button (not for Drafts), a ⋯ Options button and right-click on the project name, both opening the full project menu (Rename, Duplicate, Pin/Unpin, Move to, Import, Delete; Drafts: Import only) — old: ui/dashboard/projects.cljs:235, 252-283.
- [PARTIAL] Project page header: pin button and ⋯ project menu (Drafts: Import only) — old: ui/dashboard/files.cljs:113-136.
- [NO] Team hero on All Projects: for a non-personal team when the person can invite — "Team up!" text, Invite members (opens the invite dialog), link to Members, close (remembered) — old: ui/dashboard/projects.cljs:69-101, 377-380.
- [NO] Project menu › Move to ▸ <team>: move a non-Drafts project to another of the person's teams, then open that team — old: ui/dashboard/project_menu.cljs:98-104, 53-58 (needs a server route).
- [PARTIAL] File menu › Move to (single and multi): add "Move to other team ▸ team ▸ project"; warn before moving shared libraries to another team; offer Move N also on UI Libraries and search results for several picked files — old: ui/dashboard/file_menu.cljs:243-258, 147-160, 278.
- [PARTIAL] File menu › Add as Shared Library: confirm dialog first; Unpublish Library / Unpublish N: the warning about files that use the library — old: ui/dashboard/file_menu.cljs:173-185.
- [PARTIAL] File menu › Download (single and N): when the files link shared libraries, show the dialog (Export shared libraries / Include as file assets / Treat as basic objects) and export accordingly — old: data/exports/files.cljs:36-57, ui/exports/files.cljs:118-160.
- [PARTIAL] File menu › Delete / Delete N: when any picked file is a shared library, show the library warning instead of the plain confirm; offer Delete N on search results too — old: ui/dashboard/file_menu.cljs:102-128, 291-294.
- [PARTIAL] Grid › ⇧-click: toggle one file into the selection (Penpot's), and ⇧+arrows extend the selection — old: ui/dashboard/grid.cljs:290-299, 401-407.
- [PARTIAL] Trash › Restore file(s): ask first ("Restore file", Continue) — old: ui/dashboard/file_menu.cljs:204-213.
- [PARTIAL] Viewer role: hide file-menu edit items (Rename, Duplicate, Move, Add/Unpublish, Delete), project "+"/⋯/menus, New project, New file, the Deleted tab, the templates panel and dragging for team viewers — old: ui/dashboard/file_menu.cljs:271-338, projects.cljs:63-283, files.cljs:103-136, ui/dashboard.cljs:79-82.

### 4b. Dashboard: teams, members, invitations, profile menu

- [PARTIAL] Profile menu › About module.build: show the build/version tag beside the label and in the dialog, plus Penpot commit, patch/build hash, build date, and "Source code" + "Licenses" links (dialog body as brand.cljs) — old: ui/brand.cljs:76-130, ui/dashboard/sidebar.cljs:1474-1483
- [PARTIAL] Invitations › Resend invitation: add row checkboxes (owner/admin only), an "N invitations selected" bar with Resend, and a confirm listing the selected addresses + roles before resending — old: ui/dashboard/team.cljs:1197-1207, 863-904
- [NO] Invitations › Copy link: per-row action (owner/admin) that copies the invitation's accept link (/invite/<token>) to the clipboard with a "link copied" toast; needs a server route returning the token link — old: ui/dashboard/team.cljs:716-767
- [PARTIAL] Invitations › Delete invitation: bulk delete of the selected rows from the selection bar, behind a confirm listing them — old: ui/dashboard/team.cljs:1208-1211, 1084-1100, 863-904
- [PARTIAL] Invitations › role select: offer the role picker only on pending rows; expired rows show the role as plain text — old: ui/dashboard/team.cljs:692-698
- [NO] Invitations › Order by role / Order by status: sort toggles (asc/desc arrow) on the Role and Status column headers — old: ui/dashboard/team.cljs:1214-1231
- [NO] Team settings › team photo: owner/admin click the team avatar to upload a JPEG/PNG; show it in the team switcher, team settings and owner rows — old: ui/dashboard/team.cljs:1651-1660
- [NO] Team settings › Team organization: confirm as a non-port (organizations need Penpot's licensed admin console; the old module hides the org row) or show the "This team is not part of any organization" block — old: ui/dashboard/team.cljs:1667-1704

### 4c. Dashboard Sources: Icon Library and Ref Library (old module's own pages)

- [PARTIAL] Icon Library › set row › Delete: ask first ("Delete “name”?", count of icons and sub-sets, "Delete set and icons"), keep the Undo — old: plugin src/icons-page.js:243-251.
- [PARTIAL] Icon Library › open-source set row › Remove <set>: confirm ("Remove <set>?", icons already copied stay) before removing — old: plugin src/icons-page.js:1111-1117.
- [PARTIAL] Icon Library › icon menu › Rename (one team icon): add the entry; it focuses the inspector's name field — old: plugin src/icons-page.js:1023.
- [PARTIAL] Icon Library › icon menu › Delete / Delete N icons: confirm dialog before deleting (Undo can stay) — old: plugin src/icons-page.js:885-893.
- [PARTIAL] Icon Library › open-source icon menu › Add to a team set…: add the entry; it focuses the inspector's "Add to a team set" picker — old: plugin src/icons-page.js:1014.
- [PARTIAL] Ref Library › image menu in Trash › Delete forever: confirm ("Delete N images forever? … can't be undone") before purging — old: plugin src/refs-page.js:840-846.
- [PARTIAL] Ref Library › folder row › Delete: confirm ("Delete “name”? The N folders inside go too. The images stay") — old: plugin src/refs-page.js:427-434.

### 5. Viewer (view mode) and share links

- [NO] Viewer bar › logo / dashboard link: a home button (team members only, hidden through a link to outsiders) that goes to the dashboard — old: ui/viewer/header.cljs:312-318.
- [PARTIAL] Viewer › Previous / Next: on-screen ‹ › buttons beside the board, ‹ hidden on the first board, › hidden on the last; step as the keys do — old: ui/viewer.cljs:101-113.
- [PARTIAL] Viewer › reset + counter: a "back to the first board" button next to the "n / N" counter, on every page (not only R on prototype pages) — old: ui/viewer.cljs:114-120.
- [PARTIAL] Viewer comments ▾ › Show all comments, [NO] Show only your comments, [PARTIAL] Hide resolved comments, [NO] Show comments list: a comments dropdown in the bar while in the comments section (all / only threads I am in; hide-resolved toggle, default on; "Show comments list" opens a right sidebar with the board's threads, a row opens the thread) — old: ui/viewer/comments.cljs:31-119, 283-298; ui/viewer.cljs:133-138.
- [NO] Inspect › Export: the Styles tab's export block (export settings of the picked layers: size/suffix/format, add/remove, "Export N elements") in the viewer's (and workspace's) Inspect, reusing export.ts — old: ui/inspect/styles.cljs:275-277, ui/inspect/exports.cljs:150-217.
- [PARTIAL] Share › Select All: make it a checkbox that toggles all pages ↔ the current page only — old: ui/viewer/share_link.cljs:90-101, 262-275.
- [NO] Log in or sign up: for a visitor not signed in, a "Log in or sign up" button in the bar and a login dialog that also opens when they press Comments or Inspect (Penpot requires a login for both even when the link allows "all") — old: ui/viewer/header.cljs:206-208, 274-292; ui/viewer/login.cljs.

### 6. Account and settings

- [NO] Profile › Update (photo): click the avatar / Update to upload a JPEG/PNG profile photo, shown wherever initials are now (account button, members, presence) — old: ui/settings/profile.cljs:98-135
- [NO] Profile › Delete (photo): remove the photo after a confirm ("labels.delete-profile-photo"), back to initials — old: ui/settings/profile.cljs:110-130
- [PARTIAL] Notifications › Dashboard: File comments: store the choice with the account (server prefs, as emailComments) instead of localStorage, so the bell follows the person to any browser — old: ui/settings/notifications.cljs:25-27, 53-59
- [PARTIAL] Settings › Select UI language: store the language in the account; more languages only if the owner wants Penpot's translations (old offers 49) — old: ui/settings/options.cljs:30-36, 61-66
- [PARTIAL] Settings › Select theme: store the theme in the account (applied on sign-in) instead of per browser — old: ui/settings/options.cljs:71-78
