<!-- Повторна звірка (shortcuts), 2026-10-15: склав фоновий агент Claude Code, читаючи код старого модуля (Penpot 2.18.3 + латка + плагін ~/module.build/plugins/module.build-src) і module.build-next (коміт d726f1f). Лише читання, нічого не запускалось; кожен рядок з file:line. Базова звірка — 2026-10-15-parity-*.md (коміт 625c05d). -->

# Keyboard shortcuts: the old module vs module.build-next (re-audit)

Checked 2026-10-15, read-only. New app: `~/module.build-next` at d726f1f (working tree; the uncommitted lint edits
change no key handling and no line numbers in Canvas.tsx / Workspace.tsx). Every row was re-checked from the code:
the key is bound in that context, the modifiers match, the handler does the thing. Baseline:
`raw/projects/penpot-ai/2026-10-15-parity-shortcuts.md` (625c05d: 47 / 34 / 91 / 2).

Rule used for every row: **YES** = every binding Penpot (as patched by the module) has for the action works in the
same context with the same effect; **PARTIAL** = the main key works but an alias is missing/does something else,
or the effect differs; **NO** = not bound or does something else; **N/A** = deliberate difference recorded in
`docs/decisions.md` (heading cited) or debug-only.

Source legend
- Old module, Penpot working tree (stock 2.18.3 + `penpot-2.18.3.patch`), under
  `~/.cache/penpot-frontend/src/penpot/frontend/src/app/main/data/`: `ws:` = `workspace/shortcuts.cljs`,
  `txt:` = `workspace/text/shortcuts.cljs`, `path:` = `workspace/path/shortcuts.cljs`,
  `grid:` = `workspace/grid_layout/shortcuts.cljs`, `vw:` = `viewer/shortcuts.cljs`, `db:` = `dashboard/shortcuts.cljs`.
  The patch changes only two keys: F = board, ⇧F = focus mode (`penpot-2.18.3.patch:467-494`).
- Old module plugin code: `src/` = `~/module.build/plugins/module.build-src/src/`.
- New app, under `~/module.build-next/packages/app/src/`: `Canvas` = `workspace/Canvas.tsx` (design-canvas
  keys 838-1059, text-editing keys 2309-2329), `WS` = `routes/Workspace.tsx` (workspace keys 664-720),
  `tools` = `workspace/tools.ts`, `Path` = `workspace/PathEditor.tsx`, `Grid` = `workspace/GridEditor.tsx`,
  `Present` = `routes/Present.tsx`, `Dash` = `routes/Dashboard.tsx`. e2e = `packages/e2e/*.mjs`.

Mac notation: ⌘ meta (or Ctrl), ⌥ alt, ⇧ shift.

## Counts

Penpot's shortcut tables (the same 174 rows as the baseline):

| Source file | Total | YES | PARTIAL | NO | N/A | baseline (Y/P/N/NA) |
|---|---:|---:|---:|---:|---:|---|
| workspace/shortcuts.cljs (104 + opacity 10 + debug 1) | 115 | 101 | 11 | 1 | 2 | 47 / 26 / 41 / 1 |
| workspace/text/shortcuts.cljs | 6 | 0 | 6 | 0 | 0 | 0 / 3 / 3 / 0 |
| workspace/path/shortcuts.cljs | 27 | 17 | 2 | 8 | 0 | 0 / 0 / 27 / 0 |
| workspace/grid_layout/shortcuts.cljs | 8 | 8 | 0 | 0 | 0 | 0 / 0 / 8 / 0 |
| viewer/shortcuts.cljs | 13 | 11 | 2 | 0 | 0 | 0 / 4 / 8 / 1 |
| dashboard/shortcuts.cljs | 5 | 5 | 0 | 0 | 0 | 0 / 1 / 4 / 0 |
| **All** | **174** | **142** | **21** | **9** | **2** | 47 / 34 / 91 / 2 |

Keys the old module adds on top of Penpot (patch + plugin code), which the baseline did not list — section
"Old-module keys the baseline missed":

| Area | Rows | YES | PARTIAL | NO | N/A | not verified |
|---|---:|---:|---:|---:|---:|---:|
| Design workspace (plugin + Penpot UI keys) | 17 | 8 | 3 | 4 | 0 | 2 |
| Board page | 15 | 3 | 2 | 7 | 2 | 1 |
| Nodes (flow) page | 8 | 8 | 0 | 0 | 0 | 0 |
| Sitemap page | 15 | 14 | 1 | 0 | 0 | 0 |
| 3D scene page | 11 | 8 | 0 | 2 | 0 | 1 |
| Animate mode | 7 | 6 | 0 | 1 | 0 | 0 |
| Icon Library | 6 | 5 | 1 | 0 | 0 | 0 |
| Ref Library | 7 | 6 | 0 | 1 | 0 | 0 |
| Dashboard extras | 3 | 1 | 0 | 2 | 0 | 0 |
| Side browser | 1 | 0 | 0 | 1 | 0 | 0 |
| **All** | **90** | **59** | **7** | **18** | **2** | **4** |

Not a gap: Penpot 2.18.3's Settings ▸ Shortcuts (rebind/import/export, `ui/settings/shortcuts.cljs`) is behind the
`:custom-shortcuts` flag (`common/.../flags.cljc:180`), which the old module never enables
(`~/module.build/docker-compose.yaml:45,171`, `deploy/docker-compose.prod.yaml:69,76`) — not in the old module.

---

## workspace/shortcuts.cljs

### Edit

