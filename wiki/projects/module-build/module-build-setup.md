---
type: project
title: "module.build — розгортання й запуск"
created: 2026-10-03
updated: 2026-11-05
status: active
sources:
  - raw/projects/penpot-ai/2026-11-05-flux-serverless-cost-research.md
  - raw/projects/penpot-ai/2026-10-03-build-session.md
  - raw/projects/penpot-ai/2026-10-04-audit-stickies-dashboard-session.md
  - raw/projects/penpot-ai/2026-10-04-load-perf-fonts-wasm-session.md
  - raw/projects/penpot-ai/2026-10-05-webgl-audit-session.md
  - raw/projects/penpot-ai/2026-10-05-webgl-default-own-renderer-session.md
  - raw/projects/penpot-ai/2026-10-09-architecture-fixes-session.md
tags: []
---
# module.build — розгортання й запуск

Частина [[module-build]]. Джерела: `raw/projects/penpot-ai/2026-10-03-build-session.md`,
`raw/projects/penpot-ai/2026-10-04-audit-stickies-dashboard-session.md`,
`raw/projects/penpot-ai/2026-10-04-load-perf-fonts-wasm-session.md`,
`raw/projects/penpot-ai/2026-10-05-webgl-default-own-renderer-session.md`,
`raw/projects/penpot-ai/2026-10-05-webgl-audit-session.md`.

## Що стоїть

- **Penpot 2.18**, офіційний `docker-compose.yaml` у `~/penpot`, проєкт compose `penpot`.
- Docker працює в **Colima**: 4 CPU, 6 ГБ RAM, диск 40 ГБ (було 2 ГБ RAM і 20 ГБ диска).
- Сервіси: frontend, backend, admin-console, mcp, exporter, postgres 15, valkey 8.1, mailcatcher і
  наш `penpot-ai-store` (з 2026-10-04, див. нижче).
- Адреси: Penpot — http://localhost:9001, вхідні листи (mailcatcher) — http://localhost:1080.
  З 2026-10-04 обидва порти прив'язані до `127.0.0.1`: до цього їх було видно з будь-якого
  пристрою в тій самій Wi-Fi, а реєстрація відкрита без підтвердження пошти.
- Логи контейнерів обмежені: 3 файли по 10 МБ на сервіс (`x-logging` у compose).
- Прапорці (`PENPOT_FLAGS`): `disable-email-verification enable-smtp enable-prepl-server
  disable-secure-session-cookies enable-mcp enable-admin-console`; у frontend з 2026-10-04 ще
  `disable-render-wasm-info` (без напису «WebGL rendering» на полотні).
- `PENPOT_SECRET_KEY` замінено на власний. Значення — у `.env` поруч із compose-файлом (права 600, поза git, у
  історії git ніколи не було; compose без нього не стартує). Раніше тут стояло «у compose-файлі» — застаріло (аудит
  2026-10-09, [[module-build-architecture-audit]]).
- Акаунти зберігаються в локальному Postgres — усе тільки на цьому Mac.

## Що додано для AI-чату

- У `docker-compose.yaml` контейнер frontend монтує:
  - `./plugins/ai-chat` → `/var/www/app/plugins/ai-chat` (готова збірка, лише читання);
  - `./nginx/ai-chat-inject.conf` → `/etc/nginx/overrides/server.d/ai-chat-inject.conf`;
  - `./nginx/ai-chat-map.conf` → `/etc/nginx/overrides/http.d/ai-chat-map.conf`.
- `nginx/ai-chat-inject.conf`: `sub_filter` вставляє
  `<script src="/plugins/ai-chat/inject.js" defer>` перед `</head>` лише сторінки застосунку
  (`index.html`, вибір — `map` в `ai-chat-map.conf`; з 2026-10-04, раніше — кожної HTML-сторінки);
  з вечора 2026-10-04 перед ним ще блокуючий `<script src="/plugins/ai-chat/boot.js">` (скелетон);
  `/plugins/ai-chat/` віддається з `Cache-Control: no-cache` і з заголовками безпеки Penpot.
