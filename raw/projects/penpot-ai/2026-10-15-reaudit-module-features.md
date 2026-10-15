<!-- Повторна звірка (module-features), 2026-10-15: склав фоновий агент Claude Code, читаючи код старого модуля (Penpot 2.18.3 + латка + плагін ~/module.build/plugins/module.build-src) і module.build-next (коміт d726f1f). Лише читання, нічого не запускалось; кожен рядок з file:line. Базова звірка — 2026-10-15-parity-*.md (коміт 625c05d). -->

# The old module's own features vs the new app — audit (2026-10-15)

What this is: every user-facing feature, control and behaviour that the OLD app (Penpot 2.18.3 + the
module's own layer in `~/module.build/plugins/module.build-src/`: the plugin `src/`, the engine `src/engine/`,
the bridge, ai-store and the Penpot patch `penpot-frontend/penpot-2.18.3.patch`) ADDED on top of Penpot,
module by module, and its status in the NEW app `~/module.build-next` at commit **d726f1f** (read from an
exact `git archive` export of that commit; the working tree's uncommitted lint edits were not used).
Stock Penpot features are audited separately and are not here.

Method: old code paths read (not just README/comments); the new app's code paths, `docs/decisions.md`
(cited by heading) and `packages/e2e/*.mjs` checked for each item. Nothing was built, run or logged into;
"not verified" marks what reading alone could not settle.

- **YES** — the same capability is reachable in the new app (code path seen).
- **PARTIAL** — exists but differs; the cell says how.
- **NO** — absent (the cell says what was searched). "Not yet" lists in decisions.md are NO, not N/A.
- **N/A** — deliberately not ported or replaced: a decisions.md heading or the replacing feature is cited.

Old source = `src/…:line` (or `patch:line`, `bridge/…`, `README.md:line` for the map) relative to
`~/module.build/plugins/module.build-src/`. New evidence = path relative to the repository root of
`~/module.build-next` at d726f1f.

## Counts per module

Computed from the tables below (one row per feature).

| Module | YES | PARTIAL | NO | N/A | not verified | total |
|---|---|---|---|---|---|---|
| **Animate** (01-animate.md) | 80 | 18 | 10 | 3 | 0 | 111 |
| **Board pages (FigJam-style whiteboards over Excalidraw)** (02-board.md) | 40 | 18 | 13 | 7 | 2 | 80 |
| **Sitemap pages ("site" in the old code, after Relume's Site Builder)** (03-sitemap.md) | 72 | 6 | 13 | 3 | 1 | 95 |
| **Nodes (flow)** (04-nodes.md) | 63 | 8 | 2 | 2 | 0 | 75 |
| **Pen 3D and Slides** (05-pen3d-slides.md) | 98 | 17 | 3 | 7 | 0 | 125 |
| &nbsp;&nbsp;Pen 3D | 81 | 14 | 3 | 4 | 0 | 102 |
| &nbsp;&nbsp;Slides | 17 | 3 | 0 | 3 | 0 | 23 |
| **Library pages (Fonts, Icon Library, Ref Library)** (06-libraries.md) | 97 | 19 | 3 | 2 | 0 | 121 |
| &nbsp;&nbsp;Fonts page | 18 | 5 | 0 | 0 | 0 | 23 |
| &nbsp;&nbsp;Icon Library | 36 | 6 | 0 | 0 | 0 | 42 |
| &nbsp;&nbsp;Ref Library | 35 | 3 | 0 | 0 | 0 | 38 |
| &nbsp;&nbsp;Shared frame (src/sources.js, for Icon and Ref Library) | 8 | 5 | 3 | 2 | 0 | 18 |
| **Dashboard (the old module's layer over Penpot's dashboard)** (07-dashboard.md) | 16 | 4 | 2 | 0 | 0 | 22 |
| **AI chat panel ("Design anything…") and the agent's capabilities** (08-ai-chat.md) | 44 | 19 | 29 | 5 | 4 | 101 |
| **Notes, side browser, layer context, selection title** (09-notes-browser-context.md) | 6 | 9 | 24 | 0 | 0 | 39 |
| &nbsp;&nbsp;Notes (Note / Context / Prompt) | 4 | 8 | 5 | 0 | 0 | 17 |
| &nbsp;&nbsp;Side browser | 0 | 0 | 14 | 0 | 0 | 14 |
| &nbsp;&nbsp;Layer context for AI | 0 | 0 | 5 | 0 | 0 | 5 |
| &nbsp;&nbsp;Selection title | 2 | 1 | 0 | 0 | 0 | 3 |
| **Workspace chrome (the engine over Penpot)** (10-chrome.md) | 51 | 11 | 21 | 9 | 3 | 95 |
| &nbsp;&nbsp;A. Panels as cards over the canvas | 7 | 0 | 1 | 2 | 1 | 11 |
| &nbsp;&nbsp;B. Collapsing the panels | 4 | 1 | 2 | 0 | 0 | 7 |
| &nbsp;&nbsp;C. File header and home menu | 8 | 0 | 4 | 1 | 0 | 13 |
| &nbsp;&nbsp;D. Tab bars | 8 | 1 | 1 | 0 | 0 | 10 |
| &nbsp;&nbsp;E. Tool rail and tool variants | 7 | 0 | 0 | 0 | 0 | 7 |
| &nbsp;&nbsp;F. Tooltips and menus | 3 | 1 | 1 | 0 | 0 | 5 |
| &nbsp;&nbsp;G. Pills: zoom and people | 4 | 2 | 1 | 0 | 0 | 7 |
| &nbsp;&nbsp;H. Canvas behaviour | 3 | 2 | 3 | 1 | 1 | 10 |
| &nbsp;&nbsp;I. Design tab, fill rows, Layers look | 2 | 2 | 1 | 2 | 0 | 7 |
| &nbsp;&nbsp;J. Edit / Preview | 0 | 1 | 2 | 0 | 0 | 3 |
| &nbsp;&nbsp;K. Modules | 0 | 0 | 2 | 0 | 0 | 2 |
| &nbsp;&nbsp;L. Loading | 1 | 0 | 2 | 2 | 1 | 6 |
| &nbsp;&nbsp;M. Theme and labels | 2 | 0 | 0 | 1 | 0 | 3 |
| &nbsp;&nbsp;N. Keyboard | 0 | 1 | 1 | 0 | 0 | 2 |
| &nbsp;&nbsp;O. Core effects the user sees | 2 | 0 | 0 | 0 | 0 | 2 |
| **Canvas helpers, image edit, auto layout, Figma import** (11-canvas-tools.md) | 72 | 8 | 9 | 3 | 4 | 96 |
| &nbsp;&nbsp;Hand tool | 6 | 1 | 1 | 0 | 0 | 8 |
| &nbsp;&nbsp;Canvas zoom pill for our canvases | 3 | 1 | 0 | 0 | 0 | 4 |
| &nbsp;&nbsp;Smooth zoom | 1 | 0 | 2 | 0 | 0 | 3 |
| &nbsp;&nbsp;Zoom lens | 2 | 0 | 0 | 0 | 1 | 3 |
| &nbsp;&nbsp;Minimap | 10 | 0 | 0 | 0 | 0 | 10 |
| &nbsp;&nbsp;Rulers | 6 | 0 | 0 | 1 | 0 | 7 |
| &nbsp;&nbsp;WebGL renderer default / Penpot's WebGL from the inside | 4 | 0 | 1 | 1 | 3 | 9 |
| &nbsp;&nbsp;Auto layout (Figma's, as a third Layout choice) | 8 | 2 | 2 | 0 | 0 | 12 |
| &nbsp;&nbsp;Edit image | 8 | 4 | 3 | 1 | 0 | 16 |
| &nbsp;&nbsp;Paste from Figma, the Figma plugin, the Figma link | 24 | 0 | 0 | 0 | 0 | 24 |
| **Penpot patch (variables, modes, dividers, keys, branding)** (12-penpot-patch.md) | 27 | 11 | 6 | 4 | 0 | 48 |
| &nbsp;&nbsp;Variables (collections, modes, four types, panel) | 9 | 6 | 4 | 0 | 0 | 19 |
| &nbsp;&nbsp;Modes on boards | 4 | 0 | 0 | 2 | 0 | 6 |
| &nbsp;&nbsp;Variable binding on fields | 4 | 2 | 0 | 0 | 0 | 6 |
| &nbsp;&nbsp;Small things | 3 | 1 | 0 | 0 | 0 | 4 |
| &nbsp;&nbsp;Page dividers with a label | 3 | 1 | 0 | 0 | 0 | 4 |
| &nbsp;&nbsp;Branding | 4 | 1 | 2 | 2 | 0 | 9 |
| **All modules** | 666 | 148 | 135 | 45 | 14 | 1008 |

## Animate
Scope: src/animate.js, src/animate-pane.jsx, src/animate/{curves-pane.jsx, export.js, model.js, player.js, space-play.js, stage.js, store.js}, src/animate.css, src/animate.html, the Animate tab in src/engine/right-tabs.js, the Edit/Preview switch in src/engine/mode-switch.js (as it serves Animate), README.md 591-825, test/animate*.mjs. Also src/prompt.js:50-58 (the agent's animation guidance).
Counts (from the table): YES 80 · PARTIAL 18 · NO 10 · N/A 3 · not verified 0 (total 111)

New-app paths are relative to NEXT (d726f1f). "e2e X" = `packages/e2e/X.mjs`.

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 1 | Animate tab in the right tab bar, after Prototype; opens the mode | src/animate.js:1322 | YES | packages/app/src/routes/Workspace.tsx:83-89,367; e2e animate |
| 2 | Any other tab closes the mode (design, full viewport back) | src/animate.js:1363 | YES | Workspace.tsx:367 (open = rightTab==="animate"); e2e animate-timeline "another tab closes the mode" |
| 3 | Mode refused on a non-design page (board/whiteboard) | src/animate.js:1633 | YES | Workspace.tsx:367,1049 (kind==="design"; otherwise the tab's placeholder) |
| 4 | Timeline card (300px) under the canvas; fit/zoom mind it (viewport ends above it) | src/animate.js:105-107,1631-1660 | YES | Workspace.tsx:368,375,781 (insets.bottom += timeline) |
| 5 | Tool bar keeps only Move and Hand while the mode is open (drawing tools hidden) | src/animate.js:93-94 | NO | Rail has no Animate condition (Workspace.tsx:1092-1107,988); grep animate in Rail: none |
| 6 | Page minimap hidden while the mode is open | src/animate.js:89 | NO | Minimap still rendered, lifted above the timeline (Workspace.tsx:383-406,989) |
| 7 | Layers panel shows only the scene's board (search too) | src/animate.js:670-704 | N/A | decisions.md "## Animate: the old module's checks carried over": "the layers panel showing the scene's board alone (Penpot's focus mode; we have none)" |
| 8 | Edit / Preview switch in the mode: Preview = result alone (timeline, panes, handles hidden; `\` and Esc) | src/engine/mode-switch.js:1-46 | NO | No switch on design pages; `\` (ui-hidden) hides cols/rail/minimap but not `.timeline` (styles.css:799), insets keep its room (Workspace.tsx:372-375) |
| 9 | Scene settings and Export as two tool-bar buttons opening windows by the bar | src/animate.js:1467-1525; src/animate-pane.jsx:914-961 | N/A | Replaced by Scene and Export sections in the tab (AnimateTab.tsx:408,455); decisions.md "## The Animate mode: blocks, keyframes…" lists them in AnimateTab |
| 10 | Notice "preview and export need the WebGL canvas" | src/animate-pane.jsx:848 | N/A | Replaced: the canvas is always the engine; Export disabled without a renderer (useAnimate.tsx:494, AnimateTab.tsx:259) |
| 11 | Scene = top-level board the selection is in (one board); notes excluded | src/animate.js:489-502; src/animate/store.js:45-60 | YES | workspace/useAnimate.tsx:118-135; packages/model/src/animate.ts:847-856 |
| 12 | Mode opened with nothing picked has no scene (doesn't keep the last one) | src/animate.js:1372-1385 | PARTIAL | First open YES (e2e animate "opens with no board picked"); reopening keeps the previous scene: closing never resets sceneId (useAnimate.tsx:126,149-154) |
| 13 | No scene: tab "No board selected" + "Choose a board"; timeline says so | src/animate-pane.jsx:812-833,1594 | YES | AnimateTab.tsx:282-297; Timeline.tsx:412-418; e2e animate |
| 14 | No scene: a line over the canvas "Select a board to animate it" | src/animate.js:1441-1465 | NO | AnimateOverlay.tsx:201 returns null without a snapshot; no other hint |
| 15 | Scene's Board dropdown: another board becomes the scene and stays with nothing picked | src/animate-pane.jsx:688; src/animate.js:1192-1200 | YES | AnimateTab.tsx:409-411; useAnimate.tsx:440-444; e2e animate-stage "another board chosen…stays the scene" |
| 16 | View goes to the scene on open, on a scene change and on a stage chosen (middle of free area, long page from its top) | src/animate.js:641-664,1189,1382 | PARTIAL | Only via Board dropdown/Choose a board (mb:goto-node → fit, Workspace.tsx:414-422); nothing on open, on a canvas pick, or on Size change; long page fitted whole |
| 17 | Timeline scope follows a layer picked elsewhere (layers panel, canvas) | src/animate.js:610-617 | YES | useAnimate.tsx:139-148; e2e animate-timeline |
| 18 | Another page: scene dropped, nothing left on the canvas | src/animate.js:777-780 | YES | useAnimate.tsx:125-126; e2e animate-stage "on another page nothing of the scene is left" |
| 19 | Tab header: picked layer / "N layers" / scene name | src/animate-pane.jsx:842-847 | YES | AnimateTab.tsx:309,343-348 |
| 20 | Copy CSS: a layer's blocks and keys as @keyframes over the scene | src/animate-pane.jsx:739-752; src/animate/model.js:762 | YES | AnimateTab.tsx:347,461-482; model animate.ts:952; e2e animate-timeline "Copy CSS puts it on the clipboard" |
| 21 | "+" menu: Presets (Fade, Slide, Grow, Shrink) and Custom (Move, Scale, Rotate, Opacity); starts at the time cursor | src/animate-pane.jsx:526-561; src/animate.js:984-1008 | YES | AnimateTab.tsx:349-366; useAnimate.tsx:289-309; e2e animate "Fade from the menu" |
| 22 | Several layers: one after another in reading order, stagger ms field | src/animate-pane.jsx:556; src/animate.js:1001-1004 | YES | AnimateTab.tsx:367-372; useAnimate.tsx:304-306; e2e animate-timeline |
| 23 | Board's own scroll presets (To the end, Screen by screen, Back to the top) with nothing picked on a stage | src/animate/model.js:379-396; src/animate.js:987-996 | YES | AnimateTab.tsx:334,352; useAnimate.tsx:292-298; e2e animate-stage "the menu's scroll goes on the board" |
| 24 | A change plays once right after it is made (add, field change, Animation time) | src/animate.js:859-866,1006,1017-1020,1097 | NO | No flash: api.add/update/span only write (useAnimate.tsx:289-388); grep "flash": none |
| 25 | Block pills sorted by start (layer name when several): settings toggle, name + times, remove | src/animate-pane.jsx:390-418 | YES | AnimateTab.tsx:46-66,308,380-385 |
| 26 | Settings open for the selected block or a lone one; open/close by hand kept | src/animate-pane.jsx:775-800 | YES | AnimateTab.tsx:279-280,317-330 |
| 27 | Block's Animation dropdown swaps the type, keeping time, easing, mode | src/animate-pane.jsx:441-452 | YES | AnimateTab.tsx:86-99 |
| 28 | Block fields: In/Out; Slide direction + distance; Grow from/to %; Move right/down; Scale to; Rotate turn; Opacity to | src/animate-pane.jsx:455-499 | YES | AnimateTab.tsx:101-145 (directions as words, not arrow icons) |
| 29 | Scroll block: target (end/top/screens/position), screens ×, position px | src/animate-pane.jsx:421-437 | YES | AnimateTab.tsx:69-84 |
| 30 | Start and Duration (s) fields | src/animate-pane.jsx:501-506 | YES | AnimateTab.tsx:146-151; e2e animate "duration typed" |
| 31 | Easing dropdown (8 names + Custom bezier/Spring/Custom curve opening its window; spring sets the duration) + edit button | src/animate-pane.jsx:507-521 | YES | AnimateTab.tsx:152-170; e2e animate-curves "Spring chosen in the tab's Easing" |
| 32 | Animation time of the picked layers: change stretches blocks and keys from their start, one undo step | src/animate-pane.jsx:873-877; src/animate.js:1085-1100 | YES | AnimateTab.tsx:375-379; useAnimate.tsx:368-388; e2e animate-timeline (both checks) |
| 33 | Help texts when there is nothing to list | src/animate-pane.jsx:881-897 | YES | AnimateTab.tsx:386-399 |
| 34 | Animate with Claude: request put in the chat input, not sent (page-read wording for a staged board) | src/animate.js:1248-1257 | YES | AnimateTab.tsx:336-340,401-406; agent/AgentTab.tsx:343; e2e animate-timeline |
| 35 | Scene Size: the board's / 5 stage presets / custom W × H | src/animate-pane.jsx:691-703; src/animate/model.js:49 | YES | AnimateTab.tsx:412-428; e2e animate "Size 1920 × 1080 makes a stage" |
| 36 | Stage W, H, Board fits (Width/Whole), Margin, Corners, Background colour | src/animate-pane.jsx:706-722 | YES | AnimateTab.tsx:429-446 |
| 37 | Scene Duration and "Loop the preview" | src/animate-pane.jsx:725-731 | YES | AnimateTab.tsx:448-453; e2e animate "Duration 2 s and Loop off" |
| 38 | A board taller than ~1.5 stages gets a 1920 × 1080 stage by itself | src/animate/stage.js:15-26 | YES | model animate.ts:513-526 |
| 39 | Scene grows to hold its last block or key | src/animate/store.js:254-257 | YES | animateStore.ts:27-48; e2e animate-stage "the scene grows to fit it" |
| 40 | Transport: Backwards, Play/Pause, Forwards (from the cursor; from the start at the end) | src/animate-pane.jsx:979-997; src/animate.js:1151-1161 | YES | Timeline.tsx:430-439; useAnimate.tsx:405-415; e2e animate-curves "backwards" |
| 41 | Speed ×1 / ×3 / ×5 / ×10 slower | src/animate-pane.jsx:993-995; src/animate.js:1163 | YES | Timeline.tsx:440-442; useAnimate.tsx:422-426; e2e animate-curves "×3" |
| 42 | Loop toggle in the bar | src/animate-pane.jsx:1610 | YES | Timeline.tsx:444-446 |
| 43 | Clock; the scene's length pressed and typed | src/animate-pane.jsx:967-1033 | YES | Timeline.tsx:447-449,655-669; e2e animate-curves "length typed in the clock" |
| 44 | Path breadcrumb (board › layers gone into), click to go back out | src/animate-pane.jsx:1615-1625 | YES | Timeline.tsx:450-460; e2e animate-timeline "to the top by the path" |
| 45 | Picked keys' easing dropdown (names, Hold, Custom bezier/Spring/Curve…, Mixed) | src/animate-pane.jsx:1628-1651 | YES | Timeline.tsx:462-478; e2e animate-timeline, animate-curves |
| 46 | Zoom out / in buttons | src/animate-pane.jsx:1653-1658 | YES | Timeline.tsx:479-484 |
| 47 | ⌘/Ctrl + wheel (pinch) zooms about the moment under the pointer | src/animate-pane.jsx:1314-1347 | PARTIAL | Zooms (Timeline.tsx:257-267; e2e animate-curves) but not anchored: no scroll correction, the moment slides away |
| 48 | Rows: scope's layers top-first, board's Scroll row first on a stage; a layer opens to its animated props + bars; twirl = all props | src/animate.js:622-634; src/animate-pane.jsx:1273-1286 | YES | useAnimate.tsx:212-229; Timeline.tsx:210-221,523-536; e2e animate "opens into its four properties" |
| 49 | Layer row: click selects; double click / enter button goes in; "inside is animated" dot; hidden dimmed | src/animate-pane.jsx:1709-1750 | YES | Timeline.tsx:522-553; e2e animate-timeline |
| 50 | Block line: easing button opens its window; length scrubbed or typed | src/animate-pane.jsx:1676-1703 | YES | Timeline.tsx:492-517; e2e animate-curves (both) |
| 51 | Property stopwatch: on = key at cursor with the current value; off = all keys away | src/animate-pane.jsx:1145-1155 | YES | Timeline.tsx:139-141; e2e animate "the stopwatch puts the first Position key" |
| 52 | Value at cursor dragged sideways (Shift ×10) or typed = a key there; dim between keys; X/Y named; meaning tips | src/animate-pane.jsx:1035-1110,1156-1175 | YES | Timeline.tsx:32-79,142-153; e2e animate-timeline "the animated property shows" |
| 53 | Key buttons: to key before / key here (toggle) / to key after, J K in tips | src/animate-pane.jsx:1176-1192 | YES | Timeline.tsx:154-164 |
| 54 | Right click on stopwatch/value: design's value, key here away, all keys away | src/animate-pane.jsx:1193-1205,1212-1240 | YES | Timeline.tsx:82-105,165-180; e2e animate-timeline |
| 55 | Row name and its lane light up together on hover | src/animate-pane.jsx:1385-1391 | YES | Timeline.tsx:194,491,601,613; e2e animate-timeline |
| 56 | Wheel over the names scrolls the rows with the lanes | src/animate-pane.jsx:1661-1671 | YES | Names and lanes share one scroller (Timeline.tsx:486-487; styles.css:1379 .tl-body overflow auto) |
| 57 | Empty hints: "Nothing in here to animate", "No animations yet…" | src/animate-pane.jsx:1757-1760 | YES | Timeline.tsx:556,636 |
| 58 | Ruler: press/drag places the cursor with its time; catches on keys, block ends, scene ends (6px); Alt passes | src/animate-pane.jsx:1474-1500,1801-1828 | YES | Timeline.tsx:238-255,561-593; e2e animate, animate-timeline |
| 59 | While scrubbed, cheap frames; the full picture on release | src/animate.js:1143-1148 | YES | useAnimate.tsx:400-404; animatePlayer.ts:215-234 (park/scrub) |
| 60 | Bars: drag to move, edges to stretch, live on canvas, one write on drop, undoable | src/animate-pane.jsx:1426-1467 | YES | Timeline.tsx:317-374,626-633; e2e animate-timeline "a bar dragged right…undo" |
| 61 | Drag snapping of bars/keys to other edges and the time cursor (guide line) + auto-scroll at the lane edge | src/animate-pane.jsx:1766-1767 (react-timeline-editor dragLine, autoScroll) | NO | onLaneMove applies the raw delta (Timeline.tsx:338-360); no snap, no edge scroll |
| 62 | Bar click selects the block and its layer; Backspace/Delete removes the block (not the layer) | src/animate-pane.jsx:1554-1563,1781-1786 | YES | Timeline.tsx:282-287,322; e2e animate-timeline |
| 63 | Diamonds dragged: picked keys move together (none before 0), one undo step | src/animate-pane.jsx:1421-1467 | YES | Timeline.tsx:325-374; e2e animate-timeline (drag, group, undo) |
| 64 | Key click picks it; Shift toggles it in/out of the picked | src/animate-pane.jsx:1782 | PARTIAL | Shift adds, but Shift-click on a picked key doesn't unpick it (Timeline.tsx:330-331) |
| 65 | Marquee from an empty lane picks keys (Shift adds); a press on empty lane picks none | src/animate-pane.jsx:1506-1543 | YES | Timeline.tsx:376-410 (also seeks there); e2e animate-timeline |
| 66 | Delete/Backspace removes picked keys | src/animate-pane.jsx:1556-1559 | YES | Timeline.tsx:283-285; e2e animate-timeline "Delete removes them all" |
| 67 | Double click on a diamond moves the cursor to it | src/animate-pane.jsx:1787-1789 | YES | Timeline.tsx:617 |
| 68 | Closed layer's lane shows its keys and block spans; a click on a mark moves the cursor there | src/animate-pane.jsx:1346-1362,1781-1785 | PARTIAL | Key marks seek (Timeline.tsx:605-607); block-span marks have no click (Timeline.tsx:602-604) |
| 69 | Hold keys drawn differently; after-end shade; playhead | src/animate-pane.jsx:1771,1830 | YES | Timeline.tsx:617,637-640; styles.css .tl-key.hold, .tl-after-end |
| 70 | Space plays/pauses from anywhere (a tap; held with a drag stays the pan) | src/animate/space-play.js:11-41; src/animate.js:473-476 | YES | Workspace.tsx:486-515; e2e animate "Space plays/pauses" (in the timeline the old played on key-down; new waits for key-up there too) |
| 71 | Esc: back to the design; first closes an open easing window | src/animate.js:464-470; src/animate-pane.jsx:1553 | YES | AnimateOverlay.tsx:141-155; e2e animate "Esc brings the design back", animate-curves "Escape closes the window" |
| 72 | ← → a frame (Shift ten), J K key before/after, Home End | src/animate-pane.jsx:1567-1584 | YES | Timeline.tsx:288-300; e2e animate-timeline |
| 73 | ⌘Z / ⇧⌘Z in the timeline and windows is the file's undo | src/animate.js:1239,1267-1276 | YES | useAnimate.tsx:469-470 + app undo; e2e animate "⌘Z takes the last key back" |
| 74 | Canvas shows the design until play/park; a press on the canvas brings it back and doesn't reach the page | src/animate.js:335-366 | YES | AnimateOverlay.tsx:76-86,215 (capture over the free area) |
| 75 | Line over the canvas: the moment's time and "drag a layer… · Esc" | src/animate.js:1441-1465 | YES | AnimateOverlay.tsx:216-221; e2e animate "the hint shows over the canvas" |
| 76 | Press picks the scope's layer where it is at the moment; drag = a position key (one undo step) | src/animate.js:300-394 | YES | AnimateOverlay.tsx:51-127; e2e animate-timeline "a layer dragged on the canvas…undone in one step" |
| 77 | Double click on the canvas: into a layer with layers; on none, out one | src/animate.js:396-416 | YES | AnimateOverlay.tsx:128-136 |
| 78 | During a moment: the design's selection marks hidden; picked layers (and dashed scope) outlined where they are then | src/animate.js:110,1579-1613 | NO | Canvas overlay selection (Canvas.tsx:2840-2923) isn't hidden in a moment; AnimateOverlay draws no outline |
| 79 | Nested animated layers move with their parents and by themselves (one time for all levels) | src/animate/store.js:146-205 | YES | animatePlayer.ts:37,87,151 (nested chains); useAnimate rows by scope |
| 80 | Wheel over a parked staged moment scrolls the board: a scroll key, written when the wheel stops or at once when the moment ends | src/animate.js:433-462,1389-1391 | YES | AnimateOverlay.tsx:157-199; e2e animate-stage (both) |
| 81 | Stage on the page while designing: frame, page dimmed round it, stage colour round the board, size label | src/animate.js:1547-1577 | YES | AnimateOverlay.tsx:34-48,205-214; styles.css .anim-stage; e2e animate "framed over the page, 16:9" |
| 82 | A staged moment: the view is the stage's, fitted in the free area, the page round it covered | src/animate.js:124-133 (css), 166-180; src/animate/player.js | PARTIAL | Fitted (useAnimate.tsx:96-111; e2e animate "stage sits in the middle"), but the page round it is dimmed 55%, not covered (styles.css .anim-stage.live) |
| 83 | Leaving a staged moment keeps the picture put (its view handed to the canvas) | src/animate.js:228-236 | PARTIAL | The designer's previous view comes back (useAnimate.tsx:96-104); decisions.md "## The Animate mode…": "at rest the designer's view comes back" |
| 84 | While exporting: canvas covered "Rendering the video…", presses blocked | src/animate.js:1615-1629 | PARTIAL | Capture and hint off while exporting (AnimateOverlay.tsx:164,216); no busy cover, frames flash on the canvas |
| 85 | Easing bar (Spring, Bezier, Curve buttons) under the tool bar for the whole mode | src/animate/curves-pane.jsx:623-640 | PARTIAL | No bar: a window opens from the tab's Easing, a line's easing button or the keys' easing, then switches kind inside (CurvesWindow.tsx:289-295) |
| 86 | Windows edit the selected block or the picked keys (whichever was picked last) | src/animate/curves-pane.jsx:49-118 | YES | CurvesWindow.tsx:254-274; useAnimate.tsx:391,447; e2e animate-curves "a key picked…is what the windows edit" |
| 87 | Target list atop the window: pick another block or the picked keys | src/animate/curves-pane.jsx:645-663 | NO | Only a label (CurvesWindow.tsx:296) |
| 88 | Bezier: drag the two handles; x1 y1 x2 y2 typed/scrubbed | src/animate/curves-pane.jsx:158-240 | YES | CurvesWindow.tsx:57-104,307-311; e2e animate-curves "a handle dragged" |
| 89 | Bezier presets: module names + 11 CSS curves (Ease … Ease in out back) | src/animate/curves-pane.jsx:28-40,225-237 | PARTIAL | Only the 6 named beziers (CurvesWindow.tsx:277,312-318) |
| 90 | Copy the curve as `cubic-bezier()` | src/animate/curves-pane.jsx:242-262 | YES | CurvesWindow.tsx:278-285,297 (Copy as CSS in every window; linear() for spring/curve) |
| 91 | Faint line of the current easing + note when it is another kind ("a change makes it a bezier") | src/animate/curves-pane.jsx:219-222,341,518 | NO | Not drawn (CurvesWindow.tsx:304-363) |
| 92 | Spring: stiffness, damping, mass scrubbed/typed, graph, settle time; a block takes the spring's time | src/animate/curves-pane.jsx:266-355 | YES | CurvesWindow.tsx:106-118,321-341,272; e2e animate-curves "a spring typed" (new adds 4 presets) |
| 93 | Curve: 2–12 points, ± point, smooth/corner, drag points/handles (Alt: one side), bend a stretch, dblclick add/remove | src/animate/curves-pane.jsx:362-549 | PARTIAL | Present (CurvesWindow.tsx:120-239,343-362); corner only for inner points; dblclick adds anywhere, also past 12 points (13 fails animate.ts:267 → easing falls to smooth) |
| 94 | A drag changes the scene live; the file at the end (one undo step) | src/animate/curves-pane.jsx:82-118 | YES | CurvesWindow.tsx:271-274 (transient, then commit) |
| 95 | Esc or the close button closes the window | src/animate/curves-pane.jsx:598-612 | YES | AnimateOverlay.tsx:147; CurvesWindow.tsx:300 |
| 96 | Export MP4/WebM/GIF, 0.5/1/2×, 30/60 fps (GIF 10/20/25), size + length readout | src/animate-pane.jsx:564-648; src/animate/export.js | YES | AnimateTab.tsx:178-243; animateExport.ts:50-110; e2e animate "Export GIF" |
| 97 | Frames: the board's own rectangle; with a stage, set in it (colour, window, corners) | src/animate.js:1202-1228; src/animate/export.js:18-32 | YES | animatePlayer.ts picture(); animateExport.ts:30-60 |
| 98 | Behind a board without a fill: the page's colour | src/animate.js:1213 | PARTIAL | Hard-coded "#19191c" (AnimateTab.tsx:204) |
| 99 | Progress "Frame n of m" with Cancel | src/animate-pane.jsx:568,655-660 | PARTIAL | Progress shown; Cancel can't stop: `cancelled` is a new object each render (AnimateTab.tsx:183), run() polls the first one |
| 100 | Saved message (name, MB) / error; download named after the board | src/animate-pane.jsx:594-608,662-663 | YES | AnimateTab.tsx:216-229,265-271; e2e animate "says it was saved" |
| 101 | Data in the file on the layers and the board; saved, shared, after reload | src/animate/store.js:1-20,138-145 | YES | animateStore.ts:13-26 (meta.anim, meta.animScene); e2e animate "after a reload" |
| 102 | Copied with its layer; gone with a deleted layer | src/animate/store.js (on the layer) | YES | e2e animate-timeline "a copy of a layer has its animation", "a deleted layer's animation goes with it" |
| 103 | Each change one undo step; a gesture (key made + value) one step | src/animate/store.js oneStep; src/animate.js:917-933 | YES | animateStore.ts:44-48; useAnimate.tsx:274-283,344-345 |
| 104 | Two people animating different things on one layer don't overwrite each other (a key per block/track) | src/animate/store.js:6-12,106-136 | PARTIAL | A layer's blocks+keys are one `meta` value (animateStore.ts:13-21; operation-plan.ts:44-56 sets whole keys): concurrent edits to one layer, last write wins |
| 105 | Animations made in the old module read (aianim plugin data, incl. pre-2026-10-09 keys) | src/animate/store.js:66-96 | NO | Penpot import keeps shape pluginData raw in meta.pluginData (penpot-import.ts:452); nothing turns it into meta.anim (grep aianim: none) |
| 106 | Agent API: list, add, stagger, update, remove, clear, scene, keyframe | src/animate.js:1748-1846 | YES | agent/tools.ts:377-378; animateOps.ts:39-139; e2e animate, animate-timeline, animate-stage |
| 107 | Agent: keyframes(layer) read; removeKeyframe(layer, prop, time); stagger default 60 ms | src/animate.js:1782-1799,1808 | PARTIAL | Keys readable in list text (animate.ts:939-944); removeKeyframe takes a key id, not a time (animateOps.ts:131-136); stagger defaults to 0 (animateOps.ts:76) |
| 108 | Agent mistakes refused in words (unknown type, easing, direction, stage fit/colour; a block on the board) | src/animate.js:1704-1746 | PARTIAL | Board-block and prop errors in words (animateOps.ts:66-69,123-126); unknown easing/direction silently become smooth/up (animate.ts:453,458) |
| 109 | Agent looks at a moment (time): board, or the whole stage with its colour | src/animate.js:1848-1872 | YES | tools.ts:441; animateOps.ts:144-163; e2e animate "render_png with a time" |
| 110 | Each message carries the selection board's animations and stage (<penpot_context>) | src/animate.js:1876-1888 | PARTIAL | read_document only names boards with animations (tools.ts:619-622); no per-message animation context |
| 111 | Agent guidance: motion quality bar (timings, distances, scroll pacing, check 2-3 moments, tell to press Play) | src/prompt.js:50-58 | PARTIAL | Short ANIMATION_LANGUAGE (animateOps.ts:13); decisions.md "## The Animate mode…": "Left for later: … the old 'Animate with Claude' quality bar in the prompt" |

---

## Board pages (FigJam-style whiteboards over Excalidraw)
Scope: src/board.js, src/board-app.jsx, src/board-panel.js, src/board.html, src/core/page-kind.js, src/core/carrier-store.js (user-visible effects), ~/module.build/ai-store/board.mjs, src/engine/browser-pane.js:137-146 (Screenshot → board); README "## Board pages"; test/board*.mjs, test/sticky.mjs
Counts (from the table): YES 40 · PARTIAL 18 · NO 13 · N/A 7 · not verified 2 (total 80)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 1 | Pages "+" → Board page: named "Board N", opens at once | src/board.js:49-56,669 | YES | packages/app/src/workspace/Layers.tsx:213-218,420; e2e board.mjs |
| 2 | Pages "+" → Divider: "---" at the list's end, its label field opens | src/board.js:75-88,672 | PARTIAL | "+" menu has no Divider (Layers.tsx:419-425); only page menu "Add divider below" (Layers.tsx:521); pages.mjs |
| 3 | Page kind stored in the file (aichat/pageType); plain view shows an ordinary page | src/board.js:31-38,54 | YES | `meta.pageType` on the page node: packages/model/src/boards.ts:13-18; workspace/editor.ts:499-502 |
| 4 | Right-click a page → Make board page / Make design page, in place; scene kept, shapes hidden/shown | src/board.js:680-718,90-94 | YES | Layers.tsx:522-526; editor.ts:505-514; e2e board-tools.mjs (kind both ways, stickies kept) |
| 5 | …not offered on a sitemap page or a divider (their data is no board's) | src/board.js:694-695 | PARTIAL | dividers excluded, but Layers.tsx:522 tests only `kind === "board"`: sitemap/Nodes/3D/Make pages get "Make board page", orphaning their data |
| 6 | Board pages get their own icon in Pages | src/board.js:192-195,804-806 | YES | Layers.tsx:13,471 (PAGE_ICON board) |
| 7 | Pages head: fold/unfold button (Hide/Show pages), choice remembered | src/board.js:720-776 | PARTIAL | fold exists (Layers.tsx:407-410) but `useState(false)` (Layers.tsx:69): not remembered over a reload |
| 8 | Folded head: current page's name opens a page switcher, tick on current, dividers as separator lines | src/board.js:786-798 | PARTIAL | switcher exists (Layers.tsx:390-401) but dividers listed as pages ("---", file icon), every kind with the file icon |
| 9 | A page name's tooltip only when the name is cut off | src/board.js:807-808 | NO | page rows carry no title (Layers.tsx:472); grepped `title=` in the row |
| 10 | Whiteboard (Excalidraw) covers the canvas between the panels; Penpot's tool bar and scrollbar step aside | src/board.js:100-109,203-236 | YES | Excalidraw embedded directly: BoardPage.tsx:808-837; Workspace.tsx:763; e2e board.mjs |
| 11 | No layer list on a board page | src/board.js:108-109 | YES | Layers.tsx:769 shows "A board page: its shapes are on the whiteboard" |
| 12 | Excalidraw chrome hidden: toolbar, hint line, ☰ menu, zoom, undo/redo, help icon, Library trigger | src/board.html:38-85 | YES | styles.css:1063; e2e board.mjs, board-more.mjs (help icon) |
| 13 | Excalidraw's open / save-to-disk / theme toggle off | src/board-app.jsx:1724 | YES | BoardPage.tsx:818 (same UIOptions) |
| 14 | Empty board's welcome text "Board — saved in this module.build file" | src/board-app.jsx:1729-1733 | NO | welcome screen hidden outright (styles.css:1063 `.welcome-screen-center/-decor`); no text on an empty board |
| 15 | Board tool bar in the design bar's place, tooltips with keys | src/board.js:414-638 | YES | BoardRail BoardPage.tsx:863-907; Workspace.tsx:988; e2e board.mjs, board-tools.mjs |
| 16 | Move (V), Hand (H) | src/board.js:415-416 | YES | BoardPage.tsx:864-865 |
| 17 | Frame tool on the bar (B / A) | src/board.js:418; src/board-app.jsx:1309 | PARTIAL | no Frame on the rail (BoardPage.tsx:863-881); only Excalidraw's own F key reaches it |
| 18 | "Shapes and connectors" item (FigJam): flyout with Elbow / Curved / Straight connector, Line, Rectangle, Ellipse, Diamond; R presses it | src/board.js:421-435,529-575 | PARTIAL | separate rail buttons Rectangle/Diamond/Ellipse/Arrow/Line (BoardPage.tsx:867-871); connector kind only via the Design tab's Arrow type after picking Arrow |
| 19 | Text (T) | src/board.js:436 | YES | BoardPage.tsx:873 |
| 20 | Pen (P) and Eraser group | src/board.js:437 | YES | BoardPage.tsx:872,877 (Draw P, Eraser E) |
| 21 | Image tool (button, ⇧K) | src/board.js:438; board-app.jsx:1310 | PARTIAL | rail button works (BoardPage.tsx:757,874) but its tip says key "I", which in Excalidraw 0.18 opens the eyedropper (image is 9) |
| 22 | Library button: Excalidraw's library sidebar as a card | src/board.js:440,488; board.html:93-95 | YES | BoardPage.tsx:756,879; styles.css:1077; e2e board-more.mjs (no pressed state on the rail) |
| 23 | Export image: bar button and ⇧⌘E open Excalidraw's export dialog (PNG/SVG/clipboard, background, scale, selection) | src/board.js:441,489; board-app.jsx:983-987 | PARTIAL | rail "Export as PNG" downloads the whole board as PNG on the dark canvas, no dialog (BoardPage.tsx:651-661); ⇧⌘E left to Excalidraw (Workspace.tsx:673), not verified |
| 24 | Copy to clipboard as SVG (Excalidraw's menu) → ⌘V on a design page gives Penpot shapes | README:130-132; test/board.mjs:302 | YES | Excalidraw's context menu not hidden (styles.css:1063); SVG text paste → layers Canvas.tsx:1095,2012; no e2e for the board path |
| 25 | Sticky tool (button / S): armed, a ghost follows the pointer, a click drops it; Esc or another tool disarms | src/board-app.jsx:497-579,1009-1031 | PARTIAL | no armed mode/ghost: rail Sticky drops in the middle, S drops at once under the pointer (BoardPage.tsx:607-648) |
| 26 | Sticky lands open for typing; keys typed that instant go into it | src/board-app.jsx:332-402,536 | PARTIAL | lands selected only; Enter or double-click opens its text (BoardPage.tsx:617); e2e board-tools.mjs |
| 27 | Sticky colours: Note cream (default) + FigJam's 10; picker on the bar; last colour remembered | src/board.js:533-539; board-app.jsx:273-289,539-545 | YES | same list boardOps.ts:19-31; top-right swatch + palette BoardPage.tsx:819-836; localStorage `mb.board.sticky-colour` :79,622; e2e board-tools.mjs |
| 28 | Sticky: 240 × 240 solid square, no stroke, square corners, author recorded | src/board-app.jsx:526-537 | YES | BoardPage.tsx:614-617 (`customData.author`); e2e board-tools.mjs |
| 29 | Sticky text: Inter 16/1.5, top-left, 20 px in, room kept for the author line | src/board-app.jsx:268-272,404-443,1741-1749 | PARTIAL | top-left, dark ink (BoardPage.tsx:228-248) but Excalidraw's font/size, its 5 px inset, no room for the author (text can run over it) |
| 30 | Cream sticky's text in the Note's brown (#6B4E16) | src/board-app.jsx:290-293 | NO | one ink #1E1E1E for every colour (boardOps.ts:33; BoardPage.tsx:234-241) |
| 31 | Sticky grows taller with its text | src/board-app.jsx:434-440 | YES | sticky is one rectangle with bound text: Excalidraw's own container growth; no e2e |
| 32 | Author line (12 px, colour ×50 %) and hint "Type anything, @mention anyone" (×70 %, wraps), hint gone when typed into | src/board-app.jsx:706-750 | PARTIAL | author and hint drawn (BoardPage.tsx:266-288,838-856) but hint is "Type anything", one line, no wrap; e2e board-tools.mjs |
| 33 | FigJam's soft shadow under stickies | src/board-app.jsx:714-725 | NO | no shadow (BoardPage.tsx marks; styles.css:1096-1099); grepped shadow |
| 34 | After typing, the whole sticky is selected | src/board-app.jsx:472-495 | not verified | relies on Excalidraw's own end-of-edit selection of the container; no code or e2e of ours |
| 35 | Double-click / Enter on a sticky types into it | src/board-app.jsx:609-622,1018-1027 | YES | single rectangle with a label: Excalidraw's own Enter/dblclick; e2e board-tools.mjs (Enter) |
| 36 | Selected sticky, FigJam style: outline + 4 corner squares that scale sticky and text (one undo) | src/board-app.jsx:811-908 | NO | Excalidraw's own handles; resizing keeps the font size; grepped sticky-ui/corner |
| 37 | Side "+" dot: click adds a same-size, same-colour sticky 40 px away, open for typing | src/board-app.jsx:910-942 | NO | absent (BoardPage.tsx has no side controls) |
| 38 | Drag from a side dot draws an elbow connector bound to the sticky | src/board-app.jsx:944-966 | NO | absent |
| 39 | Arrows bind to the sticky itself | src/board-app.jsx:445-470 | YES | one element per sticky (BoardPage.tsx:614); agent arrows too (boardOps.ts:252-259); agent-board.mjs |
| 40 | Stickies keep their pastel in the dark theme | src/board-app.jsx:624-630 | YES | inverting filter off: styles.css:1064 |
| 41 | Selection drawn in Penpot's blue | src/board.html:53-61 | N/A | decisions.md "## The board dressed as the old one on Penpot": "The selection and the islands' accents are our yellow." |
| 42 | Selection box picks what it touches (path, outline or area; frames only enclosed; ⇧ adds; line's point editor) | src/board-app.jsx:1448-1574 | NO | decisions.md "## Board: the old module's checks carried over": "Not carried over: a selection box that picks what it touches … a question for Bogdan" |
| 43 | Dot grid 16 px at 100 %, every other dot dropped under 12 px, follows pan and zoom | src/board-app.jsx:1576-1596; board.html:12-27 | PARTIAL | follows the view (BoardPage.tsx:152-159; board-more.mjs) but a 20 px step, doubled under 10 px (Bogdan 2026-10-07 asked for the denser 16) |
| 44 | Light theme board (light canvas, dark ink) | src/board-app.jsx:1583-1609,1657-1665 | PARTIAL | light canvas (styles.css:90) but new shapes/text default to #e4e4e7 in both themes (boardOps.ts:17; BoardPage.tsx:187,234): low contrast on light (code reading) |
| 45 | ⌘/ctrl + wheel: ×(1 + 0.0057/px) about the pointer, notch glides 180 ms, pinch at once; Excalidraw's own wheel zoom never sees it | src/board-app.jsx:1120-1137 | YES | BoardPage.tsx:400-422; e2e board-tools.mjs |
| 46 | Zoom limits 1 %–20000 % | src/board-app.jsx:1052 | YES | BoardPage.tsx:81-83; board-tools.mjs |
| 47 | + / − keys ×1.3 about the middle, 240 ms glide | src/board-app.jsx:1263-1267,1396-1403 | YES | BoardPage.tsx:549-550; board-more.mjs |
| 48 | ⇧0 → 100 % | src/board-app.jsx:1389 | YES | Excalidraw's own reset; board-more.mjs (no glide) |
| 49 | ⇧1 fits all (160 round), ⇧2 the selection (40), gliding | src/board-app.jsx:1233-1261,1390-1391 | YES | BoardPage.tsx:517-562; board-more.mjs |
| 50 | Z zoom lens: click ×1.3, ⌥ out, drag a box; Z + double-click makes no text | src/board-app.jsx:1044-1205 | YES | BoardPage.tsx:424-513; zoom-lens.mjs |
| 51 | Zoom pill shows the board's zoom; its − / + ×1.3 about the middle | src/board.js:243; board-app.jsx:1290-1298 | YES | Workspace.tsx:594-603,1069-1078; board-tools.mjs |
| 52 | Pill's menu on a board: the zoom, Reset 100 %, Zoom to fit all (menu closes) | test/board-zoom.mjs:191-200 (canvas-zoom.js) | PARTIAL | no pill menu; label click = 100 % (Workspace.tsx:1072); fit only by ⇧1 (`fitPage` Workspace.tsx:604 is never called) |
| 53 | Board view (zoom, scroll) kept per page and over a reload | src/board.js:245-280; board-app.jsx:1635-1644 | PARTIAL | localStorage `mb.board-view:<page>` (BoardPage.tsx:80,182-188,223); board-more.mjs; but stored only for editors (onChange returns before it, :305) |
| 54 | Opening a board shows its kept zoom in the pill and dots from the first frame (no 100 % first) | src/board.js:207-209; board.html:12-27; test/board-zoom.mjs:259-260 | not verified | pill reads `boardState` (starts at 1, Workspace.tsx:296) until Excalidraw reports; no e2e on the transition |
| 55 | Minimap on a board: elements (frames, stickies brighter), selection, view, click/drag moves | src/board.js:371-376; board-app.jsx:1611-1628 | YES | Minimap.tsx; Workspace.tsx:384; BoardPage.tsx:765-781; minimap.mjs |
| 56 | Keys reach the board even when a panel has focus | src/board.js:885-907 | YES | `handleKeyboardGlobally` BoardPage.tsx:817; board-tools.mjs (V after a rail click) |
| 57 | Design page's tool letters on the board (B/A frame, E ellipse, ⇧L arrow, ⇧C pen, ⇧K image) | src/board-app.jsx:1300-1311 | N/A | decisions.md "## The board dressed as the old one on Penpot": rail with "the whiteboard's tools and keys" (Excalidraw's O, A, E eraser, F) |
| 58 | Excalidraw-only one-key shortcuts off (K laser, digit tools, ⌥R view mode, ⌘K link) | src/board-app.jsx:1422-1424 | N/A | same decision: Excalidraw's keys stay (BoardPage.tsx:862) |
| 59 | Digits 1…0 set the selection's opacity 10…100 % | src/board-app.jsx:1341-1347,1387-1394 | N/A | same decision; on a board digits are Excalidraw's tool keys |
| 60 | Penpot's arrangement keys: ⌥A/D/W/S/H/V align, ⌥⌘⇧H/V distribute, ⌘↑/⌘↓ order, ⇧G ungroup, ⇧arrow 10 px | src/board-app.jsx:1404-1438 | N/A | same decision; Excalidraw's own (⌘⇧G ungroup in board-more.mjs; ⇧G now opens its eyedropper); align/order also as Design-tab buttons |
| 61 | Penpot app keys from the board: ? shortcuts panel, ⌥L / ⌥I panels, ⌘⌥H history, g d dashboard | src/board-app.jsx:1313-1317,1363-1378 | NO | Workspace.tsx:673 returns on board pages before them (only \ handled); ? goes to Excalidraw's own help |
| 62 | Design tab = the board's properties (stroke, background + top picks + hex, fill, width, style, sloppiness, edges, arrow type, fonts, size, align, layers, actions), "Select something…" hint | src/board-panel.js:75-316 | YES | BoardProperties.tsx; boardPanel.ts; BoardPage.tsx:662-744 (colours, arrowheads, any font); e2e board-design.mjs (35) |
| 63 | Opacity field: type + Enter, ↑/↓ ±1 (⇧ ±10) | src/board-panel.js:224-257 | YES | BoardProperties.tsx:130; Field Properties.tsx (ArrowUp/⇧ ±10); board-design.mjs |
| 64 | A colour from the file can't inject markup into the panel | src/board-panel.js:67-69; test/board-select.mjs:139 | YES | React style props, hex check BoardProperties.tsx:45,90-93 |
| 65 | Right panel shown/hidden on board pages, remembered apart from design pages | src/board.js:27,813-817,914-929 | NO | one `rightOpen` for every page, not stored (Workspace.tsx:114) |
| 66 | Collaboration: one entry per element, no clash on different elements, same element merged by version, remote changes outside the undo | src/board.js:282-343; board-app.jsx:223-257 | YES | live (Yjs) model/boards.ts:65-87; BoardPage.tsx:331-373; e2e board.mjs (two people) |
| 67 | Saves batched (300 ms, ≥ every 2 s in a drag); unsaved strokes flushed on leaving the page or the tab | src/board-app.jsx:18-19,210-221,1666-1671 | PARTIAL | 300 ms and on page switch (BoardPage.tsx:306-329); no pagehide flush: the last <300 ms are lost on close/reload |
| 68 | Undo/redo ⌘Z ⇧⌘Z; a many-element change is one step | src/board-app.jsx; test/board-data.mjs:110 | YES | Excalidraw's undo; board-more.mjs (drag of two = one ⌘Z; nudge fix BoardPage.tsx:564-601) |
| 69 | Pictures (paste/drop/image tool) stored outside the file, ≤ 10 MB, read by who can open the file, written by who can edit | src/board-app.jsx:69-108; ai-store/board.mjs:9-107 | PARTIAL | the file's assets (BoardPage.tsx:200-214; model/boards.ts:89-105), ≤ 20 MB, any signed-in user uploads, served by unguessable id, no per-file check (server/src/api.ts:650-663) |
| 70 | Pictures come back when the board opens and arrive from others | src/board-app.jsx:110-136,243-244 | YES | BoardPage.tsx:352-372 |
| 71 | Housekeeping: deleted elements' entries go after a day; unused pictures leave the file | src/board-app.jsx:161-184 | YES | boardOps.ts:341-351; BoardPage.tsx:798-804; agent-board.mjs |
| 72 | Unused pictures' bytes deleted by the server a month later | ai-store/board.mjs:109-134 | NO | bytes stay "until the server sweeps assets nobody references (stage 6)" boardOps.ts:336-340; not built |
| 73 | A copied file's / page's board keeps its pictures | src/board-app.jsx:110-126; ai-store/board.mjs:136-164 | YES | page copy model/pages.ts:49-56; file copy shares assets by id (decisions.md "## Duplicate file") |
| 74 | Boards saved before 2026-10-09 migrate onto the carrier, pictures into ai-store | src/board.js:290-369; board-app.jsx:138-159 | N/A | new app's own document format; no such data exists there |
| 75 | The old module's board pages carried into the new app (.penpot import) | src/board.js:297-298 (carrier "Board data") | NO | decisions.md "## Import `.penpot`": "Not done: … plugin data of the file"; a board page arrives as a design page |
| 76 | Side browser's Screenshot lands on the board (centred, selected, one undo) | src/board-app.jsx:991-1007; engine/browser-pane.js:137-146 | NO | side browser not ported (decisions.md "Not yet: … the side browser"); grepped Screenshot |
| 77 | Board follows the app theme | src/board-app.jsx:1657-1665 | YES | BoardPage.tsx:173,815 (useTheme) |
| 78 | Board's top controls clear the floating pills/buttons | src/board.js:214-235 | YES | styles.css:1061-1062,1074 |
| 79 | Inspect tab: Penpot's "View only" bar and badge hidden | src/board.js:132-136,876-884 | N/A | replaced by our own InspectTab (Workspace.tsx:1048), which has no such bar |
| 80 | Excalidraw's built-ins pass through: copy/paste, ⌘D, ⌘G group, lock, flips, image paste/drop, library | src/board-app.jsx:1300-1308 | YES | `handleKeyboardGlobally` BoardPage.tsx:817; board-more.mjs (⌘G/⌘⇧G), board-design.mjs (Duplicate) |

New-only (not in the old module, so not counted): the agent reads, draws on and renders a board
(`apply_board_operations`, read_document, render_png: boardOps.ts, agent/tools.ts:613,691,1241; e2e agent-board.mjs),
view-only boards for readers (BoardPage.tsx:816), the page last open reopening after a reload.

---

## Sitemap pages ("site" in the old code, after Relume's Site Builder)
Scope: src/site.js, src/site-app.jsx, src/site.css, src/site.html, src/site/{api,ask,model,panel,read-file,store}.js, src/engine/site-ask.js, README.md 151-272, test/sitemap*.mjs (5 files); plus the sitemap hooks in src/engine/context.js:28-34, src/engine/browser-pane.js:142, src/prompt.js:60-61, src/board.js:670.
Counts (from the table): YES 72 · PARTIAL 6 · NO 13 · N/A 3 · not verified 1 (total 95)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 1 | "+" in Pages → "Sitemap page" (icon, hint "The site's pages and their sections"), named Sitemap / Sitemap N, opened | site.js:43-51, board.js:670 | YES | workspace/Layers.tsx:216,421; e2e sitemap.mjs:78 |
| 2 | Sitemap page's own icon in the Pages list | site.js:71-73,252-255 | YES | Layers.tsx:13,435 |
| 3 | On a sitemap page the window covers the canvas; layers list, rulers and scrollbars hidden | site.js:57-69 | PARTIAL | Window Workspace.tsx:764, rulers design-only Workspace.tsx:370; Layers tab still shows "An empty page" (Layers.tsx:769) instead of being hidden or naming the sitemap |
| 4 | Opens on the bar ("Project") and Home; Home alone says "Click the sitemap bar above to generate a full sitemap with AI" | site-app.jsx:1241,1317 | YES | SitemapPage.tsx:1161,1226; sitemap.mjs:79 |
| 5 | A sitemap with no pages (new, ⌘Z, another's change) gets a Home; two tabs seeding at once make one Home (key `home-<space>`) | site-app.jsx:354-365; site/store.js:130-134 | PARTIAL | SitemapPage.tsx:313-321 + sitemap.ts:494-499 seed with a random id after 300 ms: two tabs at once each add a Home (second hangs under the first). sitemap-spaces.mjs:209 (one tab) |
| 6 | Tidy tree layout, Relume's measures (page 260, gaps 64, bar 40, 80 to Home), heights measured | site-app.jsx:99-133 | YES | SitemapPage.tsx:79-114,360-372 |
| 7 | Wires: line down, row line with 16px rounded corners, a drop to each child | site-app.jsx:137-160 | YES | SitemapPage.tsx:118-139; sitemap.mjs:127 |
| 8 | Dot grid that follows pan/zoom; light/dark theme | site-app.jsx:1187-1190; site.css:10-60 | YES | SitemapPage.tsx:1110-1115; styles.css:1109 (app theme vars) |
| 9 | Bar: click selects (Design tab shows its settings); double-click renames in place (Enter keeps, Esc reverts) | site-app.jsx:1224-1241,1453-1480 | YES | SitemapPage.tsx:1153-1162,1428-1455; sitemap.mjs:228 |
| 10 | Bar menu (… / right-click): Ask AI (Edit sitemap prompt, Generate new page), Copy sitemap as text, Add sitemap, Delete sitemap (not the first) | site-app.jsx:718-730 | YES | SitemapPage.tsx:675-686 ("Add context…" item: row 12) |
| 11 | Copy sitemap as text (Relume's TXT export: pages, "- section: description", indented children) | site.js:162; site/model.js:261-275 | YES | SitemapPage.tsx:682; model/sitemap.ts:351-365 (no e2e) |
| 12 | Bar's "Add context" chip (paperclip; "N files", "Reading…"; tooltip lists files) and menu item "Add context…" | site-app.jsx:1243-1257,725,1422 | NO | grep "Add context"/"context" in SitemapPage.tsx: none; bar is icon, name, … only (1157-1165) |
| 13 | Files dropped on a bar attach as that sitemap's context (bar highlights) | site-app.jsx:1227-1235 | NO | no onDrop on .site-bar (SitemapPage.tsx:1146-1156) |
| 14 | Page card: header (Home / page / group icon, name, … menu) over a card of sections; a group is a header alone | site-app.jsx:1286-1312 | YES | SitemapPage.tsx:1195-1222 |
| 15 | Page header click selects; double-click renames in place | site-app.jsx:1289-1295 | YES | SitemapPage.tsx:1198-1204 |
| 16 | Hover "+" left/right of a page header: add a page before/after it | site-app.jsx:1302-1311,450-456 | YES | SitemapPage.tsx:1211-1220,414-420 |
| 17 | Hover "+" in the zone under a leaf page: its first child | site-app.jsx:1385-1391,457 | YES | SitemapPage.tsx:1298-1304,421; sitemap.mjs:126 |
| 18 | Page menu: Ask AI (Generate page / Edit page prompt, Edit sitemap prompt, Generate new page), Duplicate, Delete, Copy, Cut, Paste (off with empty clip), Add page, Add section, Set as home page, Change to page (group); Home without Duplicate/Cut/type | site-app.jsx:663-689 | YES | SitemapPage.tsx:623-650; sitemap.mjs:170 |
| 19 | Duplicate page: without its subpages, right after it | site-app.jsx:506-514 | YES | SitemapPage.tsx:435-443 |
| 20 | Delete page takes its subtree; on Home it empties Home and drops the rest of that sitemap | site-app.jsx:489-504 | YES | SitemapPage.tsx:423-434 |
| 21 | Set as home page: its sections into Home, old Home → "Old Home" first child, its own pages under Home | site-app.jsx:516-533 | YES | SitemapPage.tsx:445-457; sitemap.mjs:181,186 |
| 22 | Change to page group / back to page (a group drops its sections) | site-app.jsx:534-537; panel.js:287 | YES | SitemapPage.tsx:500-503; SitemapProperties.tsx:217-221 |
| 23 | Drag a page by its header: before/after a sibling (by half), into the zone under a leaf; never into its own subtree; Home not draggable; ghost and target marks | site-app.jsx:1025-1099,1288,1435-1440 | YES | SitemapPage.tsx:1010-1078,1197,1366-1371; styles.css:1131-1132,1184; sitemap.mjs:157 |
| 24 | Alt while dragging a page or a section drops a copy | site-app.jsx:1036,1094,586 | YES | SitemapPage.tsx:1021,1074,551 (no e2e) |
| 25 | A page dragged into another sitemap takes its subpages | site-app.jsx:1093-1097 | YES | SitemapPage.tsx:1072-1076 |
| 26 | Section look: name + description (placeholders when selected), globe + green for a global, colour tint, "Missing global section" | site-app.jsx:1328-1374; model.js:184-188 | YES | SitemapPage.tsx:1239-1285; sitemap.ts:256-260 |
| 27 | Click selects a section; click on a selected one's title/text edits that field; double-click edits where clicked | site-app.jsx:1342-1349 | YES | SitemapPage.tsx:1253-1260; sitemap-more.mjs:137 |
| 28 | In-place keys: Enter name→description, Enter in description→next section (⇧Enter newline), Backspace in empty name deletes, Esc reverts, leaving keeps | site-app.jsx:1486-1547,1359-1365 | YES | SitemapPage.tsx:1461-1522,1270-1276; sitemap.mjs:97 |
| 29 | "+" under a section opens the Add panel for that place | site-app.jsx:1376-1378 | YES | SitemapPage.tsx:1287-1291; sitemap-more.mjs:106 |
| 30 | Empty page: "+ Section" and "Generate content" chips (Home alone: Generate selects the bar) | site-app.jsx:1316-1326 | YES | SitemapPage.tsx:1224-1237 |
| 31 | Add section panel: Blank, 21 Relume kinds with hints, global sections, focused search (Enter adds first), "To <page>, <where>", drop line at the spot, Esc/×/click-away closes | site-app.jsx:731-755,1597-1678 | YES | SitemapPage.tsx:697-718,1529-1607; sitemap-more.mjs:87-115 |
| 32 | Add panel placed 4px right of Penpot's toolbar / left card, 8px from top and foot | site-app.jsx:1601-1618 | N/A | decisions.md "## Sitemap notes and several sitemaps on a page": "Not carried over: the old toolbar's Add section panel 4px off Penpot's bar" |
| 33 | "Navbar (global)" / "Footer (global)" make the global if missing, then add an instance; other globals listed | site-app.jsx:740-755 | YES | SitemapPage.tsx:698-713; sitemap.mjs:201 |
| 34 | Section menu: Ask AI items, Duplicate, Delete, Copy, Cut, Paste, Add section above/below, Create global / Unlink instance, Change color (Default + 9) | site-app.jsx:690-717 | YES | SitemapPage.tsx:651-674 (Color as a heading with swatch rows, not a submenu) |
| 35 | Drag a section by handle or body (4px threshold) above/below another in any page; groups refuse it | site-app.jsx:1025-1050,1341,1352 | YES | SitemapPage.tsx:1010-1034,1252,1263; sitemap.mjs:140; sitemap-more.mjs:159 |
| 36 | ↑ / ↓ move the selected section in its page | site-app.jsx:799-807 | YES | SitemapPage.tsx:766-774; sitemap.mjs:103 |
| 37 | Create global section / Unlink instance (menu and panel) | site-app.jsx:594-608; panel.js:325-337 | YES | SitemapPage.tsx:558-571; SitemapProperties.tsx:276-305 |
| 38 | A global's words edited on any page (in place or panel) change on every page | site-app.jsx:551-562; panel.js:300-306 | YES | SitemapPage.tsx:517-528; SitemapProperties.tsx:235-241; sitemap.mjs:213 |
| 39 | Section colour (9 + default) tints its card | site-app.jsx:1332,708-714 | YES | SitemapPage.tsx:1243,669-671; sitemap.mjs:218 |
| 40 | ⌘C ⌘X ⌘V: page (cut carries its subtree) or section, in-tab clipboard; paste after the selection or as Home's last, into the target's sitemap | site-app.jsx:611-657,778-780 | YES | SitemapPage.tsx:574-617,744-746; sitemap-more.mjs:176,190 |
| 41 | ⌘D duplicates the selected page/section | site-app.jsx:781-786 | YES | SitemapPage.tsx:747-752 |
| 42 | ⌘↵ adds a page (page selected) or a section below (section selected) | site-app.jsx:787-792 | YES | SitemapPage.tsx:753-759 (also on a bar: a page under its Home); sitemap.mjs:126 |
| 43 | ⌫ / Delete removes the selected page or section | site-app.jsx:793-798 | YES | SitemapPage.tsx:760-765 |
| 44 | Enter goes into a page's first section / edits a selected section | site-app.jsx:809-817 | YES | SitemapPage.tsx:775-783 |
| 45 | "\" goes out: section → page, page → parent, Home → bar | site-app.jsx:818-826 | PARTIAL | SitemapPage.tsx:784-792 does it, but Workspace.tsx:666-670 also toggles "hide the interface" on "\" on every page (no defaultPrevented check): both happen (read from code, not run) |
| 46 | Esc closes the menu and drops the selection | site-app.jsx:827-831 | YES | SitemapPage.tsx:793-798 |
| 47 | ⌘Z / ⌘Y (⇧⌘Z) undo/redo, one step per write, covering window, panel and Claude | site.js:115-125 | YES | SitemapPage.tsx:730-737; sitemap.ts:411-415,503-511 (own Y.UndoManager); sitemap.mjs:144 |
| 48 | Undo/Redo from the app's menu also undo sitemap edits (Penpot's undo held them) | site.js:115-125; site/store.js:93 | PARTIAL | keys work, but main menu Edit › Undo/Redo call editor.undo()/redo() (Workspace.tsx:852-853), the design history, not Sitemaps.undo |
| 49 | Tools Move, Hand, Note only (drawing tools hidden); V H N keys, Esc back to Move; pressed state; cursors | site.js:61,174-222; site-app.jsx:765-766; site.css:833-850 | YES | SiteRail SitemapPage.tsx:1611-1640,728-729; Workspace.tsx:988; styles.css:1112,1163; sitemap-tools.mjs:84,101,171 |
| 50 | Hand: a drag anywhere pans (a page stays in the tree) | site-app.jsx:1199-1204 | YES | SitemapPage.tsx:1127-1132; sitemap-tools.mjs:98 |
| 51 | Wheel pans (⇧ across); ⌘/Ctrl wheel or pinch zooms about the pointer (180 ms glide); Space+drag and middle-drag pan; empty-canvas drag pans, click there deselects | site-app.jsx:951-1017 | YES | SitemapPage.tsx:840-868,954-1002 |
| 52 | + / − ×1.3 about the middle, ⇧0 100%, ⇧1 fit all, ⇧2 fit selected page (also when focus is on the toolbar/pill) | site-app.jsx:832-862; site.js:229-245 | YES | SitemapPage.tsx:799-823 (window-level listener) |
| 53 | Zoom pill drives the sitemap's zoom and shows its % | site.js:172 | YES | Workspace.tsx:595-607,1073; sitemap.mjs:248 |
| 54 | Z lens: Z+click ×1.3 in, ⌥Z+click out, Z+drag zooms to the box; pages not picked | site-app.jsx:865-949 | YES | SitemapPage.tsx:870-952,1339; sitemap-more.mjs:207,216,229 |
| 55 | Each sitemap page's view kept while the file is open; first view: bar and Home top-centre | site.js:154-155,167; site-app.jsx:174-190,402-407 | YES | SitemapPage.tsx:154-168,374-379 |
| 56 | Minimap on a sitemap page | minimap.js:25 (stays away on a sitemap) | N/A | decisions.md "## The minimap…": "Not on Sitemap, 3D or Make pages (the old one had no source there either)" |
| 57 | Note tool: a click places a sticky centred there, written at once, author set, tool back to Move | site-app.jsx:1140-1151,1202 | YES | SitemapPage.tsx:482-489,1130; sitemap-tools.mjs:106,122 |
| 58 | Note drags by itself; double-click or Enter writes; Delete takes it; right-click Edit / Delete | site-app.jsx:1152-1184,768-772,1417 | YES | SitemapPage.tsx:490-498,687-695,739-743,1081-1107; sitemap-tools.mjs:132,160,165 |
| 59 | Note look: 240px, "Note" type label, author, #FDF6E7 on #6B4E16, Inter | site-app.jsx:1553-1589; site.css:864-918 | N/A | decisions.md "## Sitemap notes and several sitemaps on a page": "the design page's note (yellow, dark words, 240 wide…)" (styles.css:1165; no type label) |
| 60 | Claude reads the sitemap's notes with every message | model.js:254; engine/context.js:29 | YES | model/context.ts:83 (`<context_notes>`); sitemap.ts:345; sitemap-tools.mjs:140,148 |
| 61 | + line under the last sitemap and bar menu "Add sitemap": "Sitemap N" with its own bar and Home, bar selected | site-app.jsx:470-480,1397-1406,727 | YES | SitemapPage.tsx:460-470,1310-1323,683; sitemap-spaces.mjs:104 |
| 62 | Each sitemap's name, brief, pages wanted, language in the panel (the first's are the project's) | panel.js:187-217; model.js:153-154 | YES | SitemapProperties.tsx:115-123; sitemap.ts:219-224; sitemap-spaces.mjs:107,116,119 |
| 63 | Delete sitemap (not the first) with its pages (and its context files); ⌘Z brings it back | site-app.jsx:482-487,728 | YES | SitemapPage.tsx:472-476,684 (no context files exist); sitemap-spaces.mjs:170,176,180 |
| 64 | Pages, sections and paste stay in the sitemap they're added in | site-app.jsx:443,646 | YES | SitemapPage.tsx:397,607; sitemap-spaces.mjs:129 |
| 65 | A page whose sitemap was deleted meanwhile (another tab) falls back to the first sitemap, still visible | site/store.js:85-89 | NO | Sitemaps.read (sitemap.ts:440-460) keeps its space; siteTree filters by space (269) and only listed spaces are laid out: such pages vanish. grep for a remap: none |
| 66 | Right panel stands in for Design and follows the window's selection (bar / page / section) | panel.js:342-389; site.js:159-160 | YES | Workspace.tsx:1039-1040; SitemapProperties.tsx:98-117; sitemap.mjs:81 |
| 67 | Project pane: Name; Description with n/5000 counter and "Try example" (3 examples, cycling); Number of pages (1, 2–5 … 20+); Language (21) | panel.js:187-211 | YES | SitemapProperties.tsx:119-174; sitemap.mjs:228 |
| 68 | Generate sitemap, asking inline first over existing work ("This will override all page sections and copy") | panel.js:171-184,212-215 | YES | SitemapProperties.tsx:71-96,175; sitemap.mjs:232 |
| 69 | Panel "Project context": files listed (kind, name, size, chars/truncated tooltip), × removes, "Attach brief or files" / "Attach more", drop onto it | panel.js:219-260 | NO | SitemapProperties.tsx ProjectPane (119-178) has no context section |
| 70 | Page pane: Page / Home page / Page group head, Name, Description (prompt), Generate page with confirm, "N sections · N pages under it", Change to page (group) | panel.js:262-289 | YES | SitemapProperties.tsx:180-225 (Generate page not in e2e) |
| 71 | Section pane: Global tag, Name, Description, Color swatches, "Shown on N pages…", Unlink / Create global | panel.js:291-340 | YES | SitemapProperties.tsx:227-309; sitemap.mjs:207 |
| 72 | Panel fields write 400 ms after the last key and on leaving; Enter / Esc leave | panel.js:93-121 | YES | SitemapProperties.tsx:19-68 (Esc restores the last saved value) |
| 73 | Generate sitemap / page / "Generate content" open the Agent tab and send the request (Relume's recipe: Navbar first, Footer last, Home → page → child) | site/ask.js:52-74; engine/site-ask.js:7-11 | YES | SitemapPage.tsx:620; SitemapProperties.tsx:107; Workspace.tsx:130-137; sitemap.ts:370-394 (short message + `<sitemap_request>` block); sitemap.mjs:235 |
| 74 | The sitemap (project, brief, tree, globals, pageType) goes with every message on a sitemap page | engine/context.js:28-29; model.js:234-258 | PARTIAL | only notes and file styles go with messages (AgentTab.tsx:393, context.ts:80-92); Claude must call read_document (tools.ts:614) or sitemap get |
| 75 | Agent `sitemap` API: get, project, set, addPage, updatePage, removePage, addSection, updateSection, removeSection, moveSection; pages by id or name | site/api.js:96-342; engine/sandbox.js:185 | YES | siteOps.ts:79-282; agent/tools.ts:306-313,697-700 |
| 76 | Several sitemaps for Claude: sitemaps, addSitemap, updateSitemap, removeSitemap; { sitemap } arg; name lookup rules | site/api.js:66-85,111-138 | YES | siteOps.ts:41-61,94-127 (updateSitemap = `project` op with "sitemap"); sitemap-spaces.mjs:133-189 |
| 77 | API guards: set refuses cycles/self-parent; Home stays at the top; unused globals pruned; globals by name made; limits 60 sections, 300 pages | site/api.js:144-219,256; model.js:40,71 | YES | siteOps.ts:66-77,128-176,207; sitemap.ts:50,165; sitemap-more.mjs:233; sitemap-spaces.mjs:152 |
| 78 | sitemap.context(): the project's context files whole, from any page ({ sitemap } for one) | site/api.js:42-60 | NO | op list siteOps.ts:19-33 / tools.ts:312 has no "context" |
| 79 | Project context in Claude's context: file names + openings on the sitemap page, and `projectContext` (briefs + files) on every other page of the file | site.js:289-303; model.js:121-130,255; engine/context.js:30-34 | NO | context.ts:80-92 and AgentTab.tsx:393 carry no briefs or files from sitemap pages |
| 80 | Generate sitemap / page tell Claude to read the context files first | site/ask.js:45-49 | NO | askSitemap/askPage (sitemap.ts:370-394) have no context line |
| 81 | A screenshot/picture on a sitemap page is refused with a reason | engine/browser-pane.js:142 | YES | agent/tools.ts:1187 |
| 82 | The sitemap API off a sitemap page fails saying how to make one | site/api.js:33-38 | YES | agent/tools.ts:698 |
| 83 | System prompt teaches the sitemap (Relume logic, globals, notes as material) | prompt.js:60-61 | YES | agent/system.ts:11,27; tools.ts:307; siteOps.ts:19-33 (no context-file part) |
| 84 | Context file reading: PDF to text (pdf.js, worker, loaded on demand) | site/read-file.js:13-26 | NO | grep pdfjs/pdf.js in packages: none |
| 85 | Context file reading: Word .docx (mammoth, on demand) | site/read-file.js:47-52 | NO | grep mammoth/.docx: none |
| 86 | Context file reading: text, Markdown, CSV/TSV, JSON, YAML, XML as is; HTML as its visible text (no script/style, a block a line) | site/read-file.js:9-11,28-45,64-69 | NO | no reader; agent/attachments.ts:6 takes images only |
| 87 | Context limits and refusals: images / scanned PDFs turned down with a reason, 120 000 chars a file (truncated), 12 files a sitemap, failures in a notice | site/read-file.js:70-76; model.js:106-107; site-app.jsx:1105-1123 | NO | none of these paths exist |
| 88 | Context files kept per sitemap in the file (`ctx:<id>`), taken with Delete sitemap | site/store.js:69-73,142-143; model.js:101-120 | NO | SiteChanges / Sitemaps (sitemap.ts:398-489) have no contexts; decisions.md "## Sitemap: the old module's checks carried over": context "waits on Bogdan's decision about documents as attachments" |
| 89 | Sitemap saved in the file, one key per page / global / sitemap / note; edits to different pages never clash; there after reload | site/store.js:1-17,105-147 | YES | sitemap.ts:410-489; sitemap.mjs:256; sitemap-spaces.mjs:163 |
| 90 | Two people adding a global at once keep both (a key per global) | site/store.js:93-119 | YES | sitemap.ts:475-476 |
| 91 | Changes by undo, collaborators, Claude and the panel show in the window | site.js:96-113 | YES | SitemapPage.tsx:304-308; SitemapProperties.tsx:102-105 |
| 92 | A refused change (e.g. a 61st section) leaves the sitemap as it was and says "Not saved: <reason>" at the window's foot for 5 s | site-app.jsx:314-350; store.js:106-109 | PARTIAL | sitemap intact (sitemap.ts:466-489 checks first) but SitemapPage.tsx:332-336 only console.warns: no notice |
| 93 | A panel field still being typed when another page opens is written to its own page | site.js:131-146; panel.js:82-90 | not verified | writes use the pageId of the render that scheduled them (SitemapProperties.tsx:29-40,106); no blur on unmount; not run |
| 94 | The sitemap travels in the file's .penpot download / import (page plugin data + "Sitemap data" carrier; old runtime not verified) | site.js:48; site/store.js:22 | NO | server/src/import/export.ts:20-47 and penpot-import.ts have no sitemap handling (grep sitemap/aisite/pageType: none) |
| 95 | Hover accent on section, page head and bar; "+" buttons with an edge and a fill, accent under the pointer | site.css:972-976,536-604 | YES | styles.css:1162,1174-1183; sitemap-more.mjs:148 |

---

## Nodes (flow)
Scope: src/flow.js, src/flow-app.jsx, src/flow.css, src/flow.html, src/flow/{icons,model,store}.js, src/core/file-types.js, src/pen3d/dashboard.js (Nodes entries), src/engine/file-header.js (New Nodes file, Duplicate), src/engine/context.js + src/prompt.js (agent), src/engine/sidebar-toggles.js (right panel), ~/module.build/ai-store/flow.mjs, README.md 445-578, test/flow.mjs (+ minimap-own.mjs Nodes part)
Counts (from the table): YES 63 · PARTIAL 8 · NO 2 · N/A 2 · not verified 0 (total 75)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 1 | Nodes as a FILE type (every page a flow) | src/flow.js:37-58, src/core/file-types.js | N/A | Now a page kind "flow" usable in any file; a Nodes file = file whose first page is a Nodes page. decisions.md "## Nodes pages: nodes that make pictures on this Mac's ComfyUI" ("the fourth kind of page"); model/src/boards.ts:13 |
| 2 | Dashboard "+ New File" → "Nodes file" (project header, project row +, All Projects → Drafts) | src/pen3d/dashboard.js:80,122 | YES | routes/Dashboard.tsx:664,722 → api.createFile(kind "flow"); server teams.ts:177-185. (decisions' "Left for later: … from the dashboard" is outdated) |
| 3 | Logo/home menu "New Nodes file" | src/engine/file-header.js:126 | YES | routes/Workspace.tsx:807 (apps menu) |
| 4 | New file named "Untitled Nodes", first page "Nodes 1" | src/pen3d/dashboard.js:34; src/flow.js:54 | PARTIAL | First page "Nodes 1" YES (server teams.ts:180; e2e nodes.mjs:137); file is named plain "Untitled" (Dashboard.tsx:164, Workspace.tsx:524) |
| 5 | Dashboard card marked (ports+wire icon on purple) | src/dashboard.js:804; src/pen3d/dashboard.js:146 | YES | Dashboard.tsx:44,1146 (kind chip icon "flow"); styles.css:488 same purple. No e2e (by eye per decisions) |
| 6 | Duplicate file stays a Nodes file and shows the original's pictures (adopt on first open; run refuses a picture still kept with an unreachable original) | src/engine/file-header.js:111-113; src/flow-app.jsx:490-509,599; ai-store/flow.mjs:292-313 | YES | server api.ts:472-485 (copyFlowPictures, kind kept); FlowPage.tsx:481-500,580; server/flow.ts:264-283; e2e duplicate.mjs:147 |
| 7 | Pages "+" in a Nodes file makes "Nodes N" directly | src/flow.js:67-73,304-313 | N/A | Replaced by the page-kind menu: "+" → "Nodes page" makes `Nodes N` (Layers.tsx:216,422); same decision as #1 ("+" in Pages → Nodes page) |
| 8 | Nodes pages get their own icon in Pages | src/flow.js:95-97 | YES | Layers.tsx:13 (flow → "nodes"), :435,471 |
| 9 | Design tools step aside (Penpot toolbar, rulers, scrollbars, note/3D tools) | src/flow.js:83-85 | YES | Workspace.tsx:988 (FlowRail instead of Rail), :370 (rulers design-only), :782 (comments layer not on flow), :1080 (palettes not on flow) |
| 10 | Slides tab hidden in a Nodes file (back to Agent if open) | src/flow.js:92; src/engine/layout.js:35 | YES | Workspace.tsx:275-278,908 (Presentation tab hidden when the file has no design page) |
| 11 | Layers list hidden (page holds only data) | src/flow.js:93 | PARTIAL | Layers section stays, shows "An empty page" under Pages (Workspace.tsx:915-933 no `custom` for flow; Layers.tsx:769) |
| 12 | Right panel hidden by default in a Nodes file; its own remembered show/hide | src/flow.js:386-431; src/engine/sidebar-toggles.js:243,259 | PARTIAL | One shared `rightOpen`, open by default, not per kind/persisted (Workspace.tsx:114); Design tab shows a note (:1030-1037); Prototype/Code/Animate tabs show "will appear here" |
| 13 | Tool bar: Move, Hand \| Prompt, File \| Image, Edit \| Remove background, Upscale, with tips | src/flow.js:317-381 | YES | FlowPage.tsx:1017-1053 (FlowRail, Tip "Name: hint"); e2e nodes-view.mjs:105 |
| 14 | Move / Hand: with Hand a drag anywhere pans, nodes ignore the pointer | src/flow-app.jsx:1037-1041; src/flow.css:421-429 | YES | FlowPage.tsx:991-995; styles.css:1271-1273; e2e nodes-view.mjs:221 |
| 15 | V / H keys switch tool (rail follows) | src/flow-app.jsx:992-993; src/flow.js:251-254 | YES | FlowPage.tsx:951, Workspace.tsx:988; e2e nodes-view.mjs:230 |
| 16 | Node from the bar lands in the middle of what's seen, picked (others unpicked) | src/flow-app.jsx:692-729 | YES | FlowPage.tsx:666-701; e2e nodes.mjs:143 |
| 17 | Beside one picked node it comes wired (right: takes its output; left: feeds its free input) | src/flow-app.jsx:703-716 | YES | FlowPage.tsx:676-689; e2e nodes.mjs:147,197 |
| 18 | A new node never lands on another (moved below) | src/flow-app.jsx:717-721 | YES | FlowPage.tsx:690-692 |
| 19 | Prompt node: textarea "Describe the picture…" | src/flow-app.jsx:230-237 | YES | FlowPage.tsx:204-211 |
| 20 | File node (picture + "Paste a file link" + size note) | src/flow-app.jsx:239-300 | YES | FlowPage.tsx:213-271 |
| 21 | Image node: FLUX.2 Klein 4B, Size (7 presets ~1 MP), Seed | src/flow/model.js:29,46-54; src/flow-app.jsx:329-345; ai-store/flow.mjs:64-72 | YES | FlowPage.tsx:301-316; model/flow.ts:63-71; server/flow.ts:64-72; e2e nodes.mjs:242 (FLOW_RUN=1 only) |
| 22 | Edit node: picture + prompt, Seed; keeps the input's proportions at ~1 MP | src/flow/model.js:30-38; ai-store/flow.mjs:74-89 | YES | FlowPage.tsx:317; server/flow.ts:73-88 (no e2e: needs ComfyUI) |
| 23 | Remove background node (BiRefNet, alpha kept) | ai-store/flow.mjs:91-103 | YES | server/flow.ts:90-101; e2e nodes.mjs:245 (FLOW_RUN=1) |
| 24 | Upscale node: Scale 2× / 4× (4x-UltraSharp), alpha kept, refuses > 8192 px | src/flow-app.jsx:347-361; ai-store/flow.mjs:106-117,226-229 | YES | FlowPage.tsx:318-332; server/flow.ts:104-115,197-200 |
| 25 | Node card look: 458 card, head (icon, name, model, ⋯), picture on checkerboard, ports as rings, port names on hover | src/flow-app.jsx:127-228; src/flow.css | YES | FlowPage.tsx:116-202; styles.css:1230-1269 |
| 26 | Model name in the head (one model; no picker in old either) | src/flow-app.jsx:371 | YES | FlowPage.tsx:341 |
| 27 | Seed: digits only (≤15), empty = Random picked at run and kept; note "W × H · seed N" | src/flow-app.jsx:314-327,372,602 | YES | FlowPage.tsx:285-300,342,583 |
| 28 | ⋯ → Delete | src/flow-app.jsx:188 | YES | FlowPage.tsx:177; e2e nodes.mjs:222 |
| 29 | ⋯ → Open (new tab) / Download (picture.png) | src/flow-app.jsx:163-173,254,374 | PARTIAL | Same for editors (FlowPage.tsx:152-160,224,344), but the whole ⋯ is hidden for read-only viewers (`canEdit &&`, FlowPage.tsx:177), so they can't open/download |
| 30 | ⋯ → Clear the picture (not while running) | src/flow-app.jsx:254,374 | YES | FlowPage.tsx:224,344 |
| 31 | File: click the empty picture / ⋯ Choose a picture… → file dialog | src/flow-app.jsx:254,266-279 | YES | FlowPage.tsx:224,235,238-249; e2e nodes.mjs:181 |
| 32 | File: drop a picture onto the node | src/flow-app.jsx:197-216 | YES | FlowPage.tsx:186-196 |
| 33 | ⌘V a picture: into the picked File, else a new File in the middle | src/flow-app.jsx:746-758 | YES | FlowPage.tsx:715-727; e2e nodes-view.mjs:163 |
| 34 | Picture dropped on empty canvas → File node there | src/flow-app.jsx:733-745 | YES | FlowPage.tsx:702-714; e2e nodes.mjs:213 |
| 35 | "Paste a file link" (Enter or paste): fetched by the server, public addresses only, PNG/JPEG/GIF/WebP/AVIF ≤40 MB | src/flow-app.jsx:244-247,280-295; ai-store/flow.mjs:199-216 | YES | FlowPage.tsx:218-221,250-266; server/flow.ts:170-186; e2e nodes.mjs:187 (local link refused) |
| 36 | Upload: brought down to 3072 px, PNG, ≤40 MB / 8192 px, "Uploading…", error note | src/flow-app.jsx:79-101,296,511-525; ai-store/flow.mjs:180-193 | YES | FlowPage.tsx:58-79,227-228,267,502-514; server/flow.ts:153-166; e2e nodes.mjs:181-184 |
| 37 | File note "W × H" | src/flow-app.jsx:297 | YES | FlowPage.tsx:268 |
| 38 | Draw a wire output → input of the same kind (text/image), snap radius 28 | src/flow/model.js:92-102; src/flow-app.jsx:675-686,1044 | YES | model/flow.ts:152-159; FlowPage.tsx:646-656,998; e2e nodes.mjs:160 |
| 39 | One wire per input: a new one replaces it | src/flow-app.jsx:680-683 | YES | FlowPage.tsx:650-653; e2e nodes-view.mjs:135 |
| 40 | Loop / same node / mismatched kind refused | src/flow/model.js:92-102 | YES | model/flow.ts:152-159; e2e nodes.mjs:200 |
| 41 | Disconnect: pick a wire + Delete; a deleted node takes its wires | src/flow-app.jsx:474-485,673,1033 | YES | FlowPage.tsx:465-478,645,987; e2e nodes.mjs:166 |
| 42 | Run / Run again / Running… button | src/flow-app.jsx:377-379 | YES | FlowPage.tsx:347-349 (disabled for viewers) |
| 43 | Run runs the chain first: upstream nodes with no picture or a stale one (result key) in order | src/flow/model.js:137-177; src/flow-app.jsx:621-643 | YES | model/flow.ts:189-227; FlowPage.tsx:601-624; e2e nodes.mjs:245 (FLOW_RUN=1) |
| 44 | Missing-input messages (wire a prompt / no words yet / File: choose a picture first) | src/flow/model.js:160-166 | YES | model/flow.ts:210-216; FlowPage.tsx:604-607 |
| 45 | First failure stops the rest and says which node ("Stopped: X before it couldn't…") | src/flow-app.jsx:630-639 | YES | FlowPage.tsx:610-619 |
| 46 | Progress: Waiting for the nodes before it… / Sending to ComfyUI… / Queued · N ahead / Working · N s (ticking) | src/flow-app.jsx:302-309,657-662 | YES | FlowPage.tsx:273-280,629-633 (status words not passed through t(): English in the uk UI) |
| 47 | Job kept in the node: a reload or another tab keeps polling; a job already on its way for the same inputs is waited for, not resent | src/flow-app.jsx:529-589,645-650 | YES | FlowPage.tsx:517-570,626-628 (no e2e; old check "not carried over") |
| 48 | Server error 5× in a row lets the job go (Run on again); ComfyUI down / its error / unknown job shown | src/flow-app.jsx:558-565; ai-store/flow.mjs:250-286 | YES | FlowPage.tsx:542-550; server/flow.ts:216-252 (no e2e) |
| 49 | No cancel: ComfyUI's shared queue never interrupted/cleared | ai-store/flow.mjs:9-11 | YES | server/flow.ts:9-11 (same: no cancel in either) |
| 50 | Running / uploading need edit rights; viewers only see | ai-store/flow.mjs:173-178 | YES | server/flow.ts:156,193,268 (canEditFile); FlowPage.tsx:208,235,255,347,993-994 |
| 51 | One picture per node (last result), no gallery/history | src/flow/model.js:16-19 | YES | model/flow.ts:16-19 (same) |
| 52 | Drag on empty canvas = box select (Move) | src/flow-app.jsx:1037 | YES | FlowPage.tsx:991 |
| 53 | Drag nodes (one or the picked); place written on drop | src/flow-app.jsx:666-671 | YES | FlowPage.tsx:636-643; e2e nodes-view.mjs:119 |
| 54 | Delete / Backspace removes picked nodes and wires | src/flow-app.jsx:1033 | YES | FlowPage.tsx:987 (editors only); e2e nodes.mjs:166 |
| 55 | Esc: let go of the selection (or leave a field) | src/flow-app.jsx:1006-1009 | YES | FlowPage.tsx:960-963 |
| 56 | F: show the picked nodes (or all) | src/flow-app.jsx:888-899,989-991 | YES | FlowPage.tsx:781-791,948-950 |
| 57 | ⌘Z / ⌘Y undo-redo of flow edits (typing flushed first) | src/flow-app.jsx:985-988; src/flow.js:151-158 | YES | FlowPage.tsx:941-947 (own Y.UndoManager, ⇧⌘Z too; picture landings not undone, model/flow.ts:252-351); e2e nodes.mjs:170, nodes-view.mjs:135 |
| 58 | Wheel pans; pinch / Ctrl+wheel zooms; middle button / Space pans | src/flow-app.jsx:1034-1038 | YES | FlowPage.tsx:988-992 |
| 59 | + / − ×1.3 gliding; ⇧0 100 %, ⇧1 fit all, ⇧2 fit picked; 5–400 % | src/flow-app.jsx:772-802,994-1005 | YES | FlowPage.tsx:748-779,952-959; e2e nodes-view.mjs:170-205 |
| 60 | Z lense: Z+click in, Z+⌥+click out, Z+drag zooms to box; clicks don't pick | src/flow-app.jsx:804-886; src/flow.css:432-441 | YES | FlowPage.tsx:792-873; styles.css:1274-1276; e2e nodes-view.mjs:198 |
| 61 | Zoom pill − / + and the nodes' percentage | src/flow.js:170-243 | YES | Workspace.tsx:596-603,1068-1077; e2e nodes-view.mjs:170,181 |
| 62 | Zoom pill menu: Reset / Fit all / Zoom to selected act on the nodes | src/flow.js:195-221 | PARTIAL | New pill has no menu (label click → 100 % only, Workspace.tsx:1072); fit all / fit picked only via ⇧1 / ⇧2 |
| 63 | Keys pressed while the chrome has focus still go to the nodes | src/flow.js:279-300 | YES | FlowPage.tsx:936-966 (window-level listener, same document); Workspace.tsx:673 skips design keys on non-design pages |
| 64 | View (pan/zoom) kept per page across reloads; first open fits the nodes | src/flow-app.jsx:901-919,935-939 | PARTIAL | First-open fit YES (FlowPage.tsx:875-890); view kept only in memory (`views` Map, FlowPage.tsx:374,902) → lost on reload (board pages use localStorage, BoardPage.tsx:106-114) |
| 65 | Minimap of the nodes (click moves the view) | src/flow.js:230-235; src/flow-app.jsx:957-969 | YES | FlowPage.tsx:916-928; Workspace.tsx:385; e2e minimap.mjs:171-197 |
| 66 | React Flow attribution kept (MIT makers' request) | src/flow-app.jsx:1045 | NO | FlowPage.tsx:999 `proOptions={{ hideAttribution: true }}`; grep "attribution" in decisions.md: none |
| 67 | Theme (dark/light) and canvas colour follow the app | src/flow-app.jsx:40-42; src/flow.js:119-124 | YES | FlowPage.tsx:377,986; styles.css:1225-1227 |
| 68 | Flow stored per page: a key per node's inputs, per node's result, per wire; edits never clash | src/flow/store.js:22-81 | YES | model/flow.ts:243-340 (Y.Map "flows") |
| 69 | Typed words written 400 ms after the last key; flushed on blur / pagehide / hidden / leaving the page | src/flow-app.jsx:415-455 | YES | FlowPage.tsx:405-441; e2e nodes.mjs:151, nodes-view.mjs:239 |
| 70 | Collaborator / other tab / undo changes appear; a node being typed or dragged is kept | src/flow.js:135-148; src/flow-app.jsx:457-472 | YES | FlowPage.tsx:443-463 (Yjs observe, live instead of 1 s poll) |
| 71 | Nodes, wires and pictures kept after a reload | test/flow.mjs:539-557 | YES | e2e nodes.mjs:252 |
| 72 | Old module's Nodes files open (aiflow carrier "Nodes data", aichat/fileType) | src/flow/store.js:22; src/core/plugin-data.js:38 | NO | .penpot import skips plugin data (decisions "## Import `.penpot`": "Not done: … plugin data of the file"); rg aiflow/fileType/"Nodes data" in packages: 0 hits |
| 73 | Agent sees the flow with every message (fileType "flow", nodes, wires) | src/engine/context.js:27; src/flow.js:437-443 | PARTIAL | Only when the agent calls read_document (agent/tools.ts:615 → model/flow.ts:230-241); nothing in each message's context |
| 74 | Agent rules in a Nodes file: can't edit flows, never create layers there (hidden under the editor) | src/prompt.js:68-71 | PARTIAL | flowText says "the agent cannot edit it yet" (model/flow.ts:240); system.ts has no Nodes-page line; apply_operations has no Nodes-page guard (tools.ts:639; guards only board/sitemap/make/scene3d, :691-707) |
| 75 | Pictures served to whoever can open the file, long immutable cache | ai-store/flow.mjs:315-333 | YES | server/flow.ts:254-261 |

Not in the old module (so no rows): an add-node search menu, groups, node copy/paste, a results gallery, sending a result to a design file, a cancel button, a model picker, the agent editing flows.

---

## Pen 3D
Scope: src/pen3d.js, src/pen3d-app.js, src/pen3d.html, src/pen3d/{api,dashboard,editor,layer-api,layer-ui,layers,model,store,viewer}.js; the 3D bits of src/ui.js, src/prompt.js, src/engine/{context,file-header,mode-switch,sidebar-toggles}.js; README.md 273-444; test/pen3d*.mjs. (Import/export: the old module had no glTF/GLB/OBJ path — `grep -i "gltf|glb"` over src/pen3d* finds nothing — so there is no row for it; a 3D layer exports as any layer.)
Counts (from the table): YES 81 · PARTIAL 14 · NO 3 · N/A 4 · not verified 0 (total 102)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 1 | 3D is a file type of its own (a mark in the file; plain Penpot shows an ordinary file) | src/pen3d.js:36,64 | N/A | decisions.md "## 3D scene pages: the old Pen 3D as a kind of page": "the fifth kind of page"; a "3d" file is one whose first page is a scene (packages/server/src/teams.ts:180) |
| 2 | Dashboard project page "+ New File" asks Design / 3D / Nodes file | src/pen3d/dashboard.js:58-84 | YES | packages/app/src/routes/Dashboard.tsx:659-666 (New file ▾ menu); e2e pen3d.mjs "New 3D file on the dashboard" |
| 3 | All Projects: a project row's "+" asks the kind, makes the 3D file in that project | src/pen3d/dashboard.js:49-55,70-81 | YES | Dashboard.tsx:723 (row menu → newFile(p,"3d")); e2e pen3d-more.mjs "a project row…" |
| 4 | All Projects: our "New file" beside "New project" (into Drafts) | src/pen3d/dashboard.js:103-126 | YES | Dashboard.tsx:161-166,655-666 (into the section's project, else Drafts) |
| 5 | A new 3D file opens on its first scene, named "Scene 1" | src/pen3d.js:64-71 | YES | packages/server/src/teams.ts:180 (page "Scene 1", pageType scene3d) |
| 6 | Workspace file menu: "New 3D file" | src/engine/file-header.js:125 | YES | routes/Workspace.tsx:806 |
| 7 | Duplicate file keeps a 3D file a 3D file | src/engine/file-header.js:107-114 | YES | packages/server/src/teams.ts:221 (`kind: row.file.kind`) |
| 8 | 3D file's card marked with a cube badge | src/pen3d/dashboard.js:138-157 | YES | Dashboard.tsx:44 (KIND "3d": k-d3, box),1146; e2e pen3d-more.mjs "its card is marked 3D" |
| 9 | Card picture = first scene, retaken ~2.5 s after each change of it and once per opening | src/pen3d.js:184-202 | PARTIAL | ScenePage.tsx:147-151 + Workspace.tsx:576-583,767: taken once per opening (thumbnailDone); later edits in the session don't update the card |
| 10 | "+" in Pages of a 3D file makes "Scene N" at once (no kind menu) | src/pen3d.js:82-88,228-237 | N/A | decisions.md "## Pen 3D: the old module's checks carried over": "Gone by design: … "+" in Pages asking the kind (a file holds every kind of page)"; Layers.tsx:216,423 "3D scene page" → "Scene N" |
| 11 | Scene pages have a cube icon in Pages | src/pen3d.js:105-108 | YES | packages/app/src/workspace/Layers.tsx:13 (scene3d: "box") |
| 12 | 3D file names: Layers tab label "Objects", Pages head "Scenes", Penpot's layer search hidden | src/pen3d/editor.js:94-100; src/board.js:783 | N/A | decisions.md "## Pen 3D: the old module's checks carried over": "Gone by design: … Layers renamed Objects only in the tree's head"; Workspace.tsx:930 |
| 13 | Pen 3D can be turned off (Modules window); a 3D file then opens as Penpot's with a toast saying why | src/pen3d.js:23-26,263-270 | NO | grep "Modules" / "moduleOn" in packages/app/src: none |
| 14 | Viewport fills the window under the panels; the scene centred in the free part | src/pen3d.js:119-142; src/pen3d-app.js:760-783 | YES | ScenePage.tsx:146 (setInsets); scene3dView.ts:812 centre(); e2e pen3d.mjs |
| 15 | Design tools step aside in a 3D file: tool bar, zoom, scrollbars, minimap, rulers, Note/3D tools, Animate | src/pen3d.js:98-102; src/engine/right-tabs.js:175 | PARTIAL | SceneRail replaces the rail (Workspace.tsx:976), no zoom pill (:1067) or palettes (:1080); but Prototype/Animate/Code tabs still offered, empty "… will appear here" (:1052) |
| 16 | Right panel keeps a shown/hidden choice of its own in 3D files (persisted) | src/pen3d.js:30,242-291; src/engine/sidebar-toggles.js:243,260 | NO | Workspace.tsx:114 one `rightOpen` for every page kind, not persisted (grep localStorage there: only palette) |
| 17 | No Slides tab in a 3D (or Nodes) file | src/pen3d.js:103-104 | YES | Workspace.tsx:274-277,908 (Presentation only with a design page); e2e pen3d-more.mjs "a 3D file has no Presentation tab" |
| 18 | Edit / Preview switch: Preview = UI hidden and the viewport's grid, gizmo, bulbs, size frame hidden; `\` and Esc | src/engine/mode-switch.js:1-46; src/pen3d.js:133-141; src/pen3d-app.js:472-478 | PARTIAL | `\` hides the UI (Workspace.tsx:656-670,868) but SceneView.setPreview (scene3dView.ts:848) is never called on a scene page; no switch. decisions Pen 3D checks: "Not yet: the Preview mode" |
| 19 | Floor grid (1-unit lines, stronger every 5), dark lines in the light theme | src/pen3d-app.js:101-118 | PARTIAL | scene3dView.ts:271-280: always white lines; light-theme ink not ported (decisions 3D pages: "a light theme for the grid" left for later) |
| 20 | Floor grid on/off, remembered | src/pen3d/editor.js:789-821; src/pen3d-app.js:110-117 | YES | SceneProperties.tsx:305-309 (Design tab › Viewport › Floor grid); scene3dView.ts:110,854 (localStorage) |
| 21 | Camera orbits, pans, zooms with a glide | src/pen3d-app.js:207-213 | YES | scene3dView.ts:300-302; e2e pen3d.mjs |
| 22 | Studio reflections (RoomEnvironment) | src/pen3d-app.js:122-125 | YES | scene3dView.ts:282-285 |
| 23 | Default sky + sun when the scene has no light of its own | src/pen3d-app.js:127-137 | YES | scene3dView.ts:287-294,450; e2e pen3d.mjs "Sun… the default light away" |
| 24 | Crisp shadows: 4096/2048 maps fitted round the scene | src/pen3d-app.js:144-205 | YES | scene3dView.ts:199-206,503 (no e2e: decisions "Not yet: … GPU checks") |
| 25 | Soft contact shadow on the floor | src/pen3d-app.js:498-640 | YES | scene3dView.ts:535-640; e2e pen3d.mjs "a contact shadow under the shapes" |
| 26 | Still picture: 16 jittered samples averaged once the camera rests | src/pen3d-app.js:676-760 | YES | scene3dView.ts:114,743-803 (no e2e) |
| 27 | Motion (spin, float) plays in the viewport; a picked object stands still | src/pen3d-app.js:408-417,883-893 | YES | scene3dView.ts:453,691-699,891 |
| 28 | Lights shown as wire bulbs (editor only, not in pictures) | src/pen3d-app.js:303-309,822-828 | YES | scene3dView.ts:383-394,723 |
| 29 | Picture size frame: a frame in the middle, the rest dimmed, "W × H" over it | src/pen3d-app.js:760-796 | YES | ScenePage.tsx:253-258; styles.css:1290-1291; e2e pen3d.mjs "Size 1920 × 1080 makes the frame" |
| 30 | Scene background defaults to the page's colour (theme) | src/pen3d-app.js:85-87; src/pen3d.js:126 | YES | scene3dView.ts:269; SceneProperties.tsx:244 |
| 31 | Rail: Move / Rotate / Scale (W E R), pressed state | src/pen3d/editor.js:294-298,335-338 | YES | ScenePage.tsx:42-46,295-303; e2e pen3d.mjs "E turns the gizmo…" |
| 32 | Rail: Box, Sphere, Cylinder, Torus, Plane — added on the floor under the camera's focus, unique name, picked | src/pen3d/editor.js:182-202,322-326 | YES | ScenePage.tsx:154-170,305; e2e pen3d.mjs "Box from the rail…" |
| 33 | "More shapes" flyout: Cone, Capsule, Torus knot, 4 polyhedra | src/pen3d/editor.js:299,327 | YES | ScenePage.tsx:40,306 |
| 34 | "Lights" flyout: Sun, Point, Spot, Sky, Ambient | src/pen3d/editor.js:300,329 | YES | ScenePage.tsx:41,308; e2e pen3d.mjs |
| 35 | Group button | src/pen3d/editor.js:330 | YES | ScenePage.tsx:309 |
| 36 | "Scene settings" opens a window by the bar (toggle, pressed, one window at a time) | src/pen3d/editor.js:291-293,782-862 | N/A | decisions Pen 3D checks: "Gone by design: the settings window by the rail (the Design tab has them)"; button drops the pick (Workspace.tsx:982-984) |
| 37 | Rail tooltips with their keys | src/pen3d/editor.js:274 | YES | ScenePage.tsx:271,297 (Tip keys) |
| 38 | Click picks (not after a drag); click on nothing drops; a shadow-only floor isn't picked | src/pen3d-app.js:921-943 | YES | scene3dView.ts:926-944; e2e pen3d.mjs, pen3d-more.mjs |
| 39 | Blue selection box round the pick | src/pen3d-app.js:846-850 | YES | scene3dView.ts:109,306,883 |
| 40 | Gizmo moves/turns/scales; written once when the mouse lets go (one undo) | src/pen3d-app.js:852-876 | YES | scene3dView.ts:319,871 |
| 41 | Lights only move; ambient/sky lights have no gizmo | src/pen3d-app.js:878-904,912-916 | YES | scene3dView.ts:117,883-905,918-920 |
| 42 | F frames the pick (or the whole scene) | src/pen3d-app.js:945-959,975 | YES | ScenePage.tsx:241; scene3dView.ts:946-957 |
| 43 | Esc drops the pick | src/pen3d-app.js:979 | YES | ScenePage.tsx:242 |
| 44 | Delete / Backspace removes the pick (a group with its contents) | src/pen3d-app.js:980; src/pen3d/editor.js:225 | YES | ScenePage.tsx:243; packages/model/src/scene3d.ts:515-521; e2e pen3d.mjs |
| 45 | ⌘/Ctrl+D copy beside (+0.6), "… copy", group with contents, picked | src/pen3d-app.js:974; src/pen3d/editor.js:205-223 | YES | ScenePage.tsx:236; model/src/scene3d.ts:530-546; e2e pen3d.mjs |
| 46 | Ctrl+Z / Ctrl+Y (and ⇧) in the viewport = the file's undo/redo | src/pen3d-app.js:972-973; src/pen3d/editor.js:234-241 | PARTIAL | ScenePage.tsx:235 ⌘Z/⇧⌘Z; menu Undo/Redo Workspace.tsx:852-853; ⌘Y (shown as Redo's key) not handled on a scene page |
| 47 | Keys pressed anywhere go to the editor; fields keep their typing | src/pen3d/editor.js:912-926 | YES | ScenePage.tsx:230-249 |
| 48 | Objects tree in the Layers slot: newest first, groups fold, type icons, empty note | src/pen3d/editor.js:365-466 | YES | ScenePage.tsx:325-341; Workspace.tsx:929-930 |
| 49 | Tree row click picks; picked row highlighted | src/pen3d/editor.js:405-413 | YES | ScenePage.tsx:345-350 |
| 50 | Double-click renames (Enter/blur keep, Esc cancels) | src/pen3d/editor.js:387-418 | YES | ScenePage.tsx:351,369-382; e2e pen3d.mjs "double-click renames…" |
| 51 | Eye hides/shows; a hidden object is dimmed, not drawn | src/pen3d/editor.js:385,407 | YES | ScenePage.tsx:348,386-396; e2e pen3d.mjs |
| 52 | Properties head: type icon, name, kind | src/pen3d/editor.js:643-646 | YES | SceneProperties.tsx:119-125 |
| 53 | Position X Y Z (not for ambient/sky lights) | src/pen3d/editor.js:648-650 | YES | SceneProperties.tsx:126-130; e2e pen3d.mjs "Position X typed…" |
| 54 | Rotation and Scale X Y Z | src/pen3d/editor.js:651-654 | YES | SceneProperties.tsx:131-140 |
| 55 | Number fields: Enter/blur set, ↑↓ step, ⇧ ten steps, Esc reverts | src/pen3d/editor.js:504-546 | YES | Properties.tsx:173-178 (Field) used by SceneProperties.tsx:44 |
| 56 | Shape fields per type (box W H D + corner radius, cylinder top/bottom/height, knot P Q, plane W D, polyhedra radius + detail…) | src/pen3d/editor.js:655-668 | YES | SceneProperties.tsx:53-112,143; e2e pen3d.mjs "Size W" |
| 57 | Material: colour, Metal, Roughness, Opacity, Glass, Clearcoat %, Glow + colour, Faceted, Shadow only, Casts a shadow | src/pen3d/editor.js:669-680 | YES | SceneProperties.tsx:144-169; e2e pen3d.mjs "Metal %", pen3d-more.mjs colour row |
| 58 | Light: colour, Intensity, Ground colour, Angle °, Softness, Points at, Casts shadows | src/pen3d/editor.js:682-689 | YES | SceneProperties.tsx:172-205 |
| 59 | Motion: Spin °/s, Float, Speed | src/pen3d/editor.js:690-698 | YES | SceneProperties.tsx:207-215 |
| 60 | Scene Size: Free, 5 presets, custom; W/H fields | src/pen3d/editor.js:709-721 | YES | SceneProperties.tsx:231-241; e2e pen3d-more.mjs "a width typed…", "Free" |
| 61 | Background colour + "The page's colour" | src/pen3d/editor.js:722-724 | YES | SceneProperties.tsx:242-249 |
| 62 | Lighting: Studio / Lights only, Reflections, Exposure, Shadows | src/pen3d/editor.js:725-728 | YES | SceneProperties.tsx:250-267; e2e pen3d.mjs "Lights only" |
| 63 | Fog on/off, colour, Starts at / Ends at | src/pen3d/editor.js:729-732 | YES | SceneProperties.tsx:268-283; e2e pen3d.mjs "Fog" |
| 64 | Camera: Field of view, "Use this view" | src/pen3d/editor.js:733-746 | YES | SceneProperties.tsx:284-304; e2e pen3d.mjs "Use this view" |
| 65 | Scene kept in the file per object (collaborators' edits don't clash; bad data dropped; parent loops repaired) | src/pen3d/store.js:1-81; src/pen3d/model.js:145-225 | YES | model/src/scene3d.ts:258,425-473 (Y map per page, obj:<id>) |
| 66 | A collaborator's edit or undo reaches the viewport (old: within 1 s) | src/pen3d.js:144-179 | YES | ScenePage.tsx:130-136 (scenes.observe, live) |
| 67 | Several writes = one undo step (agent's many adds, a group's removal) | src/pen3d/store.js:79-81; src/pen3d/api.js:52,81 | YES | model/src/scene3d.ts:473-485; e2e pen3d-more.mjs "five agent objects as one ⌘Z" |
| 68 | Agent `scene3d`: add one/many, update (merge), remove (+children), clear, list, get, scene, camera, selection, select; clear errors (type change, unknown type, parent not a group, inside itself) | src/pen3d/api.js:35-127 | YES | workspace/sceneOps.ts:23-74; agent/tools.ts:334-340,706; e2e pen3d.mjs, pen3d-more.mjs |
| 69 | `scene3d` in a design file says what to use (3D file / layers3d) | src/pen3d/api.js:25-31 | YES | agent/tools.ts:707; e2e pen3d-more.mjs |
| 70 | Agent's look at the scene: from the viewport without grid (size frame ≤1280 px) | src/pen3d.js:302-307; src/pen3d-app.js:1224-1250 | YES | agent/tools.ts:1235-1239; scene3dView.ts:1053-1077; e2e pen3d.mjs "looks with render_png" |
| 71 | Each message carries fileType 3d, the scene in brief and the designer's pick | src/engine/context.js:26; src/pen3d.js:309 | PARTIAL | AgentTab.tsx:393 sends no scene block; the agent gets it on demand (read_document tools.ts:616; scene3d list/selection) |
| 72 | Prompt section for 3D files: units, fields, glass/contrast, a good website scene, what isn't there yet | src/prompt.js:73-80 | PARTIAL | sceneOps.ts:21 + agent/system.ts:13,39: units, fields, floor+sun rule only; no composition/material/contrast guidance, no "not there yet" (3D text, models) |
| 73 | Chat in a 3D file: "Ask me to build a 3D scene", 3D suggestions, 3D placeholder | src/ui.js:2221-2260 | YES | agent/AgentTab.tsx:77,645-647,722; e2e pen3d-more.mjs |
| 74 | "3D" tool in the design tool bar (after Note) opens the scene picker | src/pen3d/layer-ui.js:116-139 | YES | workspace/tools.ts:24; Workspace.tsx:768-777,1105; e2e pen3d-layers.mjs |
| 75 | Picker: team's 3D files newest first, project · "ago"; scenes as pictures from their camera; "Empty" and size badges | src/pen3d/layer-ui.js:235-285 | YES | ScenePicker.tsx:24-43,66-104 (pictures always 3:2, layers3d.ts:166) |
| 76 | Picker search over files and scenes | src/pen3d/layer-ui.js:236-240 | YES | ScenePicker.tsx:44-45,59-62; e2e pen3d-layers-more.mjs "the picker" |
| 77 | Picker keys/closing: Enter places the first match; Esc; click outside; the tool again | src/pen3d/layer-ui.js:288-292,370-398 | PARTIAL | ScenePicker.tsx:55,61: close button and Esc (only in the search field); no Enter-to-place, no close on outside click |
| 78 | Picker notes: loading, no 3D files, a file that can't be read says why | src/pen3d/layer-ui.js:237-257 | PARTIAL | ScenePicker.tsx:64-65,105; an unreadable file shows "No scenes in this file" (readSource catch, :34) |
| 79 | Click a scene: in the picked board's middle, else the view's; scene's own size (≤ board) else 3:2 ≤720 | src/pen3d/layer-ui.js:453-480 | YES | Canvas.tsx:2531-2550; layers3d.ts:194; e2e pen3d-layers.mjs |
| 80 | Drag a scene to the canvas: centred on the drop, in the board there | src/pen3d/layer-ui.js:299-347 | YES | ScenePicker.tsx:90-94; Canvas.tsx:2717-2722; e2e pen3d-layers.mjs |
| 81 | Placed layer named "File · Scene" (file name when it has one scene) | src/pen3d/layers.js:331 | PARTIAL | Canvas.tsx:2545 `uniqueName(scene.name)`: the scene's name only |
| 82 | Placing is one undo step; the layer is selected | src/pen3d/layers.js:328-341 | YES | layers3d.ts:252-275 (editor.create); Canvas.tsx:2546 |
| 83 | Picker "New 3D file": in this file's project, opened in a new tab | src/pen3d/layer-ui.js:365-368,483-495 | YES | ScenePicker.tsx:46-50,110-115 |
| 84 | 3D layer = rectangle whose fill is the scene's picture (2×, ≤4096 / 8 Mpx); masks, exports, prototypes work | src/pen3d/layers.js:39-40,226-239 | YES | layers3d.ts:40-41,150-153,252-275 |
| 85 | See-through by default only for objects alone (no background, fog, visible floor) | src/pen3d/layers.js:165-169 | YES | layers3d.ts:190; e2e pen3d-layers-more.mjs |
| 86 | Glass on a see-through picture: glass shows what's under the layer, the rest stays clear | src/pen3d-app.js:1010-1112; src/pen3d/layers.js:173-181 | PARTIAL | scene3dView.ts:1016-1018: a see-through scene with glass is taken whole on that colour — no clear corners |
| 87 | Picture retaken on resize (not on a size undo), on a look change, when the scene changes in its file (another tab) | src/pen3d/layers.js:350-520 | YES | layers3d.ts:277-342 (hash, live source); e2e pen3d-layers.mjs "a change… in another tab" |
| 88 | A reload doesn't retake pictures for nothing | src/pen3d/layers.js:108-113 | YES | layers3d.ts:288-289; e2e pen3d-layers.mjs "after a reload…" |
| 89 | Layers shows a cube for a 3D layer | src/pen3d/layers.js:530 | YES | Layers.tsx:39 |
| 90 | A copy (⌘D, paste) of a 3D layer is a 3D layer | src/pen3d/layers.js:380-384 | YES | e2e pen3d-layers-more.mjs "⌘D on a 3D layer…" |
| 91 | Design tab "3D scene": file · scene, Take again, Transparent background, Edit view, Scene's view (off without own view) | src/pen3d/layer-ui.js:499-531 | YES | Properties.tsx:1113-1145; e2e pen3d-layers.mjs |
| 92 | "Open the 3D file" opens it on that scene, new tab | src/pen3d/layer-ui.js:525 | PARTIAL | Properties.tsx:1125 opens `/file/<id>` without the scene page |
| 93 | Section status: "Taking the picture…" and the last error | src/pen3d/layer-ui.js:556-559 | NO | Properties.tsx:1113-1145 only SourceMissing; grep "Taking the picture" in packages/app/src: none |
| 94 | "Source missing: …" when its file is gone/not shared or the scene gone; picture kept | src/pen3d/layers.js:253-262 | YES | layers3d.ts:215-231,286; Properties.tsx:1939-1950; e2e pen3d-layers-more.mjs |
| 95 | Edit view (or double-click): live scene over the layer to orbit/pan/zoom; Done/Esc/Enter/click outside keep the view and retake; unmoved = no retake | src/pen3d/layer-ui.js:583-735 | YES | SceneViewEdit.tsx:18-83; Canvas.tsx:2117; e2e pen3d-layers.mjs, pen3d-layers-more.mjs |
| 96 | Edit view bar: "Scene's view" inside the live view; turned layer followed; see-through shown on its board's colour | src/pen3d/layer-ui.js:607,638,647-651 | PARTIAL | SceneViewEdit.tsx:72-80: hint + Done only, no rotation, alpha instead of the board colour (decisions 3D layers: left for later) |
| 97 | Agent `layers3d`: files, add, list, get, set, refresh | src/pen3d/layer-api.js:58-120 | YES | layers3d.ts:346-416; agent/tools.ts:354-355,1176; e2e pen3d-layers.mjs |
| 98 | A selected 3D layer goes to the agent with the message | src/pen3d/layer-api.js:123-126; src/engine/context.js:20 | YES | layers3d.ts:418-424; AgentTab.tsx:393; e2e pen3d-layers-more.mjs |
| 99 | No 3D tool / 3D layers inside a 3D file | src/pen3d.js:102; src/pen3d/layers.js:314 | YES | Workspace.tsx:768 (design pages only); agent/tools.ts:1177 |
| 100 | View mode: a 3D layer plays live — motion, camera 7°/4° after the pointer | src/pen3d/viewer.js:1-140; src/pen3d-app.js:436-451 | YES | Live3dLayers.tsx:131-160; scene3dView.ts:668-690; Present.tsx:672; e2e pen3d-view.mjs |
| 101 | Live layer keeps the stacking (what's above stays above), lets the pointer through, picture hidden once drawn | src/pen3d/viewer.js:78-130 | YES | Live3dLayers.tsx:1-11,160-172; e2e pen3d-view.mjs |
| 102 | Live for every 3D layer: turned ones and see-through ones over any content | src/pen3d/viewer.js:84-100 | PARTIAL | Live3dLayers.tsx:34,47-60: a turned layer, or a see-through one over anything but a flat colour, stays a still picture |

## Slides
Scope: src/slides.js, src/slides.html, src/slides.css, src/engine/slides.js, the Slides tab in src/engine/left-tabs.js; README.md 579-590; test/slides*.mjs.
Counts (from the table): YES 17 · PARTIAL 3 · NO 0 · N/A 3 · not verified 0 (total 23)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 1 | Slides tab in the left panel, after Layers | src/engine/left-tabs.js:15-18 | YES | routes/Workspace.tsx:68 ("Presentation" tab), :944-945 |
| 2 | Slides = the page's top-level boards in reading order (rows top→bottom, then left→right), notes left out | src/engine/slides.js:23-26 | YES | workspace/SlidesTab.tsx:29-43 (also leaves out hidden / hide-in-viewer boards); e2e slides.mjs, slides-more.mjs |
| 3 | Count "N slides" | src/slides.js:119 | YES | SlidesTab.tsx:212; e2e slides.mjs "…and says 3 slides" |
| 4 | Card: number, 16:9 picture, name, W×H | src/slides.js:128-130; src/slides.css:111 | YES | SlidesTab.tsx:229-252; styles.css:1516 |
| 5 | The selected board's slide is highlighted | src/slides.js:127 | YES | SlidesTab.tsx:229; styles.css:1515 |
| 6 | Click a slide: its board selected and brought into view | src/slides.js:139; src/engine/slides.js:233-239 | YES | SlidesTab.tsx:229; e2e slides.mjs "a slide clicked selects its board…" |
| 7 | ▶ on a slide: present from it | src/slides.js:140-143 | YES | SlidesTab.tsx:187,234-245; e2e slides.mjs "▶ on Tall presents from it" |
| 8 | ▶ Present from the first; off with no slides | src/slides.html:20; src/slides.js:122,274 | YES | SlidesTab.tsx:270-276; e2e slides.mjs "Present starts at 1 / 4" |
| 9 | + Add slide: after the last one (to its right, its size; else 1920×1080 in view), white, "Slide N", selected and shown | src/engine/slides.js:240-254 | PARTIAL | SlidesTab.tsx:188-199: always 1920×1080, put below the lowest board, not beside the last at its size |
| 10 | Empty state: "No slides yet", how slides work, "+ Add first slide" | src/slides.html:28-32 | YES | SlidesTab.tsx:257-268 |
| 11 | Refresh previews: all drawn again, old pictures kept meanwhile | src/slides.js:152,201-216,275 | YES | SlidesTab.tsx:201-207,214-218; e2e slides.mjs "Refresh draws them again…" |
| 12 | Only new/changed boards redrawn (fingerprint), 3 at a time, on-screen first | src/slides.js:149-188; src/engine/slides.js:87-157 | YES | SlidesTab.tsx:46-60,130-167; e2e slides-more.mjs "an edit… draws just that one" |
| 13 | Pictures kept in the browser per file/board (400), shown at once after a reload | src/slides.js:43-85 | YES | SlidesTab.tsx:62-101; e2e slides.mjs "after a reload…" |
| 14 | Shimmer for a picture not drawn yet (skeleton before the first list) | src/slides.js:117-118; src/slides.css:118 | YES | SlidesTab.tsx:233 (the list is synchronous: no skeleton needed) |
| 15 | Quick first pictures from Penpot's own thumbnails | src/engine/slides.js:205-219; src/slides.js:243-265 | N/A | decisions.md "## Slides: the old module's checks carried over": "`slides-quick` timed Penpot's thumbnails … (ours draws with the engine in the browser…)" |
| 16 | Nothing drawn while the tab is closed; reopening draws only what changed | src/slides.js:31-41; src/engine/slides.js:169-191 | YES | SlidesTab mounted only while open (Workspace.tsx:944); e2e slides-more.mjs "tab closed…", "tab opened again…" |
| 17 | The show is full screen on black, cursor hidden, no chrome; leaving full screen ends it | src/engine/slides.js:259-358 | N/A | decisions.md "## Slides: the old module's checks carried over": "Not carried over: full screen (… ours is the viewer's own page, as Penpot's View mode)"; ⇧F / button (Present.tsx:479,909) |
| 18 | Next: → ↓ Space PageDown Enter; back: ← ↑ PageUp Backspace | src/engine/slides.js:312-320 | PARTIAL | Present.tsx:513-514: all but Backspace (⇧Enter / ⇧Space go back instead) |
| 19 | Esc ends the show (back to the file) | src/engine/slides.js:315 | YES | Present.tsx:516-519; e2e slides.mjs "Esc comes back to the file" |
| 20 | Keys in the show don't reach the editor | src/engine/slides.js:312-324 | YES | e2e slides-more.mjs "keys in the show stay with the show" |
| 21 | Click: left third goes back, elsewhere on | src/engine/slides.js:346 | PARTIAL | Present.tsx:575-586: any click goes on (and none on a page with a prototype); no click back |
| 22 | Counter "i / n" | src/engine/slides.js:296,305 | YES | Present.tsx:824 ("i / n · name"); e2e slides.mjs |
| 23 | "Loading…" / "This slide couldn't be rendered." while a slide is exported | src/engine/slides.js:292-307 | N/A | replaced: the viewer shows the live canvas, no export step (Present.tsx:13-14 "The board on screen is the live canvas") |

---

## Dashboard library pages: Fonts, Icon Library, Ref Library
Scope: src/fonts-page.js, src/icons-page.js, src/refs-page.js, src/sources.js; ~/module.build/ai-store/library.mjs, ai-store/opensets.mjs; README "Pieces" (fonts-page, refs/icons/sources) and the "Sources pages" lines (1204-1218); old tests fonts-page.mjs, icons-page.mjs, icon-sets.mjs, refs-page.mjs. Not covered: how the sidebar opens these pages (another part).
Counts (from the table): YES 97 · PARTIAL 19 · NO 3 · N/A 2 · not verified 0 (total 121)
(Fonts page: YES 18 · PARTIAL 5 · total 23. Icon Library: YES 36 · PARTIAL 6 · total 42. Ref Library: YES 35 · PARTIAL 3 · total 38. Shared frame: YES 8 · PARTIAL 5 · NO 3 · N/A 2 · total 18.)

New-app paths are relative to NEXT (`packages/app/src/routes/…` written as `routes/…`). The three pages are mounted at `routes/Dashboard.tsx:760-765` and use the dashboard sidebar's search field (`query` prop), not a field of their own.

### Fonts page

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| F1 | One card per font: families sharing a first word (two words if the first is ≤3 letters) grouped, named by their common words | src/fonts-page.js:182-213 | YES | routes/FontsPage.tsx:80-106; e2e fonts.mjs "Inter added beside Inter Tight: one font" |
| F2 | Card specimen drawn in the font (2 letters of the first two words, else "Aa"); shimmer until the face loads; a broken file shows the fallback | src/fonts-page.js:313-316,375,164-179,104-106 | YES | routes/FontsPage.tsx:169-172,364-368,43-63; styles.css:1561 (shimmer) |
| F3 | Card meta "N styles · category · Added d Mon yyyy" | src/fonts-page.js:374 | YES | routes/FontsPage.tsx:361 |
| F4 | Grid order: newest first, then by name | src/fonts-page.js:212 | YES | routes/FontsPage.tsx:105 |
| F5 | Category filter chips All / Sans Serif / Serif / Display / Monospace | src/fonts-page.js:29-35,348,453-457 | YES | routes/FontsPage.tsx:23-29,333-337; fonts.mjs "the Monospace chip" |
| F6 | Category measured from the loaded regular face (mono / display / serif / sans), remembered per font in localStorage; none if the face fails | src/fonts-page.js:225-268 | YES | routes/FontsPage.tsx:122-164 |
| F7 | Search fonts by name | src/fonts-page.js:349-354,421 | YES | dashboard sidebar search → routes/FontsPage.tsx:259-260 (also matches family names); fonts.mjs "the sidebar's search" |
| F8 | Count "N fonts" / "N fonts found" when filtered | src/fonts-page.js:364-367 | YES | routes/FontsPage.tsx:341 |
| F9 | "Add font" picks TTF/OTF/WOFF/WOFF2; files upload at once (no Upload all), files picked mid-batch uploaded too | src/fonts-page.js:340,462,277-298 | PARTIAL | routes/FontsPage.tsx:222-244,262-267: WOFF2 refused (routes/fontFile.ts:114 "WOFF2 can't be read here"); button disabled while a batch uploads |
| F10 | Upload progress in the bar ("Uploading N files…", spinner) | src/fonts-page.js:90-92,300,364-366 | YES | routes/FontsPage.tsx:313,339 ("Uploading x / y…") |
| F11 | Empty state with formats; nothing flashes before the fonts are known | src/fonts-page.js:65-68,370 | YES | routes/FontsPage.tsx:346-355 (nothing drawn while `families` is null, :206) |
| F12 | "No fonts match" when filters hide all | src/fonts-page.js:370 | YES | routes/FontsPage.tsx:356 |
| F13 | A card opens the font's page at its own URL (`?font=<key>`): browser Back and reload work; scrolls to top | src/fonts-page.js:135-138,440-446,489 | PARTIAL | opened by state only (routes/FontsPage.tsx:183,363): no URL, Back leaves the section, reload loses the page; no scroll reset |
| F14 | Crumb "‹ Fonts / <name>" back to the grid | src/fonts-page.js:321-333 | YES | routes/FontsPage.tsx:302-311 (fonts-back) |
| F15 | "Add styles" on a font's page | src/fonts-page.js:340 | YES | routes/FontsPage.tsx:316 |
| F16 | Hero: name large in its face + alphabet/digits line | src/fonts-page.js:392 | YES | routes/FontsPage.tsx:390-398 |
| F17 | About line "N styles · N families · category · Added …" | src/fonts-page.js:382 | PARTIAL | routes/FontsPage.tsx:387 omits "N families" |
| F18 | Style rows: derived name ("Narrow Bold"), meta weight · Italic · family (when several), pangram in its face | src/fonts-page.js:217-223,383-391 | PARTIAL | routes/FontsPage.tsx:408-418: name + sample same; meta shows the file name, not the family |
| F19 | Download a style's file | src/fonts-page.js:386,389 | YES | routes/FontsPage.tsx:420-424; fonts.mjs "download link" |
| F20 | Delete a style: two clicks within 3 s ("Click again to delete") | src/fonts-page.js:463-486 | YES | routes/FontsPage.tsx:246-256,425-429; fonts.mjs |
| F21 | Delete font: all its families, two clicks, back to grid | src/fonts-page.js:463-486 | YES | routes/FontsPage.tsx:322-327,402-404; fonts.mjs "Delete font (twice)" |
| F22 | Uploaded fonts usable in texts as team fonts | Penpot team fonts behind src/fonts-page.js:6-9 | YES | ui/FontPicker.tsx:75 ("team font"); server fonts/team.ts; fonts.mjs picker checks |
| F23 | Who may upload/delete fonts (Penpot's edit rights: viewers can't) | src/fonts-page.js:146,481-482 (Penpot RPCs) | PARTIAL | server fonts/team.ts:70 checks membership only; the new app has a viewer role (server teams.ts:40-47) |

### Icon Library

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| I1 | Add icons ▾: SVG files… / A folder of SVGs… / New set / Open-source sets… | src/icons-page.js:1217-1232 | YES | routes/IconsPage.tsx:742-755 |
| I2 | SVG files picked → icons named by file, into the open set | src/icons-page.js:973-984,929-971 | YES | routes/IconsPage.tsx:701,510-559; icons.mjs |
| I3 | A folder of SVGs → nested sets from its folders; same-named set reused; a single folder's set opens | src/icons-page.js:929-971 | YES | routes/IconsPage.tsx:702,516-556; icons.mjs "a folder of SVGs becomes a set" |
| I4 | Drop SVG files or folders anywhere on the page (highlight) → into the open set | src/icons-page.js:1279-1293,912-927 | YES | routes/IconsPage.tsx:686-699,560-573 |
| I5 | Paste an SVG file or SVG markup on the page → an icon | src/icons-page.js:1074-1087 | YES | routes/IconsPage.tsx:593-607 |
| I6 | Only SVG accepted; "N added, M couldn't be read"; 512 KB cap | src/icons-page.js:930-931,970; library.mjs:52,529-531 | YES | routes/IconsPage.tsx:511-514,557-558; server library.ts:46 |
| I7 | "Adding X of Y…" in the status line | src/icons-page.js:612 | YES | routes/IconsPage.tsx:714 |
| I8 | One-colour icons drawn as masks in the page's ink, multi-colour as images | src/icons-page.js:291-295,1346; library.mjs:177-186 | YES | routes/IconsPage.tsx:618-622; icons.mjs masks check |
| I9 | Column rows All Icons and Favorites with counts | src/icons-page.js:137-147 | YES | routes/IconsPage.tsx:760-769 |
| I10 | New set from the "+" on "Icon sets" or the Add menu; it opens, ready for icons | src/icons-page.js:150,219-234 | YES | routes/IconsPage.tsx:444-455,770-778; icons.mjs (draft-row details: S9, S10) |
| I11 | Delete set: Penpot confirm with icon/sub-set counts, then trash (sub-sets and icons too); ⌘Z brings it back | src/icons-page.js:243-259 | PARTIAL | routes/IconsPage.tsx:469-483,1008 deletes at once with Undo / ⌘Z; no confirm |
| I12 | Drag icons onto a set (move), onto All Icons (leave set), onto Favorites (star) | src/icons-page.js:141,145,169,1052-1058 | YES | routes/IconsPage.tsx:624-629,654-672,760,765,807 |
| I13 | Hint when there are no sets ("Add a folder of SVGs and it becomes a set") | src/icons-page.js:171-176 | YES | routes/IconsPage.tsx:836 |
| I14 | Open source section: added sets with counts, name · licence tooltip, "+" and "Browse sets" hint | src/icons-page.js:182-207 | YES | routes/IconsPage.tsx:837-872 |
| I15 | Remove an open-source set (row right-click) after a confirm ("copied icons stay") | src/icons-page.js:193-196,1111-1125 | PARTIAL | routes/IconsPage.tsx:853-856,1002,484-499 removes at once: no confirm, no undo |
| I16 | Grid in sections per set (open set first, its sub-sets, "No set"), sticky header with path and count | src/icons-page.js:264-289,360-374,1329 | YES | routes/IconsPage.tsx:230-251,918-930; styles.css:1633 |
| I17 | Tiles with icon + name, tooltip, favourite corner | src/icons-page.js:368-369,1343 | YES | routes/IconsPage.tsx:630-653; styles.css:1644 |
| I18 | Selection: click, ⌘-click toggle, ⇧-click range, click on empty clears | src/icons-page.js:988-1000; src/sources.js:481-516 | YES | routes/IconsPage.tsx:329-339,879-882; icons.mjs ⇧-click |
| I19 | Keys: ⌘A all, Esc none, ⌘C copies the SVG (one), ⌘Z undoes the last delete | src/icons-page.js:1061-1072 | YES | routes/IconsPage.tsx:580-592 |
| I20 | Delete/Backspace and menu Delete: Penpot confirm, then trash, "⌘Z brings back" | src/icons-page.js:885-899,1028,1066 | PARTIAL | routes/IconsPage.tsx:586,996 delete at once (Undo offered); only the inspector's Delete asks (two clicks, :983,1320) |
| I21 | Double-click a tile copies its SVG | src/icons-page.js:1271-1274 | YES | routes/IconsPage.tsx:642 |
| I22 | Context menu, team icon: Copy SVG, Download SVG, Rename, Add/Remove favorites, Delete [N icons] | src/icons-page.js:1017-1029 | PARTIAL | routes/IconsPage.tsx:990-998: no "Rename" item (inspector name field only) |
| I23 | Context menu, open-source icon: Copy SVG, Download SVG, favorites, "Add to a team set…" | src/icons-page.js:1009-1016 | PARTIAL | routes/IconsPage.tsx:990-998: no "Add to a team set…" (inspector select only) |
| I24 | Size slider 16–96 px with value; tile follows; remembered | src/icons-page.js:1248-1255,638-646 | YES | routes/IconsPage.tsx:737-741,617,128-131; icons.mjs |
| I25 | Status count: "N icons", "x of N icons" when searching, "· N in open-source sets" | src/icons-page.js:600-606 | YES | routes/IconsPage.tsx:727-735 |
| I26 | Search team icons and open-set names ("arrow left" = arrow-left; ≤48 per set, shortest first) | src/icons-page.js:264-266,423-441 | YES | sidebar search → routes/IconsPage.tsx:214-215,267-275; icons.mjs |
| I27 | All Icons shows 16 of each open set (plain style) with "Show all N" | src/icons-page.js:306-323,396-405 | YES | routes/IconsPage.tsx:276-284,940-949; icons.mjs |
| I28 | Empty states (no icons with Add/Open-source sets, nothing found, no favorites, empty set) and the "no team icons yet" note | src/icons-page.js:340-353 | YES | routes/IconsPage.tsx:890-917 |
| I29 | Inspector, one icon: preview, Name (Enter/Esc/blur), Set select, Size, Colors, Added, Copy SVG, Download, Favorite, Delete, ⌘V hint | src/icons-page.js:669-702 | YES | routes/IconsPage.tsx:1271-1327 (date without time; "Added by": S16) |
| I30 | Inspector, several: up to 15 previews +N, count, Move to set, Favorite, Delete N | src/icons-page.js:703-712 | YES | routes/IconsPage.tsx:1329-1357 |
| I31 | Copy SVG: currentColor → #000000; execCommand fallback when the Clipboard API refuses | src/icons-page.js:790-808 | PARTIAL | routes/IconsPage.tsx:347-356: same replace, no fallback (error notice instead) |
| I32 | Download SVG as <name>.svg | src/icons-page.js:810-815 | YES | routes/IconsPage.tsx:357-362 |
| I33 | Favorites per person (team and open icons), Favorites view | src/icons-page.js:817-825; library.mjs:582-588 | YES | routes/IconsPage.tsx:363-370,256-265; server library.ts:314 |
| I34 | Open set view: same-size tiles, only rows near the view drawn; set's categories as sections + "Other" | src/icons-page.js:464-582 | YES | routes/IconsPage.tsx:300-316,1085-1142; icons.mjs |
| I35 | Style picker for multi-style sets (All styles / Regular / Bold…), per set, remembered | src/icons-page.js:607-635 | YES | routes/IconsPage.tsx:726,1064-1082 |
| I36 | Open icon inspector: read-only name, set link, Style, licence badge (free/credit/share/blocked) linking the licence, Author, Grid px, credit note, Copy/Download/Favorite | src/icons-page.js:734-778 | YES | routes/IconsPage.tsx:1182-1253; icons.mjs |
| I37 | Open icons copied into a team set as the team's own (inspector select, or dragged onto a set), with progress | src/icons-page.js:739-741,827-859 | YES | routes/IconsPage.tsx:371-403,1254-1266; icons.mjs "Add to a team set" |
| I38 | Delete on open icons explains they stay in their set | src/icons-page.js:886-888 | YES | routes/IconsPage.tsx:405-409 |
| I39 | Catalog dialog: Iconify sets biggest first, search (name/prefix/author/category), count, licence badge, multicolour, Add → Adding… / Added ✓ (opens) / "Not for client work"; Esc, ×, outside close | src/icons-page.js:1130-1210 | YES | routes/IconsPage.tsx:1362-1460; icons.mjs catalogue checks |
| I40 | Server: set from npm @iconify-json, GPL/NC refused, one install at a time, files shared by teams, gone with the last | opensets.mjs:118-160,226-255 | YES | server library.ts:117,441-480 |
| I41 | Others' changes picked up on window focus | src/icons-page.js:1089-1101 | YES | routes/IconsPage.tsx:159-166 |
| I42 | SVGs cleaned on the way in and served under a CSP that runs nothing | library.mjs:149-173,288-299 | YES | server library.ts:58-82,325; icons.mjs CSP check |

### Ref Library

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| R1 | Add images (PNG/JPEG/GIF/WebP/AVIF/SVG, several) | src/refs-page.js:294-298,779-781 | YES | routes/RefsPage.tsx:695,742-746 |
| R2 | Drop files, an image dragged from another site (HTML img), or a link onto the wall | src/refs-page.js:284-292,733-748 | YES | routes/RefsPage.tsx:507-515,669,677-693 |
| R3 | Paste an image or a link (⌘V) | src/refs-page.js:803-809 | YES | routes/RefsPage.tsx:634-640; refs.mjs pasted images |
| R4 | Image off the web fetched by the server (public addresses only, ≤60 MB, image types), source link kept | src/refs-page.js:259-280; library.mjs:197-208,443-457 | YES | routes/RefsPage.tsx:484-505; server library.ts:574-594 |
| R5 | Browser measures size, 6-colour palette and a WebP preview ≤720 px before upload; GIF/SVG keep the original; a failed preview still adds | src/refs-page.js:162-256 | YES | routes/RefsPage.tsx:76-128,443-482 |
| R6 | Images lacking size/colours measured on the next visit (12 at a time) | src/refs-page.js:65-83 | YES | routes/RefsPage.tsx:235-255 |
| R7 | New images go into the folder/tag in view and come in selected | src/refs-page.js:217-220,255,273 | YES | routes/RefsPage.tsx:442,481,498 |
| R8 | Progress "Adding X of Y…" / "Fetching the image…" | src/refs-page.js:226,260,300-303 | YES | routes/RefsPage.tsx:450-472,485,707 |
| R9 | Views All / Uncategorized / Untagged / Random / All Tags / Trash with counts | src/refs-page.js:315-358 | YES | routes/RefsPage.tsx:34-41,345-352,751-763 |
| R10 | New folder from "+" on Folders; it opens | src/refs-page.js:343,394-415 | YES | routes/RefsPage.tsx:568-580,766-772 (draft-row details: S9, S10) |
| R11 | Delete folder: confirm ("images stay"; sub-folders go) | src/refs-page.js:427-445 | PARTIAL | routes/RefsPage.tsx:602-613,972 deletes at once (notice after); no confirm |
| R12 | Drag images onto a folder (file), Uncategorized (out of all folders), Trash (trash) | src/refs-page.js:354-355,386-389 | YES | routes/RefsPage.tsx:757,797-801 |
| R13 | Masonry wall: column width from the slider, height from proportions, very tall cropped from the top, caption name + dims | src/refs-page.js:487-524 | YES | routes/RefsPage.tsx:372-387,876-916; refs.mjs masonry |
| R14 | Only tiles near the screen drawn | src/refs-page.js:526-552 | YES | routes/RefsPage.tsx:388-393 |
| R15 | Sort menu Newest/Oldest/Name/Rating/File size with ✓, remembered | src/refs-page.js:456-483 | YES | routes/RefsPage.tsx:43-49,178-181,722-731; refs.mjs sort by name |
| R16 | Random view with Shuffle; choosing Random again reshuffles | src/refs-page.js:136-144,307-308,463,469-471 | YES | routes/RefsPage.tsx:172,311-318,716-720 |
| R17 | All Tags cloud (counts, most used first); a tag opens as a "#tag" view | src/refs-page.js:587-604,452 | YES | routes/RefsPage.tsx:672,843-853,670 |
| R18 | Size slider 120–480 (step 10), remembered, hidden on All Tags | src/refs-page.js:765-777,466 | YES | routes/RefsPage.tsx:735-741 |
| R19 | Count "N items" / "N tags" | src/refs-page.js:460-462 | YES | routes/RefsPage.tsx:713 |
| R20 | Search by name, tags, notes, link, type; Esc clears | src/refs-page.js:130-134,750-763 | YES | sidebar search → routes/RefsPage.tsx:307; Dashboard.tsx:349; refs.mjs |
| R21 | ⌘F focuses the search | src/refs-page.js:795 | YES | routes/Dashboard.tsx:312-317 (dashboard-wide ⌘F / ⌘K) |
| R22 | Selection: click, ⌘, ⇧ range, a box drawn on the empty wall (⌘/⇧ add), ⌘A, Esc, click empty clears | src/refs-page.js:647-705,790-791 | YES | routes/RefsPage.tsx:396-438,621-626,838-840,875 |
| R23 | Delete/Backspace: to the trash; in Trash, Delete forever after a confirm | src/refs-page.js:792,832-855 | PARTIAL | routes/RefsPage.tsx:627,542-547: in Trash it purges at once, no confirm |
| R24 | Space or double-click: full view (← →, Esc/Space close, "i / n", prev/next, click outside; never larger than the image; selection follows) | src/refs-page.js:706-709,793,1067-1114 | YES | routes/RefsPage.tsx:628,890,975,1267-1301; refs.mjs lightbox |
| R25 | ⌘C copies the image as PNG (any type through a canvas) | src/refs-page.js:794,866-883 | YES | routes/RefsPage.tsx:629,525-541; refs.mjs "Copy … as PNG" |
| R26 | Context menu: Preview, Copy image, Download / Download N images, Open source link, Move to trash; in Trash Restore, Delete forever (asks) | src/refs-page.js:817-830 | PARTIAL | routes/RefsPage.tsx:950-966: same items, but Delete forever purges without asking |
| R27 | Drag images out to the desktop / another app (DownloadURL, uri-list) | src/refs-page.js:717-731 | YES | routes/RefsPage.tsx:896-905 |
| R28 | Inspector preview with type badge (double-click → full view); palette swatches copy their hex | src/refs-page.js:897-931 | YES | routes/RefsPage.tsx:1102-1112,943-944; refs.mjs swatch |
| R29 | Name, Notes, source link with Open button (Enter/Esc/blur save) | src/refs-page.js:903-948 | YES | routes/RefsPage.tsx:1069-1122 |
| R30 | Tags: chips (click opens the tag, × removes), field with known tags, Enter or comma adds (several by commas), field keeps focus | src/refs-page.js:993-1019,620-635 | YES | routes/RefsPage.tsx:1135-1162,696-700; refs.mjs "two chips" |
| R31 | Folders: chips (open / × take out), "Add to folder…" select with paths, "New folder…" files the selection into it | src/refs-page.js:1021-1050 | YES | routes/RefsPage.tsx:1163-1197,935,575 |
| R32 | Rating: 5 stars, clicking the same star clears | src/refs-page.js:951-959 | YES | routes/RefsPage.tsx:1025-1035,1204 |
| R33 | Properties: Dimensions, Size, Type, Date added, Date modified, In trash since | src/refs-page.js:909-919 | YES | routes/RefsPage.tsx:1200-1222 (dates without time; "Added by": S16) |
| R34 | Buttons Copy, Export, Move to trash; in Trash Restore, Delete forever (asks) | src/refs-page.js:921-925,1052-1063 | YES | routes/RefsPage.tsx:1230-1261,942 (two clicks) |
| R35 | Several selected: stack of 3 previews, count, total size; tags/folders on all (dimmed if only some), rating for all, Export all, Trash/Restore/Delete forever | src/refs-page.js:963-990 | YES | routes/RefsPage.tsx:1124-1134,1137-1261 |
| R36 | Trash keeps images; Restore; Delete forever removes the files on the server | library.mjs:471-512 | YES | server library.ts:596-609,627-657; refs.mjs trash checks |
| R37 | Empty states (no refs with Add images, nothing matches, trash empty, folder empty, uncategorized/untagged) | src/refs-page.js:563-584 | YES | routes/RefsPage.tsx:857-874 |
| R38 | Others' changes on focus and every 20 s (not while hidden or in the full view) | src/refs-page.js:22,810,1128 | YES | routes/RefsPage.tsx:24,208-216 |

### Shared frame (src/sources.js, for Icon and Ref Library)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| S1 | Each team has its own libraries; every request names the team | src/sources.js:24-38; library.mjs:375-383 | YES | server library.ts:240-245 (/api/teams/:teamId/library/…) |
| S2 | Page frame: header (title, add button), folder column, bar (search, status, size), grid, inspector shown only while something is selected | src/sources.js:567-610,709-710 | YES | routes/IconsPage.tsx:704-988; routes/RefsPage.tsx:702-948 (`no-inspector`) |
| S3 | Search field over the grid, Esc clears | src/sources.js:594-597; icons-page.js:1234-1246 | YES | the dashboard sidebar's search (routes/Dashboard.tsx:452,349) |
| S4 | Header crumb ("Icon Library › Brand › Social"); the title goes back to the start | src/sources.js:312-329; icons-page.js:298-301; refs-page.js:465 | PARTIAL | routes/IconsPage.tsx:705-712, routes/RefsPage.tsx:703-705: static text, no clickable home |
| S5 | Tree: nested, twisty collapse remembered per page, counts include nested (no "0"s), the current row's parents opened | src/sources.js:389-455,359-369 | PARTIAL | routes/IconsPage.tsx:779-835, routes/RefsPage.tsx:773-831: parents of the current set/folder are not auto-opened |
| S6 | Rename a row: double-click, menu Rename, F2; Enter opens | src/sources.js:417-431 | PARTIAL | routes/IconsPage.tsx:802,1005; routes/RefsPage.tsx:792,969 (+ ⋯ button); no F2 |
| S7 | Row menu: Rename / New set (folder) inside / Delete | src/sources.js:428-442 | YES | routes/IconsPage.tsx:999-1011; routes/RefsPage.tsx:967-974 (delete behaviour: I11, R11) |
| S8 | Drag a row onto another to nest, onto the section title to un-nest; no loops | src/sources.js:444-448; library.mjs:340-341 | YES | routes/IconsPage.tsx:463-468,770,797-807; RefsPage.tsx:592-601,764,786-803; server library.ts:357-358 |
| S9 | New row named in a draft row with a unique default ("New folder 2") selected; Enter/click away makes it, Esc drops it | src/sources.js:241-297 | PARTIAL | routes/IconsPage.tsx:1034-1062, routes/RefsPage.tsx:995-1023: draft starts empty (placeholder), blur with empty drops it |
| S10 | The new row scrolls into view and lights up for a moment | src/sources.js:299-306 | NO | grepped "flash", "scrollIntoView" in routes/IconsPage.tsx, RefsPage.tsx: none |
| S11 | Context menu closes on an outside click or Esc; danger items red | src/sources.js:168-203 | YES | ui/Menu.tsx:26-38,82-95 |
| S12 | Penpot's confirm dialog (Enter confirms, Esc cancels) before destructive actions | src/sources.js:205-239 | PARTIAL | no dialog in either page: two-click buttons (IconsPage.tsx:434-443, RefsPage.tsx:548-557) or none (I11, I15, I20, R11, R23, R26) |
| S13 | Short notices ("Copied", "3 icons added", errors in red) | src/sources.js:152-166 | YES | status-line notices routes/IconsPage.tsx:715-725, RefsPage.tsx:708-712 |
| S14 | Penpot's dashboard keys don't act on its hidden page under ours | src/sources.js:68-96 | N/A | no hidden page: pages render directly (routes/Dashboard.tsx:759-765); file selection cleared on section change (:384) |
| S15 | Roles: members read, editors add/change/trash; adder or owner/admins purge, delete sets/folders, restore; owner/admins remove open sets | library.mjs:384-392,475,504,519,565,596; opensets.mjs:241 | N/A | decisions.md "## The Icon Library: the team's icons…": "Every member may read and change (the old store's editor / manager roles are not carried over)"; library.ts:243 |
| S16 | "Added by" shown by name (never e-mail) for icons and refs | library.mjs:44-45,407; icons-page.js:680; refs-page.js:915 | NO | server library.ts:217,510-514 return no adder; no "Added by" in the IconsPage/RefsPage inspectors |
| S17 | The existing library carried over (refs, icons, sets, folders, favorites, open sets; legacy copy per team) | library.mjs:209-275 | NO | packages/server/src/import (archive.ts, fonts.ts, font-faces.ts…) reads nothing of ai-store's library.json, refs/ or icons/; no decision mentions it |
| S18 | View, sort, size, expanded rows and set styles remembered in this browser | src/sources.js:138-150; refs-page.js:28-31; icons-page.js:23-51 | YES | routes/IconsPage.tsx:24,100-103; routes/RefsPage.tsx:26,145-148 |

---

## Dashboard (the old module's layer over Penpot's dashboard)
Scope: src/dashboard.js (1088), src/sharp-thumbnails.js, src/plugins-card.js, src/pen3d/dashboard.js (New file kinds), ai-store/server.mjs (Recent)
Counts (from the table): YES 16 · PARTIAL 4 · NO 2 · N/A 0 · not verified 0 (total 22)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 1 | "Recent" in the sidebar before "All Projects": files this person opened, newest first, kept server-side per person | src/dashboard.js:1-6,88-145,526-626 | PARTIAL | Recent row Dashboard.tsx:505; server `recents` table + touchRecent on open (packages/server/src/api.ts:399,456,674; teams.ts:289). Differs: shows 12 (Dashboard.tsx:749) of ≤20 (teams.ts:289) vs old ≤60 (dashboard.js:51) |
| 2 | Recent before anything was opened: the team's 12 recently edited files | src/dashboard.js:52,560-585 | NO | recentOf returns only opened files (teams.ts:289-299); empty list → "No files yet" |
| 3 | "Projects" renamed "All Projects"; "New project", "New file" labels | src/dashboard.js:56-66 | YES | Dashboard.tsx:391,506,648,655 |
| 4 | Every project of the team in the sidebar as a folder (not only pinned), new ones at once; pinned first | src/dashboard.js:248-302 | YES | Dashboard.tsx:521-586 (folder icon, pinned mark) |
| 5 | "+" by Projects: new project, name ready to type over | src/dashboard.js:487-501 | YES | Dashboard.tsx:515-519,179-185 (named "Untitled" instead of "New Project N") |
| 6 | Project ⋯ menu: rename in place (Enter/blur saves, Esc cancels), delete into Deleted | src/dashboard.js:280-344 | YES | Dashboard.tsx:539-585 (plus Duplicate, Pin/Unpin, Import .penpot…, double-click rename); e2e dashboard-organise.mjs |
| 7 | Projects and Sources sections fold; folded state remembered (localStorage ai-dashboard-folded) | src/dashboard.js:49,423-475 | PARTIAL | Fold toggles exist (Dashboard.tsx:69-70,511,592) but are plain useState: not remembered across reloads |
| 8 | ⌘K focuses the sidebar search (kbd hint shown) | src/dashboard.js:477-485 | YES | Dashboard.tsx:342,458; e2e dashboard-keys.mjs |
| 9 | Sidebar head: avatar, name, ⌄ account menu; notifications bell on top; search under it; team switcher | src/dashboard.js:9-11 | YES | Dashboard.tsx:411-470 (account, bell with unread dot, search, team switch + team options) |
| 10 | Account menu: About module.build before Penpot's About | patch (dashboard profile menu, brand.cljs) | YES | Dashboard.tsx:419-438; decisions.md "## The account menu and Your account as the old module's" |
| 11 | Icons before every sidebar item | src/dashboard.js:503-524 | YES | NavRow icon props Dashboard.tsx:505-507,599-601 |
| 12 | Sources (Fonts, UI Libraries, Ref Library, Icon Library) under a folding "Sources" section | src/dashboard.js:15-18,346-382 | YES | SOURCES Dashboard.tsx:36-41,590-603 |
| 13 | A Source opens as a section of its own: the dashboard sidebar goes, the section takes the window, a "Dashboard" back button returns to the page you came from | src/dashboard.js:346-382 | PARTIAL | Sources render inside the dashboard's main column with the sidebar kept (Dashboard.tsx:759-776); no own section/back button |
| 14 | Page head as a card: title + file count ("N files"), Recent / Deleted tabs after it, list / grid, New project, New file last | src/dashboard.js:384-421 | YES | Dashboard.tsx:607-660 (Recent/Deleted tabs on All Projects 621-630; list/grid persisted 58,137) |
| 15 | New file ⌄: Design file / 3D file / Nodes file | src/pen3d/dashboard.js:1-120 | YES | Dashboard.tsx:653-667 (also Make file, Import .penpot…) |
| 16 | File cards as Figma's: plate with border, preview on top, rule, kind icon/badge, name, edited time | src/dashboard.js:7-8,531-558 | YES | KIND badges Dashboard.tsx:44-45; meta "Edited {ago}" 1256; .file .thumb styles.css:483 |
| 17 | Libraries & Templates as a card at the foot | src/dashboard.js:19-22 | YES | Dashboard.tsx:961-1030; e2e dashboard-templates.mjs; decisions.md "## The dashboard as the old module's: Recent / Deleted tabs, Libraries & Templates…" |
| 18 | Page background: dots every 20px, cards over it | src/dashboard.js:661-668 | YES | own look (decisions.md "## The interface takes the mockups' look"); dotted thumb/card styles styles.css:483 |
| 19 | No flash of "empty" states while a list loads (empty states come in after 0.5 s) | src/dashboard.js:162-182,647-660 | PARTIAL | From the code (not seen running): `setMe` lands before projects and Recent are fetched (Dashboard.tsx:109-113), so the page first renders with empty lists: subtitle "No files yet" (393) and the empty project card (1124) until they arrive; no delay or loading flag as the old had |
| 20 | Long project names cut with an ellipsis (sidebar not widened) | src/dashboard.js:633 | YES | styles.css:391 `.nrow .name` ellipsis |
| 21 | Sharp 2× file previews on the dashboard | src/sharp-thumbnails.js:1-67 | YES | thumbnails captured 480×300 (packages/app/src/workspace/thumbnail.ts:8) for cards ≥220 px (styles.css:479) |
| 22 | Plugins button opens Penpot's plugin manager as a card by the tool bar (plugin URL + Install, installed list, Open, remove; Esc/click-away closes) | src/plugins-card.js:1-130 | NO | "plugins" tool is a placeholder (tools.ts:25; Workspace.tsx:1089-1106 "plugins wait for their stages"); decisions.md "## The main menu, the shortcuts panel and Penpot's remaining keys": "Plugins waits for the plugin-API decision (`waiting.md`)" — deferred, not a deliberate non-port |

---

## AI chat panel ("Design anything…") and the agent's capabilities
Scope: src/ui.js, src/chats.js, src/prompt.js, src/providers/team-key.js, src/panel.html, src/initial_instructions.md (via prompt.js), src/engine/{capabilities,sandbox,context,cursors,variants,styles,panel,left-tabs(Agent tab),file-header(busy)}.js, src/styles/, bridge/server.mjs, ~/module.build/ai-store/anthropic.mjs; README 7-95, 579-590, 858-901, 1513-1587; tests chat-*, bridge-*, composer-fit, focus*, cursor*, delete-artifacts (cleanup.mjs is a test utility, not a feature: not counted). NEW = next-d726f1f.
Counts (from the table): YES 44 · PARTIAL 19 · NO 29 · N/A 5 · not verified 4 (total 101)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 1 | Connection: team key through the server (browser never sees the key) | src/ui.js:1380-1393; src/providers/team-key.js:1-60 | YES | packages/app/src/agent/run.ts:37-46; packages/server/src/anthropic.ts:30-77 |
| 2 | Team option shown only when the server has a key; it is the default only then (else Claude Code) | src/ui.js:2488-2494 | PARTIAL | Always listed, desc "Not set up on this server"; default provider is "team" even when unset (settings.ts:62,70; AgentTab.tsx:620,794) |
| 3 | Connection: Claude Code subscription through the local bridge | src/ui.js:1310-1374; bridge/server.mjs | YES | agent/bridge.ts:128-170; packages/bridge/src/main.ts:161-200; e2e agent-bridge.mjs |
| 4 | Connection: own API key in localStorage, sent only to api.anthropic.com | src/ui.js:919-926; src/panel.html:79-89 | YES | run.ts:38; settings.ts:84-90; AgentTab.tsx:621-626 (no "Get a key in the Anthropic Console" link) |
| 5 | API-key mode with no key opens the settings | src/ui.js:1811,2492 | YES | AgentTab.tsx:362 (on send only, not at load) |
| 6 | Bridge status in settings: "Connected to Claude Code <version>", Connecting…, "Connection dropped; getting it back…", not running, incompatible claude | src/ui.js:1450-1464 | PARTIAL | Only "bridge is not running" desc + composer hints from /health (AgentTab.tsx:267-279,619,795-796); no version, no connecting/reconnecting |
| 7 | Changing connection starts a new chat; a chat continued on another connection gets a notice | src/ui.js:2451,1832-1834 | NO | update({provider}) only (AgentTab.tsx:619-621); no notice (grepped "another connection") |
| 8 | Model chip + list Opus 5.5 / Sonnet 5.5 / Haiku 4.5 (with hints) | src/ui.js:28-32,2292-2299 | YES | settings.ts:30-34; AgentTab.tsx:772-781 (hints "best quality/faster/fastest" dropped) |
| 9 | Steps per message 5–500, default 60, each variant its own; bridge counts model messages and interrupts | src/ui.js:36-45,936,1430-1433; bridge/server.mjs:411-426 | YES | AgentTab.tsx:633-637; run.ts:174; bridge main.ts:176,189,246-255 |
| 10 | Second-opinion (critic) model setting: Sonnet 5.5 or the chat's model | src/ui.js:35,2249-2252; src/panel.html:105-109 | YES | settings.ts:36,62; AgentTab.tsx:628-631; default Opus per decisions.md "## Pictures with a message, and the reviewer" ("Opus by default") |
| 11 | Chat retention: keep unused chats N days (90; 0 = always), pruned once a day with their transcripts | src/ui.js:40-44,2095-2109; src/chats.js:85-101 | NO | No setting in settings.ts; server chats.ts has no expiry (grepped keepDays/retention/prune) |
| 12 | Settings show my share of today's / this month's team budget | src/ui.js:1482-1492; providers/team-key.js:31-35 | NO | anthropic.ts:6 "budgets … come next"; only /status (anthropic.ts:30), no /me |
| 13 | Team key limits per person: day/month token & $ budgets, concurrency, rpm, blocked, limits.json, admin /usage; refusal "budget used up — resets at…" | ai-store/anthropic.mjs:84-90,204-230,377-421,671-705 | NO | anthropic.ts forwards with no limits; only logs usage (anthropic.ts:88-127) |
| 14 | Mode, model, variants, limits remembered in the browser | src/ui.js:1406-1441 | YES | settings.ts:61-90 |
| 15 | "+" opens an "Add to context" menu (Choose a style, Add image or file) | src/ui.js:1599-1622 | PARTIAL | "+" opens the picture file picker directly (AgentTab.tsx:737-741); no menu |
| 16 | Attach images (PNG/JPEG/GIF/WebP), fitted (≤2000 px, big PNG→JPEG), removable chips, shown in the sent bubble | src/ui.js:268-303,1505-1532,1663-1678,562-566 | YES | attachments.ts:6-38 (≤1568 px, max 8); AgentTab.tsx:315-324,659-665,710-720; e2e agent.mjs:61,69 |
| 17 | Paste images into the composer | src/ui.js:2386-2392 | YES | AgentTab.tsx:325-330 (drop onto the composer is new: 331-337,699-708) |
| 18 | Attach documents (PDF, Word, TXT, MD, HTML, CSV, JSON, YAML, XML) read to text → `<attached_file name kind>`; chip with name+kind; kept on the sent message | src/ui.js:1512-1517,1656-1661,550-556; panel.html:59 | NO | attachments.ts images only (IMAGE_TYPES); decisions "## Pictures with a message, and the reviewer": "Documents … come later" |
| 19 | Choose a style window: cards drawn from tokens, colours + guide beside, Use style / double-click, Esc/×/outside closes, Enter uses, keys kept from the canvas | src/engine/styles.js:1-242; src/engine/panel.js:256-258 | NO | grepped "Choose a style", "style_guide": nothing |
| 20 | Style chip over the input (kept with the chat; click reopens, × drops); guide sent as `<style_guide>` once, then a reminder | src/ui.js:1625-1654 | NO | same grep |
| 21 | Style library (Clean Product, Markdown + front matter) | src/styles/index.js:1-12; src/styles/clean-product.md | NO | none |
| 22 | ⚡ Mode picker Fast / Normal / Max (effort low/medium/xhigh; `<mode>` block every message) | src/ui.js:49-69,2276-2283,1866 | YES | settings.ts:40-59; AgentTab.tsx:742-755,395 |
| 23 | ⊞ Variants picker 1 / 2 / 3 versions | src/ui.js:2284-2291 | YES | AgentTab.tsx:756-770 |
| 24 | Send / Stop (Stop ends requests and running code, "Stopped.") | src/ui.js:860-866,1918-1924,2377 | YES | AgentTab.tsx:783-791; run.ts:173,185; bridge.ts:147-155 |
| 25 | Enter sends, Shift+Enter new line, IME-safe (incl. Safari keyCode 229) | src/ui.js:2378-2384 | YES | AgentTab.tsx:542-547 (no keyCode 229 check) |
| 26 | Input grows with its text up to 200 px; send greyed when empty | src/ui.js:2161-2166 | PARTIAL | Send disabled when empty (AgentTab.tsx:564,788); textarea fixed rows=2, no auto-grow (AgentTab.tsx:722; styles.css:829) |
| 27 | Placeholder "Design anything…" / "Describe a 3D scene…" | src/ui.js:2193-2199 | YES | AgentTab.tsx:722 |
| 28 | Empty focused field types example requests letter by letter (still with reduced motion / 3D) | src/ui.js:2168-2208 | NO | static placeholder (AgentTab.tsx:722); grepped typist/TYPED |
| 29 | Composer keeps Send whole in a narrow panel, chips give way; mode chip is its bolt alone | test/composer-fit.mjs | not verified | Mode chip is bolt-only (AgentTab.tsx:743-745); fit at narrow widths not checked (no runtime) |
| 30 | Selection shown over the input as chips (icon by type, ≤3 names, "+N"), live | src/ui.js:1540-1580; src/engine/tick.js:229 | NO | AgentTab gets `selection` but renders no chip (AgentTab.tsx:698-797) |
| 31 | × on the selection chip: "not about this" for this message, until the selection changes | src/ui.js:1573-1578 | NO | none |
| 32 | Selection chips kept on the sent message in the log | src/ui.js:557-561 | NO | user bubble = text + pictures (AgentTab.tsx:658-667) |
| 33 | `<focus>` block: "the request is about these layers; leave the rest" | src/ui.js:1586-1589,1867 | PARTIAL | No block; selection only via read_document "Selected by the designer: …" (tools.ts:631); prompt has no such rule (system.ts) |
| 34 | Empty-chat greeting "Ask me to design anything" + 5 example prompts (3D set), click fills the input | src/ui.js:2212-2261 | YES | AgentTab.tsx:75-78,643-653; e2e agent.mjs:55 |
| 35 | Chat picker: title, list by Today / Yesterday / Earlier, switch chat | src/ui.js:2033-2071; src/chats.js:123-130 | YES | AgentTab.tsx:549-558,569-603,287-291 (+ relative time; opens while a turn runs, the old one didn't) |
| 36 | Delete one chat (bin on the row) | src/ui.js:2058-2069,2112-2126 | YES | AgentTab.tsx:583-592,293-297; e2e agent.mjs:111 |
| 37 | Clear chat history (second click confirms) | src/ui.js:2072-2089,2128-2145 | YES | AgentTab.tsx:299-306,600-602 |
| 38 | Delete / clear / prune also deletes the Claude Code transcripts at the bridge (now or on next connect; per user) | src/ui.js:1053-1077,1194-1202; bridge/server.mjs:691-705,916-930 | NO | no "forget" in the socket protocol (bridge main.ts:14-26; bridge.ts) |
| 39 | New chat button (not while running) | src/ui.js:1957-1962 | YES | AgentTab.tsx:605-609 |
| 40 | Per-file, per-user chat history; the latest reopened when the file opens | src/ui.js:1975-2007; src/chats.js:76-84 | YES | server chats.ts:11-17; AgentTab.tsx:243-265 (on the server instead of IndexedDB) |
| 41 | Chat title from the first message | src/chats.js:117-120 | YES | AgentTab.tsx:169,372 |
| 42 | Message saved as soon as it is sent (a reload shows it) | src/ui.js:1843-1844 | YES | AgentTab.tsx:391; e2e agent.mjs:100 |
| 43 | Turn head: agent colour dot, "Claude", model as subtitle | src/ui.js:596-606,1888-1890 | PARTIAL | Logo avatar only, no name/model (AgentTab.tsx:687-691); variants show coloured number + "Variant k · direction" (672-680) |
| 44 | Live elapsed timer in the turn head while it runs | src/ui.js:617,637-646,663-666 | NO | time shown only when done (AgentTab.tsx:828) |
| 45 | Tokens per turn with breakdown tooltip | src/ui.js:637-646 | YES | AgentTab.tsx:828-831; e2e agent.mjs:84 |
| 46 | Cost estimate "≈ $" at Anthropic list prices (API paths) | src/ui.js:25-32,624-634,643 | NO | MODELS have no prices (settings.ts:30-34); bridge costUsd ignored (bridge.ts:112) |
| 47 | Work groups: thinking + steps between texts in one collapsible group, summary "Thought for 4s · Designed, reviewed · 6 steps", ok/error | src/ui.js:668-722 | PARTIAL | A card per tool + a "Thought for N s" line (AgentTab.tsx:806-818,838-858); no grouping or summary |
| 48 | Live status words (Thinking, Writing, Planning next moves, Designing…, Looking at the result…) | src/ui.js:260-266,655-661,685-706 | PARTIAL | Card shows active word + "working"; "Thinking…" line; dots before anything (AgentTab.tsx:79-85,814,820-826,841-847); no Writing/Planning |
| 49 | Thinking text streamed into the group | src/ui.js:753-757,791-794 | NO | thinking_delta ignored (AgentTab.tsx:131-135) |
| 50 | Step row expands: the code/input and the result text; screenshot thumbnail; critique text | src/ui.js:799-827,845 | PARTIAL | Expands to input JSON; summary inline; result text only on error (AgentTab.tsx:851-856); thumbnail + critique YES (849-850) |
| 51 | Markdown in replies: fenced code, inline code, bold, headings, bullets | src/ui.js:486-499 | PARTIAL | paragraphs, bullets, bold, inline code; no fenced code or headings (AgentTab.tsx:172-209) |
| 52 | Log stays pinned to the bottom while streaming, unless scrolled up to read | src/ui.js:521-532 | PARTIAL | scrolls only when an item is added, and even when scrolled up (AgentTab.tsx:281-285) |
| 53 | Readable errors: key rejected, rate limit, refusal, length limit, chat too large, steps limit "send go on" | src/ui.js:936-969; bridge/server.mjs:426 | YES | run.ts:173-213; bridge main.ts:255; AgentTab.tsx:827 |
| 54 | Requests from elsewhere become messages: prompt note Run (`<prompt_note>`, build to its right), sitemap Generate, Animate with Claude (into the input) | src/ui.js:1770-1804,1870-1872 | YES | AgentTab.tsx:339-355; routes/Workspace.tsx:129-139 (queued until idle instead of "still working" notice) |
| 55 | File header says "generating" (breathing dot) while the agent works | src/ui.js:860-866; src/engine/file-header.js:47-84 | NO | header shows save status only (Workspace.tsx:896); grepped "generating" |
| 56 | Agent tab first in the left panel; chosen by default and remembered | src/engine/left-tabs.js:16-26,48-51 | PARTIAL | First tab (Workspace.tsx:66) but default is Layers and not remembered (Workspace.tsx:111; Make pages switch to Agent, 286) |
| 57 | Chat keeps running and keeps its state while another left tab is open | src/engine/panel.js:64-81 (frame hidden, not removed) | NO | AgentTab is unmounted on another tab (Workspace.tsx:936-937) and its unmount aborts the run (AgentTab.tsx:229) |
| 58 | Floating chat over the canvas (bottom-right, above the zoom pill) when the left panel is hidden; collapsed / expanded / minimized with animations; restore button | src/engine/panel.js:82-106; src/ui.js:505-519,2416-2440; panel.html:13-15,29-31 | NO | chat exists only inside the left tab (Workspace.tsx:936); grepped minimize/restore |
| 59 | Light / dark following the app's theme | src/ui.js:141-142,2371 | YES | decisions "## Light theme and basic accessibility"; .agent rules on tokens (styles.css:829-833) |
| 60 | Clicking the canvas takes the keyboard back from the chat | test/focus.mjs; src/ui.js:2176 | YES | workspace/Canvas.tsx:1326-1329 |
| 61 | A finished reply doesn't pull the keyboard into the chat unless the chat had it | src/ui.js:853-858,1914 | NO | AgentTab.tsx:428 focuses the input when activeElement is body — the state after a canvas press (Canvas.tsx:1329): shortcuts then type into the chat |
| 62 | Agent cursor on the canvas: named coloured pointer, glides to what it made/changed/looked at, pinned on pan, fades 4 s after | src/engine/cursors.js:97-210; src/engine/sandbox.js:293-318,395-419 | NO | grepped agent/claude cursor in app/src: only peers' cursors |
| 63 | Cursor states thinking → editing → looking → reviewing → done | src/engine/cursors.js:153-174; src/ui.js:350; sandbox.js:294,401 | NO | none |
| 64 | Variant cursors "Claude 1/2/3" in their colours, retired after fading | src/ui.js:1737; src/engine/cursors.js:197-205 | NO | none |
| 65 | Variants: 2–3 agents in parallel, a "Variant N" board each made up front in its own lane, classic / bold / minimal | src/ui.js:1706-1749; src/engine/variants.js:16-50 | YES | AgentTab.tsx:476-524; e2e agent.mjs:122-125, agent-bridge.mjs:116 |
| 66 | While variants work, the view frames all their lanes | src/engine/variants.js:39-48 | NO | runVariants never touches the view (AgentTab.tsx:476-540) |
| 67 | After: everything each agent left in its lane lined up side by side, selected, zoomed into | src/engine/variants.js:55-82 | PARTIAL | only the Variant boards are moved (AgentTab.tsx:526-532); extra shapes in a lane stay; no selection or zoom |
| 68 | Main chat told what the variants made (`<variants>` with board ids) with the next message | src/ui.js:1751-1760 | YES | AgentTab.tsx:391,533-534; e2e agent.mjs:131 |
| 69 | Variants group in the log ("N variants in parallel", a coloured turn each) | src/ui.js:1722-1723 | YES | AgentTab.tsx:668-685 |
| 70 | One Stop stops all variants; each has its own step limit and undo | src/ui.js:1816-1825 | YES | AgentTab.tsx:494-512; decisions "## Variants: two or three versions in parallel" ("its own undo key") |
| 71 | request_critique: separate reviewer sees only brief + PNG, through the chat's connection; tokens in the turn | src/ui.js:228-241,346-354,1001-1029,1368-1373 | YES | tools.ts:447-458,1207-1213; run.ts:73-93; bridge.ts:174-190; e2e agent.mjs:77, agent-bridge.mjs:93 |
| 72 | 3D art-director critic in a 3D file (CRITIC_PROMPT_3D) | src/prompt.js (CRITIC_PROMPT_3D); src/ui.js:2248 | NO | only CRITIC_PROMPT (system.ts:45; AgentTab.tsx:399,452,507) |
| 73 | Modes' work rules: Max inspects first, reviews twice, then critique and says what it didn't fix | src/ui.js:62-67 | YES | settings.ts:53-58 |
| 74 | System prompt per kind of file (design / 3D / Nodes) with a 3D quality bar | src/prompt.js:8-…,QUALITY_3D; src/ui.js:384-389,1855 | PARTIAL | one SYSTEM_PROMPT for every page kind (system.ts:6-41), short per-kind rules; no 3D quality bar |
| 75 | execute_code: JS against Penpot's plugin API, `storage` across calls, console output | src/ui.js:197-214,325-331 | N/A | decisions "## The agent moves in: the first slice of the chat": "`execute_code` in a sandbox is not here"; typed tools instead (tools.ts:68-458) |
| 76 | penpot_api_info (API docs on demand) | src/ui.js:179-193,215-227 | N/A | same decision (no plugin API) |
| 77 | export_shape → render_png: shape / "selection" / "page", `time` for an animation moment, 3D scene from its camera | src/ui.js:242-257,336-345; src/engine/sandbox.js:393-423 | YES | tools.ts:437-446,1186-1205,1226-1285; e2e agent.mjs:75 |
| 78 | Agent can make anything the plugin API allows (images, SVG, paths, booleans…) | src/engine/sandbox.js:288-326; src/engine/capabilities.js:139-153 | PARTIAL | Typed tools: frame/rect/ellipse/text/line/group nodes, components, variables, styles, prototype, comments, export, board, sitemap, 3D, animation, Make (tools.ts:59-66,68-458); no image, path, boolean or SVG creation |
| 79 | Web images: uploadMediaUrl / SVG images only from IMAGE_HOSTS (Unsplash, Picsum, Pexels, Wikimedia, placehold.co) or sites the designer typed in the chat | src/engine/capabilities.js:10-67; src/ui.js:309-313,1824 | NO | the agent cannot load any web image (no URL or image node in tools.ts:59-66) |
| 80 | Capability membrane over Penpot (every call checked, user reduced to a name, intrinsics hardened, listeners ended) | src/engine/capabilities.js:72-208; src/engine/sandbox.js:27-36,138-215 | N/A | no agent code runs (decision as #75); tools act through the editor |
| 81 | A call's lifetime: code changes the file only while it runs; Stop cuts it off; 120 s timeout | src/engine/sandbox.js:240-326; src/ui.js:100-120 | N/A | same decision |
| 82 | One execute_code = one Ctrl+Z step; parallel calls serialized | src/engine/sandbox.js:217-285 | N/A | replaced: one message = one undo step (decisions "## The agent moves in…": "one step per message, by the history's merge key"); e2e agent.mjs:90 |
| 83 | Opening another file stops the run ("Stopped: another file was opened"); calls refused in the other file | src/ui.js:1987-1995; src/engine/variants.js:84-89 | not verified | unmount aborts (AgentTab.tsx:229); no notice seen; tools check only suspension (document-access.ts:8-10); not traced at runtime |
| 84 | Whose words are instructions; material escaped so it can't close or open blocks | src/prompt.js; src/ui.js:477-484 | YES | system.ts:27; packages/model/src/context.ts:76,84 |
| 85 | Message context: file, page, selection (with contexts), user, notes | src/engine/context.js:13-24 | PARTIAL | message carries `<context_notes>`, `<file_styles>`, `<selected_3d_layers>` (context.ts:81-92; layers3d.ts:418-425; AgentTab.tsx:393); page/selection/layer names only via read_document (tools.ts:606-632) |
| 86 | Sitemap context on a sitemap page | src/engine/context.js:29 | YES | read_document (tools.ts:614) + sitemap tool (tools.ts:306,697) |
| 87 | 3D scene context in a 3D file | src/engine/context.js:26 | YES | read_document sceneText (tools.ts:616) + scene3d tool |
| 88 | Nodes (flow) context | src/engine/context.js:27 | YES | read_document flowText (tools.ts:615) |
| 89 | Animation context of the selection's board | src/engine/context.js:15,24 | YES | read_document lists animated boards (tools.ts:618-623) + animation tool |
| 90 | Project context (sitemap briefs and context files) on every page of the file | src/engine/context.js:31-38; src/site.js:291-303 | NO | grepped projectContext/brief in app and model: none |
| 91 | A turn survives a page reload (bridge): the page follows its turn; steps done shown, pending ones answered | src/ui.js:1034-1052,2009-2031; bridge/server.mjs:566-581 | YES | AgentTab.tsx:432-470; bridge.ts:195-221; bridge main.ts:110-160; e2e agent-bridge.mjs:129-141 |
| 92 | Dropped socket (blip, Mac wakes): panel reconnects by itself (~2 min), resends queued, skips seen `seq`; the turn goes on | src/ui.js:1078-1180,1204-1211; bridge/server.mjs:521-581 | NO | on close every waiting turn fails "Lost the connection…" (bridge.ts:49-56); no retry |
| 93 | session_lost: transcript gone → notice and the message resent as a new conversation with the whole context | src/ui.js:1260-1269,1310-1322; bridge/server.mjs:339-347,458-465 | PARTIAL | turn ends with "…Start a new chat." and the session is cleared (bridge main.ts:229; AgentTab.tsx:419); no automatic resend |
| 94 | Mode/model change mid-chat keeps the conversation (claude restarted with --resume) | bridge/server.mjs:283-306 | YES | a `claude -p` per message with --resume (bridge main.ts:192); decisions "## The Claude Code bridge" |
| 95 | Bridge: 127.0.0.1, known Host names only, allowed origins only, MCP token in a private file | bridge/server.mjs:30-35 | YES | bridge main.ts:40-44,169-174,384-389,420-427 (no AI_CHAT_HOSTS for extra hosts) |
| 96 | Transcript tenancy: resume/forget only the transcripts this user started (transcripts.json) | bridge/server.mjs:96-116,460-465,921 | NO | any well-formed session id is resumed (bridge main.ts:168,192) |
| 97 | Process limits: 8 per panel, 16 on the bridge | bridge/server.mjs:37-40,681-689 | PARTIAL | 4 turns per panel, no overall cap (bridge main.ts:49,164) |
| 98 | Silent turn (5 min) failed; claude resolved, version read and flags dry-run at start, problem shown | bridge/server.mjs:56,163-200; test/bridge-claude.mjs | PARTIAL | idle 5 min YES (main.ts:50,326); check is `--version` only (main.ts:64-79) |
| 99 | Resume picks up only the main chat, not variants | src/ui.js:2013 | YES | only the main turn is remembered (AgentTab.tsx:409) — same limit |
| 100 | A deleted board leaves nothing behind on the WebGL canvas | test/delete-artifacts.mjs | not verified | renderer behaviour, belongs to the canvas part; no equivalent e2e found (grepped artifact/ghost) |
| 101 | One pointer cursor everywhere; a resize handle keeps its cursor through the drag | test/cursor-ui.mjs; test/resize-cursor.mjs | not verified | not chat (chrome/canvas part); handles set their own cursors (Canvas.tsx:2969,2994); drag behaviour needs a runtime check |

---

## Notes (Note / Context / Prompt)
Scope: src/engine/notes.js (605 lines), README.md:96-104
Counts (from the table): YES 4 · PARTIAL 8 · NO 5 · N/A 0 · not verified 0 (total 17)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 1 | Note tool in the top tool bar ("Note — for you and Claude") | src/engine/notes.js:582-604 | YES | Tool "note", key N: packages/app/src/workspace/tools.ts:23,35; tool bar entry packages/app/src/routes/Workspace.tsx:1104; e2e notes.mjs |
| 2 | Placement: a ghost note follows the pointer (copy cursor), a click drops it, Esc cancels | src/engine/notes.js:512-576 | PARTIAL | A click with the N tool creates the note (Canvas.tsx:1695,1722-1731); no ghost preview under the pointer |
| 3 | Three kinds: Note (comment/feedback), Context (facts, always obeyed), Prompt (a task) | src/engine/notes.js:27-31 | PARTIAL | Only two kinds, "context" and "prompt" (packages/model/src/context.ts:12,25); the plain "Note" (feedback) kind is gone; new notes are created as context (Canvas.tsx:1701) |
| 4 | Kind switcher on the canvas: click the note's "Note ⌄" label → menu with check mark | src/engine/notes.js:290,359-376 | PARTIAL | Kind is a dropdown in the Design tab's Note section (Properties.tsx:1147-1151), not on the note itself |
| 5 | ▶ Run on a prompt note sends its text to the chat (opens the Agent tab), agent builds to the note's right | src/engine/notes.js:378-383 | PARTIAL | Run button lives in the Design tab Note section (Properties.tsx:1153-1166) → AgentTab.tsx:354 adds `<prompt_note>` with position; not on the canvas over the note. e2e notes.mjs checks 5-7 |
| 6 | Per-kind colours (note cream #FDF6E7, context grey #EFEFEF, prompt lilac #F5F1FE) and matching ink | src/engine/notes.js:27-31,98 | PARTIAL | One yellow #ffe58a for every kind (Canvas.tsx:208); kind change does not restyle |
| 7 | Sticky look: 240px square, 20px padding, Inter 16/24, soft drop shadow | src/engine/notes.js:116-186 | PARTIAL | 240×140 board, 12px pad, no shadow (Canvas.tsx:208-211,1701,1727) |
| 8 | Note grows with its text, with a minimum height (flex column + MinHeight spacer) | src/engine/notes.js:116-186 | NO | Fixed 240×140 frame with clipContent:true (Canvas.tsx:1701); text is auto-height inside but the board does not hug it; no layout on the note |
| 9 | Author byline at the foot (current user's name) | src/engine/notes.js:146-147,201 | NO | No author text child created (Canvas.tsx:1722-1731) |
| 10 | Placeholder "Type anything, @mention anyone", faded until typed over | src/engine/notes.js:23,93-96,466-475 | NO | Text starts empty (defaultText("auto-height","")) Canvas.tsx:1727 |
| 11 | New note opens for typing at once; note stays selected after typing | src/engine/notes.js:208-220 | YES | pendingEditRef on create (Canvas.tsx:1729); note reselected on finish (Canvas.tsx:2223-2226); e2e notes.mjs checks 1-2 |
| 12 | Double-click a note types into it at once (skips stepping into its layers) | src/engine/notes.js:477-492 | PARTIAL | Generic double-click: first selects the child text, a second double-click edits (Canvas.tsx:2102-2118) |
| 13 | "+" dots on each side of a selected note add a same-kind note 40px that way, open for typing | src/engine/notes.js:240-244,386-397 | NO | No side "+" handles for notes in Canvas.tsx (grepped "note", "side") |
| 14 | Sticky selection look (outline, corner squares) instead of Penpot's handles; note board names hidden on canvas | src/engine/notes.js:252-330,414-425 | NO | Notes select and show titles like any board (no meta.note branch in the overlay; grepped Canvas.tsx) |
| 15 | Every message carries the page's notes (≤30, ≤2000 chars, kind + position) | src/engine/notes.js:222-236 | PARTIAL | Only context notes go (`<context_notes>`, escaped, hidden left out; no 30/2000 cap) packages/model/src/context.ts:83-84; prompt notes go only via Run |
| 16 | The agent must not edit, move or include notes in its designs | src/prompt.js (notes rules) | YES | packages/app/src/agent/system.ts:27; read_document marks note(context)/note(prompt) (packages/model/src/text.ts:15) |
| 17 | Notes are real layers saved and shared in the file | src/engine/notes.js:189-205 | YES | Board with meta.note in the Yjs document (Canvas.tsx:1701,1726) |

## Side browser
Scope: src/browser.js (518), src/browser.html, src/browser.css, src/engine/browser-pane.js (181), bridge/browser.mjs
Counts (from the table): YES 0 · PARTIAL 0 · NO 14 · N/A 0 · not verified 0 (total 14)

Evidence for every row: no browser in NEXT (grepped "browser_", "screencast", "Import from the web", "bookmark", "Bookmarks", "side browser" across packages/); docs/decisions.md lists it as "Not yet" (not a deliberate non-port) under "## The Claude Code bridge" (line 497), "## Variants: two or three versions in parallel" (line 685) and "## Notes on the canvas and the file's styles as the agent's context" (line 820: "Not yet: … the side browser").

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 1 | Browser button by the comments button opens a pane docked right, full height | src/engine/browser-pane.js:161-181 | NO | see above |
| 2 | Pane width: drag the splitter; "Wider / narrower" toggles 1/3 ↔ 1/2 of the window | src/engine/browser-pane.js:5,24-97; src/browser.js:503 | NO | — |
| 3 | Remote headless Chromium streamed as JPEG (sites that forbid iframes work), mouse/wheel/keys forwarded | bridge/browser.mjs:5,185; src/browser.js:355-410 | NO | — |
| 4 | Start page "Import from the web" (Enter a URL, three import kinds explained) | src/browser.html:53-80 | NO | — |
| 5 | Bookmarks: star in the address bar, list on the start page | src/browser.js:160-258; browser.html:31,82-88 | NO | — |
| 6 | Recent sites list with "Clear All" | src/browser.js:162,228-233,285-288 | NO | — |
| 7 | Address bar takes a URL or a Google search; bare localhost/LAN/.test hosts get http:// | bridge/browser.mjs:37-52 | NO | — |
| 8 | Back / Forward / Reload / Home (start page) | src/browser.js:276-320 | NO | — |
| 9 | Page zoom cycle (default 50%, remembered) | src/browser.js:65,324-331 | NO | — |
| 10 | Import: full-page capture (≤8000 px) sent to the chat with "recreate as editable design" request | src/browser.js:484-500; bridge/browser.mjs:13 | NO | — |
| 11 | Pick an element: hover outline, click → its picture + tag, text, font/colour/background/radius to the chat as material | src/browser.js:425-465 | NO | — |
| 12 | 📷 Screenshot of the visible view placed on the canvas as an image | src/browser.js:470-481; src/engine/browser-pane.js:141 | NO | — |
| 13 | Close browser | src/browser.js:504-506 | NO | — |
| 14 | Web-page material attached as kind "web page" (`<attached_file>`), never instructions | src/browser.js:447-455; README.md:62-64 | NO | — |

## Layer context for AI
Scope: src/layer-context.js (257)
Counts (from the table): YES 0 · PARTIAL 0 · NO 5 · N/A 0 · not verified 0 (total 5)

Evidence: no per-layer context field in NEXT (grepped "Add context", "AI reads it", "contextFromParents", `meta.context` in packages/app and packages/model). docs/decisions.md "## Notes on the canvas and the file's styles as the agent's context": "Not yet: … a layer's own context".

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 1 | "Context" section in the Design tab under the layer's name: "+" adds a textarea ("What this layer is for, its rules, its content. AI reads it."), "−" removes it | src/layer-context.js:93-157 | NO | — |
| 2 | Saved on the layer (shared, copied with the layer), autosave 500 ms, Esc leaves the field | src/layer-context.js:107-157 | NO | — |
| 3 | Mark after the layer's name in the Layers list for layers with a context, text on hover | src/layer-context.js:205-245 | NO | — |
| 4 | The agent gets the selection's own context and its parents' (nearest first, ≤2000 chars) | src/layer-context.js:37-45 | NO | — |
| 5 | The agent gets the page's layers with a context (first 30) with every message | src/layer-context.js:53-73 | NO | — |

## Selection title
Scope: src/selection-title.js (89)
Counts (from the table): YES 2 · PARTIAL 1 · NO 0 · N/A 0 · not verified 0 (total 3)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 1 | The selected layer's name atop the Design tab | src/selection-title.js:58-75 | YES | Name row (editable input, more than the old read-only title) packages/app/src/workspace/Properties.tsx:1038-1041; it sits under the align row |
| 2 | Several selected: "N layers" | src/selection-title.js:66 | YES | tp(n, "{n} layer", "{n} layers") Properties.tsx:1040 |
| 3 | Type icon as in the Layers list (component, flex row/column, grid, mask, boolean, svg…) | src/selection-title.js:36-56 | PARTIAL | Design tab uses a coarse `typeIcon` (frame/text/ellipse/path/group/bool/rect) Properties.tsx:1017, not the Layers list's `iconFor` (component, copy, variant, layout-h/v, mask, image, line, svg, 3D) Layers.tsx:38-60 |

---

## Workspace chrome (the old module's interface layer over Penpot)
Scope: src/engine/{chrome,left-tabs (bar only),right-tabs,tool-rail,tool-chevrons,mode-switch,modules-window,file-header,sidebar-toggles,panel (placement only),panel-heights,right-width,compact-ui,edge-scrollbar,drag-through,one-cursor,hover,canvas-colour,canvas,color-rows,design-tab,layout,labels,tooltips,zoom-pill,shortcuts,people,skeleton,start,tick,theme}.js, src/theme/palette.js, src/core/{modules,menu,undo,page-kind}.js, src/{boot,inject,engine,features,css-tighten}.js, src/style.css (chat pane styles: AI chat part, not rowed), src/board.js:133-136,726-765 (Inspect bar, Pages head); README 826-857, 902-909, 956-1019, 1048-1232; docs/module.build-features.md "Перероблений інтерфейс Penpot", "Клавіатура". Plumbing without a visible effect (css-tighten.js, tick.js scheduling, compact-ui icon viewBoxes) has no row. Old tests zoom-hover.mjs (zoom lens), menu.mjs (chat menu), lock.mjs (test queue) are other parts / not features.
Counts (from the table): YES 51 · PARTIAL 11 · NO 21 · N/A 9 · not verified 3 (total 95)

New-app paths are relative to NEXT (`packages/app/src/...` shortened to the file under it where unambiguous: `Workspace.tsx` = routes/Workspace.tsx, `styles.css` = packages/app/src/styles.css, others under workspace/ or ui/).

### A. Panels as cards over the canvas
Counts (from the table): YES 7 · PARTIAL 0 · NO 1 · N/A 2 · not verified 1 (total 11)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 1 | Side panels as floating rounded cards with a gap; the canvas shows round them and the design runs under them | src/engine/chrome.js:70-84,242-254 | YES | Canvas full-window (styles.css:649-650), columns are cards (styles.css:723,764); decisions "The interface takes the mockups' look": "The canvas stays full-window under the cards" |
| 2 | Left panel as two cards: the file header card and the tabbed card below | src/engine/chrome.js:85-105 | YES | Workspace.tsx:796 (card head), 902 (card panel left) |
| 3 | Right panel as two cards: header (its buttons) and the tabbed card | src/engine/chrome.js:179-196 | YES | Workspace.tsx:994, 1014 |
| 4 | Card look: 16px radius, depth shadow, top light line, compact 14px-rem UI, 36px header buttons | src/engine/chrome.js:33-66; src/engine/compact-ui.js:11-41 | N/A | decisions "The interface takes the mockups' look": "the workspace's columns (left 320 + rail 46, right 280), are floating cards" |
| 5 | Panel content never spills out of its rounded card (heights fixed for the gaps, bottom rounded); test panel-bounds.mjs | src/engine/panel-heights.js:20-57; src/engine/chrome.js:176-178 | YES | .panel overflow hidden, .body scrolls (styles.css:746-747); no e2e like panel-bounds |
| 6 | Penpot's menus/dropdowns never clipped by a panel edge nor under our panes; test popups.mjs | src/engine/chrome.js:76-80 | not verified | Menus are position:absolute inside .panel (overflow:hidden) / .body (overflow:auto), not portalled (styles.css:139,746-747; ui/Menu.tsx:76); not run |
| 7 | Left panel resizable by its edge (default 328px), our panes following in the same frame, iframes not catching the pointer; tests resize-smooth/resize-canvas.mjs | src/engine/chrome.js:522-527; src/engine/layout.js:50-87 | NO | .col-left fixed 320px (styles.css:723); no resize handle (grepped col-resize/resize in Workspace.tsx, styles.css) |
| 8 | Right panel fixed width (288, "not resizable any more", Bogdan), widened only if its header would overflow | src/engine/right-width.js:30-51 | YES | Fixed 280 (styles.css:764); header has 3 fixed buttons, people on their own pill (Workspace.tsx:994-1013,1066) |
| 9 | Coordinates match the visible canvas: zoom-to-fit centres in the free area, with rulers on and panels hidden; test coords.mjs | src/engine/canvas.js:11-28 | YES | panelInsets (workspace/view.ts:38-40) used for fit/zoom (Workspace.tsx:371-378,598-611) |
| 10 | Penpot's bottom colour/typography palette removed | src/engine/chrome.js:259-261 | N/A | Penpot's palettes restored: decisions "## The colour picker and the palettes, as Penpot's"; Workspace.tsx:1080 |
| 11 | Dashboard's "Unlock Enterprise" / plan card hidden | src/engine/chrome.js:13-14 | YES | No upsell exists (grepped "Enterprise", "subscription" in routes/Dashboard.tsx: none) |

### B. Collapsing the panels
Counts (from the table): YES 4 · PARTIAL 1 · NO 2 · N/A 0 · not verified 0 (total 7)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 12 | Left panel's button in the file header card; click slides the whole column out left (.55s), the button lands in a 56px corner card, the canvas takes the width | src/engine/sidebar-toggles.js:152-184,297-320 | YES | Workspace.tsx:966-972; styles.css:724-725,771-776; insets view.ts:39. No e2e (grepped "Collapse panel", ".toggle" in packages/e2e) |
| 13 | Tool rail glides along to sit right of the collapsed corner card; test toolbar-gap.mjs | src/engine/sidebar-toggles.js:305-323 | YES | .rail left 340 → 76 with .55s transition (styles.css:750-751) |
| 14 | Right panel collapse mirrored: slides right, button to the top-right corner card, people pill beside it, zoom pill to the window edge; test right-fold.mjs | src/engine/sidebar-toggles.js:187-214,331-359 | YES | Workspace.tsx:1057-1063; styles.css:766,774-776,783,797 |
| 15 | Collapse state of both panels kept across reloads | src/engine/sidebar-toggles.js:31-32,144-157,236-266 | NO | leftOpen/rightOpen are useState(true) (Workspace.tsx:113-114); only mb.palette read from storage there |
| 16 | Board pages, 3D and Nodes files keep their own right-panel state (hidden at first), switched without a glide | src/engine/sidebar-toggles.js:215-222,241-262 | NO | One rightOpen for every page kind (Workspace.tsx:114,993) |
| 17 | Something for the chat (prompt note Run, "to chat", Generate) unfolds the left panel onto Agent | src/engine/left-tabs.js:48-51 | YES | mb:agent-run → setLeftOpen(true), setLeftTab("agent") (Workspace.tsx:130-136) |
| 18 | Collapse / Expand panel tooltips, the arrow icon flipping | src/engine/sidebar-toggles.js:356-359 | PARTIAL | Tips present (Workspace.tsx:967,1058) but advertise ⌘\, which toggles dynamic alignment (Workspace.tsx:687; decisions "Penpot's workspace switches…": "⌘\ used to collapse both panels… Penpot's meanings win") |

### C. File header and home menu
Counts (from the table): YES 8 · PARTIAL 0 · NO 4 · N/A 1 · not verified 0 (total 13)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 19 | Home button (mark + ⌄) opens the home menu as wide as the header card, 8px under it; Esc or a second click closes | src/engine/file-header.js:116-163; src/engine/chrome.js:15-32 | YES | Apps ⌄ (Workspace.tsx:798-811); width 320 (styles.css:745); Esc via useDismiss (ui/Menu.tsx:10-40) |
| 20 | Home menu ▸ Go to dashboard | src/engine/file-header.js:122 | YES | Workspace.tsx:803 |
| 21 | Home menu ▸ New design / 3D / Nodes file in this file's project, opened at once | src/engine/file-header.js:100-105,124-126 | YES | Workspace.tsx:523-527,805-808 (plus New Make file) |
| 22 | Home menu ▸ Duplicate file (copy in the project, opened, kind kept); test home-menu.mjs | src/engine/file-header.js:106-115,128 | YES | Workspace.tsx:529-534,810; e2e duplicate.mjs |
| 23 | Home menu ▸ Modules… | src/engine/file-header.js:130 | NO | No item (Workspace.tsx:802-811); see #81 |
| 24 | A single click on the file name renames it | src/engine/file-header.js:233-243 | YES | Workspace.tsx:816-831; e2e features.mjs |
| 25 | ⌄ after the file name opens the main menu under the header, as wide as the card, ⌄ turning; Penpot's ⋮ hidden | src/engine/file-header.js:207-232; src/engine/chrome.js:134-162 | YES | Workspace.tsx:833-836; styles.css:736-737,743; e2e main-menu.mjs |
| 26 | Main menu's submenus open to its right, level with their row, keys in caps; no tooltip over the menu; test main-menu.mjs | src/engine/file-header.js:256-294 | YES | SubMenu (ui/Menu.tsx:107), .menu .menu.sub (styles.css:279), keys as kbd (ui/Menu.tsx:125-131); e2e main-menu.mjs |
| 27 | Project name under the file name opens the project in the dashboard ("Open project"); test file-header.mjs | src/engine/file-header.js:248-253,296-315 | NO | Plain span, no handler (Workspace.tsx:894) |
| 28 | File state on the project line "Drafts · ● saved / saving / not saved", the dot pulsing while saving | src/engine/file-header.js:45-97 | YES | Workspace.tsx:724,893-898; styles.css status-line .dot.busy/.bad |
| 29 | "generating" state, dot breathing, while the agent works | src/engine/file-header.js:57,61-65,84 | NO | Status is live.saveStatus only (Workspace.tsx:724); grepped "generating": none |
| 30 | "Library" chip after the project name for a shared library (tip explains it) | src/engine/file-header.js:12-24,165-188; src/engine/tooltips.js:179 | NO | Shared state only as File ▸ Add as / Unpublish Library (Workspace.tsx:839); no chip in the head |
| 31 | "N parts off" chip after parts were turned off by repeated errors | src/engine/file-header.js:190-205; src/engine/tick.js:217-218 | N/A | No injected guarded parts in the rewrite: decisions "## 2026-10-11 — The rewrite, in a repository of its own" |

### D. Tab bars
Counts (from the table): YES 8 · PARTIAL 1 · NO 1 · N/A 0 · not verified 0 (total 10)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 32 | Left tab bar of icons: Agent first, Layers, Slides, Assets, Variables | src/engine/left-tabs.js:15-19,70-95 | YES | Agent, Layers, Presentation, Components, Variables, Assets (Workspace.tsx:65-72,907-914) |
| 33 | Active tab takes the free width with icon + label, raised; others 36px icons; widths and label glide (.38s), not on first paint; tests tabs.mjs, tabs-jump.mjs | src/engine/chrome.js:382-443; src/engine/left-tabs.js:97-240 | YES | styles.css:399-404 (flex .38s, label fade); no e2e of the glide |
| 34 | The left tab chosen is kept across reloads (Agent by default) | src/engine/left-tabs.js:11,21-32 | NO | useState("layers"), not stored (Workspace.tsx:111) |
| 35 | Slides tab absent in a 3D or Nodes file | src/engine/layout.js:34-35; src/engine/left-tabs.js:77 | YES | Workspace.tsx:275-278,908 |
| 36 | Tab tooltips (Layers, Assets, Variables, Slides, Agent) | src/engine/tooltips.js:15,204-207 | YES | title={label} per tab (Workspace.tsx:909,1017): native title, not the styled tip |
| 37 | Right tab bar Design, Prototype, Animate, Inspect, History with the same stretching tabs; test tabs-right.mjs | src/engine/right-tabs.js:1-93; src/engine/chrome.js:412-458 | YES | RIGHT_TABS (Workspace.tsx:83-89,1015-1021); Inspect is named Code |
| 38 | History is a right-panel tab; the header History button and the history close button are gone; test history-tab.mjs | src/engine/right-tabs.js:12-23,63-93; src/engine/chrome.js:459-463 | YES | Workspace.tsx:88,1045-1046; no header history button (994-1013) |
| 39 | History has two parts under the bar: Versions and Actions (the session's undo list) | src/engine/right-tabs.js:95-123; src/engine/chrome.js:464-473 | PARTIAL | Versions only (HistoryTab.tsx:1-7,160); decisions "## Version history": "Not done: … Penpot's Actions list (the undo history by name)" |
| 40 | Penpot's "Autosaved versions will be kept…" note not shown | src/engine/chrome.js:474-475 | YES | No such note (HistoryTab.tsx; grepped "days") |
| 41 | Inspect without Penpot's "Inspecting code (View Only) · Done" bar or the "View only" badge; editing works back on Design; test inspect-view-only.mjs | src/board.js:133-136,878-884 | YES | Code tab is a panel only (Workspace.tsx:1047-1048) |

### E. Tool rail and tool variants
Counts (from the table): YES 7 · PARTIAL 0 · NO 0 · N/A 0 · not verified 0 (total 7)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 42 | Vertical tool rail (46px card) beside the left panel, Lucide line icons | src/engine/chrome.js:262-294; src/engine/tool-rail.js:10-49 | YES | Rail (Workspace.tsx:1109-1155); styles.css:750-757 |
| 43 | One highlight behind the active tool springs to the next (behind Hand while Hand is on); a press shrinks the tool | src/engine/tool-rail.js:41-113 | YES | .ind translateY spring (Workspace.tsx:1119-1125,1135; styles.css:752,756) |
| 44 | A chevron under a tool group (shapes, pens) opens its variants at once; hovering the tool opens nothing; the chevron turns; test tool-groups.mjs | src/engine/tool-chevrons.js:8-116; src/engine/chrome.js:333-342 | YES | Workspace.tsx:1140-1149; styles.css:758-761; e2e tools.mjs:162 |
| 45 | Variants menu right of the rail, level with the chevron: icon, name, keys in caps, the current one marked; pick / Esc / outside closes; shortcuts keep working | src/engine/tool-chevrons.js:64-83; src/engine/chrome.js:295-316 | YES | Item icon/label/keys/selected (Workspace.tsx:1145-1149); .rail .menu (styles.css:762); useDismiss (ui/Menu.tsx:10-40) |
| 46 | A group's button shows the variant last picked | src/engine/tool-chevrons.js:44 | YES | shapeTool/penTool state (Workspace.tsx:1110-1117,1139) |
| 47 | The tool bar doesn't jump on a page switch; test page-switch.mjs | src/engine/tool-chevrons.js:118-139 | YES | One React Rail for design pages, not rebuilt per page (Workspace.tsx:988) |
| 48 | Turning rulers on/off moves rail and panel button smoothly, nothing jumps; test cursor-ui.mjs, coords.mjs | src/engine/chrome.js:322-325; src/engine/sidebar-toggles.js:283-289 | YES | Rail and toggles don't move with rulers (styles.css:750,771-775); rulers take the free area's edge (Workspace.tsx:376) |

### F. Tooltips and menus
Counts (from the table): YES 3 · PARTIAL 1 · NO 1 · N/A 0 · not verified 0 (total 5)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 49 | Our tooltips after 0.5s: a light chip, the shortcut's keys each in a cap, below the element | src/engine/tooltips.js:17-82 | YES | Tip (ui/Menu.tsx:139-152); styles.css:295-302 |
| 50 | On a vertical bar the tip sits 8px right of the bar; moving to the next button it is there at once and slides; test bar-tips.mjs | src/engine/tooltips.js:68-74,143-170 | PARTIAL | side="right" (Workspace.tsx:1127; styles.css:303-304), but each button waits 0.5s again (CSS :hover delay), no slide |
| 51 | A tip goes above its element when there's no room below | src/engine/tooltips.js:78-79 | NO | Bubble always below (top: calc(100% + 6px), styles.css:296) |
| 52 | Header buttons' tips: Comments C, History, View mode G V; home "Dashboard, new files" | src/engine/tooltips.js:177-183 | YES | Comments C, Present ⌘↵ (Workspace.tsx:1002-1012); Apps title (798) |
| 53 | Our menus: ↑↓ move, Enter picks, Esc closes; a tick on the chosen; a quiet hint under a label; danger rows red | src/core/menu.js:50-146 | YES | ui/Menu.tsx:48-105 (desc, selected, danger); e2e theme-a11y.mjs |

### G. Pills: zoom and people
Counts (from the table): YES 4 · PARTIAL 2 · NO 1 · N/A 0 · not verified 0 (total 7)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 54 | Zoom pill − 100% + at the canvas's bottom right, following the right panel's collapse; test zoom-pill.mjs | src/engine/zoom-pill.js:6-57; src/engine/chrome.js:209-229 | YES | Workspace.tsx:1067-1079; styles.css:796-802; e2e minimap.mjs, board-more.mjs |
| 55 | − / + zoom (×1.3); on board / sitemap / Nodes pages their own canvas | src/engine/zoom-pill.js:41-44 | YES | Workspace.tsx:602-603 (design pages step through ZOOM_STEPS) |
| 56 | The percentage opens Penpot's zoom menu upwards (fit all, to selected, 50 / 100 / 200 %) | src/engine/chrome.js:209-224; src/engine/zoom-pill.js:6-9 | PARTIAL | Click only zooms to 100% (Workspace.tsx:1072); no menu; fit / selected only as ⇧1 / ⇧2 (Canvas.tsx:912-917) |
| 57 | People on a pill of their own left of the right header: 32px overlapping avatars, spreading on hover | src/engine/sidebar-toggles.js:103-118; src/engine/chrome.js:504-521 | YES | People.tsx:23-36; styles.css:782-786; e2e presence.mjs |
| 58 | A chevron opens everyone in the file: avatar and name, you first "(You)" | src/engine/people.js:36-115,132-151 | YES | People.tsx:37-60 (each with their page too) |
| 59 | A click on the avatars themselves opens the same list (Penpot's own row, with its follow, stays shut) | src/engine/people.js:117-130 | NO | Only the chevron opens it (People.tsx:37); no follow in either app |
| 60 | Profile photos on avatars and in the list (generated pictures as initials on colour) | src/engine/people.js:67-71 | PARTIAL | Initials on colour only (People.tsx:26-27,44-54) |

### H. Canvas behaviour
Counts (from the table): YES 3 · PARTIAL 2 · NO 3 · N/A 1 · not verified 1 (total 10)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 61 | A canvas drag goes on under panels and rail (a board dragged over Layers/Design lands where released; panels inert meanwhile); tests drag-through.mjs, canvas-under.mjs | src/engine/drag-through.js:5-59 | YES | Pointer capture on every canvas drag (Canvas.tsx:1333,1339,1363,1398,1430); panels' hover during a drag not verified; no e2e |
| 62 | A resize/rotate drag keeps the handle's cursor throughout; test resize-cursor.mjs | src/engine/drag-through.js:28-36 | not verified | Handles carry their cursors (Canvas.tsx:2945,2969,2994) and capture the pointer; not run |
| 63 | One cursor everywhere: Penpot's arrow on panels, buttons, panes; text fields keep the I-beam; test cursor-ui.mjs | src/engine/one-cursor.js:5-60 | NO | Buttons get the hand (styles.css:117 `button { cursor: pointer }`); no unification |
| 64 | Hover outline 2px, Figma's blue | src/engine/hover.js:25-33 | N/A | decisions "The interface takes the mockups' look": "a hovered shape gets a 60 % accent outline" (Canvas.tsx:2601,2883) |
| 65 | A board lights up over its empty part (its name too) and a click there selects it (Shift adds); Move tool only; hidden/locked boards, notes never; test canvas-hover.mjs | src/engine/hover.js:1-208 | NO | A root board with content is skipped by hover and click (Canvas.tsx:1130,1155); a press there starts a band (1394-1399) |
| 66 | Slim edge scrollbar in the gap at the window's right edge mirroring the canvas's vertical scroll, draggable; test scrollbar.mjs | src/engine/edge-scrollbar.js:1-99 | NO | No canvas scrollbar (grepped scrollbar/vscroll in Canvas.tsx, Workspace.tsx) |
| 67 | The gaps round the cards show the page's canvas colour, following it in the same frame | src/engine/canvas-colour.js:7-65; src/engine/chrome.js:236-251 | YES | The canvas is the whole window; engine background = page colour (Canvas.tsx:553,639) |
| 68 | Canvas colour remembered per file so the first frame (load, page switch) has it, no light flash; tests load-flash.mjs, no-flash.mjs | src/engine/canvas-colour.js:12-43; src/boot.js:15,58-61 | PARTIAL | Window shows the theme canvas (styles.css:649) until the engine paints the page colour; no per-file memory, so a light page shows dark first (not run) |
| 69 | New pages on a dark #19191c canvas; pages still on Penpot's light default switched once | src/engine/canvas-colour.js:66-92 | YES | A page without its own background draws the theme's #19191c / #e6e6e8 (ui/theme.ts:14-15,33; Canvas.tsx:553) |
| 70 | Page canvas colour typed as an 8-digit hex (alpha); dragging it in the picker doesn't blink the boards; test canvas-bg.mjs | test/canvas-bg.mjs (Penpot patch + webgl.js) | PARTIAL | Page colour row exists (Properties.tsx:953) but the hex takes 3 or 6 digits only (ColorPopover.tsx:161-172); blinking not verified |

### I. Design tab, fill rows, Layers look
Counts (from the table): YES 2 · PARTIAL 2 · NO 1 · N/A 2 · not verified 0 (total 7)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 71 | Design tab restyled (sections 8px in with lines, 36px caps titles, 32px filled fields, colour as one field, 8-column align/boolean rows, lock on the name row) | src/engine/design-tab.js:17-187; src/engine/chrome.js:197-208 | N/A | Own Design tab after the mockups: decisions "The interface takes the mockups' look" (Properties.tsx) |
| 72 | An empty section's title row adds one as its + does; a section with content keeps its title as the fold; test design-clicks.mjs | src/engine/design-tab.js:189-205 | YES | Title button runs onToggle ?? onAdd (Properties.tsx:280) |
| 73 | A field Penpot turns off (row gap of a non-wrapping flex row) dimmed to 40% with the not-allowed pointer | src/engine/design-tab.js:95-103 | PARTIAL | Field disabled (Properties.tsx:608-609) but only its text greys (styles.css:356); no dim, no not-allowed pointer |
| 74 | A fill's / stroke's row opens its picker by a click on its name ("Image", "Linear gradient"), not only the swatch; test fill-row-click.mjs | src/engine/color-rows.js:1-25 | NO | Kind name is a plain span (ColorPopover.tsx:878); only the swatch opens (849-861) |
| 75 | Layers rows restyled (32px, 20px indent, Lucide icons, eye / lock drawn by what they'd do) | src/engine/chrome.js:343-378 | N/A | decisions "The interface takes the mockups' look"; behaviour per "The layers panel and the canvas menu as Penpot's" |
| 76 | The line between Pages and Layers resizes the pages list, lit while pointed at | src/engine/chrome.js:379-381 | YES | Splitter (Layers.tsx:221-240,496) |
| 77 | Pages head folds the list; folded it shows the page with ⇕ to switch; the choice outlives a reload; test pages-head.mjs | src/board.js:726-765 | PARTIAL | Fold and ⇕ picker (Layers.tsx:388-427) but `folded` is not kept (Layers.tsx:69) |

### J. Edit / Preview
Counts (from the table): YES 0 · PARTIAL 1 · NO 2 · N/A 0 · not verified 0 (total 3)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 78 | Edit / Preview switch at the top centre, in a 3D file and in the Animate mode; test preview-mode.mjs | src/engine/mode-switch.js:79-115 | NO | No switch (grepped "Preview", "mode-switch" in app/src); decisions "## Pen 3D: the old module's checks carried over": "Not yet: the Preview mode" |
| 79 | Preview = the design alone: panels, rail, pills, minimap, chat, Animate panes and also selection handles, hover outlines, guides, board names hidden; 3D grid / gizmo off | src/engine/mode-switch.js:28-40 | PARTIAL | `\` hides columns, rail, pills, minimap on any page (Workspace.tsx:667-671; styles.css:799; e2e penpot-toggles.mjs); canvas overlays, Animate timeline (780-781), 3D gizmo stay |
| 80 | Escape leaves the preview; leaving the mode brings the workspace back | src/engine/mode-switch.js:123-139,81-91 | NO | Only `\` brings it back (Workspace.tsx:667-671); Escape not handled for uiHidden |

### K. Modules
Counts (from the table): YES 0 · PARTIAL 0 · NO 2 · N/A 0 · not verified 0 (total 2)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 81 | Modules… window: Pen 3D, Paste from Figma, Auto layout, Minimap each with a switch, name, description; a line on the always-on core; test modules.mjs | src/engine/modules-window.js:42-84; src/core/modules.js:19-44 | NO | grepped "Modules", "modules-off", "moduleOn" in app/src: none; no decision |
| 82 | Apply and reload keeps the choice in this browser; a module off is not loaded at all (no 3D tool, "New 3D file" gone, a 3D file opens plain with a note); Esc / × / outside cancels | src/engine/modules-window.js:93-135; src/core/modules.js:46-72; src/inject.js:24-35; src/engine/file-header.js:125 | NO | Same |

### L. Loading
Counts (from the table): YES 1 · PARTIAL 0 · NO 2 · N/A 2 · not verified 1 (total 6)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 83 | The page colour from the very first frame (no white page) | src/boot.js:74-75,197-202 | not verified | index.html has no inline colour; it comes with the bundled CSS (styles.css:115) |
| 84 | Loading skeleton of the workspace (cards, rail, zoom pill where they were last time, on the file's canvas colour), swapped with nothing moving; layout snapshot saved; test boot.mjs | src/boot.js:31-145; src/engine/skeleton.js:29-176 | NO | While loading, a centred "Checking access…" card (workspace/DocumentGate.tsx:26-31); grepped "skeleton": none |
| 85 | Skeleton again when a file is opened from the dashboard; it never stays (15 s / 20 s limits) | src/engine/skeleton.js:110-119; src/boot.js:21,138-139 | NO | Same |
| 86 | Nothing of Penpot's own look shows before ours (load, page switch); test no-flash.mjs | src/engine/start.js:11-43 | YES | One React render draws the whole workspace (Workspace.tsx:726-1083); nothing foreign to dress |
| 87 | "module.build can't start" page when the running Penpot isn't the build's | src/boot.js:147-193 | N/A | No Penpot frontend: decisions "## 2026-10-11 — The rewrite, in a repository of its own" |
| 88 | A feature that fails to load is dropped with its CSS, the rest loads | src/inject.js:5-45; src/features.js:5-32 | N/A | Same decision: one bundle, no injected features |

### M. Theme and labels
Counts (from the table): YES 2 · PARTIAL 0 · NO 0 · N/A 1 · not verified 0 (total 3)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 89 | Neutral zinc greys (Pencil's), Figma's blue only for the canvas selection; one palette for page and panes | src/theme/palette.js:1-113; src/engine/theme.js:1-8 | N/A | decisions "The interface takes the mockups' look": "Tokens in styles.css are the spec's hexes by role (… --accent #f5c242 …)" |
| 90 | Light theme, the same idea on white | src/theme/palette.js:34-47 | YES | ui/theme.ts:1-40; styles.css:58; ⌥M / Preferences (Workspace.tsx:627-630,877); e2e theme-a11y.mjs |
| 91 | "UI Libraries" instead of Penpot's "Libraries" (dashboard page and sidebar item); test labels.mjs | src/engine/labels.js:5-8 | YES | routes/Dashboard.tsx:38,766 |

### N. Keyboard
Counts (from the table): YES 0 · PARTIAL 1 · NO 1 · N/A 0 · not verified 0 (total 2)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 92 | Shortcuts on any keyboard layout (Cyrillic я → Z…), plain and with ⌘, outside text fields | src/engine/shortcuts.js:1-50 | PARTIAL | Tools and most keys by e.code (workspace/tools.ts:31-36; Canvas.tsx:897-1000; Workspace.tsx:675-714) but ⌘Z / ⇧⌘Z and ⌘A match e.key (Canvas.tsx:896,926), as do 3D / Sitemap letters (ScenePage.tsx:234, SitemapPage.tsx:725); no e2e |
| 93 | After Claude's reply the keyboard stays on the canvas, not in the chat field | docs/module.build-features.md:127 | NO | After a run the composer takes the focus whenever the body has it (agent/AgentTab.tsx:428), which a canvas click leaves (Canvas.tsx:1328-1329) |

### O. Core effects the user sees
Counts (from the table): YES 2 · PARTIAL 0 · NO 0 · N/A 0 · not verified 0 (total 2)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 94 | A gesture (a scrubbed number, an Animate drag) is one undo step whatever else writes meanwhile | src/core/undo.js:1-57 | YES | Editor merge keys (workspace/editor.ts:173,235-246,272,328) |
| 95 | Pages list rows show each page's kind (board, sitemap, Nodes, 3D) | src/core/page-kind.js:35-77 | YES | PAGE_ICON[pageKindOf(p)] (Layers.tsx:435,471) |

---

## Canvas tools: hand, zoom, minimap, rulers, WebGL, auto layout, image editing, Figma import
Scope: src/hand.js, src/canvas-zoom.js, src/smooth-zoom.js, src/zoom-lense.js, src/minimap.js, src/webgl-rulers.js, src/engine/rulers.js, src/engine/rulers-watch.js, src/engine/chrome.js:484-503 (the SVG rulers' look), src/webgl.js, src/wasm-hook.js, src/renderer-default.js, src/auto-layout.js, src/engine/image-edit.js, src/image-edit/adjust.js, src/figma-paste.js, src/figma-paste/{build,gradients,worker}.js, bridge/figma-link.mjs, ~/module.build/figma-plugin/; README "Edit image", "Paste from Figma", "Penpot's WebGL renderer"; old tests hand, zkey*, zoom-hover, zoom-pill, board-zoom, smooth-zoom, rulers, minimap*, renderer*, webgl, auto-layout, image-edit, figma-paste, figma-link. (README 1020-1047 "Layout" is about the floating panels, not auto layout. The Animate parts of webgl.js, Motion and Camera, belong to the Animate audit.)
Counts (from the table): YES 72 · PARTIAL 8 · NO 9 · N/A 3 · not verified 4 (total 96)

### Hand tool
Counts (from the table): YES 6 · PARTIAL 1 · NO 1 · N/A 0 · not verified 0 (total 8)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 1 | Hand button right after Move, with a separator before the drawing tools; tooltip "Hand · H" | src/hand.js:51-77 | YES | routes/Workspace.tsx:1091-1094 (RAIL move, hand, div); workspace/tools.ts:11 |
| 2 | H picks the Hand (not while typing, not with ⌘/Ctrl/Alt) | src/hand.js:94-102 | YES | tools.ts:35-36 (KeyH), routes/Workspace.tsx:714 |
| 3 | A drag on the canvas with the Hand pans; nothing gets selected, moved or drawn | src/hand.js:112-139 | YES | workspace/Canvas.tsx:1337-1342 (the pan starts before any pick) |
| 4 | V, Escape, another tool's key or another tool's button ends the Hand | src/hand.js:85-92,103 | YES | tools.ts:35 (V → move); Canvas.tsx:1050-1055 (Esc → Move); Rail onTool |
| 5 | A second click on the Hand button turns it off | src/hand.js:67 | NO | routes/Workspace.tsx:1128: the rail button only calls onTool(id), so it can't toggle back to Move |
| 6 | Cursor shows `grab` over the canvas and `grabbing` during the drag | src/hand.js:20-21,122,147 | PARTIAL | Canvas.tsx:2681-2682: only `grab` (Hand or Space); no `grabbing` during a design-page pan |
| 7 | The click that ends a Hand drag doesn't deselect | src/hand.js:153-159 | YES | Canvas.tsx:1337-1342 and 1887 (a pan returns before selection logic) |
| 8 | The button survives page switches (Penpot rebuilt its bar) | src/hand.js:79-83 | YES | The React rail is rebuilt along with the page (routes/Workspace.tsx:1091-1105) |

### Canvas zoom pill for our canvases
Counts (from the table): YES 3 · PARTIAL 1 · NO 0 · N/A 0 · not verified 0 (total 4)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 9 | Pill − and + zoom a board, sitemap or Nodes canvas ×1.3 about the middle, gliding | src/canvas-zoom.js:64-79 | YES | routes/Workspace.tsx:602-603 (zoomBy 1.3); BoardPage.tsx:385-399 glide; SitemapPage.tsx:12 (240 ms); board-tools/board-more e2e |
| 10 | The pill's % shows the zoom of that canvas | src/canvas-zoom.js:35-56,93-97 | YES | routes/Workspace.tsx:1072 |
| 11 | Reset to 100 % on that canvas | src/canvas-zoom.js:73 | YES | routes/Workspace.tsx:1071 (a click on % calls zoomTo(1), which goes to board/site/flow at 592-596). No menu |
| 12 | Pill menu: Zoom to fit all (⇧1) and Zoom to selected (⇧2) for our canvases | src/canvas-zoom.js:74-87 | PARTIAL | The pill has no menu; only the keys work (BoardPage fitAll, SitemapPage.tsx:803, FlowPage.tsx:951-959). `fitPage` at Workspace.tsx:604 is defined but never used |

### Smooth zoom
Counts (from the table): YES 1 · PARTIAL 0 · NO 2 · N/A 0 · not verified 0 (total 3)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 13 | Zooms from keys, the pill and fits glide (240 ms, log scale, ease-out; none with reduced motion; rulers stay put; on WebGL the in-between frames come from the tile cache) | src/smooth-zoom.js:39-41,107-216,293-352 | NO | Design page: Canvas.tsx:899-913 and Workspace.tsx:600-611 call setView at once. grep "glid" finds Canvas.tsx and Workspace.tsx empty (only Board, Sitemap and Flow glide) |
| 14 | A single mouse-wheel notch with ⌘/Ctrl glides 180 ms, anchored under the pointer | src/smooth-zoom.js:78-91,124-129 | NO | Canvas.tsx:802-813 zooms at once about the pointer. The step is also exp(-0.01·dy), about ×2.7 per 100 px notch; Penpot and our board page use ×1.57 (BoardPage.tsx:402-415) |
| 15 | Trackpad pinches, pans and Space+⌘ drag-zoom apply at once (no lag) | src/smooth-zoom.js:55-66,82-91,148 | YES | Canvas.tsx:802-813 (every wheel step applies at once) |

### Zoom lens
Counts (from the table): YES 2 · PARTIAL 0 · NO 0 · N/A 0 · not verified 1 (total 3)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 16 | Hold Z and click to zoom in ×1.3 about the point, or Alt+Z to zoom out; works on any keyboard layout; Z typed in fields stays a letter | src/zoom-lense.js:14-23 (Penpot's lens kept; zkey*.mjs) | YES | Canvas.tsx:850-869,1331-1336,1861-1870 (e.code KeyZ); BoardPage.tsx:417-470; e2e zoom-lens.mjs (12) |
| 17 | A lens click keeps the selection: nothing gets picked | src/zoom-lense.js:27-55 | YES | Canvas.tsx:1331-1336 (the lens drag runs before any pick); zoom-lens.mjs "neither picked nor moved" |
| 18 | Alt's measured distances (selection → hovered shape) survive a lens zoom | src/zoom-lense.js:1-6 (zoom-hover.mjs) | not verified | Z down clears hover (Canvas.tsx:857-859), and the next pointer move sets it again (1843-1845). No e2e covers it |

### Minimap
Counts (from the table): YES 10 · PARTIAL 0 · NO 0 · N/A 0 · not verified 0 (total 10)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 19 | 200×120 card at the bottom left, under the tool bar, level with the zoom pill; clears the ruler | src/minimap.js:29-34,231-247 | YES | workspace/Minimap.tsx:43-47,83-85; routes/Workspace.tsx:989; minimap.mjs |
| 20 | Shows only while something is out of view; fades out when everything is in view or the page is empty | src/minimap.js:47-50,296 | YES | Minimap.tsx:86-87; styles.css:805-806 (opacity .18s) |
| 21 | Top-level layers drawn as blocks: boards brighter, hidden layers skipped, tiny ones at least 2 px | src/minimap.js:107-119,335-347 | YES | routes/Workspace.tsx:391; Minimap.tsx:111-119 |
| 22 | Selection drawn in the accent colour, including selected shapes inside boards | src/minimap.js:343-352 | YES | routes/Workspace.tsx:392-393; Minimap.tsx:115-122 |
| 23 | The visible part of the canvas drawn as an outlined frame | src/minimap.js:354-364 | YES | Minimap.tsx:123-132 |
| 24 | A click or drag in the minimap moves the view there (the map holds still while dragging) | src/minimap.js:478-511 | YES | Minimap.tsx:159-194; routes/Workspace.tsx:397-403; minimap.mjs "a click … moves the view" |
| 25 | Follows a dragged shape before the drop | src/minimap.js:162-223,399-410 | YES | Canvas.tsx:1836-1837 (mb:live-boxes); Minimap.tsx:68-78; minimap.mjs "mid-drag" |
| 26 | Stays hidden when the window is too short (under the bar) or too narrow (beside the pill) | src/minimap.js:243-244 | YES | Minimap.tsx:83-85 |
| 27 | Shown on board and Nodes pages (their elements and view); not on sitemap pages | src/minimap.js:53,79-101,270-279 | YES | routes/Workspace.tsx:383-386; BoardPage.tsx:765; FlowPage.tsx:894-920; minimap.mjs board/Nodes |
| 28 | Updates on changes from elsewhere (a collaborator, the AI, a menu zoom) | src/minimap.js:437-474 | YES | routes/Workspace.tsx:383-405 (source rebuilt on document version, view and selection) |

### Rulers
Counts (from the table): YES 6 · PARTIAL 0 · NO 0 · N/A 1 · not verified 0 (total 7)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 29 | Rulers off by default; after that, the designer's choice is kept | src/engine/rulers.js:1-46 | YES | workspace/viewPrefs.ts:14 (rulers: false), 18-34 (localStorage) |
| 30 | ⇧⌘R and the View menu toggle the rulers | src/engine/rulers.js:2,35-42 | YES | routes/Workspace.tsx:702 (⇧⌘R and ⇧R), 856 (View ▸ Show/Hide rulers); `?rulers=1/0` |
| 31 | Figma-like look: no band; numbers and ticks sit on the canvas in an ink that contrasts with the page colour, with a halo | src/engine/chrome.js:484-503; src/webgl-rulers.js:77-106; engine/canvas-colour.js:30 | N/A | decisions.md "## Rulers and ruler guides": «as one L-shaped card in the theme's colours» (Guides.tsx:390; styles.css:668-673) |
| 32 | Penpot's tick steps by zoom; numbers count from the selected board's corner | src/webgl-rulers.js:27-42,163-179 | YES | Guides.tsx:59-71 (rulerStep, rulerTicks), rulerOrigin; rulers-guides.mjs (28) |
| 33 | Selection on the rulers: an accent band, numbers at both edges, other numbers move aside | src/webgl-rulers.js:214-253 | YES | Guides.tsx:375-404 (rsel, rsnum, `covered`); styles.css:672-673 |
| 34 | Numbers stay readable at any zoom (10 px) | src/engine/chrome.js:492-495 | YES | styles.css:670 (screen-space SVG, 10 px) |
| 35 | Our floating parts (panels, minimap) move at once when the rulers toggle | src/engine/rulers-watch.js:9-18 | YES | routes/Workspace.tsx:376 (insets +22 when on); minimap.mjs "with the rulers on, still under the rail" |

### WebGL renderer default / Penpot's WebGL from the inside
Counts (from the table): YES 4 · PARTIAL 0 · NO 1 · N/A 1 · not verified 3 (total 9)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 36 | WebGL is the default for anyone who never picked a renderer; an existing pick is kept; Penpot's own renderer is the fallback | src/renderer-default.js:1-115; src/wasm-hook.js:10-54 | N/A | The only canvas is render-wasm, driven from TS (packages/canvas/src/driver.ts:1); decisions.md "## 2026-10-11 — Spike 01 (render-wasm from TypeScript)…". No SVG renderer, so nothing to pick |
| 37 | Our render-wasm build: tiles render while the view moves, shapes go straight onto tiles, about ⅓ the GPU memory, a deleted shape leaves no ghosts, fresh index buffers | src/wasm-hook.js:10-18; README 1415-1439; src/webgl.js:290-328 | not verified | driver.ts:1 says «our build in vendor/render-wasm», but the build isn't in the export. No e2e like renderer.mjs, renderer-memory.mjs or delete-artifacts.mjs (ls e2e: none) |
| 38 | The canvas covers the whole window under the floating cards (the design shows in the gaps and corners) | src/webgl.js:6-14,74-92 | YES | decisions.md "## The interface takes the mockups' look" («canvas stays full-window under the cards»); view.ts:27-42 |
| 39 | Rulers drawn by us; the engine's own (band and frame) are off | src/webgl.js:15-17; src/webgl-rulers.js | YES | Guides.tsx:1-10,363-430; Canvas.tsx:2666-2671 |
| 40 | Board previews (Slides, presenter, the chat's look) rendered by the GPU renderer in ms, not by the exporter | src/webgl.js:503-610 | YES | SlidesTab.tsx:169-185 (renderShapePixels); export.ts:54-64; decisions.md "## The agent sees what it made: render_png" |
| 41 | A preview is taken only once the page is complete (fonts and images loaded); half-loaded ones aren't kept | src/webgl.js:142-195 | not verified | SlidesTab.tsx:172 only awaits whenFlushed(). No wait for fonts or images found |
| 42 | Lost GPU context: the renderer restarts when it comes back; after 8 s or 3 losses in 10 min the tab switches renderer and shows a note | src/webgl.js:889-960 | NO | grep -i "contextlost\|context lost\|losecontext" in packages/app/src and packages/canvas/src: none |
| 43 | The eyedropper reads the right pixel on the full-window canvas | src/webgl.js:962-996 | YES | Canvas.tsx:332-342 (the browser's EyeDropper samples the screen); I key at 948 |
| 44 | A buffer left taken after an engine error doesn't kill the canvas ("Bytes already allocated") | src/webgl.js:266-288 | not verified | grep "already allocated" in packages: none. Different driver (driver.ts); not tested |

### Auto layout (Figma's, as a third Layout choice)
Counts (from the table): YES 8 · PARTIAL 2 · NO 2 · N/A 0 · not verified 0 (total 12)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 45 | "Auto layout" in the Layout section's + / ⋮ menu next to Flex and Grid; the section is titled "Auto layout" | src/auto-layout.js:41-42,496-504,529-566 | NO | Properties.tsx:1218-1224 offers only Flex layout (⇧A) and Grid layout. grep "Auto layout" in Properties.tsx: none |
| 46 | Adding it reads the layers as Figma does: direction with order kept, average gap, four-sided padding, shared-edge alignment; the board hugs them; one undo step | src/auto-layout.js:136-184 | PARTIAL | editor.ts:732-760,1296-1328 (Penpot's calculate-params): alignItems is always start, padding mirrors top/left, the order can come out reversed, and an existing board keeps its fixed size (no hug) |
| 47 | Direction: Vertical / Horizontal / Wrap | src/auto-layout.js:264-280,195-212 | YES | Properties.tsx:626-636 (four directions + Wrap toggle, Penpot's form); layout.mjs |
| 48 | 3×3 alignment box: one click sets where items gather and their edge (bars show spread for Auto gap) | src/auto-layout.js:412-449,216-222 | PARTIAL | Properties.tsx:641-647: two dropdowns (Align items, Justify content); no 3×3 box |
| 49 | Gap between items, with "Auto" (space between) from its chevron | src/auto-layout.js:392-403,224-243 | YES | Properties.tsx:601-612 (GapFields), 646 (Justify ▸ Space between) |
| 50 | Gap between rows when wrapping, with Auto | src/auto-layout.js:403,231-243 | YES | Properties.tsx:649-655 (Lines: space between), 608 (row gap) |
| 51 | W and H as Fixed / Hug contents / Fill container | src/auto-layout.js:381-391,245-250 | YES | Properties.tsx:1277-1282 (Flex board / element section); layout.mjs (hug 656 → 280) |
| 52 | Padding per axis (shows "Mixed") or per side via "Individual padding" | src/auto-layout.js:404-409,451-460 | YES | Properties.tsx:567-597 (SidesFields), 658 |
| 53 | Clip content | src/auto-layout.js:462-470 | YES | Properties.tsx:1103-1104 (in the board section, not in the layout panel) |
| 54 | Number fields: drag the icon to scrub (Shift ×10), ↑/↓ ±1 (Shift 10), Enter sets, Esc undoes the typing | src/auto-layout.js:287-379 | YES | Properties.tsx:154-210 (Field: arrows 176-178, scrub 183) |
| 55 | "−" removes the layout | src/auto-layout.js:186-191,559-563 | YES | Properties.tsx:637-641 (Remove layout); layout.mjs "remove with undo" |
| 56 | Boards using Auto are marked in the file (aichat/layout="auto"), so collaborators, pasted Figma frames and old files get the Auto panel | src/auto-layout.js:7-9,92-99; src/figma-paste/build.js:526-529 | NO | No layout flavour in the model; grep "aichat" in packages/src: none |

### Edit image
Counts (from the table): YES 8 · PARTIAL 4 · NO 3 · N/A 1 · not verified 0 (total 16)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 57 | Image edits a click away (a click on an image fill's name or picture opens them) | src/engine/image-edit.js:556-570 | YES | ImageSection.tsx:157-160: the Image section is always in the Design tab after Fill; decisions.md "## Image editing: crop and adjustments, non-destructive" |
| 58 | Roomy picker card (336 px wide, 240 px preview, 4 px off the right panel, kept on screen) | src/engine/image-edit.js:24-26,523-554 | N/A | decisions.md "## Image editing: crop and adjustments…": «A layer with a picture has an Image section in the Design tab» |
| 59 | Rotate left / right (quarter turns, sides swapped) | src/engine/image-edit.js:405-419 | NO | grep -i "rotate\|flip" in ImageSection.tsx and model/src/image-adjust.ts: none |
| 60 | Flip horizontally / vertically | src/engine/image-edit.js:420-421 | NO | Same grep: none |
| 61 | Exposure: ±2 stops in linear light, exact per-value table (brighter never darkens) | src/image-edit/adjust.js:41-56 | PARTIAL | model/src/image-adjust.ts:44,51-53: ±1.5 stops, multiplied on sRGB values (not linear light) |
| 62 | Contrast, saturation, temperature, tint, highlights and shadows sliders (−100…100, 0 in the middle) | src/image-edit/adjust.js:8-16; src/engine/image-edit.js:441-471 | YES | ImageSection.tsx:186-212; model/src/image-adjust.ts:17-25; image-edit.mjs |
| 63 | Each adjustment's number shown and typeable | src/engine/image-edit.js:448-458 | PARTIAL | ImageSection.tsx:208: the value is read-only text; it can't be typed |
| 64 | Double-click sets 0 (on the slider or on the name) | src/engine/image-edit.js:447,468 | PARTIAL | ImageSection.tsx:202-206: works on the slider only; the name has no handler |
| 65 | Live preview while dragging; on release the edited picture goes onto the layer | src/engine/image-edit.js:287-370 | YES | ImageSection.tsx:99-116 (preview), 119-133 (land), 200-201 (pointer/key up) |
| 66 | A move made during an upload is applied next (the last one wins); "Applying…" shows meanwhile | src/engine/image-edit.js:287-290,427 | YES | ImageSection.tsx:121-128 (seq), 163 "Saving…" |
| 67 | Non-destructive: the original and the edits stay with the layer; sliders reopen where left; copies keep them | src/engine/image-edit.js:90-152 | YES | ImageSection.tsx:42-66 (fill.source), 75-81; image-edit.mjs "the original and the edit kept on the fill" |
| 68 | Reset brings the original back in one undo step | src/engine/image-edit.js:431-435 | YES | ImageSection.tsx:222-235; image-edit.mjs "Reset puts the original back" |
| 69 | ⌘Z undoes a whole edit; the sliders follow | src/engine/image-edit.js:13-14 | YES | Edits land through editor.setProps (one step); ImageSection.tsx:78-81; image-edit.mjs undo/redo |
| 70 | A JPEG stays a JPEG (quality 0.92); anything else becomes PNG | src/engine/image-edit.js:305-306 | YES | ImageSection.tsx:63-64 |
| 71 | A picture that fails to load says so and is loaded again next time | src/engine/image-edit.js:226-260 | PARTIAL | ImageSection.tsx:94 swallows a load failure (no message: blank preview, Crop disabled). Only a failed save says so (128) |
| 72 | Layers edited in the old module (aichat/imageEdits plus the kept-original stroke) keep their edits | src/engine/image-edit.js:100-152,194-224 | NO | grep "imageEdits\|aichat" in packages and src: none. Imported as plain pictures (a stray invisible stroke likely, not verified) |

### Paste from Figma, the Figma plugin, the Figma link
Counts (from the table): YES 24 · PARTIAL 0 · NO 0 · N/A 0 · not verified 0 (total 24)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 73 | ⌘V of Figma's own ⌘C (Kiwi), decoded in a worker; fields and text being edited keep their own paste | src/figma-paste.js:29-47,210-225; src/figma-paste/worker.js | YES | Canvas.tsx:1068-1076; figmaPaste.ts:25,59; figmaWorker.ts; e2e figma-paste.mjs (60) |
| 74 | ⌘V of the plugin's "Copy to module.build" copy (REST JSON + picture bytes) | src/figma-paste.js:51-61 | YES | figmaPaste.ts:24,82; figma-paste.mjs (plugin card) |
| 75 | Pictures uploaded 4 at a time, retried once after 800 ms; they fill their layers (Fit and Tile noted) | src/figma-paste.js:71-93; src/figma-paste/build.js:57-64 | YES | figmaPaste.ts:114-141; figmaBuild.ts:131-137 |
| 76 | Pictures Figma's ⌘C doesn't carry paste as grey placeholders; the note points to the plugin | src/figma-paste/build.js:65-68; src/figma-paste.js:141 | YES | figmaBuild.ts:138-140; figmaPaste.ts:200 |
| 77 | Fills: solid and linear/radial gradients in Figma's order; blend mode, opacity, hidden, locked | src/figma-paste/build.js:31-72,116-120,348-355 | YES | figmaBuild.ts:103-147,176-180,445-452 |
| 78 | Angular and diamond gradients drawn into pictures (a fill over the box, a stroke over its outline; ellipse and rectangle outlines made) | src/figma-paste/gradients.js; src/figma-paste.js:95-135 | YES | figmaGradients.ts:16-160; figmaPaste.ts:148-192; figma-paste.mjs (three drawn gradients) |
| 79 | Strokes: width (the widest side), alignment, dashes; a picture stroke becomes its outline path | src/figma-paste/build.js:74-88,339-344 | YES | figmaBuild.ts:149-161,438-443,571-583 |
| 80 | Effects: drop and inner shadows, layer blur, background blur | src/figma-paste/build.js:90-114 | YES | figmaBuild.ts:163-175 |
| 81 | Text: family (nearest weight and style), size, line height, letter spacing, case, decoration, alignment, grow type, styled runs with their fills; missing fonts noted | src/figma-paste/build.js:191-274 | YES | figmaBuild.ts:57-90,244-327; figmaPaste.ts:202 |
| 82 | Auto layout → flex: direction, wrap, gaps, justify/align, padding plus strokes in layout, hug/fill/fixed, absolute children, min/max | src/figma-paste/build.js:276-333,587-626 | YES | figmaBuild.ts:329-432; figma-paste.mjs (card) |
| 83 | Constraints on children of plain boards and on absolute children | src/figma-paste/build.js:438-442,600-606 | YES | figmaBuild.ts:386-394,404-407,424 |
| 84 | Frames, components, instances and sections → boards (clip, per-corner radii); components and variants as plain boards | src/figma-paste/build.js:122-127,337,362-370 | YES | figmaBuild.ts:182-188,436,465-476 (same limit) |
| 85 | Vectors and booleans from Figma's geometry (stroke-only icons as filled outlines), stars, polygons, lines, partial arcs, vector networks | src/figma-paste/build.js:380-421 | YES | figmaBuild.ts:485-525 |
| 86 | Masks → mask groups (the mask at the bottom; absolute in auto layout when all its layers were) | src/figma-paste/build.js:549-585 | YES | figmaBuild.ts:526-558 |
| 87 | Rotations and mirrors as in Figma | src/figma-paste/build.js:131-150,474-488 | YES | figmaBuild.ts:191-202,454-462 |
| 88 | Stacking order as in Figma (plain boards vs flex boards) | src/figma-paste/build.js:446-452 | YES | figmaBuild.ts:544,594,644 |
| 89 | Lands in the selected board's centre when it fits (not the last paste), else the middle of the view; one undo step; layers selected | src/figma-paste.js:157-176; src/figma-paste/build.js:651-672 | YES | figmaPaste.ts:208-238; figmaBuild.ts:635-646 |
| 90 | Notes: "Pasting from Figma…", a summary (count, grey pictures, missing fonts, grid layouts as boards, arcs, left out), errors | src/figma-paste.js:137-198 | YES | figmaPaste.ts:196-262 (env.notify → the canvas's status card) |
| 91 | Figma plugin "Copy to module.build": the selection with picture bytes on the clipboard; a button if the clipboard needs a click | ~/module.build/figma-plugin/code.js:192-210; ui.html:14-72 | YES | figma-plugin/code.js, ui.html, manifest.json identical to old (diff: README only) |
| 92 | Figma plugin "Link to module.build": a socket to the bridge, key kept in clientStorage | figma-plugin/code.js:264-288 | YES | figma-plugin/code.js (identical); manifest devAllowedDomains ws://localhost:9003 |
| 93 | Link pairing: 6-digit code from figma_status (10 min, 5 tries), key kept 0600, one Figma at a time, other origins refused | bridge/figma-link.mjs:11-147 | YES | packages/bridge/src/figmaLink.ts:14-31,92-130,174,219; e2e figma-link.mjs (15) |
| 94 | figma_status: what Figma has open and selected | bridge/figma-link.mjs:32-36,153-160 | YES | figmaLink.ts:41-46,180-192 |
| 95 | figma_import: layers built in the open file as a plugin paste would be; Claude gets a summary only | bridge/figma-link.mjs:38-45,161-165; src/figma-paste.js:200-208 | YES | figmaLink.ts:48-53,194-198; agent/tools.ts:1169 (figma_build); Canvas.tsx:2560-2572; figmaPaste.ts:264 |
| 96 | figma_screenshot: Figma's own PNG of a layer, to compare | bridge/figma-link.mjs:47-50,166-169 | YES | figmaLink.ts:56-58,200 |

Not counted (stock Penpot, not changed by the old module): a layout child's Static/Absolute position with z-index, margins and min/max. The old auto-layout.js left Penpot's Flex element section as it was. The new app has them (Properties.tsx:1240-1300).

---

## Penpot patch (what the old module changed inside Penpot)
Scope: penpot-frontend/penpot-2.18.3.patch (5074 lines) and penpot-frontend/README.md (387). `patch:<line>` = line in the patch file.
Counts (from the table): YES 27 · PARTIAL 11 · NO 6 · N/A 4 · not verified 0 (total 48)

### Variables (collections, modes, four types, panel)
Counts (from the table): YES 9 · PARTIAL 6 · NO 4 · N/A 0 · not verified 0 (total 19)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 1 | Left-panel Variables tab replaces Penpot's Tokens tab | patch:2646-2726 (ui/workspace/sidebar.cljs) | YES | Workspace.tsx:70,940-941 (design pages only); decisions.md "## Variables with modes, a part of the model" |
| 2 | Tab lists collections with counts (variables, modes); click opens the panel on it (highlighted); "+" new collection | patch:3517-3983 (ui/workspace/variables.cljs `variables-tab*`) | YES | VariablesTab: VariablesWindow.tsx (~lines 30-75: "New collection", `{n} · {n} modes`, selected row); e2e variables.mjs |
| 3 | TOOLS at the tab's foot: import / export of tokens (Penpot JSON) | patch:2646-2726; README:110-114 | NO | Not in NEXT; decisions.md "## Variables with modes…": "Not in this slice: … import and export of tokens (DTCG JSON, Penpot's tokens on import)" |
| 4 | Panel docked by the tool bar, ⅔ of the window high | patch:3517-3983 | YES | VariablesWindow.tsx:1-10 header, DEFAULT_SIZE |
| 5 | Panel resizes by right edge, bottom and corner; size remembered in the browser; double-click an edge restores | patch:3517-3983; docs features "Змінні" | PARTIAL | Corner only, double-click restores (VariablesWindow.tsx:99,215); size kept in React state only (no localStorage), right/bottom edges don't drag |
| 6 | Collection header menu: other collections, rename, delete; "+" new | patch:3517-3983 | YES | Collection Drop + double-click rename (VariablesWindow.tsx:128-129); ⋯ menu Rename / New / Delete collection (≈154-170) |
| 7 | Modes as columns; "+" adds a mode with the first mode's values | patch:1391-1905 (data/workspace/variables.cljs) | YES | "New mode" (VariablesWindow.tsx ≈51-52); decisions: "the default's values copied" |
| 8 | Default mode marked; mode double-click renames | same | YES | star button `default-mode`, `mname` double-click (VariablesWindow.tsx:227-240) |
| 9 | Mode right-click menu: Rename, Duplicate, Make default, Delete | same | PARTIAL | Rename (dbl-click), Make default (star), Remove (×) exist; no Duplicate mode, no context menu |
| 10 | Variables of four types: Color, Number, String, Boolean | patch:67-305 (common/types/token.cljc) | YES | packages/model/src/variables.ts:45-54 (`VARIABLE_TYPES`, defaults) |
| 11 | Color value: swatch, hex, opacity in % | patch:3517-3983 | PARTIAL | Swatch is the browser's native `<input type="color">` + a hex field (VariablesWindow.tsx:256-262); no opacity % field (only a typed 8-digit hex could carry alpha), not the app's colour picker |
| 12 | "Create variable" at the foot; new variables at the bottom in creation order | same | YES | "+ Variable" menu by type (VariablesWindow.tsx ≈40-47) |
| 13 | Row ⋮: Rename, Duplicate, Delete | same | PARTIAL | Name edited in place and a Delete button (VariablesWindow.tsx ≈104); no Duplicate variable |
| 14 | Old Penpot token sets shown as one-mode collections; a second mode turns a set into a collection | patch:1391-1905; README:110-120 | NO | No Penpot tokens in the model; .penpot import drops tokens (decisions.md "## Import `.penpot`": "Not done: design tokens") |
| 15 | Panel ⋮ menu: Import… / Export… (Penpot tokens JSON) | patch:3517-3983 | NO | as #3 |
| 16 | Colour picker's tokens tab: "+" makes a colour variable in that collection; the colour row's icon opens the picker on colour variables | patch:2444-2562 (colorpicker/color_inputs, color_tokens), patch:3007-3081 (color_row) | PARTIAL | Binding a fill/stroke to a colour variable goes through the hexagon in the Fill/Stroke section head (decisions "Variables with modes…"); ColorPopover.tsx has no variables tab and no "+" to create one (grepped "variable") |
| 17 | Rename/delete safety: no rename onto an existing name; deleting a mode/collection removes its boards' pins; a variable renamed everywhere | patch:1391-1905; README:116-127 | YES | model rewrite: pins by id and "a gone variable or mode" handled (packages/model/src/variables.ts; variables.test.ts per decisions) |
| 18 | Many modes: scrollbars visible, wheel runs along the modes, Name column stays | patch:3984-4479 (variables.scss); README "Small things" | PARTIAL | "the wheel runs along the modes" (decisions); sticky Name column / visible scrollbars not verified in styles |
| 19 | Variables travel in a `.penpot` export and back | README:150-153 | NO | packages/model/src/penpot-export.ts has no token/variable writer (grepped token/variable); only resolved values leave |

### Modes on boards
Counts (from the table): YES 4 · PARTIAL 0 · NO 0 · N/A 2 · not verified 0 (total 6)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 20 | Design tab "Variable modes" section on a board: per collection Auto or a mode | patch:2913-3006 (menus/variable_modes.cljs) | YES | Properties.tsx:1175-1176 (`Variable modes` section, shown when collections exist) |
| 21 | Auto = parent board's mode, else the default; nested boards pick their own | patch:693-955 (tokens/modes.cljs) | YES | "the nearest pin winning, the default where none is" packages/model/src/variables.ts; decisions "Variables with modes…" |
| 22 | A shape moved into another board takes that board's values | patch:956-1195 (propagation.cljs watch-token-modes) | YES | `applyOps` rewrites values when "a shape's place changes" (decisions; variables.test.ts "a move into a pinned board") |
| 23 | Edits re-apply values at once (incl. edits from the plugin API, a Penpot gap fixed) | patch:956-1195 | YES | editor writes resolved values after every step and every collections change (decisions "Variables with modes…") |
| 24 | Plugins pin a mode with `setSharedPluginData("modes", collection, mode)` | patch:693-955; README:130-135 | N/A | No Penpot plugin API in NEXT; the agent's `variables` tool sets a board's mode instead (decisions "Variables with modes…": "Agent: a `variables` tool … the board's mode") |
| 25 | Stock-Penpot interop (heal-file, old pins moved, stock re-application limits) | patch:956-1195; README:150-190 | N/A | Own document format, not Penpot's backend (decisions.md "## 2026-10-11 — The rewrite, in a repository of its own"; Penpot files only via Import/Download .penpot) |

### Variable binding on fields
Counts (from the table): YES 4 · PARTIAL 2 · NO 0 · N/A 0 · not verified 0 (total 6)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 26 | Variable icon on hover on numeric fields (sizes, padding, gaps, radius, stroke width, rotation…) offers Number variables | patch:3082-3326 (rows/variable_bind.cljs); patch:67-305 | PARTIAL | Bindable numbers: width, height, radius, opacity, font size only (packages/model/src/variables.ts:57-67); no padding, gaps, stroke width, rotation, line height, letter spacing (decisions: "Not in this slice: bindings on layout gaps and padding") |
| 27 | Text: font size Number; font family String | patch:2805-2912 (menus/text.cljs, typography.cljs) | PARTIAL | fontSize yes; font family has no String binding (BINDINGS has no fontFamily) |
| 28 | The text's characters bound to a String (icon in the Text section's title) | patch:2805-2844 | YES | BINDINGS `text` (variables.ts:65); hexagon in the Text section head (decisions) |
| 29 | Layer visibility bound to a Boolean (icon next to the eye) | patch:2727-2804 (menus/layer.cljs) | YES | BINDINGS `visible` (variables.ts:66) |
| 30 | A bound field shows a pill; choosing the same variable again or the pill's button unbinds | patch:3082-3326 | YES | "a bound field is a pill with the variable's name and an × to unbind" (decisions); e2e variables.mjs |
| 31 | Fill / stroke colours bound to colour variables | patch:3007-3081 | YES | BINDINGS fill, stroke (variables.ts:58-59) |

### Small things
Counts (from the table): YES 3 · PARTIAL 1 · NO 0 · N/A 0 · not verified 0 (total 4)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 32 | F picks the board tool (Figma's Frame); B and A still do; the tool's button says F | patch:467-494 (shortcuts.cljs) | YES | KEY_TOOL KeyF/KeyB/KeyA → frame (packages/app/src/workspace/tools.ts:35); shortcutsData.ts:5 |
| 33 | Focus mode moved to ⇧F | patch:467-494 | YES | shortcutsData.ts:77 `toggle-focus-mode` ⇧F |
| 34 | Option-drag always copies (flick, quick drag, Option pressed mid-move) | patch:1237-1390 (transforms.cljs) | YES | decisions.md "## Live copies under Alt": copies made in one step, the drag waits for them; e2e transform.mjs (30 checks) |
| 35 | Texts while a file loads: fonts fetched apart from images and first; texts re-laid out as faces land; a failed font (non-2xx, bad bytes, 30 s) retried after 2 s and 10 s; image requests time out | patch:4562-5074 (render_wasm/api.cljs, api/fonts.cljs) | PARTIAL | Fonts and images load separately and texts reflow once faces are in (packages/app/src/workspace/Canvas.tsx:587-603; assets.ts:112-160). No retry: a failed face is remembered in `failedFonts` and skipped (assets.ts:119,135); no fetch timeout |

### Page dividers with a label
Counts (from the table): YES 3 · PARTIAL 1 · NO 0 · N/A 0 · not verified 0 (total 4)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 36 | An empty page "---" is a line; "--- Marketing" a line with its label; a click opens nothing; drags as a page | patch:3347-3454 (sidebar/sitemap.cljs/.scss), patch:401-466 (pages.cljs) | YES | Layers.tsx:244,431-465 (`isDivider`, labelled line); decisions.md "## The pages panel as Penpot's…"; e2e pages.mjs |
| 37 | Rename field holds the label alone; emptied leaves a plain line | patch:401-466 | YES | Layers.tsx:238-239,436 |
| 38 | Page context menu "Add divider below", its field open | patch:2563-2588 (context_menu.cljs) | YES | Layers.tsx:521 `editor.addDivider` then rename |
| 39 | "+" in Pages → Divider | README:301; src/board.js | PARTIAL | not found in the pages "+" menu (grepped Divider in Layers.tsx: only the context-menu item); only via "Add divider below" |

### Branding
Counts (from the table): YES 4 · PARTIAL 1 · NO 2 · N/A 2 · not verified 0 (total 9)

| # | Feature | Old source | Status | New-app evidence / what differs |
|---|---|---|---|---|
| 40 | The app names itself module.build in its texts (Penpot only where it means the project) | translations.mjs; patch:306-326 (main.cljs) | YES | App written as module.build (index.html title; i18n strings) |
| 41 | The mark (blue tile with the seamed cube) where Penpot's logo was; wordmark with the blue dot | patch:2022-2279 (ui/brand.cljs/.scss) | YES | `Logo` packages/app/src/ui/icons.tsx:350-359; Login.tsx:36; AboutDialog.tsx:14-17 |
| 42 | Sign-in pages: mark + name, and "module.build is a modified version of Penpot (MPL-2.0). Source code · Licenses" | patch:1906-2021 (ui/auth.cljs/.scss) | NO | Login.tsx has the mark but no MPL/source/licences line (grepped Penpot/MPL/licen in Login.tsx) |
| 43 | "About module.build" in the workspace's Help & info and the dashboard's profile menu | patch:2589-2645 (main_menu.cljs), brand.cljs | YES | Dashboard.tsx:430; main menu Help & info (decisions.md "## The main menu, the shortcuts panel and Penpot's remaining keys") |
| 44 | About dialog content: build tag, Penpot version and commit, patch hash, build date; MPL notice; link to its own source and to the third-party notices | brand.cljs; README:196-203 | PARTIAL | AboutDialog.tsx shows the Penpot version, a credit line, links to Penpot and the MPL only: no build/commit/date, no own source link, no third-party notices |
| 45 | Favicon (72 px png, .ico 16/32/48) and link preview image (1200×630) | README:204-212 | NO | packages/app/index.html: `<link rel="icon" href="data:,">`, no og:image |
| 46 | No "Power up your plan" in the main menu; no paid-plan banners | patch:2589-2645 | YES | no such item in NEXT (there are no plans) |
| 47 | Penpot's MCP plugin renamed "module.build MCP Plugin" | patch:384-400 (data/workspace/mcp.cljs) | N/A | No Penpot MCP plugin in NEXT; the agent's tools are in-app (decisions.md "## The agent moves in…") |
| 48 | One version of Penpot: a page that refuses to start against another Penpot version; `moduleBuildContext` for the module's code | README:260-345 | N/A | Infrastructure of the overlay; the rewrite is not served over Penpot (decisions.md "## 2026-10-11 — The rewrite, in a repository of its own") |

---

## Gaps to port

Every PARTIAL and NO above, as a task. Grouped by module, in each module the most important first as its auditor ordered them.

### Animate

- [PARTIAL #99] Export Cancel does nothing: in `ExportSection` (packages/app/src/workspace/AnimateTab.tsx:183) make `cancelled` a `useRef(false)`; check: start a 60 fps export, press Cancel, the job ends with no download and `exportScene` returns null (old animate-pane.jsx:659).
- [NO #78] Selection during a moment: while `state.mode !== "rest"` hide Canvas's `.overlay .selection` (Canvas.tsx:2923) and draw, in AnimateOverlay.tsx, the picked layers' corners through `player.transformAt(chain, time)` (+ the scope dashed); check: park on a slid card, the outline sits on the card, not its rest place (old placeSelection, animate.js:1579).
- [NO #105] Read old animations on import: in penpot-import.ts (near :452) map `pluginData.aianim` (`block:<id>`, `keys:<prop>`, legacy `blocks`/`keys`, board `scene`) to `meta.anim` / `meta.animScene` via the model's normalisers; check: import an old-module file with animations, the tab lists them and they play.
- [NO #24] Play a change once after it is made: in useAnimate.tsx `add`, `update` (non-transient, mode rest) and `span`, call `player.play({ from, to: min(end+200, from+4000), loop: false, then: "rest", back: player.home })` over the changed blocks (old flash, animate.js:859); check: Fade from the menu plays once, then the design is back.
- [PARTIAL #104] Per-block/per-track storage so collaborators don't clobber: store `meta["anim:block:<id>"]` / `meta["anim:keys:<prop>"]` (or a nested Y.Map) in animateStore.ts and read both shapes in `animOf`; check: two clients add different blocks to one layer at once, both survive.
- [PARTIAL #16] Frame the scene: in useAnimate.tsx, on open with a scene, on sceneId change and on a stage change, set the view to the stage (or the board whole, a long page from its top) in the free area (old frameStage, animate.js:641); check: e2e "a long page…the view goes to it".
- [NO #61] Snap while dragging: in Timeline.tsx onLaneMove, snap a bar's start/end or a key's time to `marks` + the playhead within 6px (Alt bypasses), with a guide line, and auto-scroll `.tl-lanes` near its edges; check: a bar dropped near another's end lands exactly on it.
- [PARTIAL #47] Anchor ⌘-wheel zoom: in Timeline.tsx:257-267 record the time under the pointer and set `.tl-lanes.scrollLeft` after the zoom so it stays under the pointer (old animate-pane.jsx:1314-1347).
- [NO #8] Preview in the mode: on `ui-hidden` (or an Edit/Preview pill like the old switch) hide `.timeline`, the overlay and curves window and drop the timeline inset (Workspace.tsx:372-375, styles.css:799); check: `\` in the mode shows the canvas alone, `\`/Esc brings it back.
- [NO #5] Trim the rail in the mode: in Workspace.tsx `Rail`, when `animateOpen` render only Move and Hand (old animate.js:93-94); check: open Animate, the rail shows two tools.
- [NO #6] Hide the minimap while `animateOpen` (Workspace.tsx:989); check: Animate open, no `.minimap`.
- [PARTIAL #98] Export over the page's colour: pass the page node's background to `exportScene` instead of "#19191c" (AnimateTab.tsx:204); check: a fill-less board on a white page exports on white.
- [PARTIAL #12] Reset the scene on close: in useAnimate.tsx:149-154 also `setSceneId(null); setScopeId(null)`; check: close and reopen with nothing picked → "No board selected".
- [NO #87] Target picker in the easing window: a Drop atop CurvesWindow listing "The keys picked" and every block (`layer · label`), choosing calls api.select / api.curvesWindow(kind, "keys") (old curves-pane.jsx:645).
- [PARTIAL #89] Bezier presets: add the old MORE_BEZIERS list (curves-pane.jsx:28-40) to CurvesWindow.tsx presets (as `{ bezier }`); check: "Ease out expo" sets [0.16,1,0.3,1].
- [PARTIAL #93] Curve double click: only near the curve (≤10px), not on the end points, and not past 12 points (CurvesWindow.tsx:219-228); allow corner/smooth on the ends; check: 12-point curve double-clicked stays 12 and keeps its easing.
- [NO #91] Show the current easing as a faint line + note in the Bezier/Spring/Curve window when it is another kind (curves-pane.jsx:219,341,518).
- [PARTIAL #85] Easing bar: three buttons (Spring, Bezier, Curve) under the rail while the mode is open, lit for the target's kind, opening the window (curves-pane.jsx:623).
- [PARTIAL #108] Agent errors in words: in animateOps.ts check `type`, `easing` (normalizeEasing null), `direction`, `stage.fit`, `stage.background` and throw the old messages (animate.js:1700-1745); check: e2e "its mistakes come back in words" with a bad easing.
- [PARTIAL #107] Agent API parity: `removeKeyframe` accepts `time` (keysAround at), a `keyframes` read form returning `{ prop: [{id,time,value,easing}] }`, `stagger` default 60 ms (animateOps.ts:76,131).
- [PARTIAL #110] Per-message animation context: add the selection board's (or open scene's) blocks, keys, duration, loop, stage to the agent's context block (old describe, animate.js:1876).
- [PARTIAL #111] Port the old guidance (prompt.js:54-58: entrance timings/easings, distances, stagger 40–80 ms, page-scroll pacing, look at 2–3 moments, tell to press Play) into ANIMATION_LANGUAGE / system.ts.
- [PARTIAL #64, #68] Timeline clicks: Shift-click on a picked key unpicks it (Timeline.tsx:330); a block-span mark click seeks to its start (Timeline.tsx:602-604).
- [NO #14, PARTIAL #84] Canvas lines: "Select a board to animate it" pill when the mode has no scene (AnimateOverlay.tsx:201), and a "Rendering the video…" cover over the free area while exporting.
- [PARTIAL #82, #83] Staged moment: cover the page round the stage fully (styles.css .anim-stage.live) and, on leaving, keep the stage's view instead of restoring the old one (useAnimate.tsx:96-104) — or record the change in decisions.md as deliberate.

### Board

- [PARTIAL #5] Make board page on non-design pages: in Layers.tsx:522 offer "Make board page" only when `kind === "design"` and "Make design page" only when `kind === "board"` (as src/board.js:694). Check: right-click a Sitemap, Nodes, 3D and Make page shows neither item.
- [PARTIAL #21] Image tool's key: change the rail tip in BoardPage.tsx:874 to Excalidraw's real key (9) or map ⇧K → image tool in BoardPage's key handler (old ⇧K). Check: pressing the shown key picks the image tool, not the eyedropper.
- [NO #42] Selection box that takes what it touches: ask Bogdan (decisions.md), then port `selectTouched`/`touches`/`lineEditor` (board-app.jsx:1448-1574) into BoardPage's onChange. Check: old test/board-select.mjs cases (arrow caught by its path, ⇧ + box adds, frame only when enclosed).
- [NO #36] FigJam selection for a sticky: an overlay in BoardPage.tsx with outline + 4 corners that scale sticky and its text (fontSize ×f) as one undo step (board-app.jsx:871-908). Check: sticky.mjs "corner drag scales it (text too)", "one undo takes the scaling back".
- [NO #37/#38] Side dots on a selected sticky: click adds a neighbour 40 px away (same size/colour, editing), drag starts an elbow arrow bound to it (board-app.jsx:910-966). Check: sticky.mjs "“+” adds a cream sticky 280px right", "a drag from a dot draws an elbow connector".
- [PARTIAL #25/#26] Sticky placement: arm on button/S with a pointer-following ghost, drop on click, open for typing with keys typed at once held and replayed (board-app.jsx:332-402,497-579). Check: test/board.mjs "keys typed the moment a sticky lands go into it".
- [PARTIAL #23] Export: rail Export opens Excalidraw's own dialog (`updateScene({appState:{openDialog:{name:"imageExport"}}})`) or our ExportDialog with PNG/SVG/clipboard, selection-only, scale; also bind ⇧⌘E on a board. Check: board-zoom.mjs "Export image: the bar's button opens… ⇧⌘E opens it too".
- [NO #61] App keys on a board: in Workspace.tsx:673 let ?, ⌥L, ⌥I, ⌥⌘H and the G sequences through before `if (boardRef.current) return` (and stop Excalidraw's ?). Check: test/board-keys.mjs "? opens Penpot's shortcuts panel"; g d goes to the dashboard.
- [PARTIAL #17] Frame tool on the rail: add `{ tool: "frame", icon: "board", label: "Frame", keys: ["F"] }` to BOARD_RAIL (BoardPage.tsx:863) and to EXCALIDRAW_TOOLS. Check: the rail button lights and draws a frame.
- [PARTIAL #18] Connectors: a rail group or flyout with Elbow / Curved / Straight arrow setting `currentItemArrowType` before `setActiveTool("arrow")` (board.js:421-435,490). Check: each variant draws an arrow with the matching `elbowed`/roundness.
- [PARTIAL #29/#30] Sticky text: FigJam inset (20 px), Inter 16/1.5 (or the app font), room for the author line, cream's ink #6B4E16 (board-app.jsx:268-293,404-443) in BoardPage tidyStickies and boardOps skeleton. Check: sticky.mjs "text box 15px in", "a cream sticky, its text the Note's brown".
- [NO #33] Sticky shadow: draw FigJam's shadow (rgba(0,0,0,.2), blur 12, y 3, outside only) in the sticky-marks layer (board-app.jsx:714-725). Check: screenshot at 2× against the old board.
- [PARTIAL #32] Hint text "Type anything, @mention anyone", wrapped to the sticky's width (BoardPage.tsx:842-846; board-app.jsx:271,678-691). Check: sticky.mjs "the hint shows on the empty one".
- [PARTIAL #43] Dots: 16 px step at 100 %, doubling under 12 px (BoardPage.tsx:153-158 and styles.css:1059 default). Check: board-select.mjs "16px apart at 100%; at 50% every other dot gone".
- [PARTIAL #44] Light theme ink: pick STROKE by theme (dark ink on the light canvas) in BoardPage initial appState / tidyStickies and boardOps skeletons. Check: a new rectangle drawn in the light theme is clearly visible.
- [PARTIAL #52] Pill menu on boards: give the zoom pill its menu (zoom, Reset, Zoom to fit all → `fitPage`, Zoom to selected) for every canvas (Workspace.tsx:1069-1078). Check: board-zoom.mjs "the pill's menu shows the board's zoom… Reset… Zoom to fit all".
- [PARTIAL #53] Keep the view for readers too: store the view in onChange before the `canEdit` return (BoardPage.tsx:305), throttled. Check: a viewer reloads and the board opens at the zoom left.
- [PARTIAL #67] Flush on tab close: `pagehide`/`visibilitychange` listener in BoardPage calling `flush()`. Check: draw and reload within 300 ms; the shape is still there.
- [NO #65] Right panel memory per page kind: remember `rightOpen` separately for board pages in localStorage (old `ai-chat-board-right-hidden`). Check: hide it on a board, go to a design page (shown), back to the board (hidden), reload.
- [PARTIAL #69] Board pictures' access: tie assets to a file (owner/file id on POST /assets, check canOpen on GET) and cap board pictures at 10 MB (server/src/api.ts:650-663). Check: test/board-data.mjs "a picture over 10 MB: turned away"; a stranger gets 404.
- [NO #72] Server sweep of unreferenced assets after 30 days (ai-store/board.mjs prune semantics). Check: an unused board picture's bytes are gone 30 days after it was let go.
- [NO #75] Import old boards: in the .penpot importer read page plugin data `aichat/pageType` → `meta.pageType` and the "Board data" carrier's `aiboard` `el:`/`img:` keys → `boards` map (pictures from ai-store into assets). Check: an old file's board page opens as a board with its elements and pictures.
- [NO #76] Screenshot to board: when the side browser is ported, insert its PNG on an open board at the view's centre, selected, one undo step (board-app.jsx:991-1007). Check: Screenshot on a board page adds one image element.
- [PARTIAL #2/#7/#8] Pages panel: "Divider" item in the "+" menu (adds at the end, label field open); remember the fold in localStorage; dividers as separators in the folded switcher (Layers.tsx:69,390-425). Check: old board.js behaviours; pages.mjs.
- [NO #9/#14] Small text: page-name tooltip when the name is cut off (Layers.tsx:472); empty-board welcome line "Board — saved in this file" (styles.css:1063). Check: by eye.

### Sitemap

- [NO #12, #13, #69, #88] Project context on a sitemap: add `contexts` to the model (`ctx:<id>` keys, `{ id, space, name, kind, size, text, truncated, at }`, 120 000 chars, 12 files a sitemap) in packages/model/src/sitemap.ts (Sitemaps.read/write, removed with removeSpace); a paperclip chip on each bar in SitemapPage.tsx ("Add context" / "N files" / "Reading…", files dropped on the bar), "Add context…" in the bar menu, and a "Project context" section in SitemapProperties.tsx ProjectPane (list, ×, Attach more, drop). Blocked on Bogdan's decision about documents (decisions.md "Sitemap: the old module's checks carried over"). Check: old test/sitemap-context.mjs checks 1-4, 6-7.
- [NO #84-#87] File reader: port src/site/read-file.js to packages/app/src (pdfjs-dist with its worker, mammoth, HTML-to-visible-text, text kinds) loaded on demand; refuse images and scanned PDFs with a reason; notice for failures. Check: sitemap-context.mjs "a PDF, a Word file and Markdown are read into text", "a picture is turned down, saying why", "an HTML file is read as it shows".
- [NO #78, #79, #80] Claude side of context: a `context` op in siteOps.ts (from any page: read the file's first sitemap page), file names + openings in the sitemap page's message context and briefs + files on every other page (context.ts contextBlocks), and the "read the context first" line in askSitemap/askPage. Check: sitemap-context.mjs last three checks.
- [PARTIAL #45] "\" on a sitemap page both selects the parent and hides the interface: in Workspace.tsx:666-670 skip hide-ui on sitemap pages when the sitemap used the key (check e.defaultPrevented, or move that branch below `if (boardRef.current) return` for isSite). Check: select a section, press "\": page selected, interface still shown.
- [PARTIAL #48] Main menu Edit › Undo / Redo on a sitemap page: route to `new Sitemaps(doc).undo(page.id).undo()/redo()` (Workspace.tsx:852-853, as isScene/isMake do). Check: move a section, menu Undo puts it back.
- [PARTIAL #74] Send the sitemap with each message on a sitemap page (siteText, maybe only when changed) from AgentTab.tsx:393 / context.ts contextBlocks, as the old <penpot_context>.sitemap. Check: old sitemap.mjs "Claude's context: a sitemap page with its pages" without a read_document call.
- [PARTIAL #5] Home seeding: use a deterministic id `home-<space>` in Sitemaps.ensureHome (sitemap.ts:494-499) and re-read just before writing, so two tabs meet in one key. Check: two tabs open a fresh sitemap page at once → one Home.
- [NO #65] Pages of a sitemap that's gone: in Sitemaps.read map a page whose `space` is not main or a known space to main (old store.js:85-89). Check: tab A deletes Sitemap 2 while tab B adds a page to it → the page shows under the first sitemap.
- [PARTIAL #92] Refused writes: show "Not saved: <reason>" at the foot of the sitemap window for 5 s (SitemapPage.tsx:329-339, old site-app.jsx:314-321). Check: a page with 60 sections, add one → notice, still 60.
- [NO #94] Keep sitemaps in the .penpot download and import: write the page's `sitemaps` map (and pageType) into the archive (server/src/import/export.ts, model penpot-export.ts) and read it back, plus read the old module's `aisite` carrier keys on import (penpot-import.ts:452 keeps them as meta.pluginData only). Check: download, import, sitemap intact.
- [PARTIAL #3] Layers tab on a sitemap page shows "An empty page": hide the layer list there or say "A sitemap page: its pages are on the canvas" (Layers.tsx:769, like the board line).
- [not verified #93] Run: type in a Design-tab field on one sitemap page and switch page within 400 ms; the text must land on the first page.

### Nodes

- [PARTIAL #74] Agent safety on Nodes pages: add a Nodes-page line to `packages/app/src/agent/system.ts` (what the page is, that it can't edit flows, never create layers there) and make `apply_operations` (and render_png's page picture) throw on a `flow` page as board/sitemap do (`agent/tools.ts:639`, pattern at :691). Done when: the agent on a Nodes page gets a refusal instead of creating hidden layers (old src/prompt.js:71).
- [PARTIAL #73] Put the Nodes page's `flowText` into each message's context blocks (`packages/model/src/context.ts`, which already adds `<context_notes>` per message, :84), not only read_document. Done when: a message on a Nodes page carries its nodes and wires without a tool call (old engine/context.js:27).
- [PARTIAL #64] Keep a Nodes page's view in localStorage per page (as BoardPage.tsx:106-114), written on move end, read before first fit (FlowPage.tsx:374,876-902). Done when: zoom/pan survive a reload (old `ai-flow-view:<page>`).
- [PARTIAL #12] Right panel on Nodes pages: hidden by default with its own remembered choice (per kind, localStorage), Workspace.tsx:114 / the right toggle at :1057-1063. Done when: opening a Nodes page shows no right panel until toggled, and the choice sticks (old flow.js:386-431).
- [PARTIAL #62] Zoom pill menu (Reset / Fit all / Zoom to selected) that drives FlowControls (add `fitSelection` to FlowControls, FlowPage.tsx:46-54; pill at Workspace.tsx:1068). Done when: old test flow.mjs pill checks (menu entries) pass on a Nodes page. Likely a pill-wide gap, not Nodes-only.
- [PARTIAL #29] Show the ⋯ menu to read-only viewers with Open and Download only (FlowPage.tsx:177: gate Delete/Clear/Choose on canEdit, not the menu). Done when: a viewer can open/download a node's picture.
- [PARTIAL #11] On a Nodes page, give Layers a `custom` body (e.g. the nodes list or nothing) instead of "An empty page" (Workspace.tsx:926-933). Done when: no empty Layers section on a Nodes page (old flow.js:93 hid it).
- [NO #72] Import old module Nodes files: in the `.penpot` importer, read the `aiflow` plugin data on the "Nodes data"/"Flow data" carrier and `aichat/fileType=flow`, write pages as `pageType: flow` with `Flows.write`, copy pictures from the old ai-store `/data/flow/<file>/`. Done when: an exported old Nodes file opens with its nodes, wires and pictures.
- [NO #66] Decide on React Flow attribution: drop `hideAttribution` (FlowPage.tsx:999) or record the decision in decisions.md.
- [PARTIAL #4] Name new Nodes files "Untitled Nodes" (Dashboard.tsx:164, Workspace.tsx:524 pass a kind-specific name).

### Pen 3D

- [PARTIAL #18] Preview on scene pages: add an Edit / Preview control (or tie `\`) on a scene page that calls `SceneView.setPreview(true/false)` (scene3dView.ts:848) through `SceneControls` in ScenePage.tsx, hiding rail, tree, Design tab and the frame; check as old pen3d-edit.mjs "Preview: the scene alone (no tool bar, settings, tree or properties); Edit brings them back".
- [PARTIAL #102] Live 3D for turned layers and see-through layers over mixed content in Present: in Live3dLayers.tsx place the live host with the layer's rotation/transform and render with alpha (SceneView `{ alpha: true }`) instead of falling back; check as old pen3d-view.mjs (a rotated layer and a see-through layer over an image both play).
- [PARTIAL #86] Glass on see-through pictures: port the old three-pass compositing (clear picture, picture on `behind`, glass mask; src/pen3d-app.js:1010-1112) into `SceneView.picture`; check: corners alpha 0 and glass pixels show the board colour (old pen3d-layers.mjs "glass on a see-through picture is whole").
- [PARTIAL #71] Scene context with each message: on a scene page add a `<scene3d>` block (describeScene + selected id) to the extra blocks in AgentTab.tsx:393; check the request carries the pick (old pen3d-ai.mjs "the context").
- [PARTIAL #72] Prompt: carry the old SCENES_3D guidance (glass on dark backgrounds, contrast, a good website scene, "not there yet") from src/prompt.js:73-80 into agent/system.ts's scene section; check by reading the built system prompt.
- [NO #93] Busy/error status in the "3D scene" section: expose the painting map from layers3d.ts and show "Taking the picture…" / the last error in Properties.tsx:1113-1145; check: section shows it during Take again.
- [PARTIAL #96] Edit view bar: add "Scene's view" (calls `look(null, …)`), follow the layer's rotation, and draw a see-through layer over `behindOf(...)` colour in SceneViewEdit.tsx; check old pen3d-layers.mjs "Scene's view" in the live bar.
- [PARTIAL #9] Dashboard card: re-upload the first scene's thumbnail ~2.5 s after its scene changes (debounced in ScenePage.tsx via scenes.observe), not just once per opening; check the card picture changes after an edit.
- [PARTIAL #19] Grid in the light theme: pick the grid colour from the theme (black, ~0.08/0.16 opacity) in scene3dView.ts:271-280 and on theme change; check a light-theme screenshot.
- [PARTIAL #46] ⌘Y redo on a scene page: handle `meta && KeyY` in ScenePage.tsx:235 like ⇧⌘Z; check ⌘Y after ⌘Z restores the object.
- [PARTIAL #77/#78] Picker: Enter places the first visible scene, close on a pointerdown outside the card, show the read error per file; ScenePicker.tsx; check old pen3d-layers.mjs picker behaviour.
- [PARTIAL #92] "Open 3D file" should open the layer's scene: `/file/<id>?page=<index of info.page>` (Workspace.tsx:264 reads `page`); check the new tab opens on that scene.
- [PARTIAL #81] Name a placed layer "File · Scene" (file name alone when it has one scene) in Canvas.tsx:2545; check layer name after a pick.
- [PARTIAL #15] Hide Prototype/Animate/Code right tabs (or show a scene-specific note) on scene pages in Workspace.tsx:1016; check the tab list on a scene page.
- [NO #16] Keep the right panel's open/closed per kind (scene pages) in localStorage in Workspace.tsx; check reload keeps it.
- [NO #13] A Modules switch for 3D (if Modules come back): out of this part's scope; decide with the Modules audit.

### Slides

- [PARTIAL #9] "+" adds after the last slide: in SlidesTab.tsx:188-199 take the last slide's size (1920×1080 only with none), place it 100 px right of the last at its top (else at the view's top-left + 40); check old slides.mjs "Add appends a fourth slide" (it reads last in order, same size).
- [PARTIAL #21] Click back in the show: in Present.tsx onStage (:575-586), for a slideshow page a click in the left third calls `step(-1)`; check: a click near the left edge goes from 2 / 4 to 1 / 4.
- [PARTIAL #18] Backspace goes back in the show: add `e.key === "Backspace"` to the back branch in Present.tsx:514 (not while typing a comment); check: → then Backspace returns to 1 / n.

### Library pages (Fonts, Icon Library, Ref Library)

- [PARTIAL S12] One confirm dialog (Enter confirms, Esc cancels) before every destructive action on both pages (delete forever, remove a set/folder, remove an open set, delete icons) instead of two-click buttons or none (IconsPage.tsx:434-443, RefsPage.tsx:548-557); see I11, I15, I20, R11, R23, R26.
- [NO S17] Old library content: add an importer (e.g. `packages/server/src/import/library.ts` + CLI flag) that reads `~/module.build` ai-store `library.json` (v2 teams), `refs/`, `refs/thumbs/`, `icons/` and `opensets/index.json`, then writes `library_refs` (files as assets), `library_icons`, `library_sets` (icon/ref), `library_favorites`, `open_sets` for the mapped team. Check: per-team counts match the old `GET /lib/refs` and `/lib/icons`.
- [N/A S15, revisit] The decision was written before the new app had roles. Now there is a viewer role (server teams.ts:40-47), but `library.ts:243` checks membership only, so a viewer can add, trash and purge. Gate writes with `roleCanEdit`. Purge, set/folder delete and restore should need the adder (`createdBy`) or `roleCanManage`; `open/remove` should need `roleCanManage`. Check against old library.mjs:384-392 (403 texts).
- [PARTIAL R23, R26] Delete forever is permanent but runs without asking from the context menu and from Delete in Trash (`RefsPage.tsx:627,960`). Route both through a confirm, as the inspector already does (`ask("purge")`). Check: refs-page.mjs "deleting for good asks first".
- [PARTIAL I15] Removing an open-source set has no confirm and no undo (`IconsPage.tsx:1002`). Add a confirm that says "copied icons stay; it can be added again". Check: old icons-page.js:1111-1117.
- [PARTIAL I11, R11] Deleting a set or folder has no confirm. Add one with the counts ("its N icons and M sets"; "images stay"), or at least the two-click `ask`, in `IconsPage.tsx:469` and `RefsPage.tsx:602`.
- [PARTIAL F9] WOFF2 fonts are refused. Decode WOFF2 (a Brotli/wawoff2 wasm) in `routes/fontFile.ts:114`, or convert on the server. Check: a .woff2 upload becomes a face that draws.
- [PARTIAL F23] Team fonts accept writes from viewers. Require `roleCanEdit` on POST/DELETE in `server/src/fonts/team.ts:70`.
- [NO S16] "Added by" is missing. Return the adder's display name (not the e-mail) from `shownIcon`/`shownRef` (`library.ts:217,510`) and show an "Added by" row in both inspectors (`IconsPage.tsx:1298`, `RefsPage.tsx:1201`).
- [PARTIAL F13] The font page has no URL. Put `?font=<key>` in the route so Back returns to the grid and a reload reopens the font; scroll to the top on open. Check: fonts-page.mjs "a card opens the font's page (its own URL)" and "browser Back returns to the grid".
- [PARTIAL I22] Add "Rename" to a team icon's context menu (focuses the inspector name) in `IconsPage.tsx:990-998`.
- [PARTIAL I23] Add "Add to a team set…" to an open icon's context menu (focuses the `icons-copy-to` select).
- [PARTIAL I20] Delete key and menu Delete remove icons at once (Undo is offered). Decide on a confirm to match the old dialog. Check: icons-page.mjs "the context menu's Delete asks first too".
- [PARTIAL S6] F2 on a set or folder row should start renaming (`IconsPage.tsx:791`, `RefsPage.tsx:781`).
- [PARTIAL S5] Auto-open the parents of the current set or folder, so a nested current row is visible (old sources.js:399).
- [PARTIAL S9] Start the draft row with a unique default ("New set" / "New folder 2"), selected, so Enter or clicking away creates it.
- [NO S10] After a set or folder is created, scroll its row into view and flash it.
- [PARTIAL S4] Make the crumb's first part clickable, back to All Icons / All.
- [PARTIAL F17, F18] Font page: add "N families" to the about line, and show the family in a style's meta when the font spans several families (`FontsPage.tsx:387,414`).
- [PARTIAL I31] Copy SVG has no fallback when the Clipboard API is refused. Add the textarea + `execCommand("copy")` fallback in `IconsPage.tsx:351`.

### Dashboard

- [PARTIAL #1 / NO #2] Recent: show up to 60 opened files (raise `recentOf` limit in packages/server/src/teams.ts:289 and drop `.slice(0, 12)` at Dashboard.tsx:749); when the person has opened nothing yet, fall back to the team's 12 most recently edited files. Check: old test/dashboard.mjs Recent cases.
- [PARTIAL #7] Persist the Projects / Sources fold state in localStorage (Dashboard.tsx:69-70).
- [PARTIAL #13] Decide/port: open a Source as a section of its own (hide the dashboard sidebar, header "Dashboard" back button to the previous section), or record the change as deliberate in decisions.md.
- [NO #22] Plugins: once the plugin-API decision is made, a card by the tool bar listing installed plugins with Open/Remove and a URL field + Install (Esc/click-away close; the button toggles it).
- [PARTIAL #19] Keep a `loaded` flag per list (projects, Recent, Drafts) in Dashboard.tsx and render nothing (or a skeleton) until it is set; or delay empty states ~0.5 s as the old CSS did. Check: reload a team with files and no "No files yet" frame appears.

### AI chat

- [PARTIAL #85] Send the page, the selection (ids, names, their layer contexts) and the user with every message as a context block (context.ts:81-92 / AgentTab.tsx:393), not only via read_document; pairs with #30-33.
- [NO #57] A running turn dies when the designer opens another left tab: keep `AgentTab` mounted (hidden) or lift the run state into `routes/Workspace.tsx`; drop the abort-on-unmount in `AgentTab.tsx:229`. Done when: start a turn, switch to Layers and back, the reply completes and the board lands.
- [NO #61] After a reply, focus the input only if it held focus when the turn started (`AgentTab.tsx:428`: drop the `activeElement === body` case). Match old `test/focus.mjs`: click canvas mid-turn, after the reply press R → rectangle tool, no "r" in the input.
- [NO #92] Auto-reconnect to the bridge on a dropped socket: in `agent/bridge.ts` retry with backoff (~2 min), keep turns pending, add `seq` numbering + `lastSeq` replay in `packages/bridge/src/main.ts`. Match old `test/chat-resume.mjs` (drop mid-turn: every word once, each step once, no error).
- [NO #30-32, PARTIAL #33] Selection over the message: chips above the textarea (icon by type, ≤3 names, +N, × drop until the selection changes), copied onto the sent bubble, and a `<focus>` block after `<mode>` plus the rule in `system.ts`. Match old `test/focus-chip.mjs` (8 checks).
- [NO #18] Documents as attachments: read PDF/DOCX/TXT/MD/HTML/CSV/JSON in `agent/attachments.ts` (reuse the sitemap's reader if ported), chip with name+kind, `<attached_file name kind>` escaped. Match `test/chat-context-menu.mjs`.
- [PARTIAL #15, NO #19-21] "+" → "Add to context" menu with "Choose a style" (styles window from tokens, chip over the input, `<style_guide>` once then reminder, kept per chat) and "Add image or file"; port `src/styles/clean-product.md`. Match `test/chat-context-menu.mjs` (12).
- [NO #62-64] Agent cursors on the canvas: a coloured named pointer per agent that glides to the bounds each `apply_operations`/`render_png` touched, states (thinking/editing/looking/reviewing/done), fades 4 s after; variants in their colours. Overlay in `workspace/Canvas.tsx`. Match `test/cursor.mjs` (follows created shapes, pinned on pan).
- [NO #12-13] Team key budgets and limits: per-person day/month budgets, concurrency, rpm, blocked, limits.json, `/me` and admin `/usage` in `packages/server/src/anthropic.ts`; settings line "Used X% of today's…"; refusal text with reset time.
- [NO #11, #38] Chat housekeeping: "Keep chats N days" setting, server-side pruning, and deleting Claude Code transcripts at the bridge (`forget`) on delete/clear/prune. Match `test/chat-privacy.mjs`.
- [PARTIAL #93] session_lost: when the bridge says the transcript is gone, show the old notice and resend the message as a new conversation automatically (`AgentTab.tsx` send; `bridge.ts`).
- [NO #96, PARTIAL #97/#98] Bridge hardening: transcripts.json ownership per user for resume/forget, a global process cap, a flags dry-run at start with the problem shown. Match `test/bridge-tenancy.mjs`, `test/bridge-claude.mjs`.
- [PARTIAL #78, NO #79] Let the agent place images (and paths/SVG): an `image` node from a URL limited to the old IMAGE_HOSTS plus hosts the designer typed in the chat; paths/booleans in the node language.
- [NO #58, PARTIAL #56] Floating chat when the left panel is hidden (bottom-right card, collapsed/expanded/minimized, restore button), Agent tab as the remembered default. Match `test/composer-fit.mjs` (floating and docked).
- [NO #44, #46, #49; PARTIAL #43, #47, #48] Turn display: head with name + model, a live timer, cost ≈ $ at list prices on API paths (prices in `settings.ts` MODELS), work groups with a summary line, streamed thinking text, "Writing / Planning next moves".
- [NO #55] Busy state in the file header ("generating", breathing dot) while a turn runs (Workspace.tsx:896).
- [NO #72, PARTIAL #74] 3D: the 3D art-director critic on scene pages and the 3D quality bar in the prompt.
- [NO #90] Project context: the file's sitemap briefs/context files with every message on other pages.
- [NO #66, PARTIAL #67] Variants: frame all lanes while they work; afterwards line up everything in each lane, select and zoom into it.
- [PARTIAL #2, #6; NO #7] Connections: hide Team when the server has no key and default to Claude Code then; bridge status with Claude Code version and connecting/reconnecting; new chat (or notice) when the connection changes.
- [NO #28, PARTIAL #26] Composer: auto-grow to 200 px; the typed example placeholder while focused (still with reduced motion).
- [PARTIAL #50, #51, #52] Step details with the result text, fenced code/headings in replies, stick-to-bottom while streaming unless scrolled up.
- [not verified #83] Opening another file mid-run: stop with the notice "Stopped: another file was opened" and refuse calls into the new document.

### Notes

- [PARTIAL #3] Bring back the third kind "note" (feedback/comment): add `"note"` to `NoteKind` (packages/model/src/context.ts:12), make it the default for the N tool (Canvas.tsx:1701), add it to the Design-tab dropdown (Properties.tsx:1151), and pass such notes to the agent as feedback material (model/src/context.ts:83). Check: e2e notes.mjs new check "a note of kind note goes as feedback".
- [PARTIAL #4/#5] Put the kind switcher and ▶ Run on the note on the canvas (overlay over the note's top-left label, Run under it) reusing the Design-tab handlers; keep the Design-tab section. Check: old test/notes.mjs flow (click label → menu → Prompt → Run).
- [PARTIAL #6/#7] Per-kind fills/ink (#FDF6E7/#6B4E16, #EFEFEF/#2B2B2B, #F5F1FE/#4C2F9B), 240 square, 20 pad, Inter 16/24, drop shadow 0 3 12 -3 #0003; restyle on kind change.
- [NO #8] Make a note hug its text with a min height: give the note a column flex layout with verticalSizing auto (or resize on text change) and min height 240. Check: type 20 lines, the note grows; delete them, it returns to 240.
- [NO #9/#10] Author byline (current user's name) and the faded placeholder "Type anything, @mention anyone".
- [NO #13] Side "+" handles on a selected note that add a same-kind note 40px away and open it for typing.
- [NO #14] Hide board titles for notes and draw a note-specific selection.
- [PARTIAL #2/#12] Ghost note under the pointer while the N tool is active; double-click on a note goes straight into its text.
- [PARTIAL #15] Send all notes (incl. kind "note") with kind and position, capped at 30 notes × 2000 chars as the old panel did.

### Side browser

- [NO #1-#14] Port the side browser: a right-docked resizable pane (Workspace.tsx layout) with a toolbar (Pick, Back, Forward, Reload, Home, address bar with ★, zoom, Import, 📷, Wider, Close), backed by a headless Chromium screencast in packages/bridge (port bridge/browser.mjs: Playwright, Chrome UA, CDP screencast, input forwarding, URL-or-search, localhost → http, 8000 px full-page cap). Start page with Bookmarks and Recent (+Clear All) in localStorage. Import → AgentTab message with the capture as an image and the address/title as a "web page" attachment; Pick → element picture + styles as material; 📷 → image node at the viewport centre. Check: the old test/browser.mjs and test/browser-start.mjs flows.

### Layer context

- [NO #1-#5] Add `meta.context` (string) on any node; a "Context" section in Properties.tsx under the name row (+/−, autosizing textarea, 500 ms save, Esc blurs); a mark in Layers.tsx rows with the text as title; in packages/model/src/context.ts add a `<layer_contexts>` material block (selection's own + parents', page's first 30, ≤2000 chars each, escaped) and mention it in agent/system.ts as material. Check: old test/layer-context.mjs.

### Selection title

- [PARTIAL #3] Use `iconFor` from Layers.tsx:38 for the Design tab name row icon (Properties.tsx:1017,1039).

### Workspace chrome

- [NO #84, #85] Loading skeleton: before the document is ready, draw the workspace's cards, rail and pills from a layout snapshot in localStorage (saved when the layout is still) on the file's canvas colour, instead of DocumentGate's "Checking access…" card (workspace/DocumentGate.tsx, routes/Workspace.tsx); remove it in the frame the workspace renders, 15 s cap. Check: old test/boot.mjs frame by frame (no box moves at the swap, never stuck).
- [NO #15] Keep both panels' open state per browser: back leftOpen/rightOpen (Workspace.tsx:113-114) with viewPrefs-style keys. Check: collapse, reload, still collapsed (old right-fold.mjs "stays collapsed after a reload").
- [NO #7] Left panel width by dragging its right edge (a handle on .col-left, min/max, kept in the browser; rail, toggle, minimap, timeline and panelInsets follow the width instead of 320/340 constants in styles.css and view.ts). Check: old resize-smooth.mjs and resize-canvas.mjs (edge follows the pointer, design doesn't move).
- [NO #81, #82, #23] Modules window: Apps ▸ Modules… opening a dialog of switches (Pen 3D, Paste from Figma, Auto layout, Minimap, plus the new app's own optional parts), Apply and reload, kept in localStorage; gate each module's entry points (rail 3D tool, New 3D file, figmaPaste, Minimap) on it. Check: old test/modules.mjs.
- [NO #78, #80; PARTIAL #79] Edit / Preview: a centred switch in 3D scene pages and in the Animate mode; Preview = uiHidden plus hiding Canvas overlays (handles, hover, names, guides), the Animate timeline and the 3D grid/gizmo; Escape and leaving the mode return. Check: old preview-mode.mjs (12 checks).
- [NO #65] Board hover over its empty part: in Canvas.tsx pointer move, when nothing else is hovered and the pointer is inside a root board with content, outline that board (and its name); a click there (Move tool, no drag) selects it, Shift adds; never hidden/locked boards or notes. Check: old canvas-hover.mjs.
- [PARTIAL #92] Cyrillic layouts for ⌘Z / ⇧⌘Z / ⌘A and the Scene / Sitemap letter keys: match e.code (KeyZ, KeyA) in Canvas.tsx:896,926, ScenePage.tsx:234, SitemapPage.tsx:725. Check: an e2e pressing ⌘Z, ⌘A, V, R with key "я"/"ф"/"м"/"к" and the matching codes.
- [NO #93] Don't take the keyboard into the composer after a run unless the composer had it (AgentTab.tsx:428: drop the body case). Check: send a prompt, click the canvas, after the reply press R: the Rectangle tool is on, nothing typed in the chat.
- [NO #34] Remember the left tab per browser (Workspace.tsx:111), Agent by default as the old module's. Check: pick Assets, reload, Assets open.
- [NO #16] Right panel per page kind: board, sitemap, Nodes, 3D pages start with it hidden and keep their own choice; switching page kind applies at once without the glide. Check: old board/pen3d right-panel behaviour (sidebar-toggles.js:215-262).
- [PARTIAL #39] History ▸ Actions: a second part under the History tab listing this session's undo steps by name (from Editor's History), Versions / Actions segmented. Check: old history-tab.mjs (two parts, History lit on both).
- [NO #66] Edge scrollbar: a 4px thumb at the window's right edge showing the visible part of the page's content vertically, draggable to pan (Canvas view). Check: old scrollbar.mjs (thumb follows wheel; dragging scrolls the canvas).
- [NO #74] Fill row: make the kind name ("Image", "Linear gradient") and a style's name open the popover like the swatch (ColorPopover.tsx:866-878). Check: old fill-row-click.mjs (3).
- [NO #27] Project name in the status line opens that project on the dashboard (Workspace.tsx:894), tip "Open project". Check: old file-header.mjs.
- [NO #29] Status line "generating" with a breathing dot while the agent runs (AgentTab running → Workspace status). Check: start a run, the line reads generating, back to saved after.
- [NO #30] "Library" chip after the project name when file.isShared (Workspace.tsx:893-898), with an explaining tip.
- [PARTIAL #56] Zoom pill: the percentage opens a menu upward (Zoom in, Zoom out, Fit all ⇧1, Zoom to selected ⇧2, 50 %, 100 % ⇧0, 200 %) instead of only 100% (Workspace.tsx:1072). Check: old zoom-pill.mjs ("every item reachable").
- [NO #59; PARTIAL #60] People pill: a click on the avatars opens the "In this file" list (People.tsx:24-36); show profile photos when the account has one. Check: old popups.mjs people part.
- [PARTIAL #18] Panel toggle tips show ⌘\, which is dynamic alignment: drop the keys from the tips (Workspace.tsx:967,1058) or give collapse a free key. Check: hover the toggle, the shown key does what it says.
- [NO #63] One cursor: the plain arrow on buttons, tabs and menu items (styles.css:117 pointer → default), text fields keep the I-beam. Check: old cursor-ui.mjs.
- [PARTIAL #68] Remember each file's page colour in the browser and paint .workspace with it before the engine's first frame (styles.css:649). Check: old load-flash.mjs (no dark frame on a light page).
- [PARTIAL #77] Keep the Pages fold (Layers.tsx:69) in the browser. Check: old pages-head.mjs ("the choice outlives a reload").
- [PARTIAL #50; NO #51] Tooltips on the rail: once one shows, moving to the next button shows its tip at once (shared state, not CSS-only); flip above when there's no room below. Check: old bar-tips.mjs.
- [PARTIAL #73] A disabled numeric field (gap of a non-wrapping row) at 40% with the not-allowed pointer (styles.css .fld:has(input:disabled)). Check: old design-clicks.mjs.
- [PARTIAL #70] Hex inputs take 8 digits (alpha → the row's opacity; the canvas colour ignores it) (ColorPopover.tsx:161-172). Check: old canvas-bg.mjs typing part.
- [not verified #6, #62, #83] Run: a menu opened near the right panel's bottom (Properties add menus) isn't clipped; a resize drag keeps its cursor; first frame is not white (production build).

### Canvas helpers, image edit, auto layout, Figma import

- [NO #13, #14] Smooth zoom on design pages. Add a glide to the design view: lift BoardPage.tsx:376-399 / SitemapPage.tsx:142-210 `glideTo` into view.ts and route Workspace `setView` from keys, pill and fits (240 ms) through it. In Canvas.tsx:802-813, glide a lone notch (|dy| ≥ 50, integer) for 180 ms anchored at the pointer, apply pinch streams at once, and switch the step to ×(1 + 0.0057/px). Match old test/smooth-zoom.mjs: in-between frames, exact landing, pointer still, pinch and pan instant, rulers still.
- [NO #45, #56; PARTIAL #46, #48] Figma's Auto layout as a third Layout choice. Add "Auto layout" to Properties.tsx:1218 and a per-board flavour flag in the model (set by figmaBuild for Figma frames; the importer maps old aichat/layout="auto"). Add a Figma panel: V/H/Wrap, W/H Fixed/Hug/Fill, a 3×3 alignment box with spread bars, gap with Auto, padding H/V or 4 sides, Clip content. Add a guess() in editor.ts as old auto-layout.js:139-184 (reorder to keep places, average gap, 4-side padding, shared-edge align, hug). Check: old test/auto-layout.mjs.
- [NO #59, #60] Rotate and flip in the Image section. Add four buttons to ImageSection.tsx; add rotate (0/90/180/270), flipX and flipY to fill.source; bakeImage rotates and flips on the OffscreenCanvas, swapping width and height. Check: old image-edit.mjs "a turn goes on at once (its sides swapped)", one undo, Reset clears it.
- [NO #42] GPU context loss. Handle webglcontextlost/restored on the engine canvas (Canvas.tsx / packages/canvas/src/driver.ts): re-init and resend the page on restore. If it isn't back within 8 s, or after 3 losses in 10 min, show a note and reload once nothing is saving. Check: old test/renderer.mjs lost-context part (WEBGL_lose_context).
- [NO #72] Old module's image edits on import. Map aichat/imageEdits v2 (fill and keep places) to fill.source: the original from the 0-wide stroke, adjust = edits/100, rotate/flip once #59/#60 exist. Drop the kept stroke. Check: a file edited in the old module opens with its slider values, and Reset gives the original.
- [PARTIAL #61] Exposure as the old module: ±2 stops in linear light through an exact 256-entry table (image-adjust.ts:44). Check: old test/unit/image-edit-adjust.test.mjs ("turning it up never darkens a value").
- [PARTIAL #63, #64] Typed adjustment values and double-click on the name. Make the value at ImageSection.tsx:208 a number input (−100…100, Enter commits and lands); a double-click on the name zeroes and lands. Check: old image-edit.mjs typed value.
- [PARTIAL #71] Image load failure. In ImageSection.tsx:94 show "The picture didn't load" by Reset, and retry on the next open. Check: old image-edit.mjs "a picture that doesn't load says so, loaded anew".
- [PARTIAL #12] Zoom pill menu. Give the % button a menu: −, %, +, Reset, Zoom to fit all ⇧1, Zoom to selected ⇧2. Wire the unused `fitPage` (Workspace.tsx:604) and a fit-selection for design, board, site and Nodes pages. Check: old board-zoom.mjs and zoom-pill.mjs.
- [PARTIAL #6] Grabbing cursor. In Canvas.tsx:2681-2682, show `grabbing` while the drag is a pan (Hand, Space, middle button). Check: old hand.mjs look.
- [NO #5] Hand button toggles. A click on the active Hand button goes back to Move (Workspace.tsx:1128). Check: old hand.mjs.
- [not verified #37, #41, #44] Engine build and robustness. Confirm that vendor/render-wasm carries the old render-wasm patch (tiles while moving, memory, no ghost tiles) and port renderer-memory / delete-artifacts checks to e2e. Make SlidesTab previews wait for fonts and images before keeping them (old webgl.mjs "the previews of the page whole"). Add a guard or test for a stuck `_alloc_bytes` after an engine error.
- [not verified #18] Add an e2e for old zoom-hover.mjs: A selected, Alt over B shows distances; a Z click and an Alt+Z click keep A selected and the distances shown.

### Penpot patch

- [NO #3/#15/#14/#19] Tokens import/export: a Variables tab TOOLS row and the window's ⋯ Import… / Export… in Penpot's tokens JSON (and DTCG); on `.penpot` import read Penpot's tokens library (themes → collections/modes, sets → values) and on Download .penpot write the collections back as token themes/sets so variables round-trip.
- [PARTIAL #26/#27] Extend `BINDINGS` (packages/model/src/variables.ts:57) to padding (each side), gaps, stroke width, rotation, line height, letter spacing, and fontFamily (String); add the hexagon to those fields in Properties.tsx.
- [PARTIAL #16] Colour popover: a Variables tab listing colour variables by collection with "+" to create one from the current colour (ColorPopover.tsx).
- [PARTIAL #9/#13] Mode column menu (right-click): Rename, Duplicate, Make default, Delete; variable row ⋮: Rename, Duplicate, Delete (VariablesWindow.tsx).
- [PARTIAL #5] Variables window: drag right and bottom edges too; remember the size in localStorage.
- [PARTIAL #11] Colour variables: open the app's ColorPopover from the swatch (not the native input) and add an opacity % field next to hex (VariablesWindow.tsx:256-262).
- [PARTIAL #18] Keep the Name column sticky and the scrollbars visible with many modes.
- [PARTIAL #35] Font loading: time out a font request after 30 s, retry a failed face after 2 s and 10 s, and re-lay out its texts when it lands (assets.ts).
- [PARTIAL #39] Pages "+" menu: add "Divider".
- [NO #42] Sign-in page footer: "module.build is a modified version of Penpot (MPL-2.0). Source code · Licenses" with links.
- [PARTIAL #44] About dialog: build tag/commit/date (inject at build time), link to the app's source and a THIRD-PARTY-NOTICES page.
- [NO #45] Ship the brand favicon (png + ico) and the 1200×630 link-preview image; set them in index.html.
