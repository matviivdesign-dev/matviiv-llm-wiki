# OpenPencil (open-pencil/open-pencil) — дослідження, 2026-12-12

Контекст: Богдан дав посилання https://github.com/open-pencil/open-pencil і написав «досліди це». Сам застосунок не
запускався. Читано 2026-12-12: GitHub API (картка репозиторію, README, релізи, контриб'ютори), сторінки
openpencil.dev/development/roadmap, openpencil.dev/cloud/, openpencil.dev/llms.txt (останню частину llms.txt читач
переказав, не процитував).

## Картка репозиторію (GitHub API)

- Опис: «AI-native design editor. Open-source Figma alternative.» Сайт openpencil.dev, вебверсія cloud.openpencil.dev.
- Створено 2026-02-27. Зірок 10 634, форків 1 164, issues 92, pull requests 108 (усього за весь час).
- Комітів у master 4 392. Контриб'ютори: dannote 3 809, sld0Ant 117, snatvb 81, rcoenen 38, далі по 16–28.
- Авторське право: «Danila Poyarkov and OpenPencil contributors». Ліцензія MIT; OpenPencil Cloud — Apache 2.0.
- Мови: TypeScript 34,5 МБ, Rust 3,0 МБ, Vue 3,0 МБ.
- Релізи: v0.17.0 — 2026-11-22, v0.18.0 — 2026-12-06 (перед ним дві бети за тиждень). Останній пуш 2026-12-11.
- Теми репозиторію містять `webgpu`, але у таблиці стека README рендер — лише CanvasKit; про WebGPU на прочитаних
  сторінках нічого.
- Пакети у `packages/`: canvaskit, cli, cloud, collab, comark, core, demos, design-jsx, docs, dom-css, drawio, embed,
  emit, feedback, fig, harness, html-engine, kiwi, mcp, mermaid, oxlint-plugin, pen, scene-graph, sketch, std, taffy,
  test-support, theme, vue.

## Що вміє (README)

- Відкриває `.fig`, `.pen`, `.sketch`; `.fig` читає і пише; копіювання шарів між застосунками.
- AI-чат (Command + J), 100+ інструментів, свій ключ: OpenRouter, Anthropic, OpenAI, Google AI, DeepSeek, Z.ai,
  MiniMax. «No backend, no account.»
- Агенти з власною підпискою у панелі чату (лише десктоп): Claude Code, Codex, Gemini CLI, Pi — через ACP і MCP-сервер
  редактора.
- MCP-сервер `@open-pencil/mcp` (stdio і HTTP на 127.0.0.1:7600), у MCP Registry як `dev.openpencil/mcp`.
- CLI `@open-pencil/cli` без відкритого редактора: `tree`, `find`, `query` (XPath), `export` (PNG, JPG, WEBP, SVG, PDF,
  PPTX, HTML, JSX, Tailwind JSX, Storybook, `.fig`), `convert`, `import` (HTML/CSS або адреса сторінки → шари),
  `lint`, `analyze colors|typography|spacing|clusters`, `variables`, `eval` (Figma Plugin API).
- Компоненти й варіанти; «working controls» — компоненту дають поведінку Reka UI (switch, slider, tabs, text field) і
  він живий поверх полотна.
- Векторизація картинок через Recraft або fal.ai.
- Vue SDK: headless-компоненти для вбудовування редактора в чужий застосунок.
- Спільна робота: кімната P2P через WebRTC без сервера й акаунта; курсори, follow mode, голосові дзвінки.
- Десктоп на Tauri v2, інсталятор ~20 МБ; у браузері — PWA.
- Офіційні збірки шлють один анонімний пінг на день.

## Стек (README)

Рендер — Skia (CanvasKit WASM). Layout — Taffy WASM (flex + grid). UI — Vue 3, Reka UI, Tailwind CSS 4. Формат —
Kiwi binary + Zstd + ZIP. Спільна робота — Trystero (WebRTC P2P) + Yjs. AI — Vercel AI SDK, MCP SDK, Hono.

## Гроші

«OpenPencil is independent and funded by its users», «built full-time without investors» — Ko-fi автора (dannote).
Подяка Anthropic за підтримку через open source program і CodeRabbit за безкоштовне рев'ю.
Cloud: безкоштовний план 300 МБ, платні додають місце, редакторів і AI-кредити; цін на прочитаних сторінках нема
(є посилання на billing.openpencil.dev/pricing, не читано). Хостинг у ЄС або свій сервер (PostgreSQL + S3-сумісне
сховище).

## Roadmap (openpencil.dev/development/roadmap)

- v0.16.0 (жовтень 2026): коментарі, спільні кімнати з голосом.
- v0.17.0 (листопад 2026): Cloud із власним сервером.
- v0.18.0-beta.1 (грудень 2026): Figma Slides (`.deck`), Motion — ключові кадри й таймлайн, файли Sketch, бібліотеки
  у Cloud, Display P3.
- Зараз у фокусі: точність `.fig`, надійність Cloud, швидкість на великих файлах; редактор для Android у роботі.
- Найближче: шаблони й теми, живий показ презентації у кімнаті Cloud, імпорт сайтів, round-trip із Figma, SSO.
- Пізніше: мобільні застосунки, розширення VS Code, прототипування («flows between screens with triggers, state, and
  logic»).

Чого нема (їхня ж таблиця сумісності з Figma): прототипні зв'язки, хотспоти, тригери, оверлеї, smart animate —
«Not modeled»; Code Connect і ready-for-dev — «Not modeled»; гілки у версіях — «branches are not modeled»;
синхронізації з бібліотеками Figma нема; маски, шум, pattern fills, grid auto-layout — частково; відео й GIF у
заливках лише зберігаються при round-trip.
