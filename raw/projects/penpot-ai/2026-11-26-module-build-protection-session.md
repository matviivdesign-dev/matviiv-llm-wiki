# module.build-next — захист ключів і копій, потім вісім покращень (2026-11-26, вечір)

Сесія Claude Code у wiki після огляду [[2026-11-26-module-build-api-keys-security]]. Богдан: «спочатку робимо захист
і тоді 8 наступний пунктів». Нижче — що зроблено, з часами (Київ), комітами й цифрами. Звіти двох агентів — окремо:
`2026-11-26-module-build-protect-keys-agent-report.md`, `2026-11-26-module-build-perf-gate-agent-report.md`.

## 1. Що виявилось на сервері (виправлення огляду 2026-11-26)

- Огляд вранці казав: «копій поза сервером немає, 26 ГБ незашифровано». Половина неправда. Hetzner Storage Box
  працює з 2026-11-22 (інша сесія; у пам'яті «Offsite backups LIVE 2026-11-22», перший архів 885 МБ, розшифрування
  перевірено його ключем). `/etc/module.build-next/backup.env`: `BACKUP_AGE_RECIPIENT=age18qkxy3n…` (не мій ключ),
  `BACKUP_REMOTE=storagebox`; alias у `/root/.ssh/config`, порт 23, `sftp storagebox` відповідає. На боксі 18
  запечатаних копій `module.build-next/2026-11-22-060409.tar.age` … `2026-11-26-033009.tar.age` (остання
  1 070 454 104 байт), тримається 30. Помилка огляду: коментар у `backup.env` («чекає на Storage Box») застарів, а
  локальних `.age` нуль, бо `backup.sh` стирає локальний архів після вивантаження.
- Справжня проблема була інша: скрипт за задумом лишав відкритий бандл поруч із запечатаним і чистив лише понад 30.
  На диску лежало 30 відкритих бандлів (2026-11-22 01:08 … 2026-11-26 03:30, по ~1 ГБ: `database.dump` 74 МБ +
  `data` 950 МБ + `env`) і відкрита копія перед релізом `deploys/2026-11-25-232509` (база + `.env`). Диск: 63 з 75 ГБ,
  9,7 ГБ вільно.
- Мій ключ age, згенерований у цій сесії до того, як я це побачив (`~/.config/module-build/backup-age.key`,
  `age1032hxk6…`), не потрібен: отримувач на сервері — його ключ 2026-11-22 (1Password, Secure Note «module.build
  backups age key»). Файл видалено.

## 2. Захист — код (гілка `fix/protection`, усе в `main` `1728913e`, 21:35)

- `f0cefbbb` fix(backup): після запечатування відкритий бандл видаляється; локальні `.tar.age` чистяться за
  `BACKUP_KEEP`, як бандли; останній рядок лога називає те, що справді лишилось. `deploy.sh`: копія перед релізом
  запечатується тим самим отримувачем з `backup.env` (відновити її тепер можна лише ключем age; nightly-копії й так
  потребували його). README «Backups» — формулювання.
- `84d567c4` docs(readme): абзац «той самий сайт на новому сервері з копії» у «Deploy»: що береться з бандла (`.env`,
  `data`, дамп), що робиться заново (`app.env` з VITE-ключами й `SENTRY_AUTH_TOKEN`, ключ до бокса, `backup.env`,
  копії скриптів у `/usr/local/lib/module-build`, файли Mac-апки, тест-стенд, fail2ban/chrony/unattended-upgrades),
  які A-записи переносити (`module.build`, `app`, `admin`, `test`, `www`); Ubuntu 24.04 → 26.04 (сервер уже 26.04.1).
