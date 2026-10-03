# penpot-ai — архітектура

Частина [[penpot-ai]]. Джерело: `raw/projects/penpot-ai/2026-10-03-build-session.md`.
Код: `~/penpot/plugins/ai-chat-src` (≈5000 рядків JS), збірка в `~/penpot/plugins/ai-chat`.

## Загальна схема

```
Penpot (браузер, localhost:9001)
 └─ inject.js (вставляє nginx)          ← src/engine.js
     ├─ CSS-переробка інтерфейсу Penpot
     ├─ пісочниця: виконує код моделі через API плагінів Penpot
     ├─ iframe чату (panel.html + ui.js)
     │    ├─ провайдер «API-ключ»  → api.anthropic.com (SDK у браузері)
     │    └─ провайдер «підписка»  → WebSocket 127.0.0.1:9002 → bridge/server.mjs → claude -p
     ├─ iframe Slides (slides.html)
     └─ iframe браузера (browser.html) ↔ міст ↔ headless Chromium (bridge/browser.mjs)
```

## Вбудовування в інтерфейс

- nginx `sub_filter` додає `inject.js` у `index.html` Penpot — нічого не треба встановлювати,
  чат є в кожному файлі.
- `inject.js` бере привілейований контекст API плагінів Penpot (`ɵcontext`, id `0000…`) — той
  самий API, яким користуються плагіни, але без вікна плагіна й без запиту дозволів.
- Код, який пише модель, виконується в **SES `Compartment`** (`harden`): доступу до сторінки,
  мережі й акаунта нема. Спроба втечі перевірена — заблокована.
- Допоміжний рантайм `penpotUtils`, інструкції для AI (`initial_instructions.md`), типи API і стилі
  плагінів узято з офіційного MCP-плагіна Penpot (ліцензія MPL-2.0).

## Інструменти моделі

- `execute_code` — виконати JS проти API Penpot у пісочниці;
- `penpot_api_info` — довідка по типах API;
- `export_shape` — PNG фігури, щоб модель подивилась на результат;
- `request_critique` — незалежний критик (лише в режимі Max): окремий виклик, бачить тільки бриф
  і PNG, відповідає списком до 6 проблем з конкретними виправленнями.

Кожне повідомлення починається з блоку `<penpot_context>` (сторінка, виділення, нотатки) і
закінчується блоком `<mode>`. Системний промпт — `src/prompt.js`: правила роботи, правила
нотаток, планка якості (сітка 4/8, кілька розмірів шрифту, контраст ≥4.5:1, кнопки ≥40 px,
реалістичний текст замість Lorem ipsum).

## Провайдер «API-ключ»

- Офіційний TypeScript SDK Anthropic просто в браузері (`dangerouslyAllowBrowser`), ключ лише в
  браузері, надсилається тільки на api.anthropic.com.
- Стрімінг (beta), `thinking: adaptive`, effort за режимом, prompt caching, eager input streaming
  для інструментів.
- `fallbacks: "default"` з бета-заголовком `server-side-fallback-2026-07-01`: якщо модель
  відмовить, сервер передасть запит іншій моделі.
- Моделі на вибір: Opus 5.5 (за замовчуванням), Sonnet 5.5, Haiku 4.5.

## Провайдер «підписка Claude Code» — міст

- `bridge/server.mjs`, `127.0.0.1:9002`, WebSocket приймає лише origin Penpot.
- Для кожного агента — MCP streamable HTTP на `/mcp/<token>/<agentId>`: інструменти чату
  виставляються моделі як `mcp__penpot__*`, а виконуються назад у браузері.
- Запуск: `claude -p --input-format stream-json --output-format stream-json --tools ""
  --setting-sources local --strict-mcp-config --allowedTools mcp__penpot__*
  --system-prompt-file … --effort … --resume …` — без доступу до файлів і терміналу, лише
  інструменти Penpot.
- Зміна режиму чи моделі перезапускає `claude` з `--resume`, розмова не губиться.
- Варіанти запускаються без збереження сесії (`persist=false`); критик — окремий одноразовий
  виклик (`runOnce`).
