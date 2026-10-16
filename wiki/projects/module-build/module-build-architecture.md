---
type: project
title: "module.build — архітектура"
created: 2026-10-03
updated: 2026-10-08
status: active
sources:
  - raw/projects/penpot-ai/2026-10-03-build-session.md
  - raw/projects/penpot-ai/2026-10-04-audit-stickies-dashboard-session.md
  - raw/projects/penpot-ai/2026-10-04-load-perf-fonts-wasm-session.md
  - raw/projects/penpot-ai/2026-10-05-webgl-audit-session.md
  - raw/projects/penpot-ai/2026-10-05-webgl-default-own-renderer-session.md
  - raw/projects/penpot-ai/2026-10-07-animate-keyframes-variables-tests-engine-session.md
  - raw/projects/penpot-ai/2026-10-07-animate-marquee-toolbar-windows-perf-scale-session.md
  - raw/projects/penpot-ai/2026-10-07-neutral-theme-session.md
  - raw/projects/penpot-ai/2026-10-07-pen3d-layers-session.md
  - raw/projects/penpot-ai/2026-10-07-pen3d-polish-and-colours-session.md
  - raw/projects/penpot-ai/2026-10-07-pen3d-step1-session.md
  - raw/projects/penpot-ai/2026-10-07-pen3d-view-live-session.md
  - raw/projects/penpot-ai/2026-10-07-sitemap-session.md
tags: []
---
# module.build — архітектура

Частина [[module-build]]. Джерела: `raw/projects/penpot-ai/2026-10-03-build-session.md`,
`raw/projects/penpot-ai/2026-10-04-audit-stickies-dashboard-session.md`,
`raw/projects/penpot-ai/2026-10-04-load-perf-fonts-wasm-session.md`,
`raw/projects/penpot-ai/2026-10-05-webgl-default-own-renderer-session.md`,
`raw/projects/penpot-ai/2026-10-05-webgl-audit-session.md`,
`raw/projects/penpot-ai/2026-10-07-animate-keyframes-variables-tests-engine-session.md`,
`raw/projects/penpot-ai/2026-10-07-pen3d-step1-session.md`.
Код: `~/penpot/plugins/ai-chat-src` (≈5000 рядків JS на 2026-10-03; на 2026-10-06 — понад 19 000), збірка в `~/penpot/plugins/ai-chat`.

## Загальна схема