- З 2026-10-04 nginx має окремий `location = /js/render-wasm.js`: віддає наш `wasm-hook.js` (з
  `no-cache`), а файл Penpot — на запит з `&real=1` (`map $arg_real` в `ai-chat-map.conf`). З 2026-10-05
  у `plugins/ai-chat/render-wasm/` лежить наша збірка рендера — [[module-build-renderer]]. З аудиту
  2026-10-05 той самий `location` віддає рідний файл Penpot, якщо нашої обгортки нема (`try_files …
  /js/render-wasm.js =404`); на живому Penpot це запрацює після наступного перезапуску
  frontend-контейнера.
- **`penpot-ai-store`** (з 2026-10-04): маленький Node-сервер без залежностей (`ai-store/server.mjs`,
  образ `node:22-alpine`, том `penpot_ai_store`), nginx віддає його як `/ai-store/`. Тримає те, чого
  Penpot не зберігає: останні відкриті файли кожної людини (Recent у дашборді). Людину впізнає за
  сесією Penpot (cookie → `get-profile`).
- Міст для підписки — launchd-агент `design.matviiv.penpot-ai-bridge`
  (`~/Library/LaunchAgents/design.matviiv.penpot-ai-bridge.plist`), стартує при вході в систему,
  слухає `127.0.0.1:9002`, лог `~/Library/Logs/penpot-ai-bridge.log`. Робоча папка чатів —
  `~/.penpot-ai-chat/`.
- Міст запускається Node із Herd (nvm). Якщо Herd оновить чи перенесе Node — міст перестане
  стартувати, треба виправити шлях у plist.
- Тестовий акаунт для headless-перевірок: `ai-chat-test@example.test`, пароль лише в
  `~/penpot/.test-account`.

## Перейменування на module.build (2026-10-08)

Богдан: «також перейменуй весь додаток на module.build - це нова назва», «Назву всюди зміни»; на питання про обсяг
обрав «Плюс репозиторій і код», логотип — «Лишити знак Penpot».

- Видно людині: переклади Penpot (усі 34 мови) збираються з назвою — «Penpot» → «module.build» у текстах, крім
  посилань, адрес, формату `.penpot` і текстів про сам проєкт Penpot (хто робить, спільнота, розсилка, тарифи,
  довідка); заголовок вкладки «module.build | Full-stack design»; наші панелі; Figma-плагін «Copy to module.build».
  Release notes Penpot лишились Penpot-івськими.
- Код і система: тека `~/module.build` (`~/penpot` — посилання на неї, щоб старі шляхи й worktrees працювали),
  `plugins/module.build-src`, збірка `plugins/module.build` (адреса `/plugins/module.build/`; стара
  `/plugins/ai-chat/` теж відповідає — для вкладок, відкритих до того), `nginx/module.build-*.conf`, сервіс
  `module-build-store`, launchd `design.matviiv.module-build-bridge` (лог `~/Library/Logs/module-build-bridge.log`),
  чати в `~/.module.build` (перенесено з `~/.penpot-ai-chat` разом із транскриптами Claude Code; продовження старої
  розмови після переїзду перевірено), репозиторій `matviivdesign-dev/module.build` (GitHub перенаправляє стару адресу).
- Навмисно зі старою назвою (перейменування втратило б дані або зламало б інші checkout-и): ключі localStorage
  `ai-chat-*`, ключі даних у файлах `aichat/*`, IndexedDB «ai-chat», черга тестів `penpot-ai-tests.queue`, том
  `penpot_ai_store`, проєкт compose «penpot» і його контейнери й томи бази, e-mail тестового акаунта.
- Тести: на стейджингу 64 з 66 файлів пройшли; два провали (`animate-scale`, `minimap-own`) такі самі на старому коді.
  Попутно знайдено й прибрано: панелі тягнули Work Sans з fonts.bunny.net (без інтернету сторінка «вантажилась»
  довго) — тепер шрифт Penpot з диска.

## Після аудиту архітектури (2026-10-09)

Джерело — `raw/projects/penpot-ai/2026-10-09-architecture-fixes-session.md`; повний список — [[module-build-architecture-audit]].
- **Colima**: 6 CPU, **16 ГіБ** (було 4 / 6 ГіБ; 6 ГіБ без swap раз уже коштували живого бекенда — OOM). Мак має
  96 ГБ. Після входу в систему Colima стартує сам (launchd `design.matviiv.colima`).