- Агент (worktree `fix/protect-keys`, п'ять комітів, у `main` як `e5210447`, `12cbccdf`, `bdc515d2`, `c064d135`,
  `1728913e`):
  - `KEY_SEAL_SECRET` — окремий секрет для запечатування (ключі Claude, токен Vercel, налаштування SSO). Рядки
    `v2.` під HKDF(secret, salt `module.build`, info `sealed secrets v2`); старі `v1.` відкриваються `BETTER_AUTH_SECRET`
    як раніше; `KEY_SEAL_SECRET_PREVIOUS` відкриває `v2.` під час ротації. У production секрет має бути ≥ 32 знаків і
    не дорівнювати auth-секрету, інакше сервер не стартує. Без змінної — поведінка стара.
  - `scripts/reseal.ts` — перезапечатує всі рядки чотирьох таблиць під поточний секрет; `node
    --env-file=packages/server/.env scripts/reseal.ts`; рядок, що не відкривається, рахує й лишає (exit 1); повторний
    запуск нічого не міняє. Тест `RESEAL-PG1` на Postgres.
  - «Востаннє використано»: `last_used_at` у `user_claude_keys` і `team_claude_keys` (міграція `0040_last_used_at`,
    два nullable стовпці), пишеться раз на 5 хв на ключ після успішного запиту до Anthropic; API віддає `usedAt`;
    у полі ключа один рядок класу `state-note`: «Last used 12 Nov» / «Never used yet» (uk: «Востаннє використано …» /
    «Ще не використовувався»).
  - Листи при під'єднанні й видаленні ключа: власний — людині; командний — owner і admin воркспейса (хто зробив і
    останні чотири знаки, ніколи сам ключ); `kind: "claude_key"`, як `password_changed`; збій пошти не ламає запит.
  - Перевірки агента: typecheck, lint, `arch:check` (497 модулів), сервер 225 тестів, міграції 13, `CLAUDE-AC1`,
    застосунок 374; нові тести `CLAUDE-SEAL3`, `CONFIG-SEAL1`, `RESEAL-PG1`, `CLAUDE-KEY-UI1`. `architecture/features/
    claude-keys.ts` досі каже «BETTER_AUTH_SECRET, без ротації» — трек Codex, запис у `docs/decisions.md`.
- На злитому дереві я: typecheck 0 помилок, lint чистий, `arch:check` OK, перф-тест проходить.
- Відкладено (у [[waiting]]): лист про вхід з нового пристрою; 2FA/passkeys (його дизайн і час); зовнішній KMS/Vault
  (окремий акаунт).

## 3. Захист — сервер (до викатки)

- 21:23–21:24 — тренувальне відновлення на сервері: `restore.sh /var/backups/module.build-next/2026-11-26-033009`
  (з `/opt/module.build-next/scripts`, бо `/usr/local/lib/module-build` не має `restore.sh`): «inventory ok», база
  піднялась у `mb_restore_1795721040`, «restore drill ok: 8 users, 88 files, 88 documents, 1003 assets», тимчасову базу
  знищено (лишилось 0). Лог `/root/restore-drill-2026-11-26.log`.
- Після цього видалено 30 відкритих бандлів і відкриту копію релізу: диск 63 → 37 ГБ зайнято, вільно 36 ГБ.
  Запечатані копії на боксі лишились (18); розшифрування його ключем я перевірити не можу — ключ лише в його 1Password.
- `KEY_SEAL_SECRET` згенеровано на сервері (`openssl rand -base64 48`, 64 знаки, відмінний від auth-секрету) і
  дописано в `/opt/module.build-next/packages/server/.env` як `deploy` (права 600). Не друкувався й не копіювався.
  Копію в 1Password має покласти Богдан сам.
- Прибрано три `._*`-файли (AppleDouble) у `/usr/local/lib/module-build/scripts`.

## 4. Вісім пунктів — що зроблено, що ні

1. Копії й репетиція відновлення — пункт 1–3 вище. Залишок: репетиція з його ключем age (`restore.sh
   <stamp>.tar.age -i ключ` на його Mac із тимчасовим Postgres) — лише він.
2. Інструкція «новий сервер з нуля» — абзац у README (`84d567c4`). Зібрані факти: Ubuntu 26.04.1, node 22.23.3,
   Docker 29.9.2, Caddy 2.11.7, Postgres 17.6 (база 203 МБ), `data` 950 МБ; юніти `module-build` (deploy,
   `/opt/module.build-next/packages/server`), `module-build-test` (mbtest), `module-build-backup.timer` 03:30 UTC;
   Caddyfile — сайти `app.module.build`, `module.build` (редиректи), `admin.module.build`, `www`, `test.module.build`;
   `/etc/module.build-next/{app,backup,postgres}.env` (640 root:deploy); ufw — OpenSSH, 80, 443.
3. Перф-пін у гейті — агент: `packages/model/src/perf-pin.test.ts` (`PERF-PIN1`): 10 000 шарів створити, прочитати
   як текст, продублювати; медіани на цьому Mac 251 / 66 / 356 мс; межі 3 000 / 500 / 12 000 мс (500 замість
   4 × 66 — гейт ділить Mac з іншою роботою; регресія, яку він ловить, була 3 364 мс). Доведено, що падає на
   повільному коді (15 483 мс дубль, 9 919 мс текст). Підхоплюється глобом `vitest run`, нічого в CI не додано;
   +0,7 с на `npm test`. У `main` як `434ac170`.