```
Penpot (браузер, localhost:9001)
 ├─ boot.js (блокуючий, у <head>)       ← src/boot.js: колір сторінки й скелетон до першого кадру
 └─ inject.js (вставляє nginx, defer)   ← src/engine.js (+ smooth-zoom, fonts-page, css-tighten)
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
  чат є в кожному файлі. З 2026-10-04 (`nginx/ai-chat-map.conf`, лише для `index.html`) — два скрипти
  в кінці `<head>`: блокуючий `boot.js` і `inject.js` з `defer` (виконується до модулів Penpot).
- `inject.js` бере привілейований контекст API плагінів Penpot (`ɵcontext`, id `0000…`) — той
  самий API, яким користуються плагіни, але без вікна плагіна й без запиту дозволів.
- Код, який пише модель, виконується в **SES `Compartment`** (`harden`): доступу до сторінки,
  мережі й акаунта нема. Спроба втечі перевірена — заблокована.
- Допоміжний рантайм `penpotUtils`, інструкції для AI (`initial_instructions.md`), типи API і стилі
  плагінів узято з офіційного MCP-плагіна Penpot (ліцензія MPL-2.0).

## Інструменти моделі

- `execute_code` — виконати JS проти API Penpot у пісочниці;
- `penpot_api_info` — довідка по типах API;
- `export_shape` — PNG фігури, щоб модель подивилась на результат. `"page"` — уся сторінка: корінь
  сторінки не малює ні експортер, ні рендер, тому з 2026-10-05 фігури верхнього рівня малюються по
  одній і розкладаються як на сторінці, на її кольорі; довша сторона до 2400 px; на WebGL до 80
  найбільших фігур (кожна там, де рендер каже, що лежить її картинка), через експортер — до 24 (по
  центру фігури);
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
- Зміна режиму чи моделі перезапускає `claude` з `--resume`, розмова не губиться (новий процес —
  після того, як старий завершився).
- З 2026-10-04: кожне повідомлення — хід з `turnId`; усе, що міст шле назад, несе id свого ходу, панель
  ігнорує чуже. Втрачений транскрипт → нова сесія + `session_lost`. Критика має ліміт і скасовується
  разом зі Stop.
- Варіанти запускаються без збереження сесії (`persist=false`); критик — окремий одноразовий
  виклик (`runOnce`).
- З 2026-10-08 (`699b9e9` + `35d87a0`) хід переживає обрив з'єднання й перезавантаження сторінки.
  Раніше міст при закритті сокета одразу вбивав `claude` (код 143), і 10 хвилин роботи пропадали.
  - **Міст.** Закритий сокет лише від'єднує сесію: агенти працюють ще 5 хв (`AI_CHAT_RESUME_MS`),
    потім зупиняються. Усі повідомлення пронумеровані (`seq`) і зберігаються: за останню хвилину і
    від початку кожного ходу, що триває. Кадри бічного браузера не зберігаються. Панель повертається
    за токеном з `welcome` і отримує все після свого `lastSeq`. У журналі тепер видно код закриття.
  - **Панель.** Сама перепідключається (близько 2 хв спроб), черга вихідних, повтори пропускаються.
    Токен і хід, що триває, лежать у `sessionStorage` вкладки.
  - **Перезавантаження.** Повідомлення зберігається одразу після відправлення. Чат відкривається без
    `reset` моста, хід домальовується з копії моста. Зроблені кроки показано виконаними, вдруге вони не
    запускаються. Крок, перерваний перезавантаженням, Claude отримує як невдалий («The page was
    reloaded during this step; check the file before retrying»). Підхоплюється лише основний чат,
    без варіантів. Режим з API-ключем поки не переживає перезавантаження (TBD).
  - Тести: `bridge-resume.mjs` (12, з підставним `claude`) і `chat-resume.mjs` (11, у панелі).
  - Причину обриву о 20:12 2026-10-08 не встановлено: три вкладки відпали за 8 с, Mac не засинав,
    контейнери й міст не перезапускалися. Схоже на щось у Chrome (неперевірено).
  - Доробки після аудиту сесії 68 (`cb710f4`, на живому з `e0013d7`):
    - Панель ставить у чергу все, що не змогла надіслати мосту, поки сокета немає. Раніше `reset` під
      час відкриття чату міг загубитися, і старий процес продовжував розмову в іншому чаті.
    - Міст сам звіряє розмову: повідомлення з іншого чату (або з нового) перезапускає `claude` на
      потрібну розмову.
    - Підсумок варіантів після підхопленого ходу більше не надсилається вдруге.
    - Тести: `bridge-resume.mjs` 21, `chat-resume.mjs` 14.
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

Принцип (з 2026-10-03): **геометрію Penpot не чіпаємо** — його область полотна (viewport) завжди
точно між панелями, тож малювання, вибір кліком, «вписати в екран», лінійки й палітра працюють
рідно. Усе, що «плаває», — лише візуально.

- **Картки.** Панелі на своєму місці в сітці Penpot. Прозора рамка 8 px — проміжок; за нею колір
  полотна (`--ai-canvas-bg` з `page.background`). Ліва панель — дві картки: шапка файлу (рядок
  сітки `3.25rem + 8px`, `margin-bottom: 8px`) і вміст; права — одна (фон обрізаний до
  `padding-box`). Лінія краю — окремий шар `::after` (z 3) поверх вмісту; вміст обрізаний по
  заокругленому низу. Права панель у Penpot не позиціонована — ставимо `position: relative`.
- **Без обрізання й без власного шару.** Картки не мають `overflow: hidden` і `z-index`, тож меню
  Penpot (z 400) відкриваються за край і над чатом. Блоку людей у шапці знято `max-width`, права
  панель ширшає до ширини шапки (`rightHeaderNeeds`, без розпірки `flex: 1`).
- **Висоти вмісту.** Penpot рахує їх від вікна (~20 правил `calc(… + 100vh)`). `fixPanelHeights()`
  під час роботи перевидає ці правила з `100vh − 16px` (ліва панель ще −16 px), вміст правої панелі
  бере рядок сітки.
- **Полотно під картками.** Шари полотна без `overflow: hidden`, а весь вміст полотна — окремий
  stacking context (`z-index: 0`) нижче панелей. Розмір viewport не змінюється.
- **Перетягування.** Поки натиснуто на полотні (`html.ai-canvas-drag`), панелі й наші оверлеї мають
  `pointer-events: none` — інакше Penpot завершував drag, щойно курсор заходив на панель.
- **Лінійки.** Фон лінійок (`g.viewport-frame-background`) сховано; числа й поділки кольору
  `--ai-ruler-ink` (контраст до полотна) з ореолом; розміри ділимо на `--zoom` Penpot.
- **Скролбар.** Рідний вертикальний повзунок (SVG усередині полотна) сховано; `#ai-vscroll` (4 px)
  біля краю екрана повторює його екранну рамку й передає перетягування (синтетичні pointer/mouse
  події на рідний).
- **Курсор.** Стрілка Penpot (`.cursor-pointer-inner`) ставиться елементам панелей, у яких курсор
  був би `auto/default/pointer`; у наших iframe — через вставлений стиль.
