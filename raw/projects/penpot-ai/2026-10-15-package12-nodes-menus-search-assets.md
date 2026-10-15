# 2026-10-15 — пакет 12 переносу: вузли контуру, меню, пошук, ассети; звірка зі старим модулем

Сесія Claude Code у `~/module.build-next` (продуктовий трек переносу 1 в 1). Усе — локальні коміти в `main`, без push.

## Коміти

- `3e88b94` — вузли контуру як редактор Penpot: панель угорі (Draw nodes P, Move nodes M, Add node ⇧+, Delete node,
  Merge ⌘J, Join J, Separate K, To corner X, To curve C, Snap nodes ⌘'), кнопки вмикаються за check-enabled Penpot;
  операції перенесено з `segment.cljc` / `subpath.cljc` у `model/path-nodes.ts`; круглі вузли, ручки всіх вузлів,
  вузол біля лінії ставиться кліком, ⌘-клік — крива/кут, Draw nodes продовжує з кінця, прилипання 10 px.
  Змінено: подвійний клік більше не ставить вузол, а виходить з редагування (як у Penpot). Відхилення: видалення
  початкового вузла замкненого контуру лишає його замкненим (Penpot відкриває). e2e `paths.mjs` 13.
- `8f24a61` — контекстне меню фігури в порядку й умовах Penpot (Edit, Flatten, Path ▸ булеві, Focus, Set as
  thumbnail, Flow start у Prototype, пункти компонентів Penpot); Flatten (`model/flatten.ts`: прямокутники з
  радіусами, еліпси, групи, булеві, текст як гліфи рушія); Edit на прямокутнику/еліпсі показує вузли й робить контур
  при першій зміні; режим фокуса; Set as thumbnail (⇧T) з іконкою біля назви дошки й картинкою файлу з дошки.
  e2e `context-menu.mjs`.
- `65ccca3` — головне меню Penpot (File / Edit / View / Preferences / Help & info), View: Lock guides, Show/Hide
  comments (⇧⌘C), назви дощок; Preferences: пропорційне масштабування K (scale-content Penpot), Nudge amount,
  тема по колу (⌥M); панель клавіш «?» з визначень Penpot 2.18.3; ⌥Q очищає undo, ⌥⌘H історія, ⌘H Find and Replace.
  Змінено: Rename, New file, Duplicate, Zoom, список тем і Present пішли з головного меню (як у Penpot). Мова лишилась
  у Preferences до сторінки налаштувань. e2e `main-menu.mjs`.
- `95d0fe3` — пошук як пошук шарів Penpot: ⌘F / ⌘H відкривають пошук у панелі шарів з фільтрами (7 Penpot-івських),
  Find and replace, область «Текст» / «Назви шарів», лічильник «1 / 3», підсвітка збігів на полотні, Replace /
  Replace all. Змінено: панель пошуку над полотном у стилі Figma (етап 5) прибрано. e2e `search.mjs` 8.
- `12ff176` — стрілки на дітях flex/grid-макету переставляють їх уздовж макета (reorder-selected-layout-child
  Penpot), `model/layout-reorder.ts`.
- `7c533a0` — панелі ассетів як у Penpot: вкладені групи за шляхами в назвах (меню групи: Rename group, Ungroup,
  Delete group з питанням, Combine as variants), сортування, сітка/список компонентів, вибір кількох (⇧/⌘), меню
  Penpot (Rename, Duplicate main / Duplicate, Edit, Group, Show main component, Combine as variants, Delete), ⌥-клік
  кольору — на обведення, «+» робить компоненти з картинок; у вкладці Assets — Search assets, фільтр, сортування.
  e2e `assets-groups.mjs` 7.
- `652a166` — Stroke to path (Penpot 2.18 з WebGL-рушієм; рушій має `convert_stroke_to_path`); Help & info як у
  старому модулі (About module.build + посилання Penpot); «Download module.build file (.penpot)»; меню порожнього
  полотна як у Penpot (Paste, Show / Hide UI, Focus off); F — дошка, ⇧F — фокус (як у старому модулі).

Перевірки на кожен коміт: typecheck, unit (529–535 тестів у пакетах), arch:check, arch:docs; e2e, що зачіпаються
(paths, context-menu, main-menu, search, layout, grid, assets, components, library, i18n, theme-a11y та ін.) — зелені.
Флейк `duplicate.mjs` знайдено й виправлено в тесті (картка копії стає вибраною на мить пізніше, ніж з'являється).

## Звірка з живим старим модулем (:9001)

Створено тестовий профіль у старому Penpot-модулі (локальний хост; облікові дані — у scratchpad сесії, не в wiki),
проби Playwright по робочій області й dashboard. Що показала:

- Ліва панель старого модуля: Agent, Layers, Slides, Assets, Variables; права: Design, Prototype, Animate, Inspect,
  History. Токенів Penpot немає (їх замінено Variables) — пакет токенів не потрібен.
- Головне меню старого модуля: File, Edit, View, Preferences, Plugins, MCP server, Help & info. Preferences має
  «Disable WebGL rendering (beta)»; Plugins — «Plugins manager ⌘⌥P»; MCP server — «Manage (Status: disabled)»;
  Help & info — About module.build, Help Center, Community, Tutorials, Release notes, Libraries & Templates, Github
  repository, Terms of service, Shortcuts. File — «Download module.build file (.penpot)».
- Профіль за замовчуванням має renderer «wasm», тож гілки Penpot для WebGL (Stroke to path) там увімкнені.
- Меню дошки: «Focus on ⇧F», «Set as thumbnail ⇧T»; F у старому модулі — інструмент дошки (як у Figma), ⇧F — фокус
  (його латка `penpot-2.18.3.patch` до shortcuts.cljs). Я спершу зробив F фокусом за стоковим Penpot — виправлено.
- Dashboard старого модуля: анкета онбордингу «Help us get to know you», вікно «What's new in Penpot 2.18» (6
  слайдів), каруселька «Libraries & Templates», у бічній панелі Sources (Fonts, UI Libraries, Ref Library, Icon
  Library). Анкети, вікна новинок і карусельки в новому застосунку немає — нові пункти звірки.

Урок: ціль переносу — старий module.build (Penpot 2.18.3 + його латка + плагін), не стоковий Penpot. Перед
«як у Penpot» перевіряти латку модуля (`~/module.build/plugins/module.build-src/penpot-frontend/penpot-2.18.3.patch`,
50 файлів) і живий модуль.

## Чекає рішення Богдана

- Plugin API для сторонніх плагінів (питання з 2026-10-11) — від нього залежить меню Plugins.
- MCP server у меню старого модуля — переносити чи ні (новий застосунок має свій міст для агента).
- Підтвердити зміни поведінки: подвійний клік у редагуванні контуру виходить; пошук Figma-стилю замінено пошуком
  шарів Penpot; з головного меню прибрано пункти, яких немає в Penpot; з меню ассетів прибрано Insert a copy / Apply
  to stroke (є «+» на картці й ⌥-клік); у меню порожнього полотна немає Select all.
