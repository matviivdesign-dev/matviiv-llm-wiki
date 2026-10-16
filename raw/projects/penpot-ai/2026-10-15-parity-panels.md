<!-- Звірка з Penpot 2.18.3 (panels), 2026-10-15: склав фоновий агент Claude Code, читаючи код Penpot (~/.cache/penpot-frontend) і module.build-next (коміт 625c05d / 138d313). Лише читання; кожен YES/PARTIAL з file:line. -->

# Parity matrix: Penpot 2.18.3 workspace panels vs module.build-next

Checked 2026-10-15, read-only, from source (no app run).

- Penpot root: `~/.cache/penpot-frontend/src/penpot`. Penpot file paths below are relative to
  `frontend/src/app/main/ui/workspace/` unless they start with `common/` or `inspect/`
  (`inspect/` = `frontend/src/app/main/ui/inspect/`). Note: this tree carries local fork edits
  (`git status`: 50 changed files). The Variables tab, `variable_modes.cljs` and `variable_bind.cljs`
  are fork additions, not upstream. They are marked "(fork)".
- Rewrite root: `~/module.build-next`. Rewrite citations are relative to `packages/app/src/workspace/`
  unless they start with `model/`, `schema/`, `routes/`, `ui/` (= `packages/model/src/`, `packages/schema/src/`,
  `packages/app/src/routes/`, `packages/app/src/ui/`) or `docs/`.
- Status: YES = same capability reachable in the UI; PARTIAL = something missing (stated); NO = not
  found; N/A = deliberately replaced (by what is stated). "Model only" = the field exists in the
  model/schema but no control edits it, so it is PARTIAL.
- Not counted, because Penpot 2.18.3 does not have them either: paragraph spacing, text lists
  (no such attrs in `common/src/app/common/types/` or the text menus), and an Assets "Graphics" group
  (the 2.x assets filter is only All / Components / Colors / Typographies, `sidebar/assets.cljs:158-167`).
- Line numbers are as read on 2026-10-15. Another session was editing the rewrite at the same time
  (commit 138d313 "Minimap" landed, and `Canvas.tsx` / `ColorPopover.tsx` had uncommitted edits), so
  `Canvas.tsx` and `routes/Workspace.tsx` lines may drift by a few.

## Counts

| area | YES | PARTIAL | NO | N/A | rows |
|---|---|---|---|---|---|
| A. Design: alignment, measures, layer, page | 15 | 4 | 1 | 0 | 20 |
| B. Design: constraints, flex / grid layout, layout element, layout grids | 17 | 8 | 5 | 0 | 30 |
| C. Design: fill, stroke, shadow, blur, selected colours, bool, SVG attrs | 14 | 5 | 8 | 0 | 27 |
| D. Design: text and typography | 12 | 1 | 1 | 0 | 14 |
| E. Design: component and variants, export | 7 | 1 | 3 | 0 | 11 |
| F. Colour picker and palettes | 8 | 3 | 7 | 0 | 18 |
| G. Prototype tab | 11 | 3 | 1 | 0 | 15 |
| H. Inspect tab | 0 | 2 | 8 | 0 | 10 |
| I. Layers and pages | 14 | 1 | 8 | 0 | 23 |
| J. Assets and libraries | 9 | 1 | 6 | 1 | 17 |
| K. Design tokens / Variables | 3 | 4 | 6 | 5 | 18 |
| L. History, versions, other panels | 1 | 0 | 3 | 0 | 4 |
| M. Canvas features | 18 | 2 | 7 | 0 | 27 |
| **Total** | **129** | **35** | **64** | **6** | **234** |

## A. Design tab: alignment, measures, layer, page

| area / Penpot file | capability | status | where in rewrite / note |
|---|---|---|---|
| `sidebar/options/menus/align.cljs` | Align left / h-centre / right / top / v-centre / bottom (selection, or a single shape to its board) | YES | `Properties.tsx:358-379` (AlignRow) |
| `sidebar/options/menus/align.cljs` | Distribute horizontally / vertically | YES | `Properties.tsx:380-386` (needs 3+ shapes) |
| `menus/measures.cljs`, `options/drawing/frame.cljs` | Board size presets: long categorised list with search, also shown while the board tool is active | PARTIAL | `Properties.tsx:302-309, 768-769`: 6 fixed presets, no search or categories, shown only for a selected board |
| `menus/measures.cljs` | Orientation portrait / landscape | YES | `Properties.tsx:770-777` |
| `menus/measures.cljs` | Width / height | YES | `Properties.tsx:782-783` (+ variable binding) |
| `menus/measures.cljs` | Proportion lock (saved on the shape as `proportion-lock`, the canvas resize keeps it) | PARTIAL | `Properties.tsx:612, 784`: local UI state for the two fields only, not saved; on canvas the ratio is kept only with Shift (`Canvas.tsx:1228-1230`) |
| `menus/measures.cljs` | X / Y | YES | `Properties.tsx:785-786` |
| `menus/measures.cljs` | Rotation | YES | `Properties.tsx:788` |
| `menus/border_radius.cljs` | Radius, all corners | YES | `Properties.tsx:789` (+ variable binding) |
| `menus/border_radius.cljs` | Radius per corner | YES | `Properties.tsx:790-797` |
| `menus/measures.cljs` | Clip content (boards) | YES | `Properties.tsx:798-802` |
| `menus/measures.cljs` | Show in view mode (`hide-in-viewer`) | NO | no field in `model/types.ts:82-149`, no control |
| `options/shapes/multiple.cljs` | Multi-selection editing of shared properties (layer, measures, constraints, layout item, fill, stroke, colours, shadow, blur, text, exports), "Mixed" values | PARTIAL | `Properties.tsx:632-665`: only X/Y (W/H read-only) and Export. The panel says "Shared properties of several layers come later" |
| `menus/layer.cljs` | Opacity | YES | `Properties.tsx:747` (+ variable binding) |
| `menus/layer.cljs` | Blend modes (16), preview on hover | PARTIAL | `Properties.tsx:301, 746`: 8 modes in the list (the schema has all 16, `schema/design.ts:8-11`), no hover preview |
| `menus/layer.cljs` | Visibility toggle | YES | `Properties.tsx:748` (+ boolean variable binding) |
| `options/page.cljs` | Canvas background colour (nothing selected) | YES | `Properties.tsx:667-673` |
| `options/page.cljs` | Pixel grid colour and opacity | YES | `PixelGridBlock.tsx:1-15`, `Properties.tsx:675` |
| `menus/variable_modes.cljs` (fork) | Board's mode per variable collection (Auto or a mode) | YES | `Properties.tsx:866-879` |
| `rows/variable_bind.cljs` (fork) | Bind a field to a variable; a pill with unbind | YES | `Properties.tsx:31-58, 124-148, 690-696`; bindable: fill, stroke, width, height, radius, opacity, font size, text, visible (`model/variables.ts:57-67`) |