- **Вкладки.** Обидва верхні рядки вкладок (`:has(#layers)`, `:has(#design)`/`:has(#history)`):
  іконки через `mask`, плоскі кнопки, плашка `.ai-tab-indicator` (фабрика `makeTabIndicator`), FLIP
  для вкладок, неперервність при заміні рядка Penpot, `hold` на час багатокрокових перемикань.
  History/Actions і Design/Prototype/Inspect вставляються як власні кнопки, що керують Penpot.
- **Шапки.** Обидві картки шапок по 60 px (рядок сітки зліва `60px + 8px`, справа `height: 60px`),
  тож вкладки зліва й справа на одному рівні; шим висот віднімає ще `60 − 45.5 + 16` px. Зліва:
  `project-tree` у `column-reverse` (файл над проєктом), вставлена кнопка `.ai-file-menu` (⌄) клікає
  сховану ⋮ Penpot; головне меню — під шапкою, підменю — праворуч від виміряної ширини меню
  (`--ai-submenu-left`, їхні `pos-N` зсунуті на `translate`); проєкт веде на
  `#/dashboard/files?team-id&project-id` (`get-file` → `projectId`). Кнопка лівої панелі —
  `.in-header`, коли панель відкрита.
- **Масштаб.** `right_header__zoom-section` винесено `position: fixed` у правий нижній кут полотна
  (`zoomPill`), додано кнопки «−»/«+», що надсилають keydown/keypress/keyup («−», «+»).
- **Розділювачі.** Розділи `sidebar_options__element-options` і `menus_interactions__wrapper`
  після першого: `margin-inline: -0.75rem; padding-inline: 0.75rem; border-top`, `max-width: none`.
- **Колір полотна.** `--ai-canvas-bg` пам'ятається в localStorage (`ai-chat-canvas-bg:<file>`,
  `…:last`), ставиться при старті скрипта, далі — з фону render-SVG (MutationObserver);
  `defaultCanvasColour()` один раз на сторінку замінює #E8E9EA на #101315.
- **Без затримок.** `tick()` іде не лише за таймером 500 мс, а й одразу, щойно Penpot намалював «місце» нашої частини, якої ще немає (`OUR_PARTS`, спостерігач на документі); `dressPenpot()` ставить усе, що потребує лише DOM, не чекаючи API плагіна. Полотно (`render-shapes` і його фоновий `rect`) малюється з `--ai-canvas-bg`.
- **Перебудови Penpot.** При зміні сторінки Penpot замінює весь `workspace-content`; спостерігач
  на секції `workspace` і на панелі інструментів повертає наші кнопки в тому ж кадрі.
- **Курсор при перетягуванні ручки** фіксується (`html.ai-cursor-lock`, `--ai-locked-cursor`).
- Нижня палітра Penpot (`palette-wrapper`) — `display: none`.
- **Панель інструментів** — вертикальна капсула в полотні, 8 px від картки (або від лінійки);
  при зміні лінійок — короткий transition. Стрілки ⌄ під групами відкривають варіанти через
  ArrowDown на кнопці групи.
- Компактний UI: `html{font-size:14px}`; inline-ширини сегментованих кнопок × 14/16; `viewBox` для
  іконок.
- Власні вкладки Agent і Slides — iframe поверх панелі вкладок (`OWN_TABS`), на 1 px усередині лінії.
- Ширина правої панелі фіксована (збережене `ai-chat-right-width-v2` або 288 px), розширюється лише
  під шапку; ручку прибрано 2026-10-04. Ліву змінює смужка Penpot.
- Усе поверх Penpot перераховується в тому ж кадрі (`syncNow()` з ResizeObserver); під час зміни
  ширини `html.ai-resizing` вимикає pointer-events iframe і переходи.

## Slides

- Верхньорівневі артборди сторінки в порядку читання з мініатюрами.
- PNG-експорти — через сервіс експорту Penpot (~2,5 с кожен): `exportPng` пускає до 3 одночасно
  (більший сплеск вішав Penpot), тайм-аут 20 с; превʼю перевидаються лише для змінених дошок
  (відбиток вмісту), кеш у двигуні; спершу видимі.
- Показ — повноекранний оверлей (`presenter`), ← → / Esc. Масштаб картинки — щоб вписати дошку в
  екран; на WebGL JPEG лише для дошок із суцільною заливкою, інакше PNG.
- На WebGL `exportPng` спершу чекає, доки рендер «затихне» (`settled` у `webgl.js`), потім просить
  рендер; якщо той відмовляє — йде до експортера. «Швидкі мініатюри» Penpot на WebGL не запитуються.

## Дашборд і сховище (2026-10-04)

