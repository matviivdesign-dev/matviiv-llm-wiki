<!-- Звірка з Penpot 2.18.3 (menus), 2026-10-15: склав фоновий агент Claude Code, читаючи код Penpot (~/.cache/penpot-frontend) і module.build-next (коміт 625c05d / 138d313). Лише читання; кожен YES/PARTIAL з file:line. -->

# Penpot 2.18.3 vs module.build-next: menu actions parity

Built 2026-10-15, read-only on both repositories.

- **Penpot**: `~/.cache/penpot-frontend/src/penpot`, tag 2.18.3 (commit ff7a66f). That checkout carries local `[module.build]` edits (About module.build, the page divider, the brand name). The matrix uses the stock files (`git show HEAD:`) and leaves those fork-only items out. Labels come from `frontend/translations/en.po`.
- **Rewrite**: `~/module.build-next` at commit 625c05d. Line numbers are for the committed files. Another session had uncommitted edits in `Workspace.tsx` (the minimap) and `Canvas.tsx` while this was written; those edits are not counted, and they shift working-tree lines by up to +28.
- **Status**: YES = the same action, reachable from a menu or the same control. PARTIAL = the action exists but differs: it lives elsewhere (only a key or a panel), does less, or behaves differently (the note says how). NO = not found anywhere. N/A = deliberately absent: Penpot SaaS/branding, a debug flag, or a part replaced by design (each says why). Items whose Penpot feature flag is off by default are still listed, and the note says so.
- Rewrite-only items (Make/Nodes/3D files, Language in the workspace menu, Apps menu…) are not counted.

## Counts

| area | YES | PARTIAL | NO | N/A | rows |
|---|---|---|---|---|---|
| 1. Canvas / layer context menu | 28 | 15 | 29 | 1 | 73 |
| 2. Workspace main menu | 10 | 6 | 19 | 8 | 43 |
| 2b. Workspace header, comments, version history | 30 | 4 | 5 | 0 | 39 |
| 3. Layers, pages, assets (+ tokens, palettes) | 22 | 10 | 24 | 0 | 56 |
| 4. Dashboard | 20 | 8 | 52 | 5 | 85 |
| 5. Viewer (view mode) | 3 | 7 | 23 | 0 | 33 |
| 6. Account and settings | 2 | 2 | 18 | 2 | 24 |
| **Total** | **115** | **52** | **170** | **16** | **353** |
## 1. Workspace canvas / layer context menu

Penpot: `frontend/src/app/main/ui/workspace/context_menu.cljs` (stock 2.18.3 line numbers, `git show HEAD:`), component entries from `workspace/sidebar/assets/common.cljs`. Rewrite: `packages/app/src/workspace/Canvas.tsx` (menu at 2735-2878, keys at 601-737).