- **Бекапи**: `scripts/backup.sh` щоночі о 03:00 (launchd `design.matviiv.module-build-backup`) у
  `~/module.build-backups/<дата>/` — база (`pg_dump`), томи assets і ai-store, `.env`, контрольні суми; останні 7.
  Відновлення — `scripts/restore.sh <тека>` (за замовчуванням у тимчасові контейнери, з перевіркою; `--into-live`
  — на живий). Перший — `2026-10-09-1750`, 525 МБ.
- **Версії**: усі образи закріплені тегом і digest (Penpot 2.18.3 з 2026-10-09; до того 2.18.1); `PENPOT_VERSION` більше нема; перевірка —
  `scripts/versions.sh`.
- **Compose**: `docker compose up -d --wait`; health checks; prepl вимкнено; бекенд `-Xmx1g`, ліміт 2 ГБ; сховище
  ai-store з `init`, від користувача `node` (том передано йому один раз: `chown -R 1000:1000`); змінні ключа Claude
  для команди (`ANTHROPIC_API_KEY`, `AI_*`) — порожні, тобто вимкнено.
- **Staging**: `scripts/staging.sh frontend|list|prune`, спільний `scripts/staging.env`; кожна копія з лімітом 400 МБ
  і першою на вбивство при нестачі пам'яті.
- **Сервер для команди**: `deploy/` (Hetzner CX33/CX43, Ubuntu 24.04, Caddy з HTTPS, закрита реєстрація, справжня
  пошта, образи з нашою збіркою; `deploy/README.md`). Сервер і домен не куплені — TBD.

## Команди

- Після перезавантаження Mac: `colima start`, потім у `~/penpot`: `docker compose -p penpot up -d`.
- Збірка чату: у `~/penpot/plugins/ai-chat-src` — `npm install && node build.mjs` (пише в
  `../ai-chat/`).
- Перезапуск моста: `launchctl kickstart -k gui/$(id -u)/design.matviiv.penpot-ai-bridge`.
- Вимкнути автозапуск моста: `launchctl bootout gui/$(id -u)/design.matviiv.penpot-ai-bridge`
  і видалити plist.
- Міст вручну: `node bridge/server.mjs`.
- Після зміни `nginx/*.conf` через git: `docker compose -p penpot restart penpot-frontend` — інакше
  контейнер втрачає конфіг (див. [[module-build-gotchas]]).
- **Копія Penpot з WebGL-рендерером** (гілка `render-wasm`, з 2026-10-04): у worktree
  `~/penpot-render-wasm` — `scripts/frontend-wasm.sh` піднімає контейнер `penpot-frontend-wasm` на
  http://127.0.0.1:9021 (збірка з гілки, той самий backend і база; вхід окремий від 9001). Файл
  відкривати з `&wasm=true` в адресі. З 2026-10-05 це лише місце для перевірки збірки перед викладкою:
  `scripts/frontend-wasm.sh` піднімає, `scripts/frontend-wasm.sh stop` зупиняє; міст для нього —
  `AI_CHAT_BRIDGE_PORT=9022 AI_CHAT_ORIGINS=http://127.0.0.1:9021 node bridge/server.mjs`. Після тестів
  2026-10-05 обидва зупинено.
- **Збірка рендера**: у `~/penpot/plugins/ai-chat-src` — `render-wasm/build.sh` (перший раз ставить
  Rust, Emscripten і код Penpot у `~/.cache/penpot-render-wasm`, ~3 ГБ; далі ~1 хв), потім
  `node build.mjs`.

## MCP Penpot для Claude Code (альтернатива чату)

У Penpot є свій MCP-сервер (контейнер `mcp`, режим для кількох людей увімкнений). Підключення:
аватар → Your account → Integrations → MCP Server → Generate MCP key → `claude mcp add --transport
http --scope user penpot "<посилання>"`, потім у файлі ☰ → MCP Server → Connect. Поки Penpot на
localhost, підключитися може лише Claude на цьому Mac. Чи Богдан це підключив — TBD.