| key | action | old module (source) | status | new app evidence / what differs |
|---|---|---|---|---|
| ⌘Z | undo | ws:70-74 | YES | Canvas:896-898. e2e structure.mjs |
| ⇧⌘Z, ⌘Y | redo | ws:76-80 | YES | Canvas:896-897 (⌘Y by `KeyY`). e2e penpot-keys.mjs:120 |
| ⌥Q | clear undo history | ws:82-86 | YES | WS:697 → editor.ts:1244 `clearUndo` |
| ⌘C | copy | ws:88-92 | YES | Canvas:1010-1013, copy event 1099 |
| ⇧⌥C | copy link | ws:94-98 (clipboard.cljs:1153-1158 copies the current URL) | YES | Canvas:955-956 → `copyLink` Canvas:373-378 (page URL) |
| ⌘X | cut | ws:100-106 | YES | Canvas:1010-1013 |
| ⌘V | paste | ws:108-113 (paste event) | YES | Canvas:1068-1098 |
| ⇧⌘V | paste replacing the selection | ws:115-119 (clipboard.cljs:922: only with 1 selected) | YES | Canvas:873-889, 1082-1084 → editor.ts:1012. e2e penpot-keys.mjs:249 |
| ⌥⌘C | copy style | ws:121-125 (1 selected only, clipboard.cljs:472-474) | YES | Canvas:1000-1006 (1 selected) |
| ⌥⌘V | paste style | ws:127-131 | YES | Canvas:1007-1009 → `pasteStyle` 319-331. e2e penpot-keys.mjs:234 |
| Del, ⌫ | delete | ws:133-137 | YES | Canvas:1034-1039 (hovered guide first) |
| ⌘D | duplicate, or add a variant | ws:139-143 → variants.cljs:535-560 | PARTIAL | Canvas:998-999 always `editor.duplicate` (editor.ts:695-706: a main duplicates into a copy). Penpot: when every selected shape is a variant it adds a new variant to the set per shape (one undo) |
| ↵ | enter the selection | ws:145-149 → workspace.cljs:964-1002 | YES | Canvas:1040-1041 → `startEditingSelected` 2090-2098: text opens, path/rect/ellipse → node editing, group/board/bool → children, several → each one's children. e2e penpot-keys.mjs:149,167. (An image: Penpot path-edits it; here nothing — minor) |
| ⌥ held, or . held | show distances | ws:151-158 (`["alt" "."]`, keydown/keyup) | PARTIAL | ⌥ works (Canvas:863-871). Holding **.** isn't bound (no `Period` outside textKeys.ts:76, which needs ⇧⌘) |
| Esc | drop tool and selection | ws:160-164 | YES | Canvas:1050-1056 (typing ends first). e2e penpot-keys.mjs:154 |
| ⌘F | find layers | ws:166-168 | YES | WS:690 |
| ⌘H | find and replace | ws:169-171 | YES | WS:691 |

### Modify layers

