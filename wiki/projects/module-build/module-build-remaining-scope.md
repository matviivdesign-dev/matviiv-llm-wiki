---
type: project
title: "module.build — що лишилось до переносу 1 в 1 (скоуп)"
created: 2026-10-17
updated: 2026-10-28
status: active
sources:
  - raw/notes/2026-10-28-module-build-no-data-move.md
  - raw/projects/penpot-ai/2026-10-24-package29-agent-board.md
  - raw/projects/penpot-ai/2026-10-24-package28-old-module-data.md
  - raw/projects/penpot-ai/2026-10-24-package28e-tokens.md
  - raw/projects/penpot-ai/2026-10-24-package28f-page-pictures.md
  - raw/projects/penpot-ai/2026-10-25-package28c-carriers-export.md
  - raw/projects/penpot-ai/2026-10-25-package28g-dry-run.md
  - raw/projects/penpot-ai/2026-10-24-package29-chrome-canvas.md
  - raw/projects/penpot-ai/2026-10-24-package29-other-panels.md
  - raw/projects/penpot-ai/2026-10-24-package29-design-panels.md
  - raw/projects/penpot-ai/2026-10-24-package29-sidebar-dashboard-viewer.md
  - raw/projects/penpot-ai/2026-10-24-package29-workspace-menus.md
  - raw/projects/penpot-ai/2026-10-24-package27-29-keys.md
  - raw/projects/penpot-ai/2026-10-23-package27-pen3d-sitemap-nodes-slides.md
  - raw/projects/penpot-ai/2026-10-22-package27-animate.md
  - raw/projects/penpot-ai/2026-10-22-package27-preview-and-board.md
  - raw/projects/penpot-ai/2026-10-22-package26-rest-agent.md
  - raw/projects/penpot-ai/2026-10-17-remaining-scope-audit.md
  - raw/projects/penpot-ai/2026-10-15-reaudit-shortcuts.md
  - raw/projects/penpot-ai/2026-10-15-reaudit-menus.md
  - raw/projects/penpot-ai/2026-10-15-reaudit-panels.md
  - raw/projects/penpot-ai/2026-10-15-reaudit-module-features.md
tags: [module-build, parity, scope, handoff]
---

Робочий чек-лист переносу [[module-build-next]] 1 в 1 зі старого module.build: кожен пункт, що на 2026-10-17
(HEAD `c520fb5`) ще не зроблений, з пакетом. Складено перевіркою коду, не за записами пакетів:
`raw/projects/penpot-ai/2026-10-17-remaining-scope-audit.md` — там до кожного пункту що будувати, де, посилання на
старий модуль і яким e2e перевіряти (шукати за `ref`). Як працювати в репозиторії — [[module-build-handoff]];
оцінка часу — [[2026-10-17-module-build-remaining-estimate]]; пакети 1–26 — [[module-build-parity]]; хаб — [[module-build]].

## Підсумок перевірки (2026-10-17)

Із 575 пунктів, відкритих звіркою 2026-10-15, зроблено 350, лишилось 226: частково 149, немає 56, чекає рішення 21.

Оновлення 2026-10-22: пакет 26 закрито (21 з 21, `52a4f35`…`c682155`, запис `raw/projects/penpot-ai/2026-10-22-package26-rest-agent.md`) — лишилось 205.

Оновлення 2026-10-22 (`d16aeab`): у пакеті 27 закрито 31 з 86 (27a–27d: Edit / Preview, дошка; запис
`raw/projects/penpot-ai/2026-10-22-package27-preview-and-board.md`) — лишилось 174.

Оновлення 2026-10-22 (`afdd355`): у пакеті 27 закрито 45 з 86 (27e–27i: режим Animate; запис
`raw/projects/penpot-ai/2026-10-22-package27-animate.md`) — лишилось 160.

Оновлення 2026-10-22 (`ccf149d`): у пакеті 27 закрито 54 з 86 (27j–27l: вікна кривих, агент, збереження анімацій;
запис `raw/projects/penpot-ai/2026-10-22-package27-animate-curves-and-store.md`) — лишилось 151. Animate — лише #105 (чекає рішення).

Оновлення 2026-10-23 (`7ab594d`): у пакеті 27 закрито 85 з 86 (27m–27q: Pen 3D, контекст Sitemap, Nodes, Slides; запис
`raw/projects/penpot-ai/2026-10-23-package27-pen3d-sitemap-nodes-slides.md`) — лишилось 120. У пакеті 27 — лише поле 3D ↑↓; Animate#105, Pen3D#86, #102 чекають рішення.

Оновлення 2026-10-24 (`c0dc1d0`): пакет 27 закрито (поле 3D ↑↓, `73abf0a`); у пакеті 29 закрито клавіші — 6 з 95 і
позалікове «path ↑↓←→» (запис `raw/projects/penpot-ai/2026-10-24-package27-29-keys.md`) — лишилось 113.

Оновлення 2026-10-24 (`0a58069`): у пакеті 29 закрито групу «меню робочого простору» — 11 з 11, `73b7ef2`…`0a58069`
(запис `raw/projects/penpot-ai/2026-10-24-package29-workspace-menus.md`) — лишилось 102.

Оновлення 2026-10-24 (`eae214d`): у пакеті 29 закрито групу «меню: шари / сторінки / ассети, dashboard, перегляд» —
14 з 14, `3dcf608`…`eae214d`, і з нею панелі C#25, K13, K14 (запис `raw/projects/penpot-ai/2026-10-24-package29-sidebar-dashboard-viewer.md`) — лишилось 85.