## B. Design tab: constraints, flex / grid layout, layout element, layout grids

| area / Penpot file | capability | status | where in rewrite / note |
|---|---|---|---|
| `menus/constraints.cljs` | Horizontal constraint left / right / left & right / centre / scale | YES | `Properties.tsx:880-885` (dropdown. Penpot also has the clickable box widget) |
| `menus/constraints.cljs` | Vertical constraint top / bottom / top & bottom / centre / scale | YES | `Properties.tsx:886-888` |
| `menus/constraints.cljs` | Fix when scrolling (`fixed-scroll`) | NO | not in the model. Viewer scrolling is not built either (`docs/decisions.md:2037`) |
| `menus/layout_container.cljs` | Add flex or grid layout, remove layout | YES | `Properties.tsx:893-919`; `editor.ts:579-644` |
| `menus/layout_container.cljs` | Flex direction (row, column, reversed) | YES | `Properties.tsx:324-330` |
| `menus/layout_container.cljs` | Flex wrap | YES | `Properties.tsx:339` |
| `menus/layout_container.cljs` | Flex align items | YES | `Properties.tsx:344-346` |
| `menus/layout_container.cljs` | Flex justify content (6) | YES | `Properties.tsx:348-350` |
| `menus/layout_container.cljs` | Flex align content (when wrapping) | PARTIAL | model only: `schema/design.ts:143` (`FlexLayout.alignContent`), no control in LayoutSection |
| `menus/layout_container.cljs` | Gaps (main axis, cross axis when wrapping) | YES | `Properties.tsx:337-338` |
| `menus/layout_container.cljs` | Padding (simple V/H or four sides) | YES | `Properties.tsx:340-343` (always four sides, no simple mode) |
| `menus/layout_container.cljs` | Grid direction (auto-flow row / column) | PARTIAL | model only: `schema/design.ts:166` (`GridLayout.dir`), no control in GridSection (`Properties.tsx:223-295`) |
| `menus/layout_container.cljs` | Grid align items / justify items | YES | `Properties.tsx:275-282` |
| `menus/layout_container.cljs` | Grid justify content / align content | YES | `Properties.tsx:283-290` |
| `menus/layout_container.cljs` | Grid gaps and padding | YES | `Properties.tsx:268-274` |
| `menus/layout_container.cljs` | Grid tracks: add, remove, type FR / PX / % / AUTO, value | YES | `Properties.tsx:212-255` |
| `menus/layout_container.cljs` (grid-track-info) | Reorder tracks by drag | NO | tracks are a plain list |
| `viewport/grid_layout_editor.cljs` | Grid edit mode on canvas: track headers, resize tracks, + to add, select cells, area labels | NO | nothing on the canvas for grids |
| `menus/grid_cell.cljs` | Cell placement auto / manual / area, column and row start and span, area name | PARTIAL | model only: `GridCell` row/column/spans (`schema/design.ts:155-163`), filled automatically by `model/grid.ts:35` (placeCells). No control |
| `menus/grid_cell.cljs` | Cell align-self / justify-self | PARTIAL | model only: `schema/design.ts:160-161` |
| `viewport/grid_layout_editor.cljs` | Merge cells into an area | NO | |
| `menus/layout_item.cljs` | Sizing: fixed / fill / hug, both axes | YES | `Properties.tsx:920-935` |
| `menus/layout_item.cljs` | Align self | YES | `Properties.tsx:936-940` |
| `menus/layout_item.cljs` | Margin (simple / four sides) | PARTIAL | model only: `schema/design.ts:180` |
| `menus/layout_item.cljs` | Min / max width and height | PARTIAL | model only: `schema/design.ts:183-186` |
| `menus/layout_item.cljs` | Absolute position (out of the flow) | PARTIAL | model only: `schema/design.ts:188` |
| `menus/layout_item.cljs` | Z-index | PARTIAL | model only: `schema/design.ts:189` |
| `menus/frame_grid.cljs` | Layout grids: add square / columns / rows, kind, size or count, show / hide, remove | YES | `Properties.tsx:1386-1420, 1460-1496` |
| `menus/frame_grid.cljs` | Grid settings: colour, type (stretch / left / centre / right), item length, gutter, margin, use default | YES | `Properties.tsx:1497-1513` |
| `menus/frame_grid.cljs` | Set as the file's default grid | NO | listed as not done in `docs/decisions.md:2395` |