| key | action | old module (source) | status | new app evidence / what differs |
|---|---|---|---|---|
| ⌥N | rename | ws:175-179 | YES | Canvas:975-978 → Layers.tsx:121 (`mb:rename`; Layers tab must be mounted) |
| ⌘G | group | ws:181-185 | YES | Canvas:928-936 |
| ⇧G | ungroup | ws:187-191 | YES | Canvas:937-938 (⇧⌘G is now snap-to-ruler-guides, as Penpot) |
| ⌘M | mask | ws:193-197 | YES | Canvas:964-970 |
| ⇧⌘M | unmask | ws:199-203 | YES | Canvas:966 |
| ⌘K | component, or variant | ws:205-209 → variants.cljs:500-533 | PARTIAL | Canvas:986-997. Single non-variant main → variant set: matches. Differences: (1) all-variants selection → Penpot adds a new variant per selected; here it falls to `createComponent` (Canvas:995); (2) several plain mains → here one variant set (Canvas:990-993); Penpot's `:else` → `add-component` |
| ⇧⌘K | detach | ws:211-215 | YES | Canvas:989 |
| ⇧V | flip vertical | ws:217-221 | YES | Canvas:961-963 |
| ⇧H | flip horizontal | ws:223-227 | YES | Canvas:961-963 |
| ⌘↑ | one step up | ws:228-232 | YES | Canvas:1014-1016 (also ⌘]) |
| ⌘↓ | one step down | ws:234-238 | YES | Canvas:1014-1016 (also ⌘[) |
| ⇧⌘↑ | to front | ws:240-244 | YES | Canvas:1016 |
| ⇧⌘↓ | to back | ws:246-250 | YES | Canvas:1016 |
| ⇧↑ (⇧⌥↑) | nudge up, big | ws:252-256 | YES | Canvas:1028-1033: layout children reorder (`reordersInLayout`), else `getNudge().big` (viewPrefs.ts:51-71, Preferences ▸ Nudge amount). e2e layout.mjs |
| ⇧↓ (⇧⌥↓) | nudge down, big | ws:258-262 | YES | same |
| ⇧→ (⇧⌥→) | nudge right, big | ws:264-268 | YES | same |
| ⇧← (⇧⌥←) | nudge left, big | ws:270-274 | YES | same |
| ↑ (⌥↑) | nudge up, small | ws:276-280 | YES | same, `getNudge().small` |
| ↓ (⌥↓) | nudge down, small | ws:282-286 | YES | same |
| → (⌥→) (id :move-unit-left) | nudge right, small | ws:288-292 | YES | same |
| ← (⌥←) (id :move-unit-right) | nudge left, small | ws:294-298 | YES | same |
| ⌥⌘G | board around selection | ws:300-304 | YES | Canvas:930-932 |
| ⇧A | add/remove flex layout | ws:306-312 → shape_layout.cljs:304-320 | YES | Canvas:939-946 (any layout → removed, else flex) |
| ⇧⌘A | add/remove grid layout | ws:314-320 → shape_layout.cljs:304-320 (any layout → removed) | PARTIAL | Canvas:918-925 removes only a **grid**; on a **flex** board it calls `addGrid` (editor.ts:740-756: the flex is replaced by a grid) where Penpot removes the layout. e2e penpot-keys.mjs:182 |

### Tools

| key | action | old module (source) | status | new app evidence / what differs |
|---|---|---|---|---|
| F, B, A | board tool (F added by the module's patch) | ws:324-328, patch:467-494 | YES | tools:35 (`KeyF/KeyB/KeyA`), WS:714. e2e penpot-keys.mjs:135 |
| V | move | ws:330-334 | YES | tools:35 |
| R | rectangle | ws:336-340 | YES | tools:35 |
| E | ellipse | ws:342-346 | YES | tools:35 (O kept) |
| T | text tool, or edit selected text | ws:348-353 | YES | Canvas:950-954 (one text selected: opens + Text tool), WS:713-714 |
| P | pen | ws:355-359 | YES | tools:35 → Path "pen" (Path:1-16, 285-290). e2e paths.mjs |
| L | line | ws:361-365 | YES | tools:35 |
| ⇧L | arrow tool | ws:367-371 (mousetrap fires both ⇧L bindings: packages/mousetrap/index.js:674-678, no `:overwrite`) | N/A | Deliberate: ⇧L is only the proportion lock, the arrow tool keyless — decisions.md "Penpot's keys on a design page (2026-10-15; the port to 100 %)". Old module: ⇧L picks Arrow **and** toggles the lock |
| ⇧C | curve (pencil) | ws:373-377 | YES | tools:35 `Shift+KeyC` → pencil (Path:291-292) |
| C | comments tool | ws:379-383 | YES | tools:35 |
| ⇧⌘C | show/hide comments | ws:385-390 | YES | WS:696 → viewPrefs `displayComments`, WS:782 |
| ⇧K | insert image (file picker) | ws:392-396 | YES | tools:35 → Canvas:2577-2585 opens the picker at once |
| ⇧⌘H | hide/show | ws:398-402 | YES | Canvas:1017-1018 |
| ⇧⌘L | lock/unlock | ws:404-408 | YES | Canvas:1019-1020 |
| ⇧L | proportion lock | ws:410-414 | YES | Canvas:957-960 (`proportionLock`). e2e penpot-keys.mjs:224 |
| K | scale content | ws:416-420 | YES | WS:699 → `scaleContent` used Canvas:1610, 1940 |
| I | eyedropper → selection's fill | ws:422-426 → colors.cljs:541-577 (opens Penpot's colour picker modal in picking mode; every pick/change goes to fill 0 until closed) | PARTIAL | Canvas:947-949 → `pickFill` 333-353: one pick with the browser's `EyeDropper` (Chromium only; nothing in Safari/Firefox), no picker window, no zoomed loupe ("Not done" in decisions.md "The colour picker and the palettes, as Penpot's") |
| ⇧F | focus mode (patch moved it from F) | ws:429-433, patch:489-494 | YES | WS:700 → `toggleFocus` WS:305-316 |

### Alignment

| key | action | old module (source) | status | new app evidence |
|---|---|---|---|---|
| ⌥A | align left | ws:437-441 | YES | Canvas:215, 1021-1022 |
| ⌥D | align right | ws:443-447 | YES | same |
| ⌥W | align top | ws:449-453 | YES | same |
| ⌥H | align h-centre | ws:455-459 | YES | same |
| ⌥V | align v-centre | ws:461-465 | YES | same |
| ⌥S | align bottom | ws:467-471 | YES | same |
| ⇧⌘⌥H | distribute horizontally | ws:473-477 | YES | Canvas:1023-1024 |
| ⇧⌘⌥V | distribute vertically | ws:479-483 | YES | same |

### Main menu

| key | action | old module (source) | status | new app evidence / what differs |
|---|---|---|---|---|
| ⇧⌘R | rulers | ws:487-491 | YES | WS:702 (⇧R too). e2e penpot-toggles.mjs |
| ⌘A | select all | ws:493-497 | YES | Canvas:926-927 → `selectAll` 1196-1204 |
| ⌘' (+ keyCode 219, + ⇧⌘\\) | show/hide guides | ws:499-505; ws:46-57 attached at ui/workspace/viewport/hooks.cljs:485 | PARTIAL | ⌘' works (WS:711, by `Quote`). Missing: ⇧⌘\\ (Penpot's `on-display-guides-keydown`). keyCode 219 (mousetrap `_MAP[219]='219'`, packages/mousetrap/index.js:55) = **⌘[** on a US layout toggles guides in the old module; here ⌘[ sends backward (Canvas:1014-1016) |
| ⌘\\ | dynamic alignment | ws:507-511 | YES | WS:687 → `dynamicAlignment` Canvas:1233 |
| ⇧T | set file thumbnail | ws:513-517 | YES | WS:701 → WS:564-574 `toggleThumbnail` |
| ⇧, | pixel grid | ws:519-523 | YES | WS:703 |
| , | snap to pixel grid | ws:525-529 | YES | WS:704 → Canvas:225 `pixelSnap` |
| ⇧⌘E | export | ws:531-536 | YES | WS:689 |
| ⇧⌘G | snap to ruler guides | ws:538-542 | YES | WS:706 → Canvas:1233 |
| ⇧⌘' (+ ⇧⌘ keyCode 219) | snap to guides | ws:544-550 | PARTIAL | ⇧⌘' works (WS:705 → Canvas:1233). The keyCode-219 alias (⇧⌘[ on US) sends to back here (Canvas:1016) |
| ? | shortcuts panel | ws:552-556 | YES | WS:698 → ShortcutsPanel.tsx (data shortcutsData.ts) |

### Panels

| key | action | old module (source) | status | new app evidence |
|---|---|---|---|---|
| ⌥L | Layers tab | ws:560-564 | YES | WS:707-709 |
| ⌥I | Assets tab | ws:566-570 | YES | WS:707-709 |
| ⌥⌘H | history | ws:572-577 | YES | WS:692-695 |
| ⌥P | colour palette | ws:579-586 | YES | Palettes.tsx:35-48 (design pages; WS:1080) |
| ⌥T | typography palette | ws:588-595 | YES | Palettes.tsx:35-48 |
| \\ | hide the UI | ws:597-601 | YES | WS:667-672 (every page) |

### Zoom

| key | action | old module (source) | status | new app evidence / what differs |
|---|---|---|---|---|
| + = | zoom in ×1.3 at the pointer | ws:605-609, zoom.cljs:40-54 | YES | Canvas:894-899. e2e penpot-keys.mjs:115 |
| − _ | zoom out | ws:611-615 | YES | Canvas:900 |
| ⇧0, ⇧num0 | 100 % | ws:617-621 | PARTIAL | ⇧0 works (Canvas:901, `Digit0` only). ⇧+numpad 0 isn't bound |
| ⇧1, ⇧num1 | fit all | ws:623-627 | PARTIAL | ⇧1 works (Canvas:912-914, `!` or `Digit1`). ⇧+numpad 1 isn't |
| ⇧2, ⇧num2, @, " | zoom to selection | ws:629-633 | PARTIAL | ⇧2 and @ work (Canvas:915-917). ⇧+numpad 2 isn't bound; **"** (⇧' on US) toggles the pixel grid instead (WS:712, the rewrite's own legacy key) |
| Z held | lens in | ws:635-639 (+ src/zoom-lense.js) | YES | Canvas:853-862, 1331-1336. e2e zoom-lens.mjs |
| ⌥Z held | lens out | ws:641-645 | YES | Canvas:856, 869 |

### Navigation

| key | action | old module (source) | status | new app evidence / what differs |
|---|---|---|---|---|
| G V | view mode | ws:650-654 | YES | WS:675-681 (also ⌘↵, WS:688) |
| G I | view mode, Inspect | ws:656-660 | PARTIAL | WS:678 → Present `?section=inspect` (Present:243). But with a selection the **I** also reaches Canvas:947-949 (Canvas's own listener, no G state) and opens the eyedropper on the way out; runtime effect not verified |
| G C | view mode, comments | ws:662-666 | YES | WS:679 → Present:176 |
| G D | dashboard | ws:668-672 | YES | WS:680 |
| ⇧Tab | previous sibling | ws:674-678 → selection.cljs:165-192 | YES | Canvas:1042-1049 (index +1, wraps; several → first) |
| Tab | next sibling | ws:680-684 → selection.cljs:194-221 | YES | Canvas:1042-1049 (index −1, wraps) |
| ⇧↵ | select parent | ws:686-690 | YES | Canvas:1025-1027 |

### Shape (boolean)

| key | action | old module (source) | status | new app evidence |
|---|---|---|---|---|
| ⌥⌘U | union | ws:694-698 | YES | Canvas:217, 971-974 |
| ⌥⌘D | difference | ws:700-704 | YES | same |
| ⌥⌘I | intersection | ws:706-710 | YES | same |
| ⌥⌘E | exclude | ws:712-716 | YES | same |

### Theme, plugins, debug

| key | action | old module (source) | status | new app evidence / what differs |
|---|---|---|---|---|
| ⌥M | theme dark → light → system | ws:719-724, profile.cljs:169-190 | YES | WS:710 → `cycleTheme` WS:627-630 |
| ⌥⌘P | plugin manager | ws:728-735 | NO | Not bound. Blocked: "Plugins waits for the plugin-API decision (`waiting.md`)" — decisions.md "The main menu, the shortcuts panel and Penpot's remaining keys" |
| ⌥⌘↵ | preview board (debug builds) | ws:737-741, 753-756 (`*assert*`) | N/A | Debug-only. Here ⌥⌘↵ presents (WS:688, no ⌥ check) |

### Opacity (ws:743-751)

| key | action | status | new app evidence |
|---|---|---|---|
| 0 / num0 | 100 % | YES | Canvas:902-911 (two digits within 0.6 s, as layers.cljs:53-81). e2e penpot-keys.mjs:92 |
| 1 / num1 | 10 % | YES | same |
| 2 / num2 | 20 % | YES | same |
| 3 / num3 | 30 % | YES | same (3D tool has no key now) |
| 4 / num4 | 40 % | YES | same |
| 5 / num5 | 50 % | YES | same |
| 6 / num6 | 60 % | YES | same |
| 7 / num7 | 70 % | YES | same |
| 8 / num8 | 80 % | YES | same |
| 9 / num9 | 90 % | YES | same |

---

## workspace/text/shortcuts.cljs (merged into the workspace set)

Penpot applies them to every text among the selected shapes **and their children** (`selected-shapes-with-children`,
txt:202-214) and, with several texts, decides one direction for all (`blend-props`: all on → off, else on;
txt:156-200, used at txt:224-226). The rewrite: while typing, Canvas:2318-2329 (selected words, or the whole text);
with layers selected, Canvas:979-985 — only **directly selected** text layers, each toggled from **its own** first
span. e2e penpot-keys.mjs:207, text-range.mjs.

| key | action | old module (source) | status | what differs |
|---|---|---|---|---|
| ⌘U | underline | txt:237-241 | PARTIAL | editing: YES. Selected layers: texts inside selected groups/boards untouched; mixed selection toggles each text separately |
| ⌥⇧5 | line-through | txt:243-247 | PARTIAL | same (textKeys.ts:75 also takes ⌥⇧⌘5) |
| ⇧⌘. (>) | font size +1 | txt:249-253 | PARTIAL | texts inside selected groups/boards untouched |
| ⇧⌘, (<) | font size −1 | txt:255-259 | PARTIAL | same |
| ⌘B | bold (family's face) | txt:261-265 | PARTIAL | faces as Penpot (textKeys.ts:16-39); same two selection differences |
| ⌘I | italic (family's face) | txt:267-271 | PARTIAL | same |

---

## workspace/path/shortcuts.cljs (path edit / pen drawing; merged over the workspace set, hooks.cljs:488-502)

New: Path:278-316 (capture listener; taken keys stop there). Keys it doesn't take fall to Canvas's onKey, which
doesn't know about path editing (Canvas:838-1059 never reads `pathEdit`). e2e paths.mjs (13).

| key | action | old module (source) | status | new app evidence / what differs |
|---|---|---|---|---|
| M | move-nodes mode | path:30-35 | YES | Path:304 |
| P | draw-nodes mode | path:36-42 | YES | Path:305 |
| ⇧+ | add node | path:43-48 | YES | Path:306 |
| Del, ⌫ | delete node | path:49-55 | YES | Path:307 (pen: ⌫ takes the last point, Path:287-289) |
| ⌘J | merge nodes | path:57-62 | YES | Path:296 |
| J | join nodes | path:63-68 | YES | Path:308 |
| K | separate nodes | path:69-75 | YES | Path:309 |
| X | make corner | path:76-81 | YES | Path:310 |
| C | make curve | path:82-87 | YES | Path:311 |
| ⌘' | snap nodes | path:89-95 | YES | Path:297 |
| Esc, V | leave path editing | path:96-100 | YES | Path:300-303 (pen: Path:286) |
| ↵ | leave path editing | path:107-111 | YES | Path:300-303 |
| ⌘Z | undo within the path | path:113-117 → path/undo.cljs:56-76 | PARTIAL | Edit mode: falls to Canvas:896-898 (document undo; each node change is one step, Path:115 re-reads) — same result. **Pen drawing**: ⌘Z undoes the last document change under the open draft instead of the last point |
| ⇧⌘Z, ⌘Y | redo within the path | path:118-122 | PARTIAL | same as ⌘Z |
| + | zoom in | path:125-129 | YES | falls to Canvas:899 (`=` zooms; `+` = ⇧= adds a node, Path:306 — as Penpot's ⇧+) |
| − | zoom out | path:130-134 | YES | Canvas:900 |
| ⇧0 | 100 % | path:135-139 | YES | Canvas:901 |
| ⇧1 | fit all | path:140-144 | YES | Canvas:912-914 |
| ⇧2 | fit selection | path:145-149 | YES | Canvas:915-917 |
| ⇧↑ | move picked nodes 10 | path:152-156 | NO | not taken by Path; Canvas:1031-1033 moves the **whole path layer** |
| ⇧↓ | same | path:157-161 | NO | same |
| ⇧→ | same | path:162-166 | NO | same |
| ⇧← | same | path:167-171 | NO | same |
| ↑ | move picked nodes 1 | path:172-176 | NO | same |
| ↓ | same | path:177-181 | NO | same |
| → (id :move-unit-left) | same | path:182-186 | NO | same |
| ← (id :move-unit-right) | same | path:187-191 | NO | same |

---

## workspace/grid_layout/shortcuts.cljs (grid edit mode; merged over the workspace set, hooks.cljs:490-495)

| key | action | old module (source) | status | new app evidence |
|---|---|---|---|---|
| Esc, ↵, V | leave grid editing | grid:35-38 | YES | Grid:112-127. e2e grid-edit.mjs |
| ⌘Z | undo | grid:40-43 (dwu/undo, the document's) | YES | falls to Canvas:896 (Grid:117 lets ⌘ through) |
| ⇧⌘Z, ⌘Y | redo | grid:45-48 | YES | Canvas:896-897 |
| + | zoom in | grid:52-55 | YES | Canvas:899 |
| − | zoom out | grid:57-60 | YES | Canvas:900 |
| ⇧0 | 100 % | grid:62-65 | YES | Canvas:901 |
| ⇧1 | fit all | grid:67-70 | YES | Canvas:912 |
| ⇧2 | fit selection | grid:72-75 | YES | Canvas:915 |

---

## viewer/shortcuts.cljs

New: Present:489-524. e2e viewer.mjs (12).

| key | action | old module (source) | status | new app evidence / what differs |
|---|---|---|---|---|
| + | zoom in | vw:17-21 | YES | Present:511 (×1.3) |
| ⌥M | theme | vw:23-28 (dark → light → system) | PARTIAL | Present:505 flips dark ↔ light only; never "system" (Dashboard and Workspace cycle three) |
| − | zoom out | vw:30-34 | YES | Present:512 |
| ⌘A | select all of the board | vw:36-40 → viewer.cljs:856-870 (every layer whose frame-id is the board, incl. inside groups) | PARTIAL | Present:500-501 picks `childrenOf(base)` — direct children only; and only while Inspect is open |
| ⇧0 | 100 % | vw:42-46 | YES | Present:508-510 |
| F | fit ↔ fill | vw:48-52 | YES | Present:507 |
| ⇧F, ⌥↵ | full screen | vw:54-58 | YES | Present:506 |
| ←, ↑, ⇧↵, PageUp, ⇧Space | previous board | vw:60-64 | YES | Present:514 |
| →, ↓, ↵, PageDown, Space | next board | vw:66-70 | YES | Present:513 |
| G I | Inspect | vw:72-76 | YES | Present:496-499 |
| G C | comments | vw:78-82 | YES | Present:496-499 |
| G V | interactions | vw:84-88 | YES | Present:496-499 |
| G W | back to workspace | vw:90-94 | YES | Present:498 |

---

## dashboard/shortcuts.cljs

New: Dash:309-366. e2e dashboard-keys.mjs (5).

| key | action | old module (source) | status | new app evidence |
|---|---|---|---|---|
| ⌥M | theme round | db:18-23 | YES | Dash:330-334 (dark → light → system) |
| G D | Drafts | db:26-30 | YES | Dash:320-329 |
| G L | Libraries | db:32-36 | YES | Dash:323 → "UI Libraries" = team libraries (Dash:372) |
| ⌘F | search | db:39-43 | YES | Dash:313-318 (focuses the field; Penpot navigates to its search page) |
| + | new project (projects page only, ui/dashboard/projects.cljs:368) | db:46-50 | YES | Dash:336-340 (All Projects only) |

---

## Old-module keys the baseline missed

### Design workspace (plugin code and Penpot UI keys outside the shortcut tables)

| key | context | action | old module (source) | status | new app evidence / what differs |
|---|---|---|---|---|---|
| letter keys on any layout | everywhere outside fields | a Cyrillic (any non-Latin) layout's letter is re-sent as the Latin letter of that physical key | src/engine/shortcuts.js:1-50 | PARTIAL | Design canvas, workspace and G sequences go by `e.code` (tools:31-36, Canvas, WS). Still by `e.key`: ⌘Z/⇧⌘Z Canvas:896, ⌘A Canvas:926, Present R Present:515, Dash ⌘K Dash:342, Flow F/V/H/⌘Z FlowPage.tsx:937-948, Sitemap V/H/N/⌘C/⌘X/⌘V/⌘D/⌘Z SitemapPage.tsx:724-746, 3D W/E/R/F/⌘Z/⌘D ScenePage.tsx:234-241, Icons/Refs ⌘A/⌘C/⌘Z IconsPage.tsx:584-588, RefsPage.tsx:625-629, Timeline J/K Timeline.tsx:288-295. Plain letters fail on a Cyrillic layout; with ⌘ on macOS not verified |
| H | design canvas | hand tool (drag pans) | src/hand.js:94-106 | YES | tools:35 `KeyH`, Canvas:1337-1342 |
| V, Esc, another tool | hand on | hand off | src/hand.js:103 | YES | tool state (WS:714, Canvas:1054) |
| Z + click | design canvas | lens zooms without changing the selection | src/zoom-lense.js:14-55 | YES | Canvas:1331-1336 (press taken before selecting) |
| \\ / Esc | 3D file, Animate | `\` also hides the module's own parts; **Esc leaves** that Preview; Edit/Preview switch | src/engine/mode-switch.js:120-135 | PARTIAL | `\` hides everything (WS:667-672, `ui-hidden`). Esc doesn't bring the UI back; no Edit/Preview switch (no decision found) |
| Esc, → ↓ Space PageDown ↵, ← ↑ PageUp ⌫ | Slides show | close, next, previous | src/engine/slides.js:310-320 | PARTIAL | SlidesTab.tsx:187 opens Present; all work (Present:513-518) except **⌫ = previous** |
| Esc, Space/↵ on a switch | Modules window | close; toggle a module | src/engine/modules-window.js:105-120 | NO | window not in the new app (no decision found) |
| Esc, ↵ | Choose a style window | close; use the style | src/engine/styles.js:205-220 | NO | window not found in the new app (no decision found) |
| Esc | people list | close | src/engine/people.js:105-114 | YES | People.tsx:40 → Menu.tsx:26-32 |
| Esc | placing a note | stop | src/engine/notes.js:550-552 | YES | Canvas:1054 (old Note had no key; new adds N, tools:35) |
| Esc | layer Context field | leave field, keep selection | src/layer-context.js:151-157 | not verified | no Context field found in the new Design tab |
| ↵ (no ⇧, not composing), ⇧↵ | chat input | send; newline | src/ui.js:2378-2384 | YES | agent/AgentTab.tsx:543 (no Safari `keyCode 229` guard — edge, not verified) |
| Esc | chat chips picker | close | src/ui.js:2364-2366 | not verified | |
| Esc, ↑ ↓, ↵ | menus | close, move, pick | src/core/menu.js:73-75 | YES | ui/Menu.tsx:26-32, 50-75 |
| ↑ ↓ (⇧ ×10) | number fields | step | src/auto-layout.js:325-337 | YES | Properties.tsx:176-178 |
| ⌥ pressed during a move | design canvas | the move becomes a duplicate | patch:1237-1391 (transforms.cljs `duplicate-takes-over`) | NO | Canvas:1421 reads ⌥ only at the press (`alt: e.altKey`); ⌥ later does nothing |
| Space + ⌘ + drag | design canvas | zoom by dragging | Penpot ui/workspace/viewport/actions.cljs:79-86 (`start-zooming`) | NO | Canvas:1337-1342 pans regardless of ⌘ |

### Board page (old: src/board-app.jsx — "the board answers to Penpot's design shortcuts, not Excalidraw's", :1300)

| key | action | old module (source) | status | new app evidence / what differs |
|---|---|---|---|---|
| V H B A R E T P L D, ⇧L ⇧C ⇧K | Penpot-style tool letters (A/B board, E ellipse, ⇧L arrow, ⇧K image) | board-app.jsx:1309-1310, 1379-1386 | N/A | Deliberate: Excalidraw's letters on the rail (BoardPage.tsx:862-875: V H R D O A L P T I S E) — decisions.md "The board dressed as the old one on Penpot (2026-10-12, night…)" |
| other Excalidraw one-letter keys off (E eraser, K laser, digits, ⌥R) | | board-app.jsx:1424 | N/A | same decision; Excalidraw's are live |
| 1…0 | selection's opacity | board-app.jsx:1387-1394 | NO | digits reach Excalidraw (its tool keys) |
| + − | zoom ×1.3 | board-app.jsx:1396-1403 | YES | BoardPage.tsx:547-548 |
| ⇧0 ⇧1 ⇧2 | 100 %, fit all, fit selection | board-app.jsx:1389-1391 | YES | BoardPage.tsx:549-552; ⇧0 Excalidraw's (e2e board-more.mjs:117-126) |
| Z, ⌥Z | lens | board-app.jsx:1155-1166 | YES | BoardPage.tsx:427-500 |
| S | arm the sticky tool (S/Esc/another key disarms, click places) | board-app.jsx:1009-1031 | PARTIAL | BoardPage.tsx:625-645: S drops a sticky at once under the pointer |
| ↵ on a selected sticky | type into it | board-app.jsx:1018-1027 | not verified | no handler in BoardPage.tsx; Excalidraw's own ↵ may do it |
| ⇧G | ungroup | board-app.jsx:1404-1407 | NO | Excalidraw ungroups on ⇧⌘G only |
| ⌘↑ ⌘↓ (⇧) | layer order | board-app.jsx:1409-1412 | NO | Excalidraw: ⌘] ⌘[ only |
| ⌥A ⌥D ⌥W ⌥S ⌥H ⌥V | align | board-app.jsx:1414-1416 | NO | not bound; ⌥H / ⌥V are Excalidraw's distribute (0.18 keymap; not verified in a browser) |
| ⇧⌘⌥H / V | distribute | board-app.jsx:1418-1420 | NO | not bound |
| ⌘K | swallowed (Penpot's component key; no link) | board-app.jsx:1422 | NO | reaches Excalidraw (its link editor; not verified) |
| ⇧ + arrow | move 10 px | board-app.jsx:1435-1437 | NO | Excalidraw's 5 px (nudge made undoable: BoardPage.tsx:562-599) |
| \\ ? ⌥L ⌥I ⌥P ⌥T ⌥M ⌥⌘H ⌥⌘P, G D | Penpot app keys on a board page | board-app.jsx:1313-1317, 1367-1377 | PARTIAL | `\` works (WS:667-672). The rest stop at WS:673 (`if (boardRef.current) return`); palettes aren't mounted on board pages (WS:1080) |

### Nodes (flow) page (old: src/flow-app.jsx:979-1012, 813-826; src/flow.js:284-300)

| key | action | status | new app evidence |
|---|---|---|---|
| ⌘Z, ⇧⌘Z, ⌘Y | flow undo / redo | YES | FlowPage.tsx:938-944 |
| F | show picked (or all) | YES | FlowPage.tsx:945-947 |
| V, H | move, hand | YES | FlowPage.tsx:948 |
| + − | zoom | YES | FlowPage.tsx:949-950 |
| ⇧0 ⇧1 ⇧2 | 100 %, fit, fit selection | YES | FlowPage.tsx:951-956 |
| Esc | blur field / deselect | YES | FlowPage.tsx:957-960 |
| Z, ⌥Z | lens | YES | FlowPage.tsx:800-862 |
| Del, ⌫ | delete nodes | YES | FlowPage.tsx:984 (`deleteKeyCode`) |

(Workspace's own listener also sees F/V/H here and sets the design tool, WS:714 — side effect not verified.)

### Sitemap page (old: src/site-app.jsx:757-838, 886-895, 985-986)

| key | action | status | new app evidence / what differs |
|---|---|---|---|
| V H N | tools | YES | SitemapPage.tsx:727 |
| Esc (tool on) | back to Move | YES | SitemapPage.tsx:728 |
| ↵ / Del on a note | edit / delete note | YES | SitemapPage.tsx:739-742 |
| ⌘Z ⇧⌘Z ⌘Y | undo / redo | YES | SitemapPage.tsx:729-735 |
| ⌘C ⌘X ⌘V | copy, cut, paste | YES | SitemapPage.tsx:743-745 |
| ⌘D | duplicate page/section | YES | SitemapPage.tsx:746-751 |
| ⌘↵ | add page/section after | YES | SitemapPage.tsx:752-758 |
| Del, ⌫ | delete page/section | YES | SitemapPage.tsx:759-764 |
| ↑ ↓ | section up/down | YES | SitemapPage.tsx:765-773 |
| ↵ | into (first section / its name) | YES | SitemapPage.tsx:774-782 |
| \\ | out (section → page → parent → bar) | PARTIAL | SitemapPage.tsx:783-791 works, but WS:667-672 also toggles hide-UI on the same press (both window listeners; neither stops the other). Old: the sitemap had its own window, Penpot never saw `\` (site.js:229) |
| Esc | close menu, deselect | YES | SitemapPage.tsx:792-797 |
| + − ⇧0 ⇧1 ⇧2 | zoom | YES | SitemapPage.tsx:798-802 |
| Z, ⌥Z | lens | YES | SitemapPage.tsx:880-895 |
| Space + drag | pan | YES | SitemapPage.tsx:958-964 |

### 3D scene page (old: src/pen3d-app.js:960-984; src/pen3d/editor.js:910-925; src/pen3d/layer-ui.js)

| key | action | status | new app evidence / what differs |
|---|---|---|---|
| W E R | move / rotate / scale gizmo | YES | ScenePage.tsx:238-240 |
| F | frame selection | YES | ScenePage.tsx:241 |
| Esc | deselect | YES | ScenePage.tsx:242 |
| Del, ⌫ | delete object | YES | ScenePage.tsx:243 |
| ⌘D | duplicate | YES | ScenePage.tsx:236 |
| ⌘Z, ⇧⌘Z | undo / redo | YES | ScenePage.tsx:235 |
| ⌘Y | redo | NO | ScenePage.tsx:235 handles only `z`; ⌘Y falls to `return` (237) |
| Esc / ↵ | finish editing a 3D layer's view | YES | SceneViewEdit.tsx:51 |
| Esc | close scene picker | YES | ScenePicker.tsx:61 (in its field) |
| ↵ in scene picker | open the first match | NO | ScenePicker.tsx:61 has Escape only (old layer-ui.js:291) |
| ↑ ↓ (⇧ ×10) | 3D number fields | not verified | old pen3d/editor.js:528-537 |

### Animate mode (old: src/animate-pane.jsx:1546-1584, src/animate.js:465-469, src/animate/space-play.js:14-20, src/animate/curves-pane.jsx:600-609)

| key | action | status | new app evidence / what differs |
|---|---|---|---|
| Space (tap) | play / pause | YES | WS:489-515 |
| Esc | stop (back to the design); close the curves window | YES | AnimateOverlay.tsx:143-155 |
| Del, ⌫ (timeline active) | delete picked keys / block | YES | Timeline.tsx:282-287 |
| ← → (⇧ ×10), Home, End, J, K | time cursor | YES | Timeline.tsx:288-300 |
| ⌘Z ⇧⌘Z | undo / redo | YES | Canvas:896-898 → editor (useAnimate.tsx:468) |
| ↑ ↓ (⇧ ×10) in a value field | step | NO | old animate-pane.jsx:228-231; new `Scrub` input Timeline.tsx:42 takes only ↵ / Esc |

### Icon Library (old: src/icons-page.js:1060-1072, 885-893)

| key | action | status | new app evidence / what differs |
|---|---|---|---|
| ⌘A | select all | YES | IconsPage.tsx:584 |
| Esc | deselect | YES | IconsPage.tsx:585 |
| Del, ⌫ | delete (asks first) | PARTIAL | IconsPage.tsx:586 → `remove` 404-414 deletes at once, no confirm box (⌘Z restores) |
| ⌘C | copy SVG | YES | IconsPage.tsx:587 |
| ⌘Z | undo the delete | YES | IconsPage.tsx:588 |
| ↵ / Esc in rename | commit / cancel | YES | IconsPage.tsx:1285-1286 |

### Ref Library (old: src/refs-page.js:783-800, 1100-1106)

| key | action | status | new app evidence / what differs |
|---|---|---|---|
| ⌘A | select all shown | YES | RefsPage.tsx:625 |
| Esc | deselect | YES | RefsPage.tsx:626 |
| Del, ⌫ | to trash | YES | RefsPage.tsx:627 |
| Space | lightbox | YES | RefsPage.tsx:628 |
| ⌘C | copy image | YES | RefsPage.tsx:629 |
| ⌘F | focus search | NO | not bound (RefsPage.tsx:620-633) |
| Esc/Space, ← → in lightbox | close, previous, next | YES | RefsPage.tsx:1271-1273 |

### Dashboard extras (old: src/dashboard.js, src/sources.js)

| key | action | status | new app evidence / what differs |
|---|---|---|---|
| ⌘K | focus search | YES | Dash:342-347 |
| ↵ / F2 on a focused project row | open / rename | NO | dashboard.js:291; new project rows are unfocusable divs, rename by double-click only (Dash:543) |
| ↵ / F2 on a sources group row | open / rename | NO | sources.js:417-420; no F2 anywhere in the new app |

### Side browser

| key | action | status | note |
|---|---|---|---|
| every key while it has focus | forwarded to the bridge's headless Chromium | NO | src/browser.js:390-405; no side browser in the new app, no decision found |

---

## Keys that do something else in the new app

| key | old module | new app |
|---|---|---|
| " (⇧' on US) | zoom to selection (ws:630) | pixel grid (WS:712) |
| ⌘[ / ⇧⌘[ (keyCode 219 on US) | guides / snap to guides (ws:501, 546) | send backward / to back (Canvas:1014-1016) |
| ⇧L | arrow tool + proportion lock (both fire) | proportion lock only (deliberate) |
| ⇧⌘A on a flex board | removes the layout | replaces flex with grid (Canvas:921-924) |
| ⌘D / ⌘K on variants | add variants | copy / wrap in a component |
| arrows in path editing | move picked nodes | move the whole path |
| G then I with a selection | Inspect | Inspect + the eyedropper (Canvas:947) |
| \\ on a sitemap with a selection | out a level | out a level + hide UI |
| ⌫ in a slide show | previous slide | nothing |
| board: A, E, digits, ⌥H/⌥V, ⌘K | board, ellipse, opacity, align, nothing | Excalidraw's arrow, eraser, tools, distribute, link |

New-app-only keys (not in the old module): O ellipse, N note, ⇧P pencil, ⌘] ⌘[ reorder, ⌘↵ present, ⇧R rulers,
⇧' pixel grid; on the board I = image, O ellipse.

---

## Gaps to port

Every PARTIAL and NO row as a task. Old-module source → what to bind, where, what it must do.

### Design canvas and workspace

1. **⌘D on variants** (ws:139-143 → variants.cljs:535-560). Canvas:998-999: if every selected node has `variantId`,
   call `editor.addVariant(id)` for each in one undo step (shared merge key) and select the new ones; else duplicate.
2. **⌘K on variants / several mains** (variants.cljs:500-533). Canvas:986-997: one selected non-variant main →
   `makeVariants([id])`; all selected are variants → `addVariant` for each (one step); otherwise
   `createComponent` (Penpot's `add-component`), i.e. several mains no longer become one variant set.
3. **Hold "." for distances** (ws:151-158). Canvas:863-871: treat `e.code === "Period"` with no modifiers like Alt
   on keydown/keyup (`setAltHeld`), without touching ⇧⌘. (textKeys.ts:76).
4. **⇧⌘A removes any layout** (shape_layout.cljs:304-320). Canvas:921: `if (one?.grid || one?.flex) removeLayout`.
5. **I = Penpot's picker for the selection** (colors.cljs:541-577). Canvas:947-949: open the ColorPopover for the
   selection's first fill in picking mode (its eyedropper, ColorPopover.tsx), every pick/change applied to fill 0
   until it closes; not only Chromium's one-shot `EyeDropper`. (Decision says the canvas loupe is "Not done".)
6. **⇧⌘\\ toggles guides** (ws:46-57, hooks.cljs:485). WS:711: also `meta && shift && e.code === "Backslash"`.
7. **keyCode-219 aliases ⌘[ / ⇧⌘[** (ws:501, 546). Conflicts with the rewrite's ⌘[ reorder (Canvas:1014). Decide:
   keep reorder and record it as a deliberate difference in decisions.md (recommended), or bind ⌘[ to guides.
8. **⇧+numpad 0/1/2** (ws:617-633). Canvas:901, 912, 915: accept `Numpad0/1/2` with ⇧ as well as `Digit0/1/2`.
9. **" zooms to the selection** (ws:629-633). Drop the legacy ⇧' pixel-grid key (WS:712; Penpot's is ⇧, at WS:703)
   and add `e.key === '"'` to Canvas:915.
10. **G I must not trigger the eyedropper** (ws:656-660). Canvas:947: ignore plain I within 1 s of a plain G (share
    WS's `gAt`, or let WS's G-sequence listener run in capture and `stopImmediatePropagation`).
11. **Text keys on the selection** (txt:156-235). Canvas:979-985: collect text nodes among the selected nodes and
    their descendants; for ⌘B ⌘I ⌘U ⌥⇧5 with several texts decide one direction from all (all on → off, else on,
    `blend-props`) and apply it to every text; ⇧⌘> ⇧⌘< likewise reach nested texts.
12. **⌥⌘P plugin manager** (ws:728-735). Blocked on the plugin-API decision (waiting.md); bind when the manager exists.
13. **Option pressed mid-move duplicates** (patch:1237-1391, transforms.cljs `duplicate-takes-over`). Canvas pointer
    move (~1793): if ⌥ becomes held during a plain move (`e.altKey` or `altRef`), make the copies in place then
    (as at 1793-1800) and move them; the originals return to where they started.
14. **Space+⌘ drag zooms** (Penpot viewport/actions.cljs:79-86). Canvas:1337: when `spaceRef && metaRef` start a
    "zoom" drag (zoom about the press point by the pointer's travel) instead of a pan.
15. **Letters on any layout** (src/engine/shortcuts.js). Replace `e.key` letter tests with `e.code`: Canvas:896
    (⌘Z), 926 (⌘A); Present:515 (R); Dash:342 (⌘K); FlowPage.tsx:937-948; SitemapPage.tsx:724-746;
    ScenePage.tsx:234-241; IconsPage.tsx:584-588; RefsPage.tsx:625-629; Timeline.tsx:288-295 (J/K).
16. **Esc leaves the hidden UI in 3D/Animate** (src/engine/mode-switch.js:120-135). WS: when `uiHidden` and the page is
    a 3D file or Animate is open, Esc → `setUiHidden(false)`; the old Edit/Preview switch itself is a feature gap.

### Path editing

17. **Arrows move the picked nodes** (path:152-191). Path:278-313, edit mode: ↑↓←→ move the picked points by
    `getNudge().small`, ⇧ by `.big` (model `movePoints`), one undo step per press, `take()` so Canvas:1031 doesn't
    move the layer.
18. **⌘Z / ⇧⌘Z / ⌘Y while drawing with the pen** (path:113-122, path/undo.cljs:56-76). Path:285-290, pen mode: ⌘Z
    removes the draft's last point (like ⌫), ⇧⌘Z / ⌘Y puts it back; `take()` so the document undo doesn't run
    under an open draft.

### Viewer

19. **⌥M cycles three themes** (vw:23-28, profile.cljs:169-190). Present:505: dark → light → system, as Dash:330-334.
20. **⌘A picks every layer of the board** (viewer.cljs:856-870). Present:500-501: every descendant whose nearest
    board is the base (into groups, not into nested boards' contents), not only `childrenOf(base)`.
21. **⌫ = previous slide** (src/engine/slides.js:316-317). Present:514: add Backspace (at least for `&slide=` shows).

### Board page (old src/board-app.jsx:1295-1440; new BoardPage.tsx)

22. **Penpot's board keys**: add a capture-phase keymap to BoardPage.tsx like `boardKey` (board-app.jsx:1361-1440):
    digits → selection opacity (1–9 → 10–90 %, 0 → 100 %, as `setOpacity` 1342-1348); ⇧G → ungroup; ⌘↑/⌘↓ (⇧) →
    Excalidraw's bring forward / send backward (to front / back); ⌥A/D/W/S/H/V → align (Excalidraw actions; this
    also stops ⌥H/⌥V distributing); ⇧⌘⌥H/V → distribute; ⌘K swallowed; ⇧+arrow 10 px.
23. **App keys on board pages**: WS:673 returns before ?, ⌥L, ⌥I, ⌥M, ⌥⌘H, G D — let them run on boards (old
    forwarded them, board-app.jsx:1313-1317); ⌥P/⌥T need Palettes on board pages (WS:1080) or stay N/A by decision.
24. **S arms the sticky tool** (board-app.jsx:1009-1031): S toggles a sticky tool, a click places, S/Esc/another
    tool key disarms — instead of dropping one at once (BoardPage.tsx:625-645). Decide with Bogdan; the current
    behaviour may be preferred.
25. (Decision to revisit, N/A today) the board's tool letters: old = Penpot's (A/B board, E ellipse, ⇧L arrow,
    ⇧K image), new = Excalidraw's (decisions.md "The board dressed as the old one on Penpot").

### Other pages

26. **Sitemap `\`** (site-app.jsx:818-826): WS:667-672 must skip hide-UI when the sitemap took the key (SitemapPage.tsx
    :783-791 calls `stopImmediatePropagation`, or WS checks `e.defaultPrevented`).
27. **3D ⌘Y redo** (pen3d-app.js:974): ScenePage.tsx:235 add `meta && letter === "y"` → `redo()`.
28. **3D scene picker ↵ opens the first match** (pen3d/layer-ui.js:291): ScenePicker.tsx:61.
29. **Animate value fields ↑↓ (⇧ ×10)** (animate-pane.jsx:228-231): Timeline.tsx:42 `Scrub` input, step × (⇧ 10).
30. **Icons: confirm before Delete** (icons-page.js:885-893): IconsPage.tsx:586 ask first (the menu's Delete too).
31. **Refs ⌘F focuses the search** (refs-page.js:795): RefsPage.tsx:620-633.
32. **Dashboard rows by keyboard** (dashboard.js:291, sources.js:417-420): project and source rows focusable
    (`tabIndex=0`), ↵ opens, F2 renames (Dash:543 and the NavRow at Dash:600).
33. **Feature gaps whose keys come with them** (no decision found): Modules window (src/engine/modules-window.js),
    Choose a style window (src/engine/styles.js), side browser (src/browser.js), 3D/Animate Edit/Preview switch.

### Not verified (look at in a browser)

- Layer Context field Esc (src/layer-context.js:151-157) — feature not found in the new app.
- Chat chips picker Esc (src/ui.js:2364-2366).
- Board ↵ on a selected sticky types into it (board-app.jsx:1018-1027).
- 3D number fields ↑↓ (pen3d/editor.js:528-537).
- Cyrillic layout with ⌘ (⌘Z, ⌘A) on macOS Chrome/Arc: does `e.key` stay Latin?