Оновлення 2026-10-24 (`9e405e5`): у пакеті 29 закрито групу «панелі Design і піпетка» — 16 з 16, `76e023e`…`9e405e5`
(C#25 ще в `eae214d`), і з нею панелі K10 (запис `raw/projects/penpot-ai/2026-10-24-package29-design-panels.md`) — лишилось 69.

Оновлення 2026-10-24 (`057fad0`): у пакеті 29 закрито групу «інші панелі» — 6 з 6, `31b77b6`…`057fad0` (запис
`raw/projects/penpot-ai/2026-10-24-package29-other-panels.md`) — лишилось 63.

Оновлення 2026-10-24 (`c6bf776`): у пакеті 29 закрито групу «оболонка, латка Penpot, інструменти полотна» — 33 з 33,
`0e363ae`…`c6bf776` (Chrome#29, Patch#13 були зроблені раніше), і Board#9 (`4dbb9da`) (запис
`raw/projects/penpot-ai/2026-10-24-package29-chrome-canvas.md`) — лишилось 29.

Оновлення 2026-10-24 (`9a9718a`): у пакеті 29 закрито групу «агент» — 2 з 2 (`df4ec81`, `9a9718a`); Board#69 і #72
стали питаннями до Богдана (запис `raw/projects/penpot-ai/2026-10-24-package29-agent-board.md`) — лишилось 27.

Оновлення 2026-10-24 (`e525e34`): пакет 28a–d — дані старого модуля в `.penpot` (`555bc2a`, `68a8e69`, `e525e34`); з ними
Canvas#72, Animate#105, Nodes#72, Board#75; Sitemap#94 і Patch#19 закрив ще `d70f258` у нашій формі (запис
`raw/projects/penpot-ai/2026-10-24-package28-old-module-data.md`) — лишилось 21.

Оновлення 2026-10-24 (`10d041d`): 28e — змінні як токени Penpot в обидва боки (`70ab0f6`), з ним Patch#14; і
імпорт більше не губить шари сторінки-дубліката (`10d041d`) (запис `raw/projects/penpot-ai/2026-10-24-package28e-tokens.md`) — лишилось 20.

Оновлення 2026-10-24 (`9a09bad`): 28f — картинки дошки й Nodes їдуть у `.penpot` як медіа й вертаються при імпорті; рядка медіа без байтів архів більше не пише (запис `raw/projects/penpot-ai/2026-10-24-package28f-page-pictures.md`). Пункт аудиту не закрито — лишилось 20.

Оновлення 2026-10-25 (`9758b54`): 28c — дані дошки, Sitemap, Nodes і 3D експорт пише й у носії старого модуля; рішення 11 прийнято за пропозицією після «роби далі» (запис `raw/projects/penpot-ai/2026-10-25-package28c-carriers-export.md`) — лишилось 20.

| Пакет | Пунктів | Що це |
|---|---:|---|
| 26 (решта) ✅ 2026-10-22 | 21 | агент: курсори на полотні, рамкування варіантів, картинки / SVG / контури / булеві й веб-картинки, підказки під тип файла, 3D-критик, контекст кожного повідомлення (файл, сторінка, виділення, sitemap, Nodes, анімації), зупинка при відкритті іншого файла |
| 27 | 86 | модулі: дошка, Animate, Pen 3D (разом ~60), Sitemap, Nodes, Slides, перемикач Edit / Preview |
| 28 | 3 + 4 рішення + інвентар | дані старого модуля й повний round-trip `.penpot`: 40 видів даних, план 28a–28h (нижче) |
| 29 | 95 | решта оболонки, полотна, меню, панелей, клавіш, dashboard |
| Рішення | 21 | чекають Богдана ([[waiting]]) |

## Як брати в роботу

1. Взяти пакет і групу з чек-листа нижче; деталі пункту — у сирому записі за `ref` (розділ шматка вказано біля
   групи). Перед початком перечитати місце в коді: записи робились на `c520fb5`, номери рядків пливуть.
2. Зробити, покрити e2e (сценарій названо в сирому записі), закомітити за рецептом [[module-build-handoff]].
3. Тут поставити `[x]` і коміт, напр. `- [x] … — PARTIAL → ✅ abc1234`; пакет записати в журнал як завжди.
4. Порядок, що пропонується: 26 → 27 (дошка, Animate, Pen 3D, потім Sitemap, Nodes, Slides) → 29 (групами за
   областю) → 28 за планом 28a–28h (28a–28f не чекають рішень) → фінальна звірка всього 1 в 1 і повна регресія.

## Чек-лист

### Пакет 26 (решта): агент — 21

**Агент, Sitemap, Nodes, Slides** (`07-module-agent-sitemap-nodes-slides.md`)

- [x] `module/Chat#29` Composer keeps Send whole in a narrow panel; chips give way; mode chip is its bolt alone — PARTIAL → ✅ 52a4f35
- [x] `module/Chat#55` File header says "generating" (breathing dot) while the agent works — PARTIAL → ✅ 52a4f35
- [x] `module/Chat#57` Chat keeps running and keeps its state while another left tab is open — PARTIAL → ✅ 52a4f35
- [x] `module/Chat#62` Agent cursor on the canvas: named coloured pointer, glides to what it made/changed/looked at, pinned on pan,… — OPEN → ✅ 8c742d0
- [x] `module/Chat#63` Cursor states thinking → editing → looking → reviewing → done — OPEN → ✅ 8c742d0
- [x] `module/Chat#64` Variant cursors "Claude 1/2/3" in their colours, retired after fading — OPEN → ✅ 8c742d0 (без курсора в ході мосту, підхопленому після перезавантаження)
- [x] `module/Chat#66` While variants work, the view frames all their lanes — OPEN → ✅ 8c742d0
- [x] `module/Chat#67` After: everything each agent left in its lane lined up side by side, selected, zoomed into — PARTIAL → ✅ 8c742d0
- [x] `module/Chat#72` 3D art-director critic in a 3D file (CRITIC_PROMPT_3D) — OPEN → ✅ 7e2a099
- [x] `module/Chat#74` System prompt per kind of file (design / 3D / Nodes) with a 3D quality bar — PARTIAL → ✅ 7e2a099
- [x] `module/Chat#78` Agent can make anything the plugin API allows (images, SVG, paths, booleans…) — PARTIAL → ✅ c682155
- [x] `module/Chat#79` Web images only from IMAGE_HOSTS or sites the designer typed in the chat — OPEN → ✅ c682155
- [x] `module/Chat#83` Opening another file stops the run ("Stopped: another file was opened."); calls refused in the other file — PARTIAL → ✅ bd21359
- [x] `module/Chat#85` Message context: file, page, selection (with contexts), user, notes — PARTIAL → ✅ 7e2a099
- [x] `module/Sitemap#74` The sitemap goes with every message on a sitemap page — PARTIAL → ✅ 7e2a099
- [x] `module/Nodes#73` Agent sees the flow with every message — PARTIAL → ✅ 7e2a099
- [x] `module/Nodes#74` Agent rules in a Nodes file: can't edit flows, never create layers there — PARTIAL → ✅ 7e2a099