## C. Design tab: fill, stroke, shadow, blur, selected colours, bool, SVG attributes

| area / Penpot file | capability | status | where in rewrite / note |
|---|---|---|---|
| `menus/fill.cljs` | Several fills: add, remove | YES | `Properties.tsx:946-995` |
| `menus/fill.cljs`, `rows/color_row.cljs` | Fill kinds: solid, linear, radial, image | YES | `ColorPopover.tsx:17-19, 266-279` |
| `menus/fill.cljs` | Reorder fills by drag | NO | |
| `menus/fill.cljs` | Detach a fill from a library colour | YES | `Properties.tsx:987`; `ColorPopover.tsx:577-586` |
| `menus/fill.cljs` | "Show in exports" for a board's fill | NO | |
| `menus/fill.cljs` | Text fill edits the text's colour | YES | `Properties.tsx:701-703` |
| `rows/color_row.cljs` (image) | Image fill: keep aspect ratio (fill vs stretch) | YES | `ImageSection.tsx:166-175`; `ColorPopover.tsx:429-433` (crop and adjustments too, `ImageSection.tsx:1-8`) |
| `menus/stroke.cljs` | Several strokes: add, remove | YES | `Properties.tsx:998-1073` |
| `rows/stroke_row.cljs` | Stroke paint: solid / gradient / image | YES | `Properties.tsx:1041` (FillRow, all kinds) |
| `rows/stroke_row.cljs` | Stroke width | YES | `Properties.tsx:1047` |
| `rows/stroke_row.cljs` | Alignment centre / inside / outside | YES | `Properties.tsx:1048` |
| `rows/stroke_row.cljs` | Style solid / dotted / dashed / mixed | YES | `Properties.tsx:1049-1051` |
| `rows/stroke_row.cljs` | Custom dash and gap lengths for dashed | NO | not in `schema/design.ts:82-89` |
| `rows/stroke_row.cljs` | Per-side stroke widths (top / right / bottom / left) | NO | not in the schema |
| `rows/stroke_row.cljs` | Caps start / end (8 kinds) and swap | YES | `Properties.tsx:1053-1067` (paths only, as Penpot's show-caps) |
| `rows/stroke_row.cljs` | Hide / show one stroke | NO | |
| `menus/stroke.cljs` | Reorder strokes | NO | |
| `menus/shadow.cljs` | Several shadows: add, remove | YES | `Properties.tsx:1088-1112` |
| `rows/shadow_row.cljs` | Offset X/Y, blur, spread, colour and opacity | YES | `Properties.tsx:1096-1105` |
| `rows/shadow_row.cljs` | Drop shadow vs inner shadow | PARTIAL | model and SVG export support it (`schema/design.ts:91-92`, `export.ts:247`). The row has no type control, so new shadows are always drop shadows |
| `rows/shadow_row.cljs` | Hide / show one shadow | PARTIAL | model only: `Shadow.hidden` (`schema/design.ts:99`) |
| `menus/shadow.cljs` | Reorder shadows | NO | |
| `menus/blur.cljs` | Layer blur / background blur with a value | YES | `Properties.tsx:1114-1126` |
| `menus/blur.cljs` | Hide / show blur. Layer and background blur at once | PARTIAL | `Blur.hidden` is model only (`model/types.ts:76-79`). Switching the kind moves the value, so only one blur at a time |
| `menus/color_selection.cljs` | Selected colours: recolour every use across the selection and its children, grouped as library / other / token colours | PARTIAL | `Properties.tsx:717-729, 1075-1086`: one layer, its own fills, strokes and spans only. No children, no several layers, no grouping |
| `menus/bool.cljs` | Boolean buttons in the Design tab (union, difference, intersection, exclude, flatten) | PARTIAL | not in the Design tab. Four ops are in the canvas menu and ⌥⌘U/D/I/E (`Canvas.tsx:189-191, 2848-2858`). No flatten. See section M |
| `menus/svg_attrs.cljs` | SVG attributes editor for svg-raw shapes | NO | |

## D. Design tab: text and typography

| area / Penpot file | capability | status | where in rewrite / note |
|---|---|---|---|
| `menus/text.cljs` | Text align left / centre / right / justify | YES | `Properties.tsx:1258` |
| `menus/text.cljs` | Vertical align top / middle / bottom | YES | `Properties.tsx:1262` |
| `menus/text.cljs` | Grow type: auto width / auto height / fixed | YES | `Properties.tsx:1259` |
| `menus/text.cljs` | Underline / strikethrough | YES | `Properties.tsx:1264-1270` |
| `menus/text.cljs` | Text direction LTR / RTL | PARTIAL | model only: `rtl` on spans and paragraphs (`schema/design.ts:118, 128`) |
| `menus/typography.cljs` | Font family picker with search | YES | `Properties.tsx:1232-1246`; `ui/FontPicker.tsx:59-62` |
| `menus/typography.cljs` | Recent fonts in the picker | NO | |
| `menus/typography.cljs` | Font variant (weight, italic) | YES | `Properties.tsx:1248-1250` |
| `menus/typography.cljs` | Font size | YES | `Properties.tsx:1251` (number only, no preset list. Variable binding available) |
| `menus/typography.cljs` | Line height | YES | `Properties.tsx:1254` |
| `menus/typography.cljs` | Letter spacing | YES | `Properties.tsx:1255` |
| `menus/typography.cljs` | Text case: upper / lower / capitalise | YES | `Properties.tsx:1271-1273` |
| `menus/text.cljs` | Styles go on the selected range while typing | YES | `editor.ts:397-410`, `renderers.ts:39-48`, `Canvas.tsx:290-296`. The tab shows the first span's values, with no "Mixed" state |
| `menus/text.cljs`, `menus/typography.cljs` | Typography (text style): apply, detach, create from the text | YES | `Properties.tsx:1210-1231` (editing the style itself is in the Assets tab) |

## E. Design tab: component and variants, export

| area / Penpot file | capability | status | where in rewrite / note |
|---|---|---|---|
| `menus/component.cljs` | Component block: name, main or copy, source library | YES | `Properties.tsx:417-547` |
| `menus/component.cljs` (component-swap) | Swap a copy: library selector, search, path folders, list / grid with thumbnails | PARTIAL | `Properties.tsx:393-411, 498-543`: one flat searchable text list across the file and linked libraries. No thumbnails, folders or library selector |
| `menus/component.cljs` | Copy actions: reset overrides, update main, detach, go to main / open library, restore main | YES | `Properties.tsx:515-529` |
| `menus/component.cljs` | Show in assets panel | NO | |
| `menus/component.cljs` | Component annotation (create, edit, delete) | NO | |
| `menus/component.cljs` | Variants on a main: make variants, add variant, edit its values | YES | `Properties.tsx:445-483` |
| `menus/component.cljs` | Variants on a copy: switch property values | YES | `Properties.tsx:484-495` |
| `menus/component.cljs` | Variant set: add / rename / remove property, add variant, back to plain components | YES | `Properties.tsx:551-609` |
| `menus/component.cljs` | Variant error marks (malformed, duplicate values), reorder properties | NO | listed as not done in `docs/decisions.md:1848` |
| `menus/exports.cljs` | Export settings: add / remove, scale, type PNG / JPG / WebP / SVG / PDF, suffix | YES | `Properties.tsx:1284-1326`; `export.ts:19-27` (scales 0.5-4: no 6×, adds 3×) |
| `menus/exports.cljs` | Export button: one file, or several zipped | YES | `Properties.tsx:1293-1306, 1327-1330` |

## F. Colour picker and palettes

| area / Penpot file | capability | status | where in rewrite / note |
|---|---|---|---|
| `colorpicker/ramp.cljs` | Saturation / value area, hue slider, alpha slider | YES | `ColorPopover.tsx:477-486` |
| `colorpicker/harmony.cljs` | Harmony (wheel) mode | NO | |
| `colorpicker/hsva.cljs` | HSVA sliders mode | NO | |
| `colorpicker/color_inputs.cljs` | Hex input | YES | `ColorPopover.tsx:136-153, 492` |
| `colorpicker/color_inputs.cljs` | RGB / HSV number inputs | NO | only hex and alpha |
| `colorpicker/color_inputs.cljs` | Opacity input | YES | `ColorPopover.tsx:494-497` |
| `colorpicker.cljs` | Eyedropper | YES | `ColorPopover.tsx:356-363, 409-416` (browser EyeDropper API: the button is hidden where the browser lacks it) |
| `colorpicker/libraries.cljs` | Recent colours | NO | |
| `colorpicker/libraries.cljs` | File and library colours inside the picker (list / grid) | PARTIAL | not in the picker. Colour styles open from the bookmark in the Fill / Stroke heads (`Properties.tsx:1343-1367`) |
| `colorpicker/libraries.cljs` | Add the current colour to the library | PARTIAL | "Save as style" in the section's bookmark menu (`Properties.tsx:964-972, 1358-1363`), not in the picker |
| `colorpicker/color_tokens.cljs` | Colour tokens tab in the picker | NO | |
| `colorpicker/gradients.cljs` | Gradient type linear / radial | YES | `ColorPopover.tsx:266-279` |
| `colorpicker/gradients.cljs` | Stops: add, remove, drag, offset field, colour per stop | YES | `ColorPopover.tsx:281-313, 440-470, 498-503` |
| `colorpicker/gradients.cljs` | Rotate gradient | YES | `ColorPopover.tsx:110-116, 471` |
| `viewport/gradients.cljs` | Gradient handles on the canvas (start, end, radial width) | PARTIAL | `Canvas.tsx:227-235, 2202, 2229-2245`: start and end only, no width handle for a radial gradient |
| `colorpicker.cljs` | Image in the picker: choose, keep aspect ratio | YES | `ColorPopover.tsx:419-436` |
| `color_palette.cljs`, `palette.cljs` | Bottom colour palette bar (recent / file / libraries, search) | NO | |
| `text_palette.cljs` | Bottom typography palette bar | NO | |

## G. Prototype tab

| area / Penpot file | capability | status | where in rewrite / note |
|---|---|---|---|
| `menus/interactions.cljs` (flow-item) | Flows list with nothing selected: select start board, rename, remove, present | YES | `PrototypeTab.tsx:38-80` |
| `menus/interactions.cljs` | Flow start on a top board (add / remove) | YES | `PrototypeTab.tsx:89-116` |
| `menus/interactions.cljs` | Add / remove interaction | YES | `PrototypeTab.tsx:125, 214-220` |
| `menus/interactions.cljs` | Triggers: on click, mouse enter, mouse leave, after delay (ms) | YES | `PrototypeTab.tsx:130-135`; `model/prototype.ts:52-59` (adds while hovering / pressing, which Penpot has commented out) |
| `menus/interactions.cljs` | Actions: navigate, open / toggle / close overlay, previous screen, open URL | YES | `PrototypeTab.tsx:136-149`; `model/prototype.ts:60-67` |
| `menus/interactions.cljs` | Destination board | YES | `PrototypeTab.tsx:141-143` |
| `menus/interactions.cljs` | Preserve scroll position (navigate) | PARTIAL | model only: `model/prototype.ts:36`. No checkbox, and the viewer has no scrolling (`docs/decisions.md:2037`) |
| `menus/interactions.cljs` | Overlay position presets (centre, corners, edges) | YES | `PrototypeTab.tsx:152-154` |
| `menus/interactions.cljs`, `viewport/interactions.cljs:231-262` | Manual overlay position (Penpot: drag the overlay marker on the canvas) | PARTIAL | `PrototypeTab.tsx:155-159`: X/Y numbers, no marker on the canvas |
| `menus/interactions.cljs` | Overlay "relative to" (auto / self / a layer) | PARTIAL | model only: `model/prototype.ts:43` |
| `menus/interactions.cljs` | Close on click outside, background overlay | YES | `PrototypeTab.tsx:163-170` |
| `menus/interactions.cljs` | Animation dissolve / slide / push: duration, easing, direction, in / out, offset effect | YES | `PrototypeTab.tsx:173-210` |
| `viewport/interactions.cljs`, `viewport/widgets.cljs` (frame-flows) | Canvas: arrows from layers to their boards, flow-start pills | YES | `Canvas.tsx:2619-2660` |
| `viewport/interactions.cljs` (interaction-handle) | Canvas: drag a layer's handle onto a board to add an interaction | YES | `Canvas.tsx:2661-2700` |
| `viewport/interactions.cljs:40-44` | Canvas: drag the end of an existing arrow to change its destination | NO | the handle only adds new interactions |

## H. Inspect tab

| area / Penpot file | capability | status | where in rewrite / note |
|---|---|---|---|
| `sidebar/options.cljs:206-217` | Inspect tab (read-only mode with its own panels) | NO | the "Code" tab is a placeholder: `routes/Workspace.tsx:67-73, 803` ("{name} will appear here") |
| `inspect/attributes/*`, `inspect/styles/panels/*` | Info / Styles panels: geometry, layout, layout element, fill, stroke, shadow, blur, typography, SVG, visibility, variants | NO | |
| `inspect/right_sidebar.cljs:96-102` | Colour format switch hex / rgba / hsla | NO | |
| `inspect/attributes/common.cljs` | Copy single property values | NO | |
| `inspect/right_sidebar.cljs:104-118` | Computed tab | NO | |
| `inspect/code.cljs` | Code: generated CSS and HTML / SVG markup, copy, download / open | NO | only a layer's animation as CSS (`AnimateTab.tsx:461`) and SVG as an export file (`export.ts`) |
| `inspect/styles/panels/tokens_panel.cljs` | Tokens applied to the shape | NO | |
| `inspect/annotation.cljs` | Component annotation shown to developers | NO | |
| `inspect/exports.cljs` | Exports from the Inspect tab | PARTIAL | the same settings exist only in the Design tab (`Properties.tsx:1284`) |
| `inspect/selection_feedback.cljs` | Distance lines on hover in inspect mode (no key held) | PARTIAL | only Alt-held distances in design mode (`Canvas.tsx:2248-2256`) |

## I. Left sidebar: layers and pages

| area / Penpot file | capability | status | where in rewrite / note |
|---|---|---|---|
| `sidebar/layers.cljs`, `layer_item.cljs` | Layer tree, nested, an icon per type, topmost first | YES | `Layers.tsx:32-58, 117-130` |
| `sidebar/layers.cljs` | Search layers by name | YES | `Layers.tsx:340-347` |
| `sidebar/layers.cljs:217-245` | Filter by kind (boards, groups, masks, components, texts, images, shapes) | YES | `Layers.tsx:348-372`; `model/search.ts:14-25` |
| `sidebar/layers.cljs:579-639` | Search and replace (canvas / layers scope) | PARTIAL | `FindPanel.tsx:1-7` (⌘F, own panel): finds names and text content, replaces text content only. No replace in layer names (`docs/decisions.md:2222`) |
| `sidebar/layer_name.cljs` | Rename by double-click | YES | `Layers.tsx:420, 440` (also ⌥N, `Layers.tsx:78-86`) |
| `sidebar/layer_item.cljs` | Lock / unlock on the row | YES | `Layers.tsx:448-457` |
| `sidebar/layer_item.cljs` | Hide / show on the row | YES | `Layers.tsx:458-467` |
| `sidebar/layer_item.cljs` | Drag to reorder and reparent (above / inside / below), several at once | YES | `Layers.tsx:173-230` |
| `sidebar/layer_item.cljs` | Collapse / expand | YES | `Layers.tsx:128-140, 427-434` |
| `sidebar/layer_item.cljs:278-293` | Shift / Alt click to collapse or expand all children | NO | |
| `sidebar/layer_item.cljs` | Multi-select: Shift range, ⌘ toggle | YES | `Layers.tsx:231-246` |
| `sidebar/layers.cljs` | Canvas selection reveals its row (opens ancestors, scrolls) | YES | `Layers.tsx:97-115` |
| `sidebar/layer_item.cljs:38-57` | Hovering a row highlights the shape on the canvas | NO | |
| `sidebar/layer_item.cljs` | Right-click on a layer row opens the shape menu | NO | only page rows have a menu (`Layers.tsx:305-340`) |
| `sidebar/layer_item.cljs:144, 153` | Double-click the icon to zoom to the layer | NO | |
| `sidebar/layers.cljs:798-856` | Focus mode (show only the selected layers) | NO | "we have no focus mode yet", `docs/decisions.md:2360` |
| `sidebar/sitemap.cljs` | Pages list, switch page | YES | `Layers.tsx:285-316` |
| `sidebar/sitemap.cljs` | Add page | YES | `Layers.tsx:274-283` (with page kinds) |
| `sidebar/sitemap.cljs` | Rename page | YES | `Layers.tsx:289-305, 332` |
| `sidebar/sitemap.cljs:76-129`, `context_menu.cljs:792-829` | Delete page(s), with confirmation | NO | page menu has only Rename and Make board / design page (`Layers.tsx:331-338`) |
| `context_menu.cljs:831` | Duplicate page | NO | |
| `sidebar/sitemap.cljs:165-179` | Reorder pages by drag | NO | |
| `sidebar/sitemap.cljs` | Collapse the pages block, resize it | YES | `Layers.tsx:150-163, 270-273, 318` |

## J. Left sidebar: assets and libraries

| area / Penpot file | capability | status | where in rewrite / note |
|---|---|---|---|
| `sidebar/assets.cljs:192` | Search assets | PARTIAL | components only (`ComponentsTab.tsx:98, 165`). Colours and typographies have no search (`AssetsTab.tsx`) |
| `sidebar/assets.cljs:158-167` | Filter by type: all / components / colours / typographies | N/A | replaced by two tabs: Components and Assets (`routes/Workspace.tsx:59-66`) |
| `assets/components.cljs:600-604`, `assets.cljs:213` | List / grid view toggle and sort order | NO | cards only |
| `assets/components.cljs` | Components: thumbnails, folders by path (foldable), variant count | YES | `ComponentsTab.tsx:206-276` |
| `assets/components.cljs` | Insert a component: click, or drag to the canvas | YES | `ComponentsTab.tsx:228, 236-249` |
| `assets/components.cljs:645-670` | Rename, delete main, show main | YES | `ComponentsTab.tsx:280-297` |
| `assets/components.cljs:649, 663` | Duplicate main, combine as variants from the asset menu | NO | combine exists only in the canvas menu (`Canvas.tsx:2816`) |
| `assets/groups.cljs` | Asset groups: create, rename, ungroup, delete group, drag assets between groups | NO | groups come only from "/" in names |
| `assets/common.cljs` | Multi-select assets (bulk actions) | NO | |
| `assets/colors.cljs` | Colours: list, apply to fill (click) or stroke, add from selection, edit, rename, delete | YES | `AssetsTab.tsx:100-180` |
| `assets/colors.cljs:262, 269` | Colours: duplicate, group | NO | |
| `assets/typographies.cljs` | Typographies: list with sample, apply, add from a text, edit (font, variant, size, line height, letter spacing), rename, delete | YES | `AssetsTab.tsx:212-300` (the edit form has no text case) |
| `assets/typographies.cljs:471, 480` | Typographies: duplicate, group | NO | |
| `assets/file_library.cljs` | Linked libraries listed under the file's own assets | YES | `ComponentsTab.tsx:278, 305-345`; `Properties.tsx:621-623` (libraries' styles) |
| `libraries.cljs` | Libraries dialog: link / unlink shared libraries | YES | `ComponentsTab.tsx:380-403` (no search in the list) |
| `libraries.cljs` | Publish the file as a shared library | YES | `routes/Workspace.tsx:628` ("Share as library") |
| `libraries.cljs`, `assets/common.cljs` | Library updates: notice and Update | YES | `ComponentsTab.tsx:352-372`; `editor.ts:744-749`. The notice counts component copies only, so a styles-only change shows no notice |