## Вартість утримання платформи (2026-10-07, ніч; оцінка Claude)

Запит Богдана: «Рлзрахуй вартість утримання всіх платформи скільки буде коштувати сервер». Ціни — з
офіційних сторінок на 2026-10-07 (Hetzner після підвищення 15.06.2026, Anthropic, Black Forest Labs, RunPod).
Споживання виміряно на живому Penpot: у простої ~2 ГБ пам'яті (бекенд 1,1 ГБ, PostgreSQL 0,27, експорт 0,26,
решта < 0,15 кожен); дані одного користувача з тестами — БД 0,75 ГБ, файли 0,16 ГБ.

- **Сервер (Penpot + плагін + ai-store + MCP)** — Hetzner CX: до ~5 людей CX33 (4 vCPU, 8 ГБ, 80 ГБ) €8,49;
  ~10–25 людей CX43 (8 vCPU, 16 ГБ, 160 ГБ) €15,99; ~50 людей CX53 (16 vCPU, 32 ГБ) €29,49 або виділені ядра
  CCX33 (8 vCPU, 32 ГБ) €138,49. Плюс автобекапи +20 %, IPv4 €0,50, пошта (безкоштовні тарифи вистачає), домен.
  Разом ≈ €11 / €20 / €35–170 на місяць. Hetzner CPX / CCX подорожчали в 2–2,7 раза, CX лишились дешевими.
- **Claude (найбільша частина)** — оцінка одного запиту в чаті (~8 кроків агента; ~240 тис. токенів із кешу,
  ~32 тис. нових, ~16 тис. виходу; системний промпт ~16 тис. токенів кешується): Opus 5.5 ≈ $0,6, Sonnet 5.5 ≈
  $0,3, Haiku 4.5 ≈ $0,15; режим Max (критик) ≈ ×2. На дизайнера при ~15 запитах на робочий день (~300 на
  місяць): Opus ≈ $180, Sonnet ≈ $90, Haiku ≈ $45. Легке використання (5 на день) — третина, важке (40) — ×2,7.
  Неперевірено: реальні токени запиту не вимірювались (міряти з `usage` відповідей API).
- **Генерація картинок (Nodes)** — FLUX.2 Klein 4B через API BFL $0,014 за картинку (~$3 на дизайнера при 200 на
  місяць); свій GPU Hetzner GEX44 (RTX 4000 SFF Ada 20 ГБ) €184 + €79 за встановлення окупається від ~13 тис.
  картинок на місяць; RunPod serverless RTX 4090 ≈ $0,009 за 30 с.
  **Оновлено 05.11:** GEX44 у переліку Hetzner більше немає, найдешчий GPU — GEX45 (24 ГБ) €214 + €209; RunPod
  RTX 4090 тепер ≈ $0,011 за 30 с. Порівняння з оплатою лише за роботу — [[2026-11-05-module-build-flux-cost]].
- **Разом при середньому використанні**: 1 дизайнер ≈ $105–195 на місяць (Sonnet / Opus), 10 ≈ $950–1 850,
  50 ≈ $4,7–9,2 тис.; сервер у цьому — 1–10 %. Якщо кожен дизайнер працює зі своїм API-ключем чи своєю
  підпискою Claude, платформа коштує лише сервер (підписка через продукт — сіра зона, [[module-build-selling]]).
- Час: налаштування ~пів дня, далі 1–2 год на місяць; кожне оновлення Penpot — перезбирання наших патчів.

## Сервер для команди ~10 дизайнерів (оцінка Claude, неперевірено; застаріло — ціни Hetzner змінились, див. вище)

- Потрібно: 4 ядра, 8 ГБ, 80–160 ГБ диска.
- Hetzner ~€15–20/міс; DigitalOcean / Vultr ~$45–50; AWS / Google Cloud ~$60–80.
- Плюс бекапи (~20% ціни сервера), домен/піддомен, сервіс пошти.
- Налаштування ~пів дня (HTTPS, пошта, бекапи), далі 1–2 год на місяць.
- На сервері режим «підписка Claude Code» працюватиме тільки там, де в дизайнера запущений свій
  міст і залогінений `claude`; інакше — власний API-ключ.