- `src/dashboard.js` (імпортується в кінці `engine.js`): пункт Recent, перейменування в All Projects
  (підміна перекладу), розділ PROJECTS з папками, сторінка Recent — маршрут Penpot
  `#/dashboard/recent?…&ai-view=recent`, намальована в області вмісту дашборду. Стежить за викликами
  API Penpot (`fetch` на `/api/main/methods/*-project`), щоб нові проєкти з'являлись одразу.
- `ai-store/server.mjs` — сервіс `penpot-ai-store` (compose), nginx `/ai-store/`: `GET /recent`,
  `POST /recent`, `POST /recent/import`; людина — з cookie сесії через `get-profile`; дані — JSON у томі.

## Стікери на дошках (2026-10-04)

- У `src/board-app.jsx`: стікер = група «тіло + прозорий бокс тексту»; `tidyStickies` тримає форму;
  шар `#sticky-layer` (canvas над сценою Excalidraw, під виділенням) малює тінь, автора, підказку, а в
  темній темі — стікер і текст справжніми кольорами; елементи над стікером вирізаються з шару
  (`exportToCanvas` як маска).

## Завантаження (2026-10-04)

- `boot.js` до першого кадру ставить колір сторінки, а на адресі файлу малює скелетон: картки,
  панель інструментів, капсулу масштабу — з рамок `localStorage["ai-chat-boot"]` (`{k, r:[x,y,w,h], rad,
  bg, bd}`, розмір вікна, тема, чат пристикований чи ні), підігнаних під поточне вікно. API —
  `globalThis.aiBoot = { show, hide, shown }`.
- Engine зберігає рамки у вільний час і лише після зміни розкладки; прибирає скелетон через два кадри
  після того, як робочий простір намальований, «одягнений» (наші частини + назва проєкту в шапці) і
  ліва панель готова. Запобіжники: 1,5 с чекання панелі, 15 с максимум.
- Чат (`mount()`) стартує одразу на маршруті файлу, без `ɵcontext`; параметри `theme`, `docked`, `file`
  в адресі iframe; показується, коли панель надіслала `ready` (запасний час 3 с). Маршрут — за
  `hashchange`, вихід з файлу прибирає наші частини в тому ж кадрі.
- `ui.js` — ES-модуль із розбиттям на `chunks/`: SDK і довідка API вантажаться при першому
  використанні або у вільний час; системному промпту досить імен типів (`api_type_names.json`).
- Slides: iframe створюється прихованим у вільний час; відкриття — прямий виклик
  `frame.contentWindow.aiSlides.open(list)`; превʼю в IndexedDB `ai-chat-slides`.

## Швидкодія (2026-10-04)

- Slides слухає події Penpot через `ɵcontext.addListener("contentsave" | "pagechange" |
  "selectionchange")` (не `on`), відбитки дошок рахує по одній у вільний час; спершу показує мініатюри
  Penpot (RPC `get-file-object-thumbnails`), поки експортуються точні превʼю.
- Натискання на полотно: iframe отримують `.ai-drag-through` (pointer-events: none) одразу, панелі —
  після руху на 4 px; клас ставиться на ці елементи, а не на `<html>`.
- Вкладки позначаються `data-ai-tabs="left|right|history"` (`markTabBars`) — CSS без `:has()`.
- `css-tighten.js`: зі стилів Penpot (`main.css`/`ui.css`) збирає імена класів `main_ui_*` і
  переписує в `#ai-engine-css` кожне `[class*="X"]`, яке підходить рівно одному класу, на `.клас`
  (браузер шукає за індексом класів, а не підрядком). Лише цей стиль.
- Скролбар біля краю читає Penpot у `requestAnimationFrame`; чат малює потокову відповідь раз на кадр.

## Плавний зум (2026-10-04)

- `src/smooth-zoom.js`: MutationObserver стежить лише за `viewBox` SVG фігур. Коли масштаб змінився,
  ставить CSS-трансформ на SVG фігур (у px) і на групи SVG керування (у світових одиницях), крім
  лінійок, скролбарів і груп з власним атрибутом `transform`; анімує ~0,2 с (клавіші 240 мс, колесо
  180 мс), масштаб по логарифму. Масштаб — з `ɵcontext.viewport.zoom`, ширина — з ResizeObserver.
- Колесо: одиночний крок анімується з опорою під курсором; потік кроків (< 90 мс) — без анімації.
- На WebGL-полотні (основне з 2026-10-04) анімація йде інакше: проміжні вигляди малює сам рендер зі
  свого кешу плиток, а SVG керування (виділення, назви дошок) отримує той самий CSS-трансформ —
  [[module-build-renderer]].

## Сторінка Fonts (2026-10-04)