| area / Penpot file | label | what | status | where in rewrite / note |
|---|---|---|---|---|
| Shape menu / context_menu.cljs:225 | Copy id | Copies the shape's UUID (only with the debug flag `show-ids`) | N/A | Penpot debug-only entry, not a user feature |
| Shape menu / context_menu.cljs:227 | Copy | Copies selection to clipboard (Ctrl+C) | YES | Canvas.tsx:2772; key ⌘C Canvas.tsx:702 |
| Shape menu / context_menu.cljs:231 | Copy link | Copies a URL that opens the file with this shape selected | NO | no shape link anywhere (no `layer=`/node URL param) |
| Shape menu / context_menu.cljs:235 | Cut | Copy + delete selection | YES | Canvas.tsx:2773 |
| Shape menu / context_menu.cljs:239 | Paste | Pastes clipboard | YES | Canvas.tsx:2774 (also Figma/SVG paste) |
| Shape menu / context_menu.cljs:243 | Duplicate | Duplicates selection; on a variant adds a variant | YES | Canvas.tsx:2775, ⌘D Canvas.tsx:700 (variant-aware add not checked) |
| Shape menu / context_menu.cljs:250 | Copy/Paste as … › Copy as CSS | Copies selection's CSS | NO | Code tab is a placeholder ("Code will appear here", Workspace.tsx:775) |
| Shape menu / context_menu.cljs:252 | Copy/Paste as … › Copy as CSS (nested layers) | CSS of selection and children | NO | — |
| Shape menu / context_menu.cljs:254 | Copy/Paste as … › Copy as SVG | SVG markup of selection to clipboard | NO | SVG only through Export (export.ts) |
| Shape menu / context_menu.cljs:258 | Copy/Paste as … › Copy as image | Board as PNG to clipboard | NO | — |
| Shape menu / context_menu.cljs:264 | Copy/Paste as … › Copy as text | Plain text of text layers | NO | — |
| Shape menu / context_menu.cljs:267 | Copy/Paste as … › Copy properties | Copies fills/strokes/etc. of one shape | NO | — |
| Shape menu / context_menu.cljs:272 | Copy/Paste as … › Paste properties | Applies copied properties to selection | NO | — |
| Shape menu / context_menu.cljs:304 | Select layer › (overlapping layers) | Submenu of all layers under the pointer to pick one | NO | right-click picks the topmost only (Canvas.tsx:1727-1739) |
| Shape menu / context_menu.cljs:314 | Bring forward | Z-order up one | YES | Canvas.tsx:2778 |
| Shape menu / context_menu.cljs:318 | Bring to front | Z-order top | YES | Canvas.tsx:2777 |
| Shape menu / context_menu.cljs:322 | Send backward | Z-order down one | YES | Canvas.tsx:2779 |
| Shape menu / context_menu.cljs:326 | Send to back | Z-order bottom | YES | Canvas.tsx:2780 |
| Shape menu / context_menu.cljs:342 | Flip vertical | Mirror selection vertically | YES | Canvas.tsx:2828 |
| Shape menu / context_menu.cljs:347 | Flip horizontal | Mirror selection horizontally | YES | Canvas.tsx:2827 |
| Shape menu / context_menu.cljs:365-367 | Set as thumbnail / Remove thumbnail | Board becomes the file's dashboard thumbnail | NO | thumbnail is always auto-drawn (api.ts:190 uploadThumbnail) |
| Shape menu / context_menu.cljs:383 | Rename | Starts renaming the layer | PARTIAL | not in the menu; ⌥N (Canvas.tsx:684) or double-click in Layers (Layers.tsx:420) |
| Shape menu / context_menu.cljs:421 | Ungroup | Ungroups group/bool/mask/board | YES | Canvas.tsx:2790 |
| Shape menu / context_menu.cljs:426 | Group | Groups selection | YES | Canvas.tsx:2783 |
| Shape menu / context_menu.cljs:432 | Mask | Masks with bottom shape | YES | Canvas.tsx:2833 |
| Shape menu / context_menu.cljs:438 | Unmask | Removes mask | YES | Canvas.tsx:2830 |
| Shape menu / context_menu.cljs:443 | Selection to board | Wraps selection in a board | YES | Canvas.tsx:2792 |
| Shape menu / context_menu.cljs:458 | Focus on / Focus off | Focus mode: shows only the selection in canvas and layers | NO | no focus mode |
| Shape menu / context_menu.cljs:508 | Edit | Enters edit mode (path nodes, text, grid editor) | PARTIAL | text only: double-click/Enter (Canvas.tsx:729); no path node editing, no grid edit mode; not in menu |
| Shape menu / context_menu.cljs:514 | Flatten | Converts shapes to a path | NO | — |
| Shape menu / context_menu.cljs:520 | Stroke to path | Converts strokes to filled paths (render-wasm + stroke-path flag, both default-on) | NO | — |
| Shape menu / context_menu.cljs:527-542 | Path › Union / Difference / Intersection / Exclude | Boolean op on several shapes; on one group converts it; on one bool changes its type | PARTIAL | several shapes only, Canvas.tsx:2841-2856; no group→bool, no change of a bool's type |
| Shape menu / context_menu.cljs:547 | Path › Flatten (on a bool) | Flattens a bool into a path | NO | — |
| Shape menu / context_menu.cljs:563-567 | Show / Hide | Toggle visibility | YES | Canvas.tsx:2864 |
| Shape menu / context_menu.cljs:573-577 | Lock / Unlock | Toggle lock | YES | Canvas.tsx:2865 |
| Shape menu / context_menu.cljs:600 | Flow start (Prototype tab) | Starts a prototype flow at the board | PARTIAL | Prototype tab button "Start a flow here" (PrototypeTab.tsx:105), not in the menu |
| Shape menu / context_menu.cljs:598 | Delete flow start (Prototype tab) | Removes the flow starting here | PARTIAL | Prototype tab "Remove the flow" (PrototypeTab.tsx:99) |
| Shape menu / context_menu.cljs:655 | Add flex layout | Adds flex layout (Shift+A) | PARTIAL | not in menu; ⇧A (Canvas.tsx:662-669) and Layout "+" menu (Properties.tsx:902) |
| Shape menu / context_menu.cljs:660 | Add grid layout | Adds grid layout (Ctrl+Shift+A) | PARTIAL | not in menu, no key; Layout "+" menu (Properties.tsx:903) |
| Shape menu / context_menu.cljs:643-647 | Remove flex layout / Remove grid layout | Removes the layout | PARTIAL | not in menu; ⇧A toggles flex off (Canvas.tsx:665); Properties.tsx:914/917 |
| Shape menu / context_menu.cljs:693 | Create component | Component from selection (Ctrl+K) | YES | Canvas.tsx:2802 |
| Shape menu / context_menu.cljs:698 | Create multiple components | One component per selected shape | NO | multi-select makes one component (Canvas.tsx:2805) |
| Shape menu / common.cljs:558 | Show in assets panel | Reveals the component in Assets | NO | — |
| Shape menu / common.cljs:561 | Create annotation | Adds an annotation to a main component | NO | no annotations |
| Shape menu / common.cljs:564 | Detach instance / Detach instances | Turns copies into plain layers | YES | Canvas.tsx:2822 |
| Shape menu / common.cljs:570 | Reset overrides | Copy back to its main | YES | Canvas.tsx:2820 |
| Shape menu / common.cljs:573 | Restore main component | Restores a deleted main from the file's deleted components | PARTIAL | Canvas.tsx:2825: makes the copy the new main (editor.ts:708), local only |
| Shape menu / common.cljs:573 | Restore variant | Restores a deleted variant into its set | NO | — |
| Shape menu / common.cljs:579 | Show main component | Goes to the main (local or in library file) | YES | Canvas.tsx:2823 (local), 2824 "Open the library" (new tab) |
| Shape menu / common.cljs:582 | Update main component | Pushes copy's overrides to main (also remote libraries) | PARTIAL | Canvas.tsx:2821, local mains only (hidden for library copies) |
| Shape menu / context_menu.cljs:715, common.cljs:585 | Create variant | Main → variant set, or adds a variant to a set | PARTIAL | "Make variants" for one main (Canvas.tsx:2812); "Add variant" only in Variants section (Properties.tsx:598) |
| Shape menu / context_menu.cljs:723 | Combine as variants | Several mains → one variant set | YES | Canvas.tsx:2812 |
| Shape menu / context_menu.cljs:742 | Clear board guides | Removes guides of selected boards | YES | Canvas.tsx:2860 "Clear guides" |
| Shape menu / context_menu.cljs:754 | Delete | Deletes selection | YES | Canvas.tsx:2868 |
| Empty canvas / context_menu.cljs:845 | Paste | Paste on empty canvas | YES | Canvas.tsx:2766 |
| Empty canvas / context_menu.cljs:849 | Show / Hide UI | Hides all workspace UI (\\) | PARTIAL | ⌘\\ collapses both side panels (Workspace.tsx:468); rail/header stay; not in menu |
| Empty canvas / context_menu.cljs:855 | Focus off | Leaves focus mode | NO | no focus mode |
| Grid track / context_menu.cljs:896,903 | Duplicate column / Duplicate row | Duplicates a grid track | NO | no on-canvas grid editor (decisions.md:1005 "Not yet") |
| Grid track / context_menu.cljs:897,904 | Add 1 column to the left / Add 1 row above | Inserts a track before | PARTIAL | only append at end: "+" in Design tab (Properties.tsx:237) |
| Grid track / context_menu.cljs:898,905 | Add 1 column to the right / Add 1 row below | Inserts a track after | PARTIAL | only append at end (Properties.tsx:237) |
| Grid track / context_menu.cljs:899,906 | Delete column / Delete row | Removes a track | PARTIAL | "−" per track in Design tab (Properties.tsx:249), no canvas menu |
| Grid track / context_menu.cljs:900,907 | Delete column and shapes / Delete row and shapes | Removes track with its children | NO | — |
| Grid cells / context_menu.cljs:971 | Merge cells | Merges selected cells into an area | NO | no cell selection |
| Grid cells / context_menu.cljs:976 | Create area | Names one cell as an area | NO | — |
| Grid cells / context_menu.cljs:979 | Create board | Board spanning the cells | NO | — |
| Grid cells / context_menu.cljs:983,987 | Copy rows / Copy columns | Copies full tracks | NO | — |
| Grid cells / context_menu.cljs:991 | Paste | Pastes copied tracks | NO | — |
| Guide / context_menu.cljs:1025 | Guide color | Picks one of 8 guide colours | YES | Guides.tsx:504-507 "Guide colour" swatches |
| Guide / context_menu.cljs:1037 | Remove guide | Deletes the guide | YES | Guides.tsx:511 "Delete guide" |
| Page row / context_menu.cljs:824 | Delete | Deletes the page (with confirm) | NO | page menu has only Rename + page kind (Layers.tsx:331-338); no page delete anywhere |
| Page row / context_menu.cljs:820 | Delete pages | Deletes several selected pages | NO | no multi-page selection |
| Page row / context_menu.cljs:827 | Rename | Renames the page | YES | Layers.tsx:332 |
| Page row / context_menu.cljs:829 | Duplicate | Duplicates the page | NO | — |

## 2. Workspace main menu (hamburger)

Penpot: `frontend/src/app/main/ui/workspace/main_menu.cljs` (stock line numbers). Rewrite: one flat menu with headings in `packages/app/src/routes/Workspace.tsx:591-626` plus the Apps menu (556-568).