**Дошка, Animate, Pen 3D** (`08-module-board-animate-3d.md`)

- [x] `module/Animate#110` Each message carries the selection board's animations and stage — PARTIAL → ✅ 7e2a099 (без прапорця «вкладка Animate відкрита»)
- [x] `module/Animate#111` Agent guidance: the motion quality bar — PARTIAL → ✅ 7e2a099
- [x] `module/Pen3D#71` Each message carries the scene in brief and the designer's pick — PARTIAL → ✅ 7e2a099
- [x] `module/Pen3D#72` Prompt section for 3D files — PARTIAL → ✅ 7e2a099

### Пакет 27: модулі — 86

**Клавіші** (`01-shortcuts.md`)

- [x] `old/design: \ / Esc in 3D, Animate` Edit / Preview switch; Esc leaves Preview — PARTIAL → ✅ 56e1948
- [x] `3D ↑ ↓ (⇧ ×10)` 3D number fields step — PARTIAL → ✅ 73abf0a
- [x] `slides ⌫ (extra, not counted)` ⌫ in a slideshow of a page with interactions — PARTIAL → ✅ 7ab594d

**Меню робочого простору (полотно, головне, шапка)** (`02-menus-workspace.md`)

- [x] `menus 2b#12` Edit / Preview switch on 3D pages and in Animate — OPEN → ✅ 56e1948

**Оболонка, латка Penpot, інструменти полотна, нотатки** (`06-module-chrome-canvas.md`)

- [x] `module/Chrome#78` Edit / Preview switch at the top centre, in a 3D file and in the Animate mode — OPEN → ✅ 56e1948
- [x] `module/Chrome#79` Preview = the design alone (no handles, hover, guides, board names; 3D grid / gizmo off) — PARTIAL → ✅ 56e1948
- [x] `module/Chrome#80` Escape leaves the preview; leaving the mode brings the workspace back — OPEN → ✅ 56e1948

**Агент, Sitemap, Nodes, Slides** (`07-module-agent-sitemap-nodes-slides.md`)

- [x] `module/Chat#90` Project context (sitemap briefs and context files) on every page of the file — OPEN → ✅ 3ad67dc
- [x] `module/Sitemap#3` Sitemap page: layers list hidden — PARTIAL → ✅ 3ad67dc
- [x] `module/Sitemap#12` Bar's "Add context" chip and menu item "Add context…" — OPEN → ✅ 3ad67dc
- [x] `module/Sitemap#13` Files dropped on a bar attach as that sitemap's context — OPEN → ✅ 3ad67dc
- [x] `module/Sitemap#65` A page whose sitemap was deleted meanwhile falls back to the first — OPEN → ✅ 3ad67dc
- [x] `module/Sitemap#69` Design-tab "Project context" section — OPEN → ✅ 3ad67dc
- [x] `module/Sitemap#78` sitemap tool "context" op: context files whole, from any page — OPEN → ✅ 3ad67dc
- [x] `module/Sitemap#79` Project context in Claude's context on every page — OPEN → ✅ 3ad67dc
- [x] `module/Sitemap#80` Generate sitemap / page tell Claude to read the context files first — OPEN → ✅ 3ad67dc
- [x] `module/Sitemap#84` Context file reading: PDF (pdf.js, on demand) — PARTIAL → ✅ 3ad67dc
- [x] `module/Sitemap#85` Context file reading: Word .docx (mammoth) — PARTIAL → ✅ 3ad67dc
- [x] `module/Sitemap#86` Context file reading: text/MD/CSV/TSV/JSON/YAML/XML; HTML as visible text — PARTIAL → ✅ 3ad67dc
- [x] `module/Sitemap#87` Context limits and refusals — PARTIAL → ✅ 3ad67dc
- [x] `module/Sitemap#88` Context files kept per sitemap in the file (`ctx:<id>`), gone with Delete sitemap — OPEN → ✅ 3ad67dc
- [x] `module/Nodes#4` New file named "Untitled Nodes" — PARTIAL → ✅ 7ab594d
- [x] `module/Nodes#11` Layers list hidden on a Nodes page — PARTIAL → ✅ 7ab594d
- [x] `module/Nodes#12` Right panel hidden by default in a Nodes file; own remembered show/hide — PARTIAL → ✅ db68882
- [x] `module/Nodes#29` ⋯ → Open (new tab) / Download for read-only viewers — PARTIAL → ✅ 7ab594d (без e2e: потрібен акаунт-глядач)
- [x] `module/Nodes#64` View (pan/zoom) kept per page across reloads — PARTIAL → ✅ 7ab594d
- [x] `module/Nodes#66` React Flow attribution kept — OPEN → ✅ 7ab594d
- [x] `module/Slides#9` + Add slide: right of the last, its size — PARTIAL → ✅ 7ab594d
- [x] `module/Slides#21` Click: left third goes back, elsewhere on — PARTIAL → ✅ 7ab594d

**Дошка, Animate, Pen 3D** (`08-module-board-animate-3d.md`)