- Чати живуть у `~/.penpot-ai-chat/chats`, тож транскрипти Claude Code — у
  `~/.claude/projects/-Users-…--penpot-ai-chat-chats/`.

## Історія чатів

- IndexedDB `ai-chat`, сховище `chats` з індексом за `fileId` — історія окремо для кожного
  файлу Penpot (`src/chats.js`): відрендерена розмова, історія API і id сесій Claude Code.
- «Clear chat history» спершу чекає, поки процеси `claude` завершаться, потім видаляє транскрипти
  (інакше вони «відроджувались»).

## Варіанти й курсори

- Перед стартом панель створює артборди «Variant N» у власних смугах завширшки 2400 px; кожен
  агент отримує свій `boardId`, свій курсор і своє сховище. Після завершення артборди
  вирівнюються поруч, а головний чат отримує підсумок (`pendingContext`).
- Курсор агента — табличка з ім'ям і станом (thinking / editing / looking / reviewing), рух
  обчислюється за різницею знімків змінених фігур.

## Нотатки

- Справжні артборди у файлі, позначені спільними даними плагіна `aichat/note` = `note` |
  `context` | `prompt`.
- Структура: Note (flex column) → Header / Divider / Content (flex row: Body + невидимий
  розпірник MinHeight 140) — так нотатка росте з текстом і має мінімальну висоту.

## Браузер у боковій панелі

- Сайти на кшталт Google чи Dribbble забороняють вбудовування в iframe, тому браузер віддалений:
  headless Chromium (Playwright) у мосту, кадри йдуть у панель як JPEG (CDP screencast,
  масштаб 1.5), миша, колесо й клавіатура передаються назад (`bridge/browser.mjs`).
- Звичайний user agent Chrome, бо headless-агент отримує капчі.
- Нові вкладки відкриваються в тому ж вікні. Знімок повної сторінки обмежено 8000 px.
- Вибір елемента: межі під курсором, знімок вирізаного блоку + текст і стилі в чат.

## Розкладка поверх Penpot

- Компактний UI: `html{font-size:14px}`; inline-ширини груп сегментованих кнопок × 14/16 через
  MutationObserver; іконкам Penpot додається `viewBox`, щоб вони масштабувались цілими.
- Бокові панелі — заокруглені картки, але на рідному місці в сітці Penpot: рамка 8 px прозора
  (за нею — колір полотна `--ai-canvas-bg` з `page.background`), фон обрізаний до картки
  (`background-clip: padding-box`). Тому полотно Penpot = видима область між панелями, і всі його
  координати рідні. `canvasRect()` = прямокутник полотна. (До 2026-10-03 був плаваючий режим із
  перемиканням за лінійками — прибрано, див. [[penpot-ai-decisions]].)
- Власні вкладки Agent і Slides — iframe поверх панелі вкладок Penpot (`OWN_TABS`).
- Ширина правої панелі — власна ручка (240–480 px, `ai-chat-right-width`), лівої — смужка Penpot,
  перенесена всередину панелі.
- Усе, що лежить поверх Penpot, перераховується в тому ж кадрі (`syncNow()` з ResizeObserver);
  під час зміни ширини клас `html.ai-resizing` вимикає pointer-events iframe і CSS-переходи.

## Slides

- Верхньорівневі артборди сторінки в порядку читання з мініатюрами.
- Усі PNG-експорти йдуть через одну чергу `exportPng` з тайм-аутом 20 с — Penpot зависає на
  паралельних експортах.
- Показ — повноекранний оверлей (`presenter`), ← → / Esc.

## Файли

- `src/engine.js` → `inject.js` — усе, що поверх Penpot (CSS, пісочниця, варіанти, курсори,
  нотатки, панелі, вкладки, Slides, браузерна панель, синхронізація розкладки).
- `src/ui.js`, `src/panel.html`, `src/style.css` — чат і обидва провайдери.
- `src/prompt.js` — системний промпт і промпт критика; `src/chats.js` — історія.
- `src/browser.{html,js,css}`, `src/slides.{html,js,css}`.
- `bridge/server.mjs`, `bridge/browser.mjs`; `build.mjs`; `README.md`; `test/*.mjs`.