| area / Penpot file | label | what | status | where in rewrite / note |
|---|---|---|---|---|
| File / main_menu.cljs:700 | Add as Shared Library | Publishes the file as a team library (confirm dialog) | YES | Workspace.tsx:601 "Share as library" (no dialog) |
| File / main_menu.cljs:692 | Unpublish Library | Unpublishes, warns about linked files | PARTIAL | same toggle Workspace.tsx:601 "Shared library"; no warning/confirm |
| File / main_menu.cljs:711 | Pin this version | Saves a named version | PARTIAL | not in File menu; "Save version" in History tab (HistoryTab.tsx:157) |
| File / main_menu.cljs:718 | Version history | Opens version history panel | YES | Workspace.tsx:600 |
| File / main_menu.cljs:728 | Export | Export dialog for layers with export settings | YES | Workspace.tsx:599 "Export…" + ExportDialog.tsx (design pages only) |
| File / main_menu.cljs:737 | Download Penpot file (.penpot) | Downloads the file as .penpot archive | NO | import only (ImportDialog); no file download/export |
| File / main_menu.cljs:745 | Export boards as PDF | All (or selected) boards into one multi-page PDF | PARTIAL | per-layer PDF export setting, one PDF per board zipped (export.ts:24, 81); no single combined PDF |
| Edit / main_menu.cljs:528 | Select all | Selects everything | PARTIAL | not in main menu; ⌘A (Canvas.tsx:649) and empty-canvas menu (Canvas.tsx:2767) |
| Edit / main_menu.cljs:535 | Find | Opens layers search | YES | ⌘F / "Find and replace…" Workspace.tsx:604 (FindPanel finds names and texts) |
| Edit / main_menu.cljs:542 | Find and Replace | Find and replace in texts / layer names | PARTIAL | Workspace.tsx:604, FindPanel.tsx:155-163; replaces in texts only, not layer names (decisions.md:2222) |
| Edit / main_menu.cljs:553 | Undo | Undo | YES | Workspace.tsx:605 |
| Edit / main_menu.cljs:564 | Redo | Redo | YES | Workspace.tsx:606 |
| View / main_menu.cljs:387 | Show / Hide rulers | Toggles rulers | YES | Workspace.tsx:610 |
| View / main_menu.cljs:401 | Show / Hide guides | Toggles guides | YES | Workspace.tsx:611 |
| View / main_menu.cljs:414 | Lock / Unlock guides | Locks guides against dragging | NO | — |
| View / main_menu.cljs:426 | Show / Hide comments | Comment pins on canvas outside comment mode | NO | pins only while the Comments tool is on (Comments.tsx:430) |
| View / main_menu.cljs:440 | Show / Hide color palette | Bottom colour palette bar | NO | no bottom palette |
| View / main_menu.cljs:452 | Show / Hide fonts palette | Bottom typography palette bar | NO | no bottom palette |
| View / main_menu.cljs:465 | Show / Hide board names | Board titles on canvas | NO | board names always shown |
| View / main_menu.cljs:477 | Show / Hide pixel grid | Pixel grid at high zoom | YES | Workspace.tsx:609 |
| View / main_menu.cljs:489 | Show / Hide UI | Hides all UI | PARTIAL | ⌘\\ collapses side panels only (Workspace.tsx:468); not in menu |
| Preferences / main_menu.cljs:254 | Enable / Disable proportional scale | Scale tool mode (K): resize scales strokes/text | NO | — |
| Preferences / main_menu.cljs:267 | Snap to ruler guides | Toggle snapping to ruler guides | NO | guides always snap (decisions.md:2348); no toggle |
| Preferences / main_menu.cljs:280 | Snap to guides | Toggle snapping to board layout grids/guides | NO | no toggle |
| Preferences / main_menu.cljs:293 | Enable / Disable dynamic alignment | Toggle smart guides to other shapes | NO | snapping always on; no toggle |
| Preferences / main_menu.cljs:306 | Enable / Disable snap to pixel | Toggle pixel snapping | NO | no toggle |
| Preferences / main_menu.cljs:317 | Nudge amount | Sets small/big nudge distance | NO | fixed 1 / 10 px (Canvas.tsx:721); design-spec plans it |
| Preferences / main_menu.cljs:328-331 | Switch to light / system / dark theme | Cycles theme | YES | Workspace.tsx:615-617 "Theme" items (Dark/Light/System) |
| Preferences / main_menu.cljs:341 | Enable / Disable WebGL rendering (beta) | Switches SVG ↔ render-wasm renderer (flag on by default) | N/A | rewrite has only the render-wasm engine; nothing to switch |
| Plugins / main_menu.cljs:766 | Plugins manager | Install/open Penpot plugins | NO | "Plugins" rail tool is a placeholder (tools.ts:4-5, 25) |
| Plugins / main_menu.cljs:773-813 | (installed plugin list) | Starts an installed plugin | NO | — |
| MCP / main_menu.cljs:873 | Connect / Disconnect | Connects the open file to Penpot's MCP server (flag `mcp`, off by default) | NO | in-app Agent tab via local bridge (packages/bridge/src/main.ts) is not an external MCP server |
| MCP / main_menu.cljs:882 | Manage (Status: enabled/disabled) | Opens Integrations settings | NO | — |
| Help & info / main_menu.cljs:156 | Help Center | Opens help.penpot.app | N/A | Penpot's own site |
| Help & info / main_menu.cljs:165 | Community | Opens community.penpot.app | N/A | Penpot's own site |
| Help & info / main_menu.cljs:174 | Tutorials | Opens Penpot YouTube | N/A | Penpot's own site |
| Help & info / main_menu.cljs:183 | Release notes | Release-notes modal of the app version | NO | design-spec §2.2 plans "What's new"; nothing built |
| Help & info / main_menu.cljs:192 | Libraries & Templates | Opens penpot.app/libraries-templates | N/A | Penpot's own site |
| Help & info / main_menu.cljs:201 | Github repository | Opens github.com/penpot/penpot | N/A | Penpot's own repo |
| Help & info / main_menu.cljs:210 | Terms of service | Opens penpot.app/terms | N/A | Penpot SaaS terms |
| Help & info / main_menu.cljs:219 | Shortcuts | Opens keyboard-shortcuts panel | NO | design-spec plans "Keyboard shortcuts ⌘/"; none built |
| Help & info / main_menu.cljs:230 | Give feedback | Goes to the Contact us form (flag `user-feedback`, off by default) | NO | no feedback form; needs outgoing e-mail (see area 6 "Contact us") |
| Main menu / main_menu.cljs:1129 | Power up your plan | Penpot subscription upsell (flags subscriptions/admin-console) | N/A | Penpot SaaS billing |

Rewrite-only main-menu items (no Penpot equivalent, not counted): New design file, Duplicate file, Rename (file), Zoom to fit, Zoom to 100%, Language, Present; Apps menu: Go to dashboard, New 3D/Nodes/Make file.

## 2b. Workspace header, comments and version history

Penpot paths are under `frontend/src/app/main/ui/` (stock 2.18.3). Rewrite: `Workspace.tsx` = `packages/app/src/routes/Workspace.tsx`; `Comments.tsx`, `HistoryTab.tsx`, `People.tsx`, `Canvas.tsx` are in `packages/app/src/workspace/`; `VersionView.tsx` in `packages/app/src/routes/`; `server …` = `packages/server/src/`.