- [x] `module/Animate#5` Tool bar keeps only Move and Hand while the mode is open — OPEN → ✅ 3b55768
- [x] `module/Animate#6` Page minimap hidden while the mode is open — OPEN → ✅ 3b55768
- [x] `module/Animate#8` Edit / Preview switch in the mode — OPEN → ✅ 56e1948
- [x] `module/Animate#12` Mode opened with nothing picked has no scene — PARTIAL → ✅ 3b55768
- [x] `module/Animate#14` No scene: a line over the canvas "Select a board to animate it" — OPEN → ✅ 3b55768
- [x] `module/Animate#16` View goes to the scene on open, on a scene change and on a stage chosen — PARTIAL → ✅ 30fde47
- [x] `module/Animate#24` A change plays once right after it is made — OPEN → ✅ 30fde47
- [x] `module/Animate#47` ⌘ + wheel zooms about the moment under the pointer — PARTIAL → ✅ 30fde47
- [x] `module/Animate#61` Drag snapping of bars and keys + auto-scroll at the lane edge — OPEN → ✅ 0c754d6
- [x] `module/Animate#64` Shift-click toggles a key in and out of the picked — PARTIAL → ✅ 0c754d6
- [x] `module/Animate#68` Closed layer's lane: a click on a block-span mark moves the cursor — PARTIAL → ✅ 0c754d6
- [x] `module/Animate#78` During a moment the design's selection marks hidden; picked layers and the scope outlined where they are then — OPEN → ✅ afdd355
- [x] `module/Animate#82` Staged moment: the page round the stage covered — PARTIAL → ✅ 4da2a51
- [x] `module/Animate#83` Leaving a staged moment keeps the picture put — PARTIAL → ✅ 4da2a51
- [x] `module/Animate#84` While exporting: canvas covered "Rendering the video…", presses blocked — PARTIAL → ✅ 4da2a51
- [x] `module/Animate#85` Easing bar (Spring, Bezier, Curve) for the whole mode — PARTIAL → ✅ 39b41bb
- [x] `module/Animate#87` Target list atop the curves window — OPEN → ✅ 39b41bb
- [x] `module/Animate#89` Bezier presets: module names + 11 CSS curves — PARTIAL → ✅ 39b41bb
- [x] `module/Animate#91` Faint line of the current easing + a note when it is another kind — OPEN → ✅ 39b41bb
- [x] `module/Animate#93` Curve editor: 2–12 points, corner / smooth, double click — PARTIAL → ✅ 39b41bb
- [x] `module/Animate#98` Behind a board without a fill: the page's colour — PARTIAL → ✅ 6cd0391
- [x] `module/Animate#104` Two people animating one layer don't overwrite each other — PARTIAL → ✅ ccf149d
- [x] `module/Animate#107` Agent: keyframes(layer) read; removeKeyframe by time; stagger default 60 ms — PARTIAL → ✅ 6cd0391
- [x] `module/Animate#108` Agent mistakes refused in words — PARTIAL → ✅ 6cd0391
- [x] `module/Board#14` Empty board's welcome text — OPEN → ✅ db68882
- [x] `module/Board#17` Frame tool on the bar — PARTIAL (key: DECISION) → ✅ d16aeab (підказка F, клавіша Excalidraw; літери Penpot чекають рішення, [[waiting]])
- [x] `module/Board#18` "Shapes and connectors" flyout (FigJam) — PARTIAL (keys: DECISION) → ✅ d16aeab (кнопка має свою іконку, як у старому модулі, а не останню фігуру; клавіші чекають рішення)
- [x] `module/Board#21` Image tool and its key — PARTIAL (key: DECISION) → ✅ d16aeab (⇧K)
- [x] `module/Board#23` Export image: Excalidraw's dialog (PNG / SVG / clipboard, background, scale, selection) — PARTIAL → ✅ db68882
- [x] `module/Board#25` Sticky tool armed: a ghost follows, a click drops, Esc or another tool disarms — PARTIAL (S: DECISION) → ✅ c5e359c (кнопка на рейці; S лишилась «кладе одразу» — чекає рішення, [[waiting]])
- [x] `module/Board#26` Sticky lands open for typing; keys typed that instant go into it — PARTIAL → ✅ c5e359c
- [x] `module/Board#29` Sticky text: Inter 16 / 1.5, top left, 20 px in, room for the author — PARTIAL → ✅ c5e359c
- [x] `module/Board#30` Cream sticky's text in the Note's brown #6B4E16 — OPEN → ✅ db68882
- [x] `module/Board#32` Author line and hint "Type anything, @mention anyone" — PARTIAL → ✅ c5e359c
- [x] `module/Board#33` FigJam's soft shadow under stickies — OPEN → ✅ c5e359c (тінь під усім полотном: стікер над стікером не кидає тінь на нижній)
- [x] `module/Board#34` After typing, the whole sticky is selected (was not verified) — PARTIAL → ✅ c5e359c
- [x] `module/Board#36` Selected sticky, FigJam style: outline + 4 corner squares scaling sticky and text — OPEN → ✅ c5e359c
- [x] `module/Board#37` Side "+" dot adds a same-size, same-colour sticky 40 px away, open for typing — OPEN → ✅ c5e359c
- [x] `module/Board#38` Drag from a side dot draws an elbow connector bound to the sticky — OPEN → ✅ c5e359c
- [x] `module/Board#43` Dot grid 16 px at 100 %, every other dot dropped under 12 px — PARTIAL → ✅ db68882
- [x] `module/Board#44` Light theme board: dark ink — PARTIAL → ✅ db68882
- [x] `module/Board#53` Board view kept per page and over a reload, for every reader — PARTIAL → ✅ db68882
- [x] `module/Board#54` Opening a board shows its kept zoom in the pill and the dots from the first frame (was not verified) — PARTIAL → ✅ db68882
- [x] `module/Board#61` The app's keys on a board: ? ⌥L ⌥I ⌥⌘H G D — PARTIAL → ✅ db68882
- [x] `module/Board#65` Right panel on board pages remembered apart from design pages — PARTIAL → ✅ db68882
- [x] `module/Board#67` Unsaved strokes flushed on leaving the tab — PARTIAL → ✅ db68882
- [x] `module/Pen3D#9` Card picture retaken ~2.5 s after each change of the first scene — PARTIAL → ✅ 5fa1568
- [x] `module/Pen3D#15` Design tools step aside in a 3D file — PARTIAL → ✅ 5fa1568
- [x] `module/Pen3D#16` Right panel keeps a shown / hidden choice of its own in 3D files — PARTIAL → ✅ db68882
- [x] `module/Pen3D#18` Edit / Preview on a 3D page: the viewport's grid, gizmo, bulbs, size frame hidden — PARTIAL → ✅ 56e1948
- [x] `module/Pen3D#19` Floor grid with dark lines in the light theme — PARTIAL → ✅ 5fa1568
- [x] `module/Pen3D#77` Picker closing: Esc, click outside, the tool again — PARTIAL → ✅ 0b7a5bd
- [x] `module/Pen3D#78` Picker notes: a file that can't be read says why — PARTIAL → ✅ 0b7a5bd
- [x] `module/Pen3D#81` Placed layer named "File · Scene" — PARTIAL → ✅ 0b7a5bd
- [x] `module/Pen3D#92` "Open 3D file" opens it on that scene — PARTIAL → ✅ 0b7a5bd
- [x] `module/Pen3D#93` Section status: "Taking the picture…" and the last error — OPEN → ✅ 0b7a5bd
- [x] `module/Pen3D#96` Edit view bar: Scene's view inside, a turned layer followed, see-through on its board's colour — PARTIAL → ✅ 5664483