- `src/fonts-page.js`: власна сітка й сторінка шрифту поверх прихованого списку Penpot. Дані — RPC
  `get-font-variants`, шрифти — FontFace з `/assets/by-id/<id>`; видалення — `delete-font-variant` /
  `delete-font`. Категорія (mono/serif/display/sans) вимірюється з завантаженого шрифту й
  кешується в localStorage.
- Групування: ключ — перше слово назви сімейства (два, якщо перше ≤ 3 символів).
- Автозавантаження: натискає `[data-testid="upload-all"]` Penpot один раз на партію (через 500 мс
  після того, як черга перестала рости; знову — лише коли черга спорожніла).
- Перейменування «Libraries» → «UI Libraries»: engine мутує об'єкт модуля `translation.en.js` до
  того, як його прочитає Penpot.

## WebGL-полотно (2026-10-04 → 05)

- Полотно малює WebGL-рендерер Penpot (`render-wasm`), з 2026-10-05 — наша збірка його коду. nginx
  віддає на адресі `/js/render-wasm.js` наш `wasm-hook.js`; він вантажить модуль і передає екземпляр у
  `webgl.js`, який обгортає функції рендера: зсув вигляду (canvas на все вікно), утримання рендера на
  час анімації зуму, наші лінійки (`webgl-rulers.js`), превʼю дошок на відеокарті, захист від бага
  Penpot із буфером, свіжі індексні буфери.
- `renderer-default.js` перехоплює перший запит профілю й ставить `renderer: wasm` тому, хто ще не
  обирав; запит здається через 4 с, щоб не тримати старт Penpot.
- З 2026-10-05 `webgl.js` стежить за життям рендера: на `_clean_up` / `_init` (кожна зміна сторінки
  чи файлу) скидає паузу, свої цикли й облік превʼю; пауза рендера, старша за секунду, знімається
  сама. Щоб знати, чи рендер має сторінку цілою, він обгортає виклики, якими Penpot подає фігури,
  шрифти й картинки, і `fetch` для шрифтів та картинок.
- `sharp-thumbnails.js` подвоює ширину превʼю файлів на дашборді: для SVG-шляху — у запиті до
  растеризатора, для WebGL-шляху — ще й у повідомленні воркеру Penpot.
- Подробиці, таблиця змін у рендері й виміри — [[module-build-renderer]].

## engine.js на модулі (2026-10-06)

Джерело: `raw/projects/penpot-ai/2026-10-07-animate-keyframes-variables-tests-engine-session.md`, розділ 9.

- `src/engine.js` (64 рядки) — лише перелік модулів у порядку запуску; код — у `src/engine/*.js`, 33
  файли: `base`, `chrome` (CSS поверх Penpot), `labels`, `shortcuts`, `compact-ui`, `canvas`,
  `rulers`, `sidebar-toggles`, `right-width`, `left-tabs`, `zoom-pill`, `file-header`, `right-tabs`,
  `slides`, `tooltips`, `sandbox`, `context`, `variants`, `cursors`, `notes`, `tool-chevrons`,
  `browser-pane`, `rulers-watch`, `one-cursor`, `canvas-colour`, `panel-heights`, `drag-through`,
  `edge-scrollbar`, `layout`, `panel`, `tick`, `skeleton`, `start`.
- Правила: модуль бере сусідів лише через `import { … } from "../engine.js"` (тоді порядок виконання
  задає тільки список у `engine.js`, хоч модулі й посилаються один на одного колами); те, що потрібне
  іншому модулю, отримує `export`; змінну `let` пише лише її власний модуль, інші викликають функцію;
  нова частина UI — новий файл і рядок у `engine.js`, зазвичай ще рядок у `tick()` і в `unmount()`.
- `check-names.mjs` (його першим запускає `node build.mjs`): кожне ім'я в `src/` оголошене,
  імпортоване й експортоване там, звідки його беруть. Збирач пропускає і забутий імпорт, і ім'я, якого
  ніхто не експортує.
- Різав скрипт; у незмінованій збірці код, що виконується при завантаженні, збігся рядок у рядок
  (1 798 рядків).

## Власна збірка фронтенда Penpot і мітка версії (2026-10-05 → 06)

Джерело: `raw/projects/penpot-ai/2026-10-07-animate-keyframes-variables-tests-engine-session.md`, розділи 7, 11, 13.

- `plugins/ai-chat-src/penpot-frontend/`: ClojureScript-застосунок Penpot 2.18.1 + наш патч
  (`penpot-2.18.1.patch`), `build.sh` (потрібні Java і Clojure CLI; джерела й залежності — у
  `~/.cache/penpot-frontend`, ~2 хвилини на збірку; `build.sh diff` записує зміни назад у патч).
  Готова збірка лежить у git у `plugins/ai-chat/penpot-frontend/`.