| area / Penpot file | label | what | status | where in rewrite / note |
|---|---|---|---|---|
| Left header / workspace/left_header.cljs:92-93 | logo | back to the dashboard | YES | Apps ▾ › Go to dashboard (Workspace.tsx:561) |
| Left header / workspace/left_header.cljs:96-99 | project name | opens the project's files in the dashboard (new window) | NO | project name is plain text in the status line (Workspace.tsx:629) |
| Left header / workspace/left_header.cljs:100-112 | file name (double-click) | rename the file | YES | click the name (Workspace.tsx:587), File › Rename (596) |
| Left header / workspace/left_header.cljs:113-131 | Saving / Saved / Error on saving | save status | YES | status dot + text (Workspace.tsx:628-632), Retry saving toast (545) |
| Right header / workspace/right_header.cljs:202-203, presence.cljs:32-77 | active users (+N list) | who is in the file | YES | People pill + "In this file" list with each person's page (People.tsx:23-60); initials, not photos |
| Zoom ▾ / workspace/right_header.cljs:87 | Zoom out | zoom out | YES | zoom pill − (Workspace.tsx:792) |
| Zoom ▾ / workspace/right_header.cljs:92 | Zoom in | zoom in | YES | zoom pill + (Workspace.tsx:798) |
| Zoom ▾ / workspace/right_header.cljs:97 | Reset | zoom 100% | YES | % pill → 100% (Workspace.tsx:795) |
| Zoom ▾ / workspace/right_header.cljs:100 | Zoom to fit all | fit the page | YES | View › Zoom to fit (Workspace.tsx:612), ⇧1 (Canvas.tsx:643) |
| Zoom ▾ / workspace/right_header.cljs:107 | Zoom to selected | fit the selection | PARTIAL | ⇧2 key only (Canvas.tsx:646), no menu item |
| Right header / workspace/right_header.cljs:218-228 | Comments (%s) + unread dot | comments mode | YES | Workspace.tsx:728-730 |
| Right header / workspace/right_header.cljs:230-238 | History | open the history panel | YES | History tab in the right panel (Workspace.tsx:71, 771), File › Version history (600); a tab, not a header button |
| History panel / workspace/sidebar.cljs:240-242, sidebar/history.cljs | Actions (tab) | list of undo steps | NO | History tab shows versions only (HistoryTab.tsx) |
| Right header / workspace/right_header.cljs:240-244 | Share | invite people to the team (check-and-invite-members) | NO | no team invitations in the rewrite |
| Right header / workspace/right_header.cljs:246-248 | View mode (%s) | open the viewer | YES | Present button and ⌘↵ (Workspace.tsx:734) |
| Comments / comments.cljs (comments tool) | new comment | click the canvas to start a thread | YES | CommentsLayer (Comments.tsx:408+), pinned to the board under it |
| Comments list ▾ / workspace/comments.cljs:58 | Show all comments | filter | YES | "All" (Comments.tsx:521-524) |
| Comments list ▾ / workspace/comments.cljs:64 | Show only your comments | filter: threads I take part in | PARTIAL | "Yours" also includes threads where I am only mentioned (Comments.tsx:525-528, model comments.ts:81) |
| Comments list ▾ / workspace/comments.cljs:70 | Show only your mentions | filter: threads mentioning me | NO | no mentions-only filter; mentions fold into "Yours" |
| Comments list ▾ / workspace/comments.cljs:76 | Hide resolved comments | toggle resolved | YES | "Resolved (n)" checkbox, inverted (Comments.tsx:530-533) |
| Comments list / workspace/comments.cljs:118-124 | thread row | go to the thread's page and open it | YES | openThreadAt (Workspace.tsx:303-313) |
| Comment thread / comments.cljs:883-930 | resolve checkbox | resolve / reopen | YES | Comments.tsx:274-277 |
| Comment thread ⋯ / comments.cljs:904-941 | Delete thread | delete with confirm "Delete conversation" | PARTIAL | deletes at once, no confirmation (Comments.tsx:279-284, 305-313) |
| Comment ⋯ / comments.cljs:1013-1015 | Edit | edit my comment | YES | Comments.tsx:304, 322; marked "edited" |
| Comment ⋯ / comments.cljs:1016-1019 | Delete comment | delete my reply | YES | Comments.tsx:305-314 |
| Comment thread / comments.cljs:735 | Reply | reply in the thread | YES | Comments.tsx:330 |
| Comment form / comments.cljs:549-599 | Mention (@) | mention a team member | YES | Composer @ list (Comments.tsx:149-250); notice via dashboard bell (e2e comments-full.mjs:154-167), no e-mail |
| Comment bubble / comments.cljs:1293-1322 | drag bubble | move the thread | YES | Comments.tsx:338-375; re-pins to the board under it (e2e comments-full.mjs:196-200) |
| Versions / sidebar/versions.cljs:425-430 | Save version | pin the current state as a named version | YES | HistoryTab.tsx:154-158, name typed right away (48-50) |
| Versions / sidebar/versions.cljs:411-415 | All versions / My versions / %s's versions | filter versions by author | NO | no filter in HistoryTab.tsx |
| Version ⋯ / sidebar/versions.cljs:225-229 | Rename | rename (creator only) | PARTIAL | anyone with the file can rename (HistoryTab.tsx:102, 120; server versions.ts:80-89 has no owner check) |
| Version ⋯ / sidebar/versions.cljs:231-234 | Preview version | look at the version | YES | Show → read-only page with Restore / Back to the file (HistoryTab.tsx:118, VersionView.tsx:81-86) |
| Version ⋯ / sidebar/versions.cljs:236-239 | Restore | restore the version | YES | confirm, current state kept as autosave (HistoryTab.tsx:119, 130-143; server versions.ts:109-127) |
| Version ⋯ / sidebar/versions.cljs:241-252 | Lock / Unlock | protect my version | YES | HistoryTab.tsx:121; server versions.ts:90-94 |
| Version ⋯ / sidebar/versions.cljs:254-258 | Delete | delete the version | YES | HistoryTab.tsx:122 (hidden when locked by another; server versions.ts:99-105) |
| Autosaves / ds/product/milestone_group.cljs:72-78 | %s autosave versions (expand) | show autosaves | YES | "Autosaved versions (n)" (HistoryTab.tsx:171-181) |
| Autosave ⋯ / sidebar/versions.cljs:310-314 | Preview version | look at an autosave | YES | Show (HistoryTab.tsx:118) |
| Autosave ⋯ / sidebar/versions.cljs:315-319 | Restore version | restore an autosave | YES | HistoryTab.tsx:119 |
| Autosave ⋯ / sidebar/versions.cljs:320-324 | Pin version | keep an autosave for good | YES | "Keep with a name" (HistoryTab.tsx:120; server versions.ts:85-88) |

## 3. Layers, pages and assets panels

Penpot: `workspace/sidebar/layers.cljs`, `layer_item.cljs`, `sitemap.cljs` (stock), `sidebar/assets/*.cljs`, `color_palette_ctx_menu.cljs`, `text_palette_ctx_menu.cljs`, `workspace/tokens/**`. Rewrite: `packages/app/src/workspace/Layers.tsx`, `ComponentsTab.tsx`, `AssetsTab.tsx`, `VariablesWindow.tsx`, `FindPanel.tsx`.

| area / Penpot file | label | what | status | where in rewrite / note |
|---|---|---|---|---|
| Layers / layer_item.cljs:315-333 | (click / Shift+click / Ctrl+click) | Select, range-select, toggle-select layers | YES | Layers.tsx:231-247 |
| Layers / layer_item.cljs:357-365 | (right-click on a layer) | Opens the shape context menu | NO | layer rows have no onContextMenu (Layers.tsx:414-426) |
| Layers / layer_item.cljs:189-190 | Show / Hide (eye) | Toggle visibility | YES | Layers.tsx:459-467 |
| Layers / layer_item.cljs:197-198 | Lock / Unlock | Toggle lock | YES | Layers.tsx:449-457 |
| Layers / layer_item.cljs:278-293 | (disclosure arrow; Shift: collapse all; Alt: expand subtree) | Expand/collapse children | PARTIAL | single toggle only (Layers.tsx:427-433); no collapse-all / expand-subtree |
| Layers / layer_name.cljs | (double-click name) | Rename layer inline | YES | Layers.tsx:420, 439-440 |
| Layers / layer_item.cljs:442-458 | (Tab / Shift+Tab while renaming) | Rename next / previous layer | NO | — |
| Layers / layer_item.cljs:144,153,418-423 | (double-click layer icon) | Zoom to the layer | NO | double-click anywhere renames |
| Layers / layer_item.cljs:335-355 | (hover row) | Highlights the shape on canvas | NO | no row hover handler |
| Layers / layer_item.cljs:367-410 | (drag rows) | Reorder / reparent layers by drag | YES | Layers.tsx:173-227 |
| Layers / layers.cljs:579 | Search layers | Filter layer list by name | YES | Layers.tsx:381 "Find layer", 346 |
| Layers / layers.cljs:583, 646-746 | Filter (Boards, Groups, Masks, Components, Texts, Images, Shapes) | Filter by layer type | YES | Layers.tsx:348-368 (+ chips 390-408) |
| Layers / layers.cljs:588, 600-639 | Search and replace (Replace, Replace all, prev/next) | Replace in texts or layer names from the layers search | PARTIAL | separate FindPanel (FindPanel.tsx:94-163): texts only, no layer-name replace |
| Layers / layers.cljs:619-623 | Search scope: Canvas / Layers | Search texts vs layer names | YES | FindPanel.tsx:133-137 Names / Texts |
| Layers / layers.cljs:835-856 | (focus-mode header, back) | Leaves focus mode from the layers header | NO | no focus mode |
| Pages / sitemap.cljs:324 | Add page | Creates a page | YES | Layers.tsx:276-287 (with page kinds) |
| Pages / sitemap.cljs:77-97 | (click / Shift+click / Ctrl+click page) | Open page; range or toggle multi-select pages | PARTIAL | click opens (Layers.tsx:303); no multi-select |
| Pages / sitemap.cljs:128-135 | (double-click page) | Rename page | YES | Layers.tsx:304 |
| Pages / sitemap.cljs:158-163 | (drag page) | Reorder pages | NO | — |
| Pages / sitemap.cljs:242 | Delete page (trash icon on row) | Deletes page with confirm | NO | — |
| Pages / sitemap.cljs:314 | (collapse pages block) | Folds the pages list | YES | Layers.tsx:270-274 |
| Assets › Components / components.cljs:645 | Rename | Renames component | YES | ComponentsTab.tsx:287 |
| Assets › Components / components.cljs:649 | Duplicate main | Duplicates the main component | NO | — |
| Assets › Components / components.cljs:654 | Group | Puts components into an assets group | PARTIAL | groups come from "path / name" in the name (rename); no Group action |
| Assets › Components / components.cljs:659 | Show main component | Selects the main on canvas | YES | ComponentsTab.tsx:285 "Go to main component" |
| Assets › Components / components.cljs:663 | Combine as variants | Variant set from selected components | NO | only from canvas (Canvas.tsx:2812) |
| Assets › Components / components.cljs:670 | Delete | Deletes component | YES | ComponentsTab.tsx:289 "Delete main component" |
| Assets › Components / components.cljs:600-604 | List view / Grid view | Toggles thumbnails grid vs list | NO | — |
| Assets › Colors / colors.cljs:254 | Rename | Renames colour | YES | AssetsTab.tsx:175 |
| Assets › Colors / colors.cljs:258 | Edit | Edits colour value | YES | AssetsTab.tsx:167 "Edit colour…" |
| Assets › Colors / colors.cljs:262 | Duplicate | Duplicates colour | NO | — |
| Assets › Colors / colors.cljs:265 | Delete | Deletes colour | YES | AssetsTab.tsx:177 "Delete style" |
| Assets › Colors / colors.cljs:269 | Group | Groups colours | PARTIAL | path via rename only (AssetsTab.tsx:137) |
| Assets › Typographies / typographies.cljs:461 | Rename | Renames typography | YES | AssetsTab.tsx:261 |
| Assets › Typographies / typographies.cljs:466 | Edit | Edits typography | YES | AssetsTab.tsx:260 "Edit…" |
| Assets › Typographies / typographies.cljs:471 | Duplicate | Duplicates typography | NO | — |
| Assets › Typographies / typographies.cljs:475 | Delete | Deletes typography | YES | AssetsTab.tsx:263 "Delete style" |
| Assets › Typographies / typographies.cljs:480 | Group | Groups typographies | PARTIAL | path via rename only (AssetsTab.tsx:230) |
| Assets › Group header / groups.cljs:66 | Rename (group) | Renames an assets group | NO | group headers have no menu |
| Assets › Group header / groups.cljs:69 | Ungroup | Dissolves the group | NO | — |
| Assets › Group header / groups.cljs:74 | Delete group | Deletes group and its assets | NO | — |
| Assets › Group header / groups.cljs:80 | Combine as variants | Variant set from a group of components | NO | — |
| Assets › Libraries / file_library.cljs:111, libraries.cljs | Libraries (connect / update shared libraries) | Link team libraries, accept updates | YES | ComponentsTab.tsx:184 LibrariesPopover (374), updates 355-367 |
| Colour palette / color_palette_ctx_menu.cljs:97,120 | File library / Recent colors / (shared libs) | Chooses which colours the bottom palette shows | NO | no bottom palette |
| Fonts palette / text_palette_ctx_menu.cljs:49 | File library / (shared libs) | Chooses typographies for the bottom palette | NO | no bottom palette |
| Tokens / management/context_menu.cljs:98-342 | (token pill menu) Apply to Fill / Stroke / Radius / Spacing / Sizing / X / Y … | Applies a token to selection attributes | PARTIAL | Variables are bound from each Design-tab field (decisions.md:1913-1953); fewer properties (no gaps/padding) |
| Tokens / management/context_menu.cljs:351 | Edit token | Edits token value | PARTIAL | values edited per mode in Variables window table (VariablesWindow.tsx) |
| Tokens / management/context_menu.cljs:365 | Duplicate token | Copies a token | NO | — |
| Tokens / management/context_menu.cljs:368 | Copy token path | Copies token name | NO | — |
| Tokens / management/context_menu.cljs:371 | Delete token | Deletes token | YES | VariablesWindow.tsx:198 "Delete variable" |
| Tokens / management/node_context_menu.cljs:101-111 | Rename / Duplicate / Delete (token group) | Acts on a group of tokens | NO | no variable groups |
| Tokens / sets/context_menu.cljs:62-66 | Add set to this group / Rename / Duplicate / Delete (set) | Manages token sets | PARTIAL | collections: New / Rename / Delete (VariablesWindow.tsx:155-159); no duplicate, no set groups |
| Tokens / themes.cljs:44-52 | Create one / Edit (themes) | Theme management and switching active theme | PARTIAL | modes per collection pinned per board (decisions.md:1913) instead of global themes |
| Tokens / sidebar.cljs (Tools menu) | Import / Export | Import/export tokens JSON (DTCG) | NO | "Not in this slice" (decisions.md:1950) |
| Tokens / import_from_library.cljs | Import tokens | Imports a linked library's tokens | NO | — |
| Tokens / settings/menu.cljs:83-88 | Token settings (base font size) | rem base for tokens | NO | no units in variables |
## 4. Dashboard