### Пакет 28: дані старого модуля — 3

**Оболонка, латка Penpot, інструменти полотна, нотатки** (`06-module-chrome-canvas.md`)

- [x] `module/Patch#14` Penpot token sets shown as one-mode collections — PARTIAL → ✅ 70ab0f6
- [x] `module/Patch#19` Variables travel in a `.penpot` export and back — OPEN → ✅ d70f258 (у нашій формі), 70ab0f6 (токени Penpot)

**Агент, Sitemap, Nodes, Slides** (`07-module-agent-sitemap-nodes-slides.md`)

- [x] `module/Sitemap#94` The sitemap travels in the file's .penpot download / import — OPEN → ✅ d70f258 (у нашій формі), 68a8e69 (зі старого модуля)

### Пакет 29: решта оболонки, полотна, меню, панелей, клавіш — 95

**Клавіші** (`01-shortcuts.md`)

- [x] `ws/Tools I` eyedropper → selection's fill — PARTIAL → ✅ c0dc1d0
- [x] `viewer ⌘A` select every layer of the board — PARTIAL → ✅ ddb2f54
- [x] `old/design: letters on any layout` Cyrillic (non-Latin) letter = the Latin key at that place — PARTIAL → ✅ c9c2e2d
- [x] `dashboard extras: project row` ↵ / F2 on a focused project row — OPEN → ✅ ddb2f54
- [x] `dashboard extras: sources group row` ↵ / F2 on a focused set/folder row — PARTIAL → ✅ ddb2f54
- [x] `side browser` every key goes to the bridge's Chromium — PARTIAL → ✅ cd97ac0
- [x] `path ↑↓←→ (extra, not counted)` arrows with no node picked — PARTIAL → ✅ ddb2f54

**Меню робочого простору (полотно, головне, шапка)** (`02-menus-workspace.md`)

- [x] `menus 1#8` Shape menu › Create annotation — PARTIAL → ✅ 453b44d
- [x] `menus 1#9` Shape menu › Restore main component — PARTIAL → ✅ 3a394ac
- [x] `menus 1#10` Shape menu › Restore variant — OPEN → ✅ 612af12
- [x] `menus 1#12` Shape menu › Update main component (library copy) — PARTIAL → ✅ 945dbe4
- [x] `menus 1#13` Shape menu › Create variant — PARTIAL → ✅ 24e019b
- [x] `menus 2#1` File › Add as Shared Library — PARTIAL → ✅ 73b7ef2
- [x] `menus 2#2` File › Unpublish Library — PARTIAL → ✅ 73b7ef2
- [x] `menus 2#4` File › Export (⇧⌘E) — PARTIAL → ✅ 7ded4f4
- [x] `menus 2#6` File › Export boards as PDF — PARTIAL → ✅ 73b7ef2
- [x] `menus 2#7` Preferences › Nudge amount (and theme) kept in the profile — PARTIAL → ✅ 0a58069
- [x] `menus 2b#5` Comments › Show only your comments ("Yours") — PARTIAL → ✅ 13dd482

**Меню: шари / сторінки / ассети, dashboard, команди, Sources, перегляд, акаунт** (`03-menus-sidebar-dashboard.md`)

- [x] `menus 3#6` Assets › Components › Duplicate main with several picked — PARTIAL → ✅ 3dcf608
- [x] `menus 3#7` Assets › Components › Show main component with several picked — PARTIAL → ✅ 3dcf608
- [x] `menus 3#8` Assets › linked library typography › "show info" — OPEN → ✅ 0ce2bf9
- [x] `menus 3#9` Libraries dialog: sample libraries when the team has none — PARTIAL → ✅ 1a43bb8
- [x] `menus 3#10` Variables › Import… / Export… as the old module's — PARTIAL → ✅ 0b771ef
- [x] `menus 3#12` Variables window › collection dropdown: Rename / Delete collection — PARTIAL → ✅ 4b6f07a
- [x] `menus 3#13` Variables window › mode header right-click menu — PARTIAL → ✅ 4b6f07a
- [x] `menus 3#15` Variables window › variable row ⋯ menu — PARTIAL → ✅ 4b6f07a
- [x] `menus 3#17` Colour popover › Variables tab on Selected colors (and every fill/stroke row) — PARTIAL → ✅ eae214d
- [x] `menus 4a#9` File menu (multi) › Move N files to on UI Libraries and search results — PARTIAL → ✅ e75d8cb
- [x] `menus 4a#12` File menu (multi) › Delete N files on search results — PARTIAL → ✅ e75d8cb
- [x] `menus 5#2` Viewer › Previous / Next buttons in the comments section — PARTIAL → ✅ 74cdd4f
- [x] `menus 5#3` Viewer › Reset (back to the first board) — PARTIAL → ✅ 74cdd4f
- [x] `menus 5#7` Viewer › Log in or sign up before Comments / Inspect — PARTIAL → ✅ 74cdd4f