- nginx віддає `/js/…` і `/css/main.css` з неї, якщо вона є; інакше — файли Penpot.
- Патч: Variables (колекції й режими на токенах Penpot, панель-таблиця, вкладка замість Tokens,
  режими на дошках, прив'язка змінних до полів), F для інструмента фрейму, прокрутка таблиці змінних.
- **Мітка версії**: збірка має мітку `ours-` + мітка Penpot; nginx вписує той самий префікс у
  `index.html` (мітка, яку читає застосунок, і всі адреси з `?version=`), поки збірка є. Так жодна
  адреса не збігається з тим, що браузер закешував з офіційної збірки (Penpot кешує свої файли на
  тиждень). Застосунок Penpot сам перезавантажує сторінку, поки мітка в JS не збігається з міткою в
  `index.html`, тому обидві мають бути однакові.

## Режим Animate (2026-10-05 → 07)

Дані у файлі Penpot (`aianim/blocks`, `aianim/keys`, `aianim/scene`), код у `src/animate.js` і
`src/animate/`, панелі — iframe з `src/animate-pane.jsx` (`?view=inspector|timeline|curves|tools`;
`tools` — вікно біля панелі інструментів, з 2026-10-07); показ через рендер WebGL. Докладно —
[[module-build-animate]].

## Кольори інтерфейсу (2026-10-07)

Джерело: `raw/projects/penpot-ai/2026-10-07-neutral-theme-session.md`. `src/theme/palette.js` — одне джерело (`DARK`, `LIGHT`). Сторінка: `engine/theme.js`
ставить `<style id="ai-theme-css">` зі змінними Penpot `--color-…` на `body.default` /
`body.light` (тема в Penpot — клас на `<body>`, `app/util/theme.cljs`); семантичні токени Penpot
(`design-tokens.scss`) виводяться з них самі, один токен перевизначено окремо (ховер основної
кнопки). Панелі: `build.mjs` пише `theme.css` з тієї ж палітри на бази плагінного стилю
(`--db-*`, `--da-*`, `--df-*`, `--lb-*`…), підключено після `penpot-plugin-styles.css`. Наш CSS
несе ті самі значення як запасні; `boot.js` (скелет), Excalidraw на дошках, нотатки, лінійки,
Pen 3D — напряму. Виділення на полотні — `--color-accent-tertiary` (`selection.cljs`), в обох
темах синє.

## Швидкодія на великих файлах (2026-10-07)

Джерело: `raw/projects/penpot-ai/2026-10-07-animate-marquee-toolbar-windows-perf-scale-session.md`, розділ 5. Правило: кожна операція коштує пропорційно тому, що на екрані або що
змінилося, а не розміру файлу. Де це порушувалось і як виправлено:

- **Плагін-API Penpot дороге.** Кожне читання `ɵcontext.selection` будує проксі на кожен вибраний
  шар, кожен проксі і кожне читання властивості проходять схему (malli); `root.children` — проксі
  на кожну дошку. На сторінці зі 100 дошок: `selection` із сотнями шарів ≈ 20 мс, `root.children`
  ≈ 15 мс, `children` дошки ≈ 0,5 мс на дитину. CPU-профіль кроку зміни значення був на 70 %
  `shape_proxy get`.
- **Вибір читається раз на зміну** — `src/selection-cache.js`: `currentSelection()`, скидання на
  `selectionchange`/`contentsave` і щонайбільше через 150 мс (подія Penpot запізнюється); наші
  присвоєння `selection =` супроводжує `selectionChanged()`; `selectionGen()` — ключ для кешів.
- **Знімок сцени несе все, що треба панелям** (`icon`, `up` — контейнери над шаром): `state()` не
  питає Penpot; рядки таймлайна і список дошок рахуються раз на перечит (`fixed`), описи вибору раз
  на вибір (`describedSelection`), проксі дошки й контейнера — раз на знімок (`sceneBoard`,
  `scopeShape`), `pickScene` — раз на вибір і знімок; `post()` — не частіше кадру.
- **Рамка вибраних на полотні** (`placeSelection`): геометрія спокою раз на вибір/знімок
  (`outlined`), на крок — лише матриця моменту.
- **Наш запис перечитує лише змінений шар** (`refresh({ layers })`, `partialRefresh`,
  `store.readLayer`); якщо шар став або перестав бути анімованим — повний перечит (ланцюги
  вкладеності змінюються). Повний перечит сцени — після збереження Penpot, раз.
- **Панель шарів**: належність рядка до сцени — раз на знімок на рядок (`markLayers`, `rowScene`);
  Penpot перемальовує список на кожен ховер.
- **Тік движка**: `engine/query.js` — `q(selector)` повертає знайдений раніше елемент, поки той
  підключений і збігається (тік питає ті самі кілька десятків елементів двічі на секунду і на
  кожну пачку перемальовувань Penpot, а на великій сторінці документ має тисячі вузлів); тік
  розбитий на частини з секундомірами (`aiTickPerf`).
- **Slides** рахують фінгерпринти дошок лише поки вкладка показана; **Notes** читають нотатки
  сторінки раз на збереження (`notesOnPage`).
- Що лишилось не нашим: запис файлу Penpot на кожну зміну (55–70 мс на такій сторінці), його
  перемальовування при відкритті режиму (~0,8 с), кадр рендера із сотнями рухомих шарів (один
  прохід по виду, 30–45 fps), тік ≈ 30 мс (`noteUi`, `observeLayout`, `dressPenpot`).

## Pen 3D (2026-10-07)

Джерела: `raw/projects/penpot-ai/2026-10-07-pen3d-step1-session.md` … `…-pen3d-polish-and-colours-session.md`.

- Тип файлу `aichat/fileType = 3d` у даних плагіна самого файлу. Сцена — у даних прихованої заблокованої
  фігури «Pen 3D scene» (`ai3d`, ключ на об'єкт), бо Ctrl+Z Penpot стирає дані плагіна сторінки.
- 3D-вікно — iframe `pen3d.html` (three.js) на все вікно в шарі полотна (`workspace-content`, під
  картками), центр камери зсунуто на середину між панелями (view offset); `pen3d.js` передає йому сцену
  (одразу після коду Claude, раз на секунду для решти) і місце між панелями.
- Редактор у сторінці Penpot — `src/pen3d/editor.js`: панель інструментів, дерево поверх списку Layers,
  властивості поверх вкладки Design (рідні класи Penpot), вибір, клавіші; вікно повідомляє вибір і
  перетягування через `parent.aiPen3d`.
- Claude: глобальний `scene3d` у пісочниці (`src/pen3d/api.js`), `fileType`/`scene3d` у `context.js`,
  `exportShape` повертає знімок вікна, розділ у `prompt.js`, вітання — повідомлення `filetype` від тіку.
- `ai-store`: `GET/POST /file-types` (індекс 3D-файлів для карток), `GET/POST /file-thumb/<id>` (прев'ю,
  204 — немає); доступ — `get-file-summary` Penpot.
- **3D-шари в дизайн-файлах** (`raw/projects/penpot-ai/2026-10-07-pen3d-layers-session.md`): рідний прямокутник Penpot із знімком сцени в
  заливці (`uploadMediaData`, `fillImage`, `keepAspectRatio`), дані `ai3d/layer` на ньому. Сцену іншого
  файлу читає `get-file` Penpot (JSON: `data.pagesIndex[...].objects[...].pluginData.ai3d`), список 3D-файлів —
  `get-projects` + `get-project-files` + індекс `ai-store`. Знімок — прихована сторінка 3D-вікна
  (`pen3d.html?mode=shot`, `window.pen3d.shot`, WebGL з прозорим тлом), живе редагування — `?mode=embed`
  поверх полотна в межах шару (місце — `camera.place` з `webgl.js` або вікно Penpot). Перезйомка: розмір
  обраного шару (не після Ctrl+Z/повтору), ракурс/фон, хеш сцени (обхід сторінки по 8 мс при відкритті,
  відомі шари при поверненні у вкладку, BroadcastChannel `ai-pen3d-scenes` від 3D-файлу через 4 с після
  зміни). Claude — `layers3d` (`src/pen3d/layer-api.js`), `layer3d` у контексті.
- **Scene settings** — картка біля панелі інструментів (`#ai-pen3d-settings`, `editor.js`) із тими самими
  розділами, що властивості сцени; сітку підлоги ховає `window.pen3d.grid` (localStorage `ai-pen3d-grid`).
  У Preview (`mode-switch.js`) ховаються всі `ai-pen3d-*`, крім самого 3D-вікна.
- Код: `src/pen3d.js`, `src/pen3d/{model,store,api,editor,types,dashboard,layers,layer-ui,layer-api}.js`,
  `src/pen3d-app.js` (режими edit / shot / embed), `src/pen3d.html`. Докладно — [[module-build-pen3d]].

## Sitemap-сторінки (2026-10-07)

Джерело: `raw/projects/penpot-ai/2026-10-07-sitemap-session.md`. Докладно — [[module-build-sitemap]].

- Тип сторінки `aichat/pageType = sitemap` (як дошки, `board.js` знає три типи). Дані — на прихованій фігурі
  «Sitemap data» (`aisite`: `project`; `page:<id>` — сторінка з її секціями по порядку), запис — один крок
  undo (`oneStep` з `pen3d/store.js`); глобальна секція — у `project.globals`, сторінки показують її за id.
- Вікно — iframe `site.html` (React, `site-app.jsx`) поверх полотна (`#ai-site-frame`), пише й читає через
  `parent.aiSite` (той самий origin); `site.js` раз на секунду віддає йому дані сторінки (Ctrl+Z, колеги,
  код Claude, панель). Ctrl+Z у вікні — синтетичний натиск Penpot з `keyCode`.
- Права панель — `src/site/panel.js` (`#ai-site-panel` над вкладкою Design, рідна панель Penpot схована).
- Запити до Claude — `src/site/ask.js` (текст), `engine/site-ask.js` → повідомлення `runPrompt` у чат
  (`ui.js`: вставляє текст і надсилає; поки йде відповідь — відмова з повідомленням). Claude — глобальний
  `sitemap` у пісочниці (`src/site/api.js`), `pageType`/`sitemap` у `context.js`, розділ у `prompt.js`.
- **Спільний масштаб наших полотен** — `src/canvas-zoom.js` (винесено з `board.js`): реєстр полотен
  (`zoomTarget`), число в капсулі, перехоплення її меню, класи `html.ai-own-zoom` / `html.ai-own-canvas`
  (`hand.js`, `minimap.js`, `webgl.js` дивляться на `ai-own-canvas`, а не на `ai-board`); −/+ капсули
  (`engine/zoom-pill.js`) кличуть відкрите полотно.

## Файли

- `src/engine.js` → `inject.js` — усе, що поверх Penpot (CSS, пісочниця, варіанти, курсори,
  нотатки, панелі, вкладки, Slides, браузерна панель, синхронізація розкладки). З 2026-10-06 сам код —
  у `src/engine/*.js`, `engine.js` лише перелічує модулі.
- `src/animate.js`, `src/animate/{model,store,player,stage,export}.js`, `src/animate-pane.jsx`,
  `src/animate.css` — режим Animate.
- `src/site.js`, `src/site/{model,store,api,ask,panel}.js`, `src/site-app.jsx`, `src/site.{html,css}`,
  `src/canvas-zoom.js` — Sitemap-сторінки.
- `penpot-frontend/` — патч і збирання фронтенда Penpot; `check-names.mjs` — перевірка імен перед
  збіркою.
- `src/ui.js`, `src/panel.html`, `src/style.css` — чат і обидва провайдери.
- `src/prompt.js` — системний промпт і промпт критика; `src/chats.js` — історія.
- `src/browser.{html,js,css}`, `src/slides.{html,js,css}`.
- `src/boot.js` → `boot.js` (скелетон); `src/smooth-zoom.js`, `src/fonts-page.js`, `src/css-tighten.js`,
  `src/dashboard.js` — імпортуються в `engine.js`.
- `src/webgl.js`, `src/webgl-rulers.js`, `src/renderer-default.js` (в `engine.js`); `src/wasm-hook.js` →
  `wasm-hook.js` (окремий файл).
- `render-wasm/` — патч до коду Penpot (`penpot-2.18.1.patch`), `build.sh`, README; готова збірка —
  `plugins/ai-chat/render-wasm/`.
- `bridge/server.mjs`, `bridge/browser.mjs`; `build.mjs`; `README.md`; `test/*.mjs`.

## Колір полотна й поля кольору (2026-10-07)

Джерело: `raw/projects/penpot-ai/2026-10-07-pen3d-polish-and-colours-session.md`.

- Колір полотна за замовчуванням `#19191c` — `engine/canvas-colour.js` (нові сторінки й раз — сторінки на
  #101315 / #1E1E1E), `theme/palette.js`, `boot.js`, запасні значення CSS.
- `#rrggbbaa` у полях кольору — у патчі фронтенда Penpot (`app.common.types.color/parse-hex-alpha`,
  `components/color_input.cljs` з `on-change-alpha`, `color_row.cljs`, `colorpicker/color_inputs.cljs`).
- Зміна фону полотна на WebGL — `webgl.js` обгортає `_set_canvas_background`: наступний `_render` з
  `SYNC_TILES` ([[module-build-renderer]]).

## Живий 3D-шар у режимі перегляду (2026-10-07)

Джерело: `raw/projects/penpot-ai/2026-10-07-pen3d-view-live-session.md`. `src/pen3d/viewer.js`: на `#/view` дані файлу (`get-file`) дають 3D-шари сторінки; у групу
`g#shape-<id>` перегляду (не в смузі мініатюр) після `g#fills-<id>` іде `<foreignObject>` (x, y, розмір і `transform`
рисунка) з `pen3d.html?mode=live`; `pointer-events: none`; картинка — `opacity: 0`, коли сцену намальовано.
`window.pen3d.pointer(x, y)` (−1…1 над шаром) — камера повертається навколо цілі до 7° / 4°, плавно. MutationObserver —
лише в режимі перегляду.
