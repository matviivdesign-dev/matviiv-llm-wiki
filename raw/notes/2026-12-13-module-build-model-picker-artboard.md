# module.build: плашка вибору моделі за артбордом, в ADE і в Design — 2026-12-13

Богдан: «зміни https://claude.ai/artifact/BPZCmHF8wK7rs8csriSPQ4#artboard-007c994d8550 плашку на зміну моделеі всюди».
Артборд — `project/Model-Picker.dc.html` у його артефакті «module.build».

## Що на артборді

Кнопка: літера моделі, назва, чотири стовпчики зусилля і його рівень, знак оплати (∞ — за планом, ключ — API), стрілка.
Над нею панель 360 px: пошук («opus high» — модель одразу з рівнем), вкладки API / Subscription, розділи Favorites,
Recent, рядок All models, «Not connected yet» з провайдерами (Sign in або Add key), повзунок Effort із жовтою смугою,
унизу Set as default і Refresh.

## Що зроблено

Гілка `fix/home-kind-starts`, коміт `65803008` (локально, `~/module.build-next-homekind`).

- **ADE** (`pipeline/.../components/ModelPicker.tsx`, стилі `.mpk-*` у `chat.css`): уся панель з артборда. Subscription —
  моделі Claude Code і Codex; API — моделі підключених провайдерів (`<провайдер>:<модель>`). Не підключені: на вкладці
  API — «Add key» (веде в Settings → Models), на Subscription — лише OpenRouter із «Sign in». Улюблені й нещодавні —
  у localStorage. Set as default — з чим стартує новий промт на Home і в Quick start. Refresh перепитує моделі проксі
  й провайдерів. Рівні зусилля — ті, що приймає агент (Default, Low… Max), а не сім з артборда.
- **Design** (`packages/app/src/agent/ConnectCard.tsx`, чат файлу, Home, чат воркспейсу): та сама кнопка й панель —
  пошук, вкладки, улюблені, нещодавні, усі моделі. Повзунка і нижнього рядка нема: зусилля в Design задає окрема
  кнопка Mode поруч, а вибрана модель і так запам'ятовується.

## Перевірки (2026-12-13)

ADE: typecheck і eslint чисті, тести 122/122; панель намальована в безголовому Chromium зі справжнього компонента
(дані — заглушки) і звірена з артбордом: пошук «sonnet max» вибирає Sonnet 5.5 з Max, зірка, Set as default.
Design: tsc і eslint чисті, vitest 134/134, `design-home.mjs` на стенді — усі перевірки; знімок панелі на Home.
`dashboard-chat.mjs` і `agent-connect.mjs` переписані під нову панель, але не запускались. В Electron і в Mac-апці
не дивились; на тест не викочено.