**Панелі Design і піпетка** (`04-panels-design.md`)

- [x] `panels A#13` Multi-selection: shared sections with Mixed — PARTIAL → ✅ e4e7534
- [x] `panels A#20` Bind a field to a variable — PARTIAL → ✅ 42273b2
- [x] `panels A#21` Selection title with the kind's icon — PARTIAL → ✅ 76e023e
- [x] `panels A#24` Title row adds / folds — PARTIAL → ✅ 76e023e
- [x] `panels B#34` Layout "+" on non-board shapes and on several layers — PARTIAL → ✅ e4e7534
- [x] `panels B#35` Several layout boards edited together — PARTIAL → ✅ e4e7534
- [x] `panels C#15` Stroke caps + swap: when the row shows — PARTIAL → ✅ 76e023e
- [x] `panels C#25` Selected colors: the variable (token) colours group — PARTIAL → ✅ eae214d
- [x] `panels C#29` Variable button on a colour row — PARTIAL → ✅ 402df93
- [x] `panels C#33` Group fill / group stroke: section titles — PARTIAL → ✅ 76e023e
- [x] `panels D#17` Fields show the selection's style while editing — PARTIAL → ✅ b06de55
- [x] `panels D#21` Applied typography entry — PARTIAL → ✅ b09b56f
- [x] `panels E#9` Variant errors, property order — PARTIAL → ✅ 562066b
- [x] `panels F#11` Colour / Variables switch in the picker: where it shows — PARTIAL → ✅ 402df93
- [x] `panels F#16` Image in the picker: keep aspect ratio on a new picture — PARTIAL → ✅ 9e405e5
- [x] `panels F#22` Gradient stop rows — PARTIAL → ✅ 9e405e5

**Панелі: прототип, Inspect, шари, ассети, змінні, історія, полотно** (`05-panels-other.md`)

- [x] `panels H13` Wider panel for code — PARTIAL → ✅ 31b77b6
- [x] `panels I23` Pages block: fold and height kept — PARTIAL → ✅ 31b77b6
- [x] `panels I29` Left panel width — PARTIAL → ✅ 31b77b6
- [x] `panels I32` Copy structure: no moves into a copy; valid parents — PARTIAL → ✅ a1e665e
- [x] `panels J4` Component thumbnails for every main — PARTIAL → ✅ 265b55c
- [x] `panels K10` Bind variables to shape attributes — PARTIAL → ✅ 42273b2
- [x] `panels K13` Import variables (token files) — PARTIAL → ✅ 0b771ef
- [x] `panels K14` Export variables — PARTIAL → ✅ 0b771ef
- [x] `panels L2` Versions: autosaves grouped by day — PARTIAL → ✅ 057fad0

**Оболонка, латка Penpot, інструменти полотна, нотатки** (`06-module-chrome-canvas.md`)

- [x] `module/Dashboard#19` No flash of "empty" states while a list loads — OPEN → ✅ c4b028a
- [x] `module/Chrome#6` Menus / dropdowns never clipped by a panel edge — PARTIAL → ✅ abb31c4
- [x] `module/Chrome#16` Board / 3D / Nodes pages keep their own right-panel state (hidden at first), no glide on switch — OPEN → ✅ 33559cd
- [x] `module/Chrome#29` "generating" state, dot breathing, while the agent works — PARTIAL → ✅ 52a4f35 (ще 2026-10-22)
- [x] `module/Chrome#30` "Library" chip after the project name for a shared library — OPEN → ✅ a53bb2d
- [x] `module/Chrome#50` Tip on a vertical bar: 8 px right; to the next button it is there at once and slides — PARTIAL → ✅ eee468c
- [x] `module/Chrome#51` A tip goes above its element when there's no room below — OPEN → ✅ 4b84893
- [x] `module/Chrome#59` A click on the avatars opens the people list — OPEN → ✅ 7238b73
- [x] `module/Chrome#60` Profile photos on avatars and in the list — PARTIAL → ✅ b51c8d1
- [x] `module/Chrome#63` One cursor everywhere: the arrow on panels, buttons, panes; I-beam in text fields — OPEN → ✅ decc463
- [x] `module/Chrome#68` Canvas colour remembered per file: first frame (load, page switch) has it — PARTIAL → ✅ aa31f6b
- [x] `module/Chrome#70` Page canvas colour as an 8-digit hex (alpha); dragging in the picker doesn't blink — PARTIAL → ✅ fe550e3 (як у старому модулі: колір без альфи)
- [x] `module/Chrome#73` A field Penpot turns off dimmed to 40 % with the not-allowed pointer — PARTIAL → ✅ b3e4901
- [x] `module/Chrome#83` The page colour from the very first frame (no white page) — PARTIAL → ✅ b70cc46
- [x] `module/Chrome#84` Loading skeleton of the workspace at last time's layout, swapped with nothing moving — OPEN → ✅ 7246901
- [x] `module/Chrome#85` Skeleton again when a file is opened from the dashboard; it never stays — OPEN → ✅ 7246901
- [x] `module/Chrome#92` Shortcuts on any keyboard layout — PARTIAL → ✅ a0f37d3
- [x] `module/Canvas#5` A second click on the Hand button turns it off — OPEN → ✅ 0e363ae
- [x] `module/Canvas#6` Cursor `grab` over the canvas, `grabbing` during the drag — PARTIAL → ✅ 0e363ae
- [x] `module/Canvas#18` Alt's measured distances (selection → hovered shape) survive a lens zoom — PARTIAL → ✅ d2e0e92
- [x] `module/Canvas#37` Our render-wasm build: tiles while moving, shapes onto tiles, ⅓ GPU memory, no ghosts, fresh index buffers — PARTIAL → ✅ 197e173
- [x] `module/Canvas#41` A preview is taken only once the page is complete (fonts, images) — OPEN → ✅ 738a61d
- [x] `module/Canvas#42` Lost GPU context: the renderer restarts; a note after 8 s or 3 losses in 10 min — OPEN → ✅ c6bf776 (перезапуск — ca5df42)
- [x] `module/Canvas#44` A buffer left taken after an engine error doesn't kill the canvas ("Bytes already allocated") — OPEN → ✅ c12d7a9
- [x] `module/Canvas#61` Exposure ±2 stops in linear light, exact per-value table (brighter never darkens) — PARTIAL → ✅ a4fdeb4
- [x] `module/Canvas#63` Each adjustment's number shown and typeable — PARTIAL → ✅ f9baa56
- [x] `module/Canvas#64` Double-click sets 0 on the slider or on the name — PARTIAL → ✅ f9baa56
- [x] `module/Canvas#71` A picture that fails to load says so and is loaded again next time — PARTIAL → ✅ f9baa56
- [x] `module/Patch#13` Variable row ⋮: Rename, Duplicate, Delete — PARTIAL → ✅ 4b6f07a
- [x] `module/Patch#18` Many modes: scrollbars visible, wheel along the modes, Name column stays — PARTIAL → ✅ 615a414
- [x] `module/Patch#26` Number variables on numeric fields — PARTIAL → ✅ 390a62c
- [x] `module/Patch#35` Fonts while a file loads: a failed font retried after 2 s and 10 s; 30 s timeout; images time out — PARTIAL → ✅ 0941662
- [x] `module/Patch#45` Favicon (72 px png, .ico 16/32/48) and link preview (1200×630) — OPEN → ✅ 8547e64

