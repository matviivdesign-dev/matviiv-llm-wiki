# module.build-next: 2026-10-11, ніч — інструменти створення (етап 2, пункт 1)

Сесія Claude Code `ce43a942`, після запису перенесення вигляду (коміт wiki `4d9f279`). Репозиторій
`~/module.build-next`, коміт з інструментами — наступний за `973b687`. Богдан: «Роби інструменти»; посеред роботи
спитав, чи легше будувати на основі Penpot, ніж з нуля (відповідь: набагато — рушій із текстовим редактором,
формат і типові значення беремо готовими; самі пишемо модель, сервер, інтерфейс і логіку інструментів).

## Що зроблено

- `packages/app/src/workspace/tools.ts` — інструменти рейки, клавіші, які з них малюють, курсори.
- `Canvas.tsx`: перетягування з інструментом малює (поріг 6 px; Shift — квадрат / кут кратний 15°; Alt — від центру),
  клік дає розміри Penpot (100 × 100 навколо точки, лінія 100, текст 4 × 17 авто-ширини); батько — найглибша дошка
  під вказівником; дошка навколо фігур забирає їх (`move` в тому ж `apply`); імена унікальні («Rectangle 2»);
  після малювання — Move; Esc скидає інструмент. Попередній перегляд — у SVG-накладці (контур в акценті, бейдж
  розміру, для лінії — довжина й кут).
- Текст: `startEditing` (клік із T, подвійний клік, Enter) → `editorFocus` рушія, усе виділено; поверхня
  `.text-capture` (contenteditable, змонтована завжди, фокусується синхронно) → keydown (Esc, ⌘↵, Enter, Backspace /
  Delete зі словом, стрілки з ⌘ / Alt / Shift, Home / End, ⌘A, ⌘Z проковтнуто), input (з урахуванням
  `beforeinput` для macOS-акцентів), paste / copy / cut, композиція; вказівник усередині тексту → каретка й
  виділення рушія. `syncText`: `editorTexts()` → `mergeTexts` → `editor.setText` (ім'я за текстом, виміряний бокс
  для auto-width / auto-height; `merge`-ключ сеансу, тег для створеного). `finishEditing`: blur + dispose, порожній
  новий текст → `history.cancel(tag)`, спорожнений старий → remove. Каретка: `render_caret` кожні 250 мс (без
  виділення), `render_overlay` після кожного кадру; тема: виділення акцент 35 %, каретка біла з інверсією.
- Картинки: `POST /api/assets` (сервер), `api.uploadAsset` (клієнт), `placeImages` (міряє `Image`, вантажить,
  прямокутник з image-заливкою, 4/5 вільної зони, у точці або посередині), пікер по I (і по кліку), drop на полотно,
  paste з буфера; `loadImages` / `loadFonts` тепер і в flush змін.
- Модель: `text-content.ts` (`defaultText`, `defaultSpan`, `mergeTexts`, `plainText`, `textName`, `inkFor`),
  `History.apply(ops, { merge, tag })`, `History.cancel(tag)`; canvas: `mapPath`, прив'язки редактора
  (`editorDeleteBackward/Forward`, `editorInsertParagraph`, `editorPointerDown/Move/Up`, `editorClick`,
  `editorSelectWord`, `editorHasFocus/Selection`, `editorRenderCaret`, `editorUpdateBlink`, `editorComposition*`,
  `editorExportSelection`, `editorCursorRect`, `editorSelection`, `editorTexts`, `editorDispose`),
  `renderUntilFull(preserve)` з прапорцем SYNC-TILES (4).
- Редактор: `create(parent, node, { id, adopt, tag })`, `setText`, `cancel`; `moveBy` і `resize` переписують
  `pathData` (`mapPath`) — виправлено давню помилку: зсунутий фрейм лишав контури на місці.
- Сервер: `onStoreDocument` ігнорує 23503 (документ видаленого файлу), зупинка обмежена 3 с.
- Шари: дво-точковий контур показується іконкою лінії; панель Design: примітка «подвійний клік редагує; шрифтові
  налаштування далі».

## Що читалось (без змін) і де

- Penpot 2.18.3: `render-wasm/src/wasm/text_editor.rs` (кеш `~/.cache/penpot-render-wasm/src/penpot`), frontend з
  `~/.cache/penpot-frontend/src/penpot/frontend`: `render_wasm/text_editor.cljs` (злиття текстів, стилі),
  `render_wasm/api.cljs` (render-text-editor-overlay!, SYNC-TILES), `ui/workspace/shapes/text/v3_editor.cljs`
  (contenteditable-поверхня, клавіші, beforeinput), `data/workspace/drawing/{box,line,common}.cljs` (розміри
  кліку, Shift / Alt, типові обведення лінії), `common/types/shape.cljc` і `text.cljc` (типові значення).
- Рушій: `text_editor_export_content` віддає `[["span", …], …]` без стилів; `get_text_dimensions` викликає
  `update_layout` (auto-width — з f32::MAX); `text_editor_focus` потребує фігури в рушії; `RenderFlag::SyncTiles = 4`.

## Збої по дорозі

- `POST /api/assets` давав 404: сервер на 5180 був запущений без `--watch` (3 години тому) і не знав маршруту.
  Перезапущено з `npm run dev`.
- Після правок у моделі `node --watch` перезапускав сервер і висів («Waiting for graceful termination…»):
  `onStoreDocument` падав на зовнішньому ключі документа видаленого тестового файлу, `hocuspocus.destroy()` не
  завершувався; HTTP відповідав старий процес, WebSocket не слухав ніхто, застосунок стояв на «connecting…».
  Виправлено (ігнорувати 23503, таймаут 3 с), процес убито вручну.
- Undo після повторного редагування давав порожній текст: усі сеанси зливались під одним ключем `text:<id>` — тепер
  ключ сеансу.
- Нестабільний e2e: блок тесту вставлено не туди (до перевірки виділення, після двох undo); окремо — швидкий набір
  після кліку втрачав перші літери і вмикав інструменти, бо поверхня для клавіш монтувалась після рендера React.
  Поверхня тепер завжди змонтована і фокусується синхронно.
- Три Playwright-сесії одночасно давали таймаути логіну — ганяти послідовно.

## Перевірки

- `typecheck` чистий; vitest 29; `tools.mjs` 33 перевірки (двічі поспіль), `edit.mjs` 7, `features.mjs` 6,
  `presence.mjs` 5, `open-file.mjs`; `compare.mjs new-file-7` — 0 із 1 457 536 пікселів.
- Знімки: білий текст на темному полотні з кареткою (інверсія) між «eng» і «ine» після трьох ←, виділення
  Shift+Home в акценті; бокс авто-ширини 119 × 17 після виходу.