4. Чесний гейт — `fullstack.test.ts` уже перехоплює `127.0.0.1:9003/health` і не чіпає живий міст; скрипти з
   `BRIDGE_URL=…:9003` — ручні за задумом. Причину падіння `SHUTDOWN-AC10` під навантаженням не шукав: треба
   експеримент на тихому й навантаженому Mac — відкрите.
5. Три пропущені знахідки: (а) межа 64 МБ на чат — поміряно на проді: 48 чатів, найбільший 9 077 кБ, p99 7 723 кБ,
   медіана 185 кБ, разом 52 МБ; п'ять найбільших — усі `claude-code` (9,3 / 6,3 / 6,2 / 4,9 / 3,1 МБ). Межу лишаю:
   2026-11-03 чати доходили до 64 МБ до зменшення скриншотів до 640 px WebP, зараз запас 7×. (б) Пісочниця Blender —
   треба реальні рендери на його Mac, щоб знайти кеш Cycles — [[waiting]]. (в) Одне JSON-значення на об'єкт у
   чотирьох сторах — зміна формату документа, не для швидкого проходу — [[waiting]].
6. Локальні гілки — 32 не в `origin/main`. Чекають його «так» (за пам'яттю й wiki): `feat/stack-name` `d5c8cc44`,
   `feat/ade-per-account` `e1b26991`, `feat/ade-workspace-switch` `de403ecf`, `feat/site-menu` `7a73b745`,
   `feat/polygon-star` `dba0285f`, `feat/remove-team-logo` `252b67b9`, `feat/spec-files` `c14ec411`,
   `fix/ade-run-chat` `95e66d13`, `feat/account-menu` `e6ff7b60`, `feat/admin-overview-more` `e7c9b9af`;
   `feat/file-branches` `c17792ff` — локальна навмисно; `feat/board-figjam` `809368d1` і `feat/desktop-app-plaque`
   `7535f95d` — сьогоднішня робота інших сесій. Решта — старі експерименти (`experiment/ui-11px`, `feat/landing-*`,
   `feat/site-on-canvas`, `test/all-*`…). Нічого не викочував.
7. Продуктові баги з [[waiting]] — усі чотири потребують його: New file на дашборді (не відтворюється, треба де і що
   видно), мигання лендингу (запис до мене не дійшов), повільна зміна розміру фрейма з ефектами (його «Братися?»),
   мініатюри з фоном теми (рішення про прозорий фон).
8. Моніторинг — Sentry uptime-монітор «app.module.build /ready» (id 2761341, org `home-z9u`, проєкт
   `module-build-server`, раз на 60 с, таймаут 10 с, три провали → down, один успіх → up, environment production).
   Сповіщення іде правилом «Send a notification for high priority issues» (2026-11-04). Монітор:
   https://home-z9u.sentry.io/monitors/2761341/

## 5. Викатка

- 21:35 — `main` = `1728913e` (origin/main був `091eed40`), гейт `mac.yml` run 45884807545. `ship.sh` з
  `~/module.build-next-ship` вийшов о 21:41: job `check` червоний на `BACKUP-AC7` — тест чекав відкритий бандл поруч
  із запечатаним і що старий бандл зникне; я `test:backup:postgres` не запускав. Виправлення `9e99a02e`: `backup.sh`
  рахує відкриті й запечатані копії разом під `BACKUP_KEEP`; тест розпечатує архів ключем і перевіряє бандл усередині.
  Локально `test:backup:postgres` 2/2 (перший прогін — `BACKUP-AC4/AC6` упав на «the database system is starting up»
  одноразового контейнера харнесу, повтор зелений).
- 21:47 — `main` = `9e99a02e`, run 45886228591: `check` зелений (6 хв), `browser` червоний о 22:02 — `SHUTDOWN-AC10`
  (timeout) і `SHUTDOWN-AC14`: `ECONNREFUSED 127.0.0.1:6037x`, «socket hang up», 15-секундне `toContainText`; 15 з 17
  пройшли. Mac у той час: load 45 → 91 (12 ядер; рендерер браузера Dia 245 %, віртуальна машина 158 %, `mds_stores`
  110 % — не мої процеси, ранер CI простоював). Учора ввечері те саме при load 47, зелений на тихому Mac — другий збіг.
- Відповідь на це — `64bdb85f` ci: `scripts/wait-quiet-mac.sh` чекає до 20 хв, доки 1-хвилинне навантаження впаде
  нижче кількості ядер, і йде далі, сказавши про це; обидва job гейту викликають його перед тестами, таймаут job 50 хв.
  Запушено о 22:05 разом із черговим `ship.sh` у фоні.
- 22:05 — `main` = `64bdb85f`, run 45888457479: крок очікування спрацював (load 24 → 30 → 11 за 3 хв, «quiet enough»),
  1 494 тести зелені, але `check` червоний о 22:24 на архітектурному `RELEASE-AC1`: `timeout-minutes` job має бути
  ≤ 30, а я поставив 50. Виправлення `0e7abf47` (22:26): таймаути назад 30, очікування тихого Mac не довше 10 хв.
- 22:26 — `main` = `0e7abf47`, четверта спроба гейту; `ship.sh` у фоні — результат нижче.
- 22:29 — `ship.sh` (четверта спроба) впав не на гейті, а на GitHub API: `gh run watch` отримав 502 посеред прогону
  і вийшов з помилкою, хоча гейт 45891015494 ішов далі. Перезапустив `ship.sh`; він дочекався зеленого гейту.
- 22:49 — `ship.sh` exit 0: «checks passed (45891015494)», збірка, копія перед релізом запечатана —
  `deploys/2026-11-26-204856.tar.age` (75 МБ, лише БД і `.env`), міграції `{"applied":41,"pending":0}`, `ready=200`,
  `smoke-prod.mjs` «all checks passed», live `0e7abf47`. Лог сервера після рестарту без помилок.
- 22:50 — `81287b77` fix(ship): `checks-passed.sh` після падіння `gh run watch` дивиться вердикт самого прогону
  (`gh run view --json status,conclusion`) і чекає далі, якщо той ще іде. Запушено в `main` (run 45893982059; лише
  скрипт, викатка не потрібна).
- 22:50 — на сервері `reseal.ts`: `user_claude_keys 0 of 0`, `team_claude_keys 0 of 0`, `team_integrations 2 resealed
  of 2`, `sso_provider 0 resealed of 1`, exit 0. Єдиний рядок SSO — звичайний JSON з часів до запечатування (ключі
  `clientId`, `clientSecret`, endpoints…): скрипт його свідомо пропускав («plain JSON, nothing to open»), тож секрет
  клієнта SSO лежить у базі відкритим — і в кожній копії. Виправлення нижче.
- 22:51 — md5 `backup.sh` і `deploy.sh` у `/usr/local/lib/module-build/scripts` збігаються з репозиторієм; `._*`
  файлів немає. Ручний запуск `module-build-backup`: дамп → запечатана копія 1022 МБ → вивантажено на бокс
  (`2026-11-26-205006.tar.age`, 1 071 314 472 байт) → «backup ok, uploaded». На диску лишилась тільки
  `deploys/2026-11-26-204856.tar.age`, відкритих бандлів немає; диск 37 ГБ зайнято з 75. (sftp друкує
  `remote mkdir "/home/module.build-next": Failure` — `-mkdir` на наявну папку, не помилка.)
- 22:57 — монітор Sentry 2761341 перевіряв `https://app.module.build/ready` і бачив 200, але це HTML оболонки
  застосунку: Caddy за рішенням 22.11 («/health and /ready stay reachable only from the server itself») не проксує
  `/ready` на Node, а віддає `index.html`. Такий монітор помітив би лише падіння Caddy чи сервера цілком, не Node.
  Перевів на `https://app.module.build/api/auth/get-session` — 200 JSON від Node без входу (підійшов би й
  `/.well-known/oauth-authorization-server`); назва монітора — «app.module.build API». Чи відкрити `/ready` назовні
  для монітора замість цього — питання до нього у waiting.
- 23:01 — `36660c7d` fix(reseal): `reseal.ts` запечатує й рядки SSO зі звичайним JSON (`auth.ts` читає обидві форми);
  тест `RESEAL-PG1` чекає «sso_provider: 2 resealed of 2» і `v2.` на колишньому plain-рядку, локально зелений
  (`persistence-postgres.ts migrations test/reseal`). Запушено в `main`; гейт `81287b77` (run 45893982059) цим пушем
  скасовано, новий run 45895167158.
- 23:34 — гейт зелений з першої спроби (Mac тихий), `ship.sh` exit 0: запечатана копія перед релізом
  `deploys/2026-11-26-213415.tar.age` (75 МБ), міграції `{"applied":41,"pending":0}`, `ready=200`, smoke «all checks
  passed», live `36660c7d`. Повторний `reseal.ts`: `team_integrations 0 resealed of 2` (уже під новим секретом),
  `sso_provider 1 resealed of 1`, exit 0; рядок SSO у базі починається з `v2.` (900 знаків). На диску дві запечатані
  копії перед релізами, відкритих бандлів немає, 37 з 75 ГБ зайнято. Монітор Sentry на новій адресі — 200 з трьох
  регіонів.