**Агент, Sitemap, Nodes, Slides** (`07-module-agent-sitemap-nodes-slides.md`)

- [x] `module/Chat#100` A deleted board leaves nothing behind on the WebGL canvas — PARTIAL → ✅ df4ec81 (виправлення в рушії не спрацьовувало: сторінка йшла в рушій наново)
- [x] `module/Chat#101` One pointer cursor everywhere; a resize handle keeps its cursor through the drag — OPEN → ✅ 9a9718a (стрілка — decc463)

**Дошка, Animate, Pen 3D** (`08-module-board-animate-3d.md`)

- [x] `module/Board#9` A page name's tooltip only when the name is cut off — OPEN → ✅ 4dbb9da
- [ ] `module/Board#69` Pictures ≤ 10 MB, read by who can open the file, written by who can edit — PARTIAL → доступ є (приватні медіа, 17.10); межа 20 чи 10 МБ — питання в [[waiting]] (2026-10-24)
- [ ] `module/Board#72` Unused pictures' bytes deleted by the server a month later — OPEN → питання в [[waiting]] (2026-10-24). Сюди ж (знайдено 2026-10-23):
  старі картинки файлів на дашборді лишаються в сховищі — кожне перезнімання новий asset, а 3D-файл після `5fa1568`
  перезнімає після кожної зміни; видаляти, лише перевіривши, що копія файлу не ділить той самий asset

### Чекає рішення Богдана — 21