Penpot paths are under `frontend/src/app/main/ui/` (stock 2.18.3; `dashboard/sidebar.cljs` lines are from `git show HEAD:`). Rewrite paths are under `packages/app/src/` unless they start with `server/`, which means `packages/server/src/`.

| area / Penpot file | label | what | status | where in rewrite / note |
|---|---|---|---|---|
| Sidebar / dashboard/sidebar.cljs:281 | Search… | find files by name across the team (search page) | PARTIAL | routes/Dashboard.tsx:229-240,94: client filter of the section shown (⌘K); All Projects still caps at 4 files per project (Dashboard.tsx:453) |
| Sidebar / dashboard/sidebar.cljs:1131 | Projects | all team projects with their files | YES | "All Projects" Dashboard.tsx:257,407-457 (also an extra "Recent", :256) |
| Sidebar / dashboard/sidebar.cljs:1138 | Drafts | the default project's files | YES | Dashboard.tsx:258,459-465 |
| Sidebar / dashboard/sidebar.cljs:1151 | Fonts | team fonts page | YES | Sources → Fonts, Dashboard.tsx:338,467-468 |
| Sidebar / dashboard/sidebar.cljs:1158; dashboard/libraries.cljs:68 | Libraries | page of the team's shared libraries (cards with the file menu) | NO | "UI Libraries" source is an empty placeholder (Dashboard.tsx:24,474); api.teamLibraries is used only in the workspace |
| Sidebar / dashboard/sidebar.cljs:1164 | Pinned Projects | short list of pinned projects | PARTIAL | sidebar lists every project (Dashboard.tsx:272-325); you can't pin |
| Team switcher / dashboard/sidebar.cljs:453 | Personal Projects / (team names) | switch the current team | NO | list is drawn but a click only closes it; always me.teams[0] (Dashboard.tsx:62,90,249) |
| Team switcher / dashboard/sidebar.cljs:476; dashboard/team_form.cljs:82 | Create new team | create a team (name modal) | NO | server/teams.ts:20 createTeam only used by the import CLI (server/import/cli.ts:119); no route, no UI |
| Team menu / dashboard/sidebar.cljs:580 | Members | team members page | NO | GET /teams/:id/members (server/api.ts:129) only feeds comment mentions |
| Team menu / dashboard/sidebar.cljs:584 | Invitations | pending invitations page | NO | no invitations anywhere |
| Team menu / dashboard/sidebar.cljs:589 | Webhooks | webhooks page (flag webhooks) | NO | none |
| Team menu / dashboard/sidebar.cljs:594 | Settings | team settings page | NO | none |
| Team menu / dashboard/sidebar.cljs:601 | Rename | rename the team | NO | no route |
| Team menu / dashboard/sidebar.cljs:607-619 | Leave team | leave; an owner first promotes someone (change_owner.cljs) | NO | none |
| Team menu / dashboard/sidebar.cljs:625 | Delete team | delete the team (owner only) | NO | none |
| Organizations / dashboard/sidebar.cljs:382-404,713 | Create org / Go to Admin Console / Leave org / org switch | Penpot's organizations | N/A | behind the admin-console (nitrate) flag: Penpot SaaS only |
| Profile menu / dashboard/sidebar.cljs:1443 | Your account | opens Settings | PARTIAL | no settings page; the account menu has theme, language, change password, log out (Dashboard.tsx:199-219) |
| Help & Learning / dashboard/sidebar.cljs:1206-1218 | Help Center / Learning Center / Penpot hub | external Penpot sites | N/A | Penpot-hosted links |
| Help & Learning / dashboard/sidebar.cljs:1223 | Give feedback | opens the Contact us form (flag user-feedback) | NO | see area 6 "Contact us"; needs outgoing e-mail |
| Community & Contributions / dashboard/sidebar.cljs:1249-1255 | Github repository / Community | Penpot links | N/A | Penpot branding |
| About Penpot / dashboard/sidebar.cljs:1288 | Version %s notes | Penpot's release-notes slides modal | NO | Penpot's slides do not apply, but the rewrite has no version, About or What's new at all (design-spec §2.2 plans "What's new") |
| About Penpot / dashboard/sidebar.cljs:1294-1300 | Penpot Changelog / Terms of service | Penpot links | N/A | Penpot branding |
| Profile menu / dashboard/sidebar.cljs:1493 | Logout | sign out | YES | "Log out" Dashboard.tsx:218,147-150 |
| Notifications / dashboard/comments.cljs:44 | View notifications | team's unread comment threads; a row opens the file at the thread | YES | bell Dashboard.tsx:221-227,496-581 (plus an All/Yours filter) |
| Notifications / dashboard/comments.cljs:95 | Mark all as read | clear unread comments | YES | Dashboard.tsx:521-525,572; server/api.ts:143 |
| Projects header / dashboard/projects.cljs:65 | + New project | create a project, name field open | YES | Dashboard.tsx:116-122,266,361 |
| Project row, files header / dashboard/projects.cljs:260; files.cljs:106 | + New File | new file in that project | YES | Dashboard.tsx:368,425 (opens it; extra kinds: Nodes/3D/Make) |
| Project row / dashboard/projects.cljs:308 | Show all files | open the project's page | YES | Dashboard.tsx:446 |
| Files header / dashboard/files.cljs:85-97 | (project name, double-click) | rename the project inline | YES | double-click the sidebar row, or the pencil in All Projects (Dashboard.tsx:293,437) |
| Team hero / dashboard/projects.cljs:69-101 | Team up! / Invite members | banner that invites people | NO | no invitations |
| Empty project / dashboard/placeholder.cljs:39-55 | Create new file / Import a .penpot file / Add a Library or a Template | empty-state shortcuts | PARTIAL | only a "New file" tile (Dashboard.tsx:635,650) |
| Project menu / dashboard/project_menu.cljs:89 | Rename | rename project | YES | Dashboard.tsx:306-313 |
| Project menu / dashboard/project_menu.cljs:93 | Duplicate | copy the project with its files | NO | no route |
| Project menu / dashboard/project_menu.cljs:97 | Pin/Unpin | pin the project to the sidebar | NO | none |
| Project menu / dashboard/project_menu.cljs:102 | Move to | move the project to another team | NO | none |
| Project menu / dashboard/project_menu.cljs:110 | Import Penpot files | import .penpot/.zip into the project | YES | "Import .penpot…" Dashboard.tsx:314-321,382,111-114; routes/ImportDialog.tsx; server/api.ts:77 |
| Project menu / dashboard/project_menu.cljs:116 | Delete | delete the project (to trash) | NO | no route |
| File menu / dashboard/file_menu.cljs:297 | Open file in a new tab | open in a new tab | NO | cards are divs with no link and no ⌘-click (Dashboard.tsx:720,731) |
| File menu / dashboard/file_menu.cljs:301 | Rename | rename file | YES | Dashboard.tsx:687,698-715; server/api.ts:101 |
| File menu / dashboard/file_menu.cljs:306 | Duplicate | copy the file in its project | YES | Dashboard.tsx:688,136-140; server/api.ts:114 |
| File menu / dashboard/file_menu.cljs:314 | Move to | move the file to another project or team | NO | no route |
| File menu / dashboard/file_menu.cljs:321,324 | Add as Shared Library / Unpublish Library | publish or unpublish as a library | PARTIAL | only in the workspace main menu (routes/Workspace.tsx:601), not on the dashboard; no confirm dialog |
| File menu / dashboard/file_menu.cljs:330 | Download Penpot file (.penpot) | export the binary file | NO | import only; no export |
| File menu / dashboard/file_menu.cljs:338 | Delete | move the file to trash after a confirm | PARTIAL | inline confirm, then a hard delete with no trash (Dashboard.tsx:689-693; server/teams.ts:173) |
| File card / dashboard/grid.cljs:371,431 | Options / right-click | open the file menu | PARTIAL | "…" button only, no right-click (Dashboard.tsx:676-686) |
| File menu (multi) / dashboard/file_menu.cljs:273 | Duplicate %s files | duplicate the selection | NO | one file selected at a time (Dashboard.tsx:45) |
| File menu (multi) / dashboard/file_menu.cljs:278 | Move %s files to | move the selection | NO | no multi-select, no move |
| File menu (multi) / dashboard/file_menu.cljs:282 | Download %s Penpot files (.penpot) | export the selection | NO | no export |
| File menu (multi) / dashboard/file_menu.cljs:287 | Unpublish %s files | unpublish the selection | NO | no multi-select |
| File menu (multi) / dashboard/file_menu.cljs:293 | Delete %s files | delete the selection | NO | no multi-select |
| Grid / dashboard/grid.cljs:466,498 | (double-click) | open the file | YES | Dashboard.tsx:720,731 (Enter too, :173) |
| Grid / dashboard/grid.cljs:296 | (shift-click) | select several files | NO | selected is a single id (Dashboard.tsx:45) |
| Grid / dashboard/grid.cljs:311; sidebar.cljs:195 | (drag file onto a project) | move files by drag | NO | none |
| Header / dashboard/layout_toggle.cljs:25-29 | List view / Grid view | switch the file layout | YES | Dashboard.tsx:352-359 (kept in localStorage) |
| Trash / dashboard/deleted.cljs:217 | Deleted | trash tab: deleted projects and files | NO | deletes are permanent (server/teams.ts:173) |
| Trash / dashboard/file_menu.cljs:265 | Restore file | restore a deleted file | NO | no trash |
| Trash / dashboard/file_menu.cljs:268 | Delete file (permanently) | delete forever | NO | no trash |
| Trash / dashboard/deleted.cljs:88 | Restore project | restore a deleted project | NO | no trash |
| Trash / dashboard/deleted.cljs:91 | Delete project | delete a project forever | NO | no trash |
| Trash / dashboard/deleted.cljs:317 | Restore All | restore everything in trash | NO | no trash |
| Trash / dashboard/deleted.cljs:322 | Clear trash | empty the trash | NO | no trash |
| Templates / dashboard/templates.cljs:132 | Libraries & Templates → Add to your project | import a Penpot template (flag dashboard-templates-section) | NO | a downloaded .penpot can be imported by hand |
| Fonts / dashboard/fonts.cljs:203 | Add custom font + Upload | pick font files and upload them | YES | FontsPage.tsx:213,172-192: uploads at once, drag-drop too |
| Fonts / dashboard/fonts.cljs:231,235,244,271 | Upload all / Dismiss all / dismiss / name before upload | pending-upload list | N/A | the rewrite uploads each file at once and reads the family from the file, by design (FontsPage.tsx:3-6) |
| Fonts / dashboard/fonts.cljs:281 | Edit | rename an installed family | NO | none |
| Fonts / dashboard/fonts.cljs:284 | Download | download the family (zip) or the font | PARTIAL | download one style at a time only (FontsPage.tsx:360-361) |
| Fonts / dashboard/fonts.cljs:287 | Delete | delete a family after a confirm | YES | FontsPage.tsx:344 (click twice to confirm) |
| Fonts / dashboard/fonts.cljs:395 | (Deleting font style) | delete one style | YES | FontsPage.tsx:365 |
| Fonts / dashboard/fonts.cljs:475 | Search font | filter the fonts | YES | sidebar search (FontsPage.tsx:209-210), plus category chips (:274) |
| Members / dashboard/team.cljs:422-433 | Viewer / Editor / Admin | change a member's role | NO | role column in the DB (server/db/schema.ts:29), no route or UI |
| Members / dashboard/team.cljs:435 | Owner | promote to owner | NO | none |
| Members / dashboard/team.cljs:468 | Remove member | remove from the team | NO | none |
| Members / dashboard/team.cljs:461 | Leave team | leave the team | NO | none |
| Invitations / dashboard/team.cljs:149,183 | Invite people (Emails, comma separated + role) | send e-mail invitations | NO | needs outgoing e-mail |
| Invitations / dashboard/team.cljs:1206 | Resend invitation | resend the selected invitations | NO | needs outgoing e-mail |
| Invitations / dashboard/team.cljs:765 | Copy link | copy an invitation link | NO | no invite tokens |
| Invitations / dashboard/team.cljs:1210 | Delete invitation | delete the selected invitations | NO | none |
| Invitations / dashboard/team.cljs:797 | (role select on a row) | change an invitation's role | NO | none |
| Invitations / dashboard/team.cljs:1218,1227 | Order by role / Order by status | sort invitations | NO | none |
| Webhooks / dashboard/team.cljs:1421 | Create webhook (Payload URL, content type, Is active) | add a webhook | NO | needs a deployed server making outbound calls |
| Webhooks / dashboard/team.cljs:1437 | Edit | edit a webhook | NO | none |
| Webhooks / dashboard/team.cljs:1439 | Delete | delete a webhook | NO | none |
| Webhooks / dashboard/team.cljs:1398 | Is active | turn a webhook on or off | NO | none |
| Team settings / dashboard/team.cljs:1653 | (team photo) | upload the team image | NO | none |
| Team settings / dashboard/team.cljs:1663-1733 | Team info / Team members / Team projects | owner, member count, project and file counts | NO | none |

