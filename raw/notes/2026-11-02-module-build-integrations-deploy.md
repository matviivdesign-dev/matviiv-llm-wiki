# 2026-11-02 — module.build: інтеграції простору злито й задеплоєно

Продовження `raw/notes/2026-11-02-module-build-workspace-integrations.md`. Виправлення до нього: перевірки там датовані
«2026-11-03, ніч» помилково — усе відбувалося в ніч на 2026-11-02 (системний час 02:xx 2026-11-02).

## Що сказав Богдан

- Після реєстрації GitHub App (скрипт упав уже після успіху): «наступний крок» — на мою пропозицію злити й задеплоїти.
- «ssh давай запишемо у 1pasword» → ключі застосунку зберегли в 1Password; «попробуй ще раз. вроді налаштував 1 password».

## Що зроблено (2026-11-02, ~02:20–02:40)

- GitHub App **module.build** зареєстровано: власник `matviivdesign-dev`, https://github.com/apps/module-build,
  сайт https://module.build, права administration/contents write, members/metadata read. Скрипт падав після успіху
  (запит браузера до закритого сервера) — виправлено `a7bf9c8` → після rebase `36db274`; `github-app.env` у `.gitignore`.
- Ключі — у 1Password, акаунт my.1password.com, сейф `module.build`, запис «GitHub App — module.build» (п'ять полів
  розділу `packages/server/.env`); звірено з файлом за значеннями, файл видалено. Поставлено `op` CLI (brew) і
  ввімкнено інтеграцію 1Password з CLI.
- Гілку перенесено на свіжий `main` (там уже `0011_font_library`), наша міграція стала `0012_team_integrations`.
  Після rebase: unit 1038 + 1 skipped, access-PG 76/76, migrations-PG 11/11, typecheck/lint чисто.
- `main` злито (ff) і запушено: `cb23857..523c236`, 18 комітів інших сесій + 2 наші; останнім пішов
  `523c236` іншої сесії (update plaque Mac-апки), закомічений перед самим push.
- Сервер: резервна копія `2026-11-02-003113` (success) → `git pull` → `npm ci` → render-wasm → `build:app` →
  5 рядків `GITHUB_APP_*` у `packages/server/.env` (600, deploy) з 1Password → `migrate apply` (13 застосовано,
  0 очікує) → restart. `/ready` `{"ok":true}`, сайт 200, маршрут підключення без сесії 401.
- Форк: `feat/workspace-integrations` злито (ff) у `module-build` (`906409b4`), не запушено (remote форку нема).

## Що ще не зроблено

- Наживо не підключали: Богдан має натиснути «Підключити GitHub» у налаштуваннях простору і вибрати організацію.
- Mac-апка: ADE у ній старий, без git-доступу через module.build — потрібен новий реліз (бінарник форку + `npm run
  dist` + три файли в `/var/www/module.build-downloads/`). У `~/module.build-next` інша сесія саме править `desktop/`.
- Vercel Integration не створена; без неї деплой через Vercel недоступний.