## K. Left sidebar: design tokens (`tokens/**`) and the fork's Variables

| area / Penpot file | capability | status | where in rewrite / note |
|---|---|---|---|
| `tokens/sidebar.cljs` | Tokens tab | N/A | replaced by the Variables tab and window (`routes/Workspace.tsx:64`, `VariablesWindow.tsx:1-7`; `docs/decisions.md:1913-1915`). The fork had already put Variables in that slot (`sidebar.cljs:152-158`) |
| `common/src/app/common/types/token.cljc:88-107` | Token types (17: color, dimension, spacing, sizing, border-radius, stroke-width, opacity, rotation, number, font-family, font-size, font-weight, letter-spacing, text-case, text-decoration, typography, shadow) | PARTIAL | 4 variable types: color, number, string, boolean (`model/variables.ts:21`) |
| `tokens/sets.cljs`, `tokens/sets/context_menu.cljs` | Token sets: create, rename, duplicate, delete, folders, active / inactive | N/A | replaced by collections (`VariablesWindow.tsx:141-160`). No stacking or activating of sets |
| `tokens/themes.cljs`, `tokens/themes/*` | Themes: groups, active sets per theme, theme selector | N/A | replaced by modes per collection, and a board pins a mode (`Properties.tsx:866-879`) |
| `tokens/management/forms/*` | Create / edit token: name and value | YES | `VariablesWindow.tsx:180-199` (table edited in place) |
| `tokens/management/forms/controls/token_parsing.cljs` | References (aliases) and math in values | NO | listed as not done in `docs/decisions.md:1949` |
| `tokens/management/forms/*` | Token description | PARTIAL | model only: `model/variables.ts:34` |
| `tokens/management/token_tree.cljs`, `group.cljs` | Token tree grouped by dotted names, foldable | NO | flat rows |
| `tokens/management/context_menu.cljs:351-371` | Token menu: edit, duplicate, copy name, delete | PARTIAL | rename in place and delete (`VariablesWindow.tsx:189-199`). No duplicate, no copy name |
| `tokens/management/context_menu.cljs:226-342`, `token_pill.cljs` | Apply a token to shape attributes (fill, stroke, radius, sizes, min / max, padding, gap, margin, opacity, rotation, X / Y, stroke width, typography, shadow, font props) | PARTIAL | binding from the Design tab for 9 attributes (`model/variables.ts:57-67`). None for gap, padding, margin, min / max, rotation, X / Y, stroke width, shadow, typography |
| `rows/color_row.cljs:69-178` | Applied token shown on the field, with detach | YES | `Properties.tsx:31-48, 106-112` (pill with ×) |
| `menus/input_wrapper_tokens.cljs` | Type a token name into a numeric field | N/A | replaced by the hexagon picker on the field (`Properties.tsx:50-58, 124-148`) |
| `tokens/import.cljs`, `tokens/import/modal.cljs` | Import tokens (JSON file, ZIP, folder; DTCG) | NO | the fork kept it on Variables (`variables.cljs:325-332`). Not done in the rewrite (`docs/decisions.md:1950`) |
| `tokens/export.cljs`, `tokens/export/modal.cljs` | Export tokens (one file or several) | NO | |
| `tokens/import_from_library.cljs` | Import tokens from a library | NO | |
| `tokens/remapping_modal.cljs` | Update references when a token is renamed | N/A | bindings are by variable id (`model/variables.ts` `vars`), so a rename needs no remap |
| `tokens/settings/menu.cljs` | Token settings: base font size (rem) | NO | |
| `variables.cljs` (fork) | Variables window: a column per mode, default mode, add variable by type, add / rename / remove mode, rename / delete collection | YES | `VariablesWindow.tsx:1-7, 141-199` |

