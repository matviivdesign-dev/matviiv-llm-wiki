# module.build: 2026-10-11 — чи переписувати все: дослідження і рішення

Сесія Claude Code `ce43a942`, у wiki (гілка `ingest/penpot-ai`). Розмова без змін у коді: Богдан просив
«нічого не роби просто досілди таку можливість».

## Питання Богдана, по черзі

1. «на яких технологіях написаний module?»
2. «Clojure (JVM), - це правильний вибір для графічного редактора?»
3. «Фронтенд: ClojureScript це теж правильний вибір ?»
4. «а ми можемо переписати повністю фронтенд як робила фігма ?» → «нічого не роби просто досілди таку можливість»
5. «а що дась якщо ми повністю перепишемо все?»
6. «сплануй тоді роботу поступово я хочу все ппереписати»

Рішення Богдана: переписати все. Просив поетапний план. План — `wiki/projects/module-build/module-build-rewrite-plan.md`.

## Що виміряно (з `~/module.build`, кешів збірки `~/.cache/penpot-frontend`, `~/.cache/penpot-render-wasm`, `docker stats`)

Penpot 2.18.3:
- `frontend/src` — 173 378 рядків ClojureScript, 703 файли. З них `main/ui` 99 934 (workspace 53 130: панель
  властивостей 14 552, viewport 8 383, шари 886, типографіка 1 024; dashboard 8 194; viewer 2 844), `main/data`
  38 119, `plugins` 11 343 (32 файли, `api.cljs` 745), `render_wasm` 7 316 (`api.cljs` 2 971; 146 різних викликів у
  wasm), `util` 7 615. Окремий текстовий редактор `frontend/text-editor` — 7 684 рядки JS (Vite).
- `common/src` — 53 584 рядків `.cljc`, 157 файлів: `types` 18 944, `geom` 7 594, `logic` 4 579; 39 типів змін файлу
  (`files/changes.cljc`), валідація 992 рядки, міграції формату 2 084 рядки, `types/shape.cljc` 1 033.
- `render-wasm` — 97 364 рядків Rust, 106 файлів, 181 експортована C-функція (`pub extern "C"`): фігури (fills, strokes,
  shadows, blur, corners, constraints, transform, path buffers, svg), flex і grid layout (`set_flex_layout_data`,
  `set_grid_layout_data`, `propagate_modifiers`), булеві (`calculate_bool`), шрифти й картинки (`store_font`,
  `store_image`), текст (`set_shape_text_content`, `get_text_dimensions`, `update_shape_text_layout`), текстовий
  редактор — 40 функцій `text_editor_*` (focus/blur, pointer, каретка, виділення, вставка/видалення, composition для
  IME, export content/selection, стилі), експорт (`render_shape_pdf`, `render_shape_pixels`, `render_shape_raster`,
  `render_preview`), лінійки/напрямні/сітка, `init_headless`.
- Бекенд говорить transit+json через `/api/rpc` (`repo.cljs` 297 рядків; `:get-raw-file` → `:raw-transit?`).
- `@penpot/library` 1.2.0 (npm) — збирає `.penpot`-файли в пам'яті (ZIP), не редактор; зібрано з CLJS
  (`target/library/penpot.js`).

module.build:
- Наш код: `src` 42 964 рядки JS/JSX (130 `.js`, 5 `.jsx`), `bridge` 1 611, `ai-store` 2 859, тести 23 835, CSS 5 333.
  Історія репозиторію з 2026-10-03: 509 комітів за 9 днів.
- Патчі: `penpot-frontend/penpot-2.18.3.patch` 4 852 рядки (49 файлів), `render-wasm/penpot-2.18.3.patch` 2 582
  (11 файлів). Таблиця internals — 356 рядків. Збірка CLJS — кеш ~1,5 ГБ, ~2 хв на збірку. Наша збірка фронтенда
  Penpot: `shared.js` 20,5 МБ, `main-workspace.js` 7,1 МБ, `libs.js` 6,2 МБ, `main.js` 2,3 МБ (≈36 МБ JS).
- Пам'ять (docker stats): `penpot-backend` 1,42 ГБ (ліміт 2 ГБ), `module-build-store` 88 МБ, `penpot-frontend`
  191 МБ, `exporter` 450 МБ, postgres 349 МБ. Prod-compose: logging, caddy, penpot-frontend, penpot-backend,
  penpot-admin-console, penpot-exporter, penpot-postgres, penpot-mailcatch, module-build-store.
- Plugin data у файлі (`README.md` плагіна, «Data in the file»): простори `aichat`, `aisite` (4 МБ на сторінку), `aiflow`
  (1 МБ), `ai3d` (1 МБ), `aianim` (256 КБ на шар), `aiboard` (4 МБ), `module.build.modes/bindings`; приховані carrier-фігури
  1×1, записи з `v`/`ts`, злиття carrier-ів між вкладками за 30 с, відкладені записи в `localStorage` до 30 днів,
  обхід Ctrl+Z, що стирає plugin data сторінки з першого кроку.
- Фічі в `src/features.js`: hand, canvas-zoom, site, board, pen3d (+editor, layers, layer-ui, viewer), webgl,
  plugins-card, flow, fonts-page, renderer-default, webgl-rulers, smooth-zoom, css-tighten, sharp-thumbnails,
  minimap, auto-layout, figma-paste, selection-title, layer-context, zoom-lense, animate, dashboard. Найбільші
  файли: `ui.js` 2 522, `animate.js` 1 909, `animate-pane.jsx` 1 843, `board-app.jsx` 1 751, `site-app.jsx` 1 743.

## Відповіді Claude (суть)

- Clojure на бекенді — нормальний вибір, нічого не малює; ціна для нас — пам'ять, важка збірка, мало хто знає мову.
- ClojureScript у фронтенді — логічний для Penpot (одна мова з бекендом, спільна логіка у `common/`), для форка
  дорогий: інтерфейс міняємо ззовні за класами, 2 хв на збірку, 36 МБ JS.
- Figma нічого не переписувала: писала з нуля (2012 → 2016) на C++ → asm.js → WebAssembly, UI на TypeScript/React;
  переписала згодом лише multiplayer-сервер (TS → Rust). Частинами переписував Penpot (канвас на Rust).
- Три шляхи для фронтенда: A повний новий на TS; B нова оболонка на TS поверх движка Penpot (шов — plugin API,
  проксі якого повільні за нашими профілями); C нинішній (стилі + iframe). Рекомендація тоді: B, не зараз.
- Що дає повний rewrite: своя модель даних (без carrier-ів, бюджетів, відкладених записів; формат, який Claude
  редагує як текст), простіша система (одна мова, 2–3 сервіси), менше ресурсів (JVM 1,42 ГБ → ~100 МБ), свобода в UI
  (не iframe), власність і ліцензія, швидкість змін потім. Чого не дає: команда місяцями без нового; втрата чужої
  праці; ризик «другої системи». Здогадка: 2–4 місяці до простого редактора, 6–12 до паритету. Якщо переписувати, то
  менший редактор зі своєю текстовою моделлю, канвасом з `render-wasm` і Penpot лише як імпортером.
- Іншої відкритої бази рівня Figma нема: tldraw не open source (ліцензія з водяним знаком), Excalidraw — дошка,
  Graphite — Rust-альфа іншого класу, Pencil і Lunacy закриті.