## 5. Viewer (view mode)

Penpot paths are under `frontend/src/app/main/ui/` (stock 2.18.3). Rewrite: `Present.tsx` = `packages/app/src/routes/Present.tsx` (view mode); other rewrite files as in 2b.

| area / Penpot file | label | what | status | where in rewrite / note |
|---|---|---|---|---|
| Viewer header / viewer/header.cljs:313 | Penpot logo | back to the dashboard | NO | Present has no dashboard link; Esc goes to the workspace (Present.tsx:354-356) |
| Viewer header / viewer/header.cljs:239-257 | Sitemap (file / page ▾) | page dropdown, switches the viewed page | NO | page fixed by ?page= set by the workspace (Present.tsx:151, Workspace.tsx:460); no page picker |
| Viewer header / viewer/header.cljs:258-262, viewer/thumbnails.cljs:110-125 | Current board ▾ / "N boards" thumbnails | strip of board thumbnails, click jumps to a board | NO | only a counter pill "n / N · name" (Present.tsx:473-475) |
| Viewer / viewer.cljs:96-112 | Previous / Next | arrow buttons step boards | PARTIAL | ← → Space PageUp/Down and click-to-advance (Present.tsx:347-370); no on-screen buttons |
| Viewer / viewer.cljs:113-120 | reset button + "n / N" | back to the first board | PARTIAL | R restarts, prototype pages only (Present.tsx:353); counter present (473-475) |
| Viewer header / viewer/header.cljs:328-333 | Interactions (%s) | prototype play mode | YES | Present runs interactions, overlays, animations (Present.tsx:1-14, 372-396) |
| Viewer header / viewer/interactions.cljs:193-239 | Flows ▾ | pick the flow to start from | YES | flow-pick Drop restarts at the flow (Present.tsx:476-488); ?flow= from Prototype tab (Workspace.tsx onPresent) |
| Viewer header / viewer/interactions.cljs:268 | Don't show interactions | hide hotspots | NO | no interactions menu |
| Viewer header / viewer/interactions.cljs:276 | Show interactions | hotspots always highlighted | NO | no interactions menu |
| Viewer header / viewer/interactions.cljs:287 | Show interactions on click | flash hotspots on a missed click | PARTIAL | fixed behaviour, not selectable (Present.tsx:364-370) |
| Viewer header / viewer/header.cljs:337-342 | Comments (%s) | comments mode in the viewer | YES | bubble button + C (Present.tsx:349, 490-493); ViewerComments add/reply/move (Comments.tsx:571+); e2e comments-full.mjs:228-242 |
| Viewer comments / viewer/comments.cljs:84 | Show all comments | filter: everyone's threads | PARTIAL | everyone's threads on the shown board, no filter menu (Present.tsx:471) |
| Viewer comments / viewer/comments.cljs:93 | Show only your comments | filter: threads I take part in | NO | no filter in the viewer |
| Viewer comments / viewer/comments.cljs:105 | Hide resolved comments | toggle resolved threads | PARTIAL | resolved always hidden, cannot be shown (showResolved={false}, Present.tsx:471) |
| Viewer comments / viewer/comments.cljs:117 | Show comments list | sidebar list of threads | NO | no list in the viewer |
| Viewer header / viewer/header.cljs:344-351 | Inspect (%s) | inspect / handoff mode | NO | no inspect; workspace "Code" tab is a placeholder (Workspace.tsx:70, 775 "{name} will appear here") |
| Inspect / inspect/right_sidebar.cljs:97-116 | Info · Code tabs, color space HEX/RGBA/HSLA | layer attributes for handoff | NO | not found |
| Inspect / inspect/code.cljs:281, 313, 354 | Copy all code · copy CSS · copy HTML | generated code of the selection | NO | not found (only Animate's curve "Copy as CSS", CurvesWindow.tsx:297) |
| Inspect / inspect/exports.cljs:161 | Export | export the selected layer from the viewer | NO | export only in the workspace (File › Export…, ExportDialog.tsx) |
| Viewer zoom / viewer/header.cljs:84-95 | − / + | zoom out / in | NO | board always fitted to the window (Present.tsx:179-184) |
| Viewer zoom / viewer/header.cljs:96-98 | Reset | zoom 100% | NO | no zoom in Present |
| Viewer zoom / viewer/header.cljs:100-106 | Fit - Scale down to fit | fit board in window | PARTIAL | always fit, not selectable, also scales up (Present.tsx:179) |
| Viewer zoom / viewer/header.cljs:107-113 | Fill - Scale to fill | fill window width | NO | not found |
| Viewer zoom / viewer/header.cljs:114-120, 195-199 | Full screen / Full Screen | browser full screen | NO | no requestFullscreen anywhere in packages/app/src |
| Viewer header / viewer/header.cljs:190-193 | Edit in workspace (edit button) | back to the workspace | PARTIAL | Esc only (Present.tsx:354-356), no button |
| Viewer header / viewer/header.cljs:201-204 | Share | opens the share-link dialog | NO | no share links in app or server (no route in server/src/api.ts) |
| Share link / viewer/share_link.cljs:217-222 | Get link | create a public prototype link | NO | not found |
| Share link / viewer/share_link.cljs:187-190 | Copy link | copy the link | NO | not found |
| Share link / viewer/share_link.cljs:195-215 | Destroy link | revoke the link (with confirm) | NO | not found |
| Share link / viewer/share_link.cljs:236-295 | Pages shared · Select All | which pages the link shows | NO | not found |
| Share link / viewer/share_link.cljs:297-306 | Can comment: Only team members / All Penpot users | link comment permission | NO | not found |
| Share link / viewer/share_link.cljs:307-316 | Can inspect code: Only team members / All Penpot users | link inspect permission | NO | not found |
| Viewer header / viewer/header.cljs:206-208, viewer/login.cljs | Log in or sign up | log in from a shared link | NO | viewer needs a session (Present.tsx:141 → /login); no anonymous viewer |

## 6. Account and settings

Penpot paths are under `frontend/src/app/main/ui/` (stock 2.18.3). Rewrite paths as in area 4.

| area / Penpot file | label | what | status | where in rewrite / note |
|---|---|---|---|---|
| Profile / settings/profile.cljs:62,78 | Your name + Save settings | edit the display name | NO | no UI; the name is only set at sign-up (routes/Login.tsx:23) |
| Profile / settings/profile.cljs:75; change_email.cljs:90-117 | Change email | change e-mail with verification | NO | needs outgoing e-mail; better-auth changeEmail is off (server/auth.ts:14-32); the e-mail is shown read-only (Dashboard.tsx:205) |
| Profile / settings/profile.cljs:123 | Update | upload a profile photo | NO | initials avatars only (Dashboard.tsx:200) |
| Profile / settings/profile.cljs:130 | Delete | delete the profile photo | NO | none |
| Profile / settings/profile.cljs:84; delete_account.cljs:110 | Want to remove your account? / Yes, delete my account | delete the account | NO | better-auth deleteUser is off (server/auth.ts:14-32) |
| Password / settings/password.cljs:106 | Change password | old, new and confirm password | YES | PasswordDialog.tsx:30, from the account menu (Dashboard.tsx:217); adds "Sign out other devices" |
| Notifications / settings/notifications.cljs:57 | Dashboard: File comments (All / Only mentions and replies / None) | what the bell shows | PARTIAL | bell's All/Yours toggle (Dashboard.tsx:513-538), kept per browser, no "None" |
| Notifications / settings/notifications.cljs:67 | Email: File comments | comment e-mails | NO | needs outgoing e-mail |
| Notifications / settings/notifications.cljs:76 | Email: Invites and requests | invite e-mails | NO | needs outgoing e-mail |
| Shortcuts / settings/shortcuts.cljs:168 | (edit / disable a shortcut) | personalize keys (flag custom-shortcuts) | NO | keys are fixed in code (workspace/Canvas.tsx:601-737) |
| Shortcuts / settings/shortcuts.cljs:44,286-291 | Keyboard shortcuts search / All / Personalized / Disabled | browse the shortcut list | NO | keys only appear in menus and tooltips |
| Shortcuts / settings/shortcuts.cljs:53 | Restore All | reset custom shortcuts | NO | none |
| Shortcuts / settings/shortcuts.cljs:518-530 | Import/Export | shortcuts file in or out | NO | none |
| Options / settings/options.cljs:66 | Select UI language | UI language | PARTIAL | account menu and workspace menu (Dashboard.tsx:212-215; routes/Workspace.tsx:620-622); English and Ukrainian only, per browser |
| Options / settings/options.cljs:73 | Select theme (Dark / Light / System) | UI theme | YES | Dashboard.tsx:207-210; routes/Workspace.tsx:615-617; per browser (ui/theme.ts:47), not stored in the profile |
| Options / settings/options.cljs:108 | WebGL rendering (Enabled/Disabled) | SVG or WebGL renderer (flag render-switch) | N/A | always render-wasm on WebGL2 (packages/canvas/src/driver.ts:1,37); nothing to switch |
| Integrations / settings/integrations.cljs:610 | Create new access token (Name, Expiration date) | personal API token | NO | no API tokens; session cookie only |
| Integrations / settings/integrations.cljs:68 | Copy to clipboard | copy a new token | NO | none |
| Integrations / settings/integrations.cljs:370 | Delete | delete a token | NO | none |
| Integrations / settings/integrations.cljs:517 | MCP Server Enabled / Disabled | let outside MCP clients drive the file | NO | in-app Agent tab over the local Claude Code bridge (packages/bridge/src/main.ts:1-8) serves only the panel; no server for outside MCP clients; design-spec §2.2 plans an "MCP server" menu |
| Integrations / settings/integrations.cljs:542 | Generate / Regenerate MCP key | key for outside MCP clients | NO | same as above |
| Settings sidebar / settings/sidebar.cljs:140 | Release notes | Penpot's release-notes modal | NO | no version or What's new anywhere (design-spec §2.2 plans "What's new") |
| Contact us / settings/feedback.cljs:102-138 | Contact us (Subject, Type: Idea/Issue/Doubt, Description, Send; Download report.txt) | send feedback to the instance admins | NO | needs outgoing e-mail |
| Subscription / settings/sidebar.cljs:126 | Subscription | Penpot paid plans | N/A | SaaS only (subscriptions and admin-console flags) |

## Missing, grouped

NO and PARTIAL rows grouped into work packages, ordered by how much a daily user of a design tool would miss them. **[server]** = needs a deployed, shared server. **[e-mail]** = needs outgoing e-mail. No mark = works on the local setup.

1. **Page management**: delete a page (row trash icon and menu), Duplicate page, drag to reorder, multi-select pages and Delete pages. The rewrite cannot delete a page at all (areas 1, 3).
2. **Vector editing**: Edit (path node editing, grid edit mode), Flatten, Stroke to path, boolean on one group / change a bool's type, Flatten a bool (area 1).
3. **Layers panel**: right-click a layer for the shape menu, canvas highlight on row hover, double-click the icon to zoom to the layer, Shift/Alt collapse-all / expand-subtree, Tab to rename the next layer, replace in layer names (Find and replace and the layers search replace in texts only) (areas 2, 3).
4. **Copy / paste as and properties**: Copy as CSS / CSS nested / SVG / image / text, Copy and Paste properties, Copy link to a shape (area 1).
5. **Inspect / code handoff**: the workspace Code tab is a placeholder; the viewer has no Inspect, no Info/Code tabs, no code copy, no export from Inspect (areas 1, 5).
6. **Canvas selection helpers**: the Select layer submenu for overlapping shapes, Focus mode (on/off, the layers header, the empty-canvas Focus off), full Show/Hide UI (now ⌘\\ only folds the side panels), Rename, Select all, flex/grid layout and Flow start / Delete flow start reachable from the menus (they exist only as keys or panel buttons) (areas 1, 2, 3).
7. **Dashboard file and project organizing**: open in a new tab, right-click file menu, Move file/project (including to another team), drag a file onto a project, multi-select with the multi-file menu, Duplicate project, Pin/Unpin and pinned list, publish/unpublish from the dashboard, the Libraries page, team-wide search, empty-project shortcuts (area 4).
8. **Share links and public viewer** [server]: Share, Get / Copy / Destroy link, pages shared, can-comment / can-inspect permissions, log in or sign up from a link (area 5).
9. **Trash and soft delete**: Deleted tab, Restore / Delete forever for files and projects, Restore all, Clear trash; file Delete is a hard delete now; project Delete is missing (area 4).
10. **Export and download**: Download .penpot (workspace, dashboard single and multi), Export boards as one multi-page PDF (now one PDF per board, zipped) (areas 2, 4).
11. **Components, variants and assets leftovers**: Create multiple components, Show in assets panel, Create annotation, Restore variant, Restore main from deleted (now: the copy becomes the main), Update main for library copies, Create variant in the menu; Assets: Duplicate (component, colour, typography), Combine as variants, group rename/ungroup/delete, Group action, list/grid view; a warning before Unpublish Library (areas 1, 2, 3).
12. **Team management and roles** [server]: switch, create, rename, leave and delete a team; members with roles, promote to owner, remove; team settings with photo and stats; the workspace Share button (team invite) (areas 2b, 4).
13. **Invitations** [server] [e-mail]: invite by e-mail with a role, Resend, Copy invitation link (server only, no e-mail), Delete, change an invitation's role, sort, the "Team up" banner (area 4).
14. **Snapping and view preferences**: toggles for snap to ruler guides / guides / pixel and dynamic alignment, proportional scale (K), Nudge amount, Lock guides, Show/Hide board names, comment pins on the canvas outside comments mode (area 2).
15. **Grid layout editor on the canvas**: track menu (duplicate, insert left/right/above/below, delete, delete with shapes) and cell menu (merge, create area, create board, copy rows/columns, paste); insert a track anywhere but the end (area 1).
16. **Viewer navigation, zoom and display**: page picker, board thumbnails, prev/next buttons, restart, dashboard link, Edit button; zoom − / + / Reset / Fit / Fill / Full screen; interactions Don't show / Show / Show on click; comment filters and comments list (area 5).
17. **Keyboard shortcuts**: the shortcuts panel (Help › Shortcuts), customize, disable, restore, import/export keys (areas 2, 6).
18. **Bottom colour and font palettes**: Show/Hide colour palette and fonts palette, and their library pickers (areas 2, 3).
19. **Design tokens leftovers** (Variables replace tokens): duplicate token, copy token path, token groups, duplicate set and set groups, global themes (modes per board instead), apply from the token pill, import/export tokens JSON, import tokens from a library, base font size (area 3).
20. **Version history and comments details**: Pin this version in the File menu (now only in the History tab), filter versions by author, rename limited to the creator, History › Actions (undo list), "only mine" and mentions-only comment filters, confirm before deleting a thread, project name opening the project, Zoom to selected in a menu (area 2b).
21. **Account profile** [e-mail for change e-mail]: name, avatar update/delete, Change email, Delete account, a settings page behind "Your account" (areas 4, 6).
22. **Notifications and feedback** [e-mail]: e-mail notifications for comments and invites, "None" for the bell, the Contact us / Give feedback form (areas 2, 4, 6).
23. **Plugins and MCP**: Plugins manager and installed-plugin list (the rail's Plugins tool is a placeholder); MCP connect/manage, MCP server switch and keys for outside clients (the in-app Agent tab is not an MCP server) (areas 2, 6).
24. **Release notes / What's new**: no version, About or What's new anywhere (areas 2, 4, 6).
25. **Personal access tokens**: create (name, expiry), copy, delete (area 6). Only useful with an API reachable outside the browser session.
26. **Webhooks** [server]: create, edit, delete, active switch; needs outbound HTTP from a deployed server (area 4).
27. **Small leftovers**: Set/Remove file thumbnail, Libraries & Templates "Add to your project", fonts: rename a family and download a whole family, UI languages beyond English and Ukrainian (areas 1, 4, 6).