## L. History, versions, other left-panel tools

| area / Penpot file | capability | status | where in rewrite / note |
|---|---|---|---|
| `sidebar/history.cljs` | Undo history ("Actions") list: entries by name and author, jump to an entry, details | NO | listed as not done in `docs/decisions.md:2195` |
| `sidebar/versions.cljs` | Versions: save, named and autosaves, rename, restore, preview, lock / unlock, delete, keep an autosave | YES | `HistoryTab.tsx:1-7, 118-122` (right panel's History tab) |
| `sidebar/versions.cljs:399-413` | Filter versions by author (all / mine / a person) | NO | |
| `sidebar/shortcuts.cljs` | Keyboard shortcuts panel | NO | |

## M. Canvas features (not tied to a shortcut)

| area / Penpot file | capability | status | where in rewrite / note |
|---|---|---|---|
| `viewport/snap_points.cljs` | Snap to other shapes' edges and centres | YES | `Canvas.tsx:900-932, 1228-1263` |
| `viewport/snap_points.cljs` | Snap to the pixel grid | YES | `Canvas.tsx:1231-1233` (always on: no toggle. ⌘ held turns all snapping off) |
| `viewport/guides.cljs` | Snap to ruler guides | YES | `Canvas.tsx:928` |
| `viewport/frame_grid.cljs` | Snap to boards' layout grids | YES | `Canvas.tsx:917-923` |
| `viewport/snap_distances.cljs` | Equal-spacing snapping, distance labels while moving | YES | `Canvas.tsx:1253-1263, 2471-2488` |
| `viewport/snap_points.cljs` (snap-feedback) | Snap feedback lines and crosses | YES | `Canvas.tsx:2461-2469` |
| `viewport/snap_distances.cljs` | Alt held: distances to the hovered shape or the parent board | YES | `Canvas.tsx:2248-2256` |
| `viewport/rulers.cljs` | Rulers counted from the selected board, selection span marked | YES | `Guides.tsx:1-10` |
| `viewport/guides.cljs` | Guides: drag from a ruler, move, remove, colour, typed position, belong to a board | YES | `Guides.tsx:1-10` |
| `viewport/frame_grid.cljs`, `widgets.cljs` (pixel-grid) | Boards' layout grids drawn; pixel grid at 800% and above | YES | `Grids.tsx:1-8` |
| `viewport/comments.cljs`, `comments.cljs` | Comments: start a thread on the canvas, reply, @mention, edit / delete, resolve, move a bubble, list and filter, unread | YES | `Comments.tsx:1-10` |
| `viewport/presence.cljs` | Other people's cursors | YES | `Canvas.tsx:2595-2600`; `presence.ts:1-3` (their selections are shown as well, `Canvas.tsx:2446-2453`) |
| `viewport/widgets.cljs:97-260` | Board titles: click / drag to select and move, double-click to rename, component icon, right-click menu | PARTIAL | `Canvas.tsx:2441-2442`: name, select and move only. No rename on the canvas, no icon |
| `viewport/outline.cljs` | Hover outline | YES | `Canvas.tsx:2455` |
| `viewport/selection.cljs` | Selection handles: 8 resize, rotation, Shift ratio, Alt from centre, multi-selection box | YES | `Canvas.tsx:2490-2566, 1107-1117, 1228-1233` |
| `shapes/path/editor.cljs` | Path edit mode: select and move nodes and their handles | NO | no path editing anywhere (`pathData` is only scaled, `editor.ts:320`) |
| `viewport/path_actions.cljs:151-218` | Node ops: draw / move mode, add, delete, merge, join, separate, make corner, make curve, snap nodes | NO | |
| `viewport/drawarea.cljs` (path / curve) | Pen and pencil drawing | NO | in the tool rail but not drawing tools (`tools.ts:3-5, 37-38`) |
| `menus/bool.cljs`, context menu | Make a boolean: union / difference / intersection / exclude | YES | `Canvas.tsx:2848-2858`, `model/structure.ts:620-630` |
| `menus/bool.cljs` | Flatten; change an existing bool's operation | NO | |
| context menu / `data` | Mask / unmask | YES | `Canvas.tsx:2833-2846` |
| `viewport.cljs` (drop, paste), image tool | Images: image tool, drop files, paste | YES | `Canvas.tsx:2089-2123, 2175-2184, 2345` |
| svg import (paste, drop) | SVG becomes editable shapes (paths, groups) | PARTIAL | pasted markup becomes one svg-raw shape (`Canvas.tsx:1653-1677`). A dropped .svg file becomes an image fill (`Canvas.tsx:2345, 2089-2123`). Neither can be edited as vectors |
| `shapes/text/v2_editor.cljs`, `v3_editor.cljs` | Text editing on the canvas: caret and selection, word moves, IME, ⌘B/I/U, styles on a range | YES | `Canvas.tsx:1766-1964` |
| `flex_controls/padding.cljs`, `gap.cljs`, `margin.cljs` | Drag handles for padding, gap and margin on the canvas | NO | |
| `viewport/*` (layout drop placeholder) | Drop into a flex layout at a position, with an indicator | NO | the shape is appended (`docs/decisions.md:1910`) |
| `viewport/scroll_bars.cljs` | Canvas scrollbars | NO | |

## Missing, grouped

Ordered by how much a designer working daily would miss them. Size: S = days, M = about a week, L = several weeks.

1. **Several layers in the Design tab**: edit what they share (opacity, blend, size, radius, fills, strokes, shadow, blur, text, layout item, constraints), with "Mixed" values. Today only X/Y and Export. (A) **L**
2. **Path editor and pen tools**: edit mode, move nodes and handles, add / delete / merge / join / separate, corner / curve, snap nodes, plus the pen and pencil tools already in the rail. (M) **L**
3. **Page management**: delete (with confirmation, several at once), duplicate, reorder by drag. (I) **S**
4. **Paint and effects completeness**: shadow type (drop / inner) and hide toggles for shadows, strokes and blur (the model already has `hidden` and `style`), layer and background blur together, reordering fills / strokes / shadows, custom dash / gap, per-side stroke widths, "Show in exports". (C) **M**
5. **Layout fields that only exist in the model**: margin, min / max W/H, absolute position, z-index, flex align-content, grid direction. The engine already reads them. (B) **S**
6. **Layers panel ergonomics**: row context menu, hover highlight on the canvas, zoom to layer, collapse / expand all, focus mode, replace in layer names. (I) **M**
7. **Colour picker and palettes**: recent colours, file and library swatches inside the picker (and save to library), RGB / HSV inputs, harmony and HSVA modes, radial gradient width handle, bottom colour and typography palette bars. (F) **M**
8. **Inspect tab**: the "Code" tab is a placeholder. Needs attribute panels, colour formats, copy values, generated CSS / HTML / SVG, Computed tab, measurements on hover, annotations. (H) **L**
9. **Grid layout editing**: cell placement, spans and named areas, cell align / justify self, merging cells, track reordering, the on-canvas grid editor. (B) **L**
10. **Layout on the canvas**: drop at a position inside a flex / grid board with an indicator; drag handles for padding, gap and margin. (M) **M**
11. **Assets management**: search for colours and typographies, groups (create / rename / ungroup / move), duplicate, multi-select, list / grid and sort, Duplicate main and Combine as variants from the asset menu, a library update notice for styles-only changes. (J) **M**
12. **Component extras**: swap panel with thumbnails, folders and a library selector; Show in assets; component annotations; variant error marks and property reordering. (E) **M**
13. **Prototype extras**: preserve scroll (needs scrolling in the viewer, and with it fix-when-scrolling), overlay "relative to", dragging the overlay marker, dragging an arrow to a new destination. (G, B) **M**
14. **Design tokens interchange**: DTCG import / export (and from a library), aliases and math, more types (dimension, spacing, typography, shadow, font...), bindings on gap / padding / margin / min-max / rotation / X/Y / stroke width / shadow / typography, groups by dotted names, duplicate / copy name, description field, base font size, colour variables in the picker. (K, F) **L**
15. **Measures and layer details**: the other 8 blend modes and the hover preview, Show in view mode, a proportion lock saved on the shape, the full searchable presets list (also while drawing a board). (A) **S**
16. **SVG as vectors**: SVG paste and drop turned into editable shapes; the SVG attributes panel for svg-raw. (M, C) **M**
17. **Boolean leftovers**: flatten, change an existing bool's operation, and the bool buttons in the Design tab. (C, M) **S**
18. **Text details**: RTL direction control, recent fonts, font-size preset list, text case in the typography edit form. (D, J) **S**
19. **History and helpers**: undo Actions list (jump to an entry), filter versions by author, keyboard shortcuts panel. (L) **M**
20. **Canvas chrome**: rename a board from its title (and the component icon there), canvas scrollbars, "Set as default" for layout grids. (M, B) **S**
