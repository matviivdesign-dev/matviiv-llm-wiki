# module.build-next — викатка обох прогонів аудиту (2026-11-26, 01:23–01:34)

Контекст: «викочуй все» сказано 2026-11-25 о 22:05; `main` = `091eed40` з 23:57 (перший прогін `c58dea32` + другий,
42 коміти); гейт `mac.yml` run 45708986735 зелений другою спробою о 00:22. Викатка стояла на SSH: 1Password-агент не
підписував ключ «Hetzner» з 22:10. Сесія Claude Code у wiki-репозиторії; деплойний checkout — `~/module.build-next-ship`.

## SSH

- Вартовий (`ssh -fN` з ControlMaster, BatchMode, раз на 5 хв з 23:28) відкрив master-сокет `~/.ssh/mb.sock` з 20-ї
  спроби о 01:23 — 1Password підписав ключ. Сервер: `module-build` active, uptime 3 дні, load 0,08.
- 01:24 відкрито другий master `mb2.sock` про запас: `ship.sh` і `release-mac.sh` у своєму EXIT-trap закривають
  `mb.sock` (`ssh -O exit`), а кожне нове з'єднання — новий підпис 1Password.

## Прод — `sh scripts/ship.sh` (01:24–01:26, exit 0)

- `checks-passed.sh` з повним SHA → «checks passed (45708986735)».
- Збірка `packages/app` локально зі змінними сервера: 18,8 с, source maps завантажено в Sentry; rsync у
  `/opt/module.build-next/releases/091eed40/`; скрипти деплою — у `/usr/local/lib/module-build`.
- На сервері `deploy.sh release 091eed40` (лог `/root/deploy-091eed40.log`), перший запуск нового скрипта: копія
  23:25:09–23:25:21 UTC (01:25 за Києвом) — лише БД: `database.dump` 74 МБ, тека `data` порожня, 0 файлів
  (`BACKUP_DATA=0` спрацював); код через `code_at` — fetch, checkout, `npm ci`, бо lockfile змінився; міграції
  `{"applied":40,"pending":0}`; сервіс перезапущено 23:25:52 UTC (`NRestarts=0`); `ready=200`; live `091eed40`.
- Smoke з Mac: сторінка апки 200, скрипти 20, сайт 200, форма входу намальована, без помилок сторінки — «all checks
  passed». Увесь прод-крок — близько двох хвилин.

## Mac 1.2.49 — `bash scripts/release-mac.sh` (01:26–01:34, exit 0)

- Гейт той самий run; `pipeline/`: `npm ci`, typecheck, тести 226 + 99 зелені, build; `desktop/`: `npm ci`, `npm run
  dist` — electron-builder 26.18.0, Electron 44.9.3, node-pty зібрано, підпис Developer ID (WD38T3837J), «notarization
  successful», dmg + zip + blockmap.
- Посеред публікації master `mb2` обірвався («read from master failed: Broken pipe»); далі ssh/scp ішли без
  мультиплексування («ControlSocket … already exists, disabling multiplexing» ×7), і 1Password підписував кожне
  з'єднання без запиту. Контрольні суми п'яти файлів збіглись; «published Mac 1.2.49 (091eed40 …); 1.2.48 kept in
  prev-1.2.48/».
- Перевірка ззовні: `https://module.build/download/latest-mac.yml` → `version: 1.2.49`; dmg 139 108 436 байт (200),
  zip 134 189 700 байт (200). `https://module.build/downloads/…` (з «s») — 307, не та адреса.

## Після

- Сокети `mb.sock`/`mb2.sock` прибрано, worktree `fix` зі scratchpad знято, `~/module.build-next-ship` чистий на
  `091eed40`.
- Відкат, якщо знадобиться: на сервері `sh /usr/local/lib/module-build/scripts/deploy.sh rollback` (попередній реліз у
  `releases/`), Mac — файли 1.2.48 у `download/prev-1.2.48/`.
- Не перевірено руками: Quit-потік Mac-апки (Cmd+Q з незбереженим файлом і робочим агентом → Stay → Leave) і перші
  години проду після 42 комітів (Sentry).