- [ ] `ws/Main menu ⌘'` show/hide guides: keyCode-219 alias — ⌘' (Workspace.tsx:921, `Quote`) and ⇧⌘\ (same line) are done. Left: Penpot's mousetrap keyCode 219 = **⌘[** on a US layout toggles guides; here ⌘[ is…
- [ ] `ws/Main menu ⇧⌘'` snap to guides: keyCode-219 alias — ⇧⌘' works (Workspace.tsx:915). ⇧⌘[ (keyCode 219 + ⇧⌘) sends to back here (Canvas.tsx:1103). Same decision as the row above.
- [ ] `ws/Theme ⌥⌘P` plugin manager — Not bound anywhere (no Meta+Alt+KeyP in Workspace.tsx:869-929). Waits on "plugins / MCP server menu". Once a manager exists, bind ⌥⌘P in Workspace.ts…
- [ ] `board S` arm the sticky tool — Waits on "S on the board". Now: S drops a sticky at once under the pointer (BoardPage.tsx:674-695; board-tools.mjs:84-89). Old: S toggles an armed st…
- [ ] `board: app keys` `\ ? ⌥L ⌥I ⌥P ⌥T ⌥M ⌥⌘H ⌥⌘P, G D` on a board page — `\` (Workspace.tsx:873), `?`, ⌥L, ⌥I, ⌥M, ⌥⌘H and G D now pass through (Workspace.tsx:883; board-penpot-keys.mjs:129). Left: ⌥P / ⌥T (Palettes is not…
- [ ] `board tool letters (extra, re-audit N/A, not counted)` Penpot letters on the board (A/B board, E ellipse, ⇧L arrow, ⇧K image, I = colour picker)… — Open question "board tool letters". Today Excalidraw's letters (decisions.md "The board dressed as the old one on Penpot"; c0dac10: "Excalidraw's too…
- [ ] `menus 2#8` Help & info › About module.build: version, build date, Source code / Licenses — Waits on Bogdan: "About window version / Source code / Licenses". The new dialog shows only "Penpot 2.18.3", the credit, and links to Penpot and MPL…
- [ ] `menus 4b#1` Profile menu › About module.build: version, build, Source code, Licenses — Waits on "About window version / Source code / Licenses" (decisions "The library pages and the sources…" Not done: "the app has no versions or public…
- [ ] `menus 4b#8` Team settings › Team organization block — Waits on the team "organization" block question: confirm a non-port (organizations need Penpot's licensed admin console; the old module hides the org…
- [ ] `menus 6#4` Settings › Select UI language — The account part is done (language kept in user_prefs, taken over on sign-in: accountPrefs.ts:21-34, server prefs.ts:18,28). Left: the number of lang…
- [ ] `panels H11` Right tab name: "Code" vs "Inspect" — Open question for Bogdan. The old module's tab says "Inspect"; ours says "Code" (decision "Prototype, Inspect and the viewer as Penpot's", "Kept: the…
- [ ] `module/Dashboard#22` Plugins button opens Penpot's plugin manager card — Waits on the plugin-API / "plugins and MCP server menu" question (waiting.md 2026-10-11, 2026-10-15). If ported: a card by the rail's Plugins tool —…
- [x] `module/Canvas#72` Layers edited in the old module (aichat/imageEdits + kept-original stroke) keep their edi… — Import reads only aichat/layout, context, note (packages/model/src/penpot-import.ts:317-319, 471). Waits on "importing old-module data". If yes: map… (28) → ✅ e525e34
- [ ] `module/Patch#42` Sign-in pages: "module.build is a modified version of Penpot (MPL-2.0). Source code · Lic… — routes/Login.tsx has the mark, no notice. The sentence can go in now; its "Source code" and "Licenses" links wait on the About / Source code / Licens… (29)
- [ ] `module/Patch#44` About dialog: build tag, Penpot version + commit, patch hash, build date; MPL; own source… — ui/AboutDialog.tsx shows the Penpot version, a credit and Penpot / MPL links; decisions package 25d: "Not done: … the About dialog's build tag, Sourc… (29)
- [x] `module/Nodes#72` Old module's Nodes files open (carrier "Nodes data", aichat/fileType) — Waits on "importing old-module data". If yes: penpot-import reads page carrier "Nodes data"/"Flow data" (ns `aiflow`: `node:<id>`, `node:<id>:result`… (then 28) → ✅ 68a8e69
- [x] `module/Animate#105` Animations made in the old module read (aianim plugin data) — Waits on "importing old-module data". If yes: penpot-import reads the shapes' shared plugin data namespace `aianim` — `block:<id>` and `keys:<prop>`… (then 28) → ✅ e525e34
- [ ] `module/Board#42` Selection box picks what it touches — Excalidraw picks only what the box encloses. Waits on waiting.md 2026-10-15 "Дошка: рамка виділення…" (decisions.md "## Board: the old module's check…
- [x] `module/Board#75` The old module's board pages carried into the new app (.penpot import) — Waits on "importing old-module data". If yes: the import reads a page's `aichat/pageType` "board" and the hidden carrier's "Board data" (per-element… (then 28) → ✅ 68a8e69
- [ ] `module/Pen3D#86` Glass on a see-through picture: the glass shows what's under, the rest stays clear — A see-through scene with glass is taken whole on the colour under the layer (scene3dView.ts:1019): no clear corners. Waits on "live 3D in Present and…
- [ ] `module/Pen3D#102` Live in Present for every 3D layer: turned ones and see-through ones over any content — A turned layer, or a see-through one over anything but a flat colour, stays a still picture. Same open question. If yes: rotate the live canvas with…

## Пакет 28: дані старого модуля (інвентар 2026-10-17)

Повний інвентар — розділ «Package 28» сирого запису: 40 видів даних (у файлах Penpot як plugin data, в ai-store, на
сервері Penpot, у браузері, на Mac), для кожного — де лежить, формат, чи імпортується й експортується зараз, що
будувати й чим тестувати. Головне: імпорт зараз читає лише позначки контексту, нотаток і auto layout, і лише у
формі ключів живого API; `.penpot` зберігає їх як `shared/aichat`, а читач архіву губить напрямні сторінки й
plugin data сторінок і файла.

- [x] **28a** (✅ `555bc2a`, `d70f258`) — основа читача (без рішень): обидві форми ключів у кожному читачі; архів передає напрямні, піксельну
  сітку, сітки за замовчуванням, plugin data сторінки й файла, `tokens.json`; приховані обведення, штрих, blur фону.
- [x] **28b** (✅ `68a8e69`) — види файлів і сторінок (без рішень): `kind` файла і `pageType` сторінки туди й назад; розпізнавання й
  злиття «носіїв» у новому `model/src/old-module-import.ts`; носії більше не імпортуються шарами.
- [x] **28c** (імпорт ✅ `68a8e69`; експорт у формі носіїв ✅ `9758b54`, рішення 11 за пропозицією) — дані сторінок в обидва боки: Sitemap, Nodes, 3D-сцени, елементи дошки (без байтів), Make і інше meta —
  у форматі носіїв старого модуля (рішення 11).
- [x] **28d** (✅ `e525e34`) — дані шарів в обидва боки: анімації, правки зображень, 3D-шари, контекст / нотатки / auto layout.
- [x] **28e** (✅ `70ab0f6`) — змінні в `.penpot`.
- [x] **28f** (✅ `9a09bad`) — картинки дошки й Nodes у `.penpot` як медіа.
**2026-10-28: 28g (запис), 28h і заморозка відпали** — Богдан: «ні не потрібно переносити ці файли»
(`raw/notes/2026-10-28-module-build-no-data-move.md`). Пункти нижче лишені як історія.

- [ ] **28g** — скрипт переносу з живого старого сервера (після рішень 2–4, 6–9): ті самі id, бібліотеки з
  зв'язками, ai-store, recent, прев'ю, учасники, коментарі, піни, використання й ліміти; `--dry-run` (✅ `1381f3c`,
  рахує лише читанням; ai-store не питає; запис чекає рішень).
- [ ] **28h** — дані з браузера й Mac (після рішення 5): експорт зі старого origin, «Import from the old
  module.build…» в акаунті, копія записів розмов Claude Code.
- [ ] Регламент заморозки (рішення 4): кожен дизайнер відкриває старий модуль і експортує браузерні дані → пробний
  прогін скрипта на копії → справжній → вибіркова перевірка → старий сервер лише на читання.

11 рішень для пакета 28 — у [[waiting]].
