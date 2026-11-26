# module.build-next — перевірка захисту ключів API користувачів (2026-11-26, ~16:30)

Богдан: «як на рахунок безпеки. корисутвачі будуть добавляти свої api ключі в акаунт ми маємо забеспечити максимально
захист від витоку даних». Перевірено код на `main` `091eed40` (`~/module.build-next-ship`) і сервер 2.31.101.221
(лише читання).

## Код

- `packages/server/src/claude-keys.ts`: ключі Claude (свій і командний) шифруються AES-256-GCM, ключ шифрування
  виводиться HKDF із `BETTER_AUTH_SECRET` (той самий секрет, що підписує сесії). Формат `v1.<iv>.<тіло+тег>`. Після
  збереження ключ не повертається нікому: API віддає `hint` — останні 4 символи (`/api/me/claude-key`,
  `/api/teams/:id/claude-key` в `api.ts`). Відкриває тільки `anthropic.ts`, щоб викликати Anthropic з сервера.
- `db/schema.ts`: `user_claude_keys`, `team_claude_keys` — `sealed`, `hint`, `set_at`, `set_by`. `team_integrations`:
  GitHub — лише id інсталяції, токени робляться на кожне використання; Vercel — токен `sealed`. `ade_tokens` —
  тільки SHA-256. `auth.ts`: client secret SSO-провайдера теж `seal`/`unseal`.
- Команда: встановлення й видалення ключа пишеться в журнал (`workspace.claude_key_set` / `_removed`); ставити може
  лише owner або admin; користуватись — лише редактори команди; файл, розшарений з іншого простору, командний ключ не
  позичає; організація може вимкнути AI.
- Браузер: `packages/app/src/agent/settings.ts` — ключ у localStorage лишився лише як міграція (`storedKey()`:
  віддається серверу один раз, далі не зберігається); `run.ts` ходить через сервер (`apiKey: "server"`). Власні MCP
  сервери користувача — лише https-адреса й ім'я, вхід робить Claude Code на його комп'ютері (`mcp-oauth.ts`,
  OAuth без секрету клієнта). Токен моста — у sessionStorage.
- Sentry на сервері `sendDefaultPii: false`; в апці `scrub` у `beforeSend`/`beforeBreadcrumb`. CSP застосунку строга
  (`script-src 'self' 'wasm-unsafe-eval' 'sha256-…'`).
- Немає: 2FA/passkeys в `auth.ts`; окремого ключа шифрування від секрету сесій; ротації ключа шифрування; поля
  «востаннє використано» для ключа.

## Сервер

- Postgres лише на `127.0.0.1:5433`; ufw: SSH, 80, 443; `.env` 600 `deploy:deploy`; диск ext4 без шифрування.
- Копії: `module-build-backup.timer` 03:30 UTC → `/var/backups/module.build-next/<дата>/payload/{database.dump,env,
  data}`; плюс копія при кожному деплої. 26 ГБ на тому ж диску, `.age`-архівів 0 (`BACKUP_AGE_RECIPIENT` не
  задано, хоча `backup.sh` його підтримує). Каталоги 700 root. Поза сервером копій немає (ні rclone, ні cron).
  Отже кожна копія містить і базу із зашифрованими ключами, і `.env` із секретом, що їх відкриває.
