# 2026-10-29 — module.build-next: друга копія даних поза сервером — «добре давай роби»

Розмова з Claude Code (Fable 5.1), та сама сесія, що й `raw/notes/2026-10-29-module-build-dev-db-push-ok.md`.
Після закриття пункту про dev-базу Богдан спитав «наступне питання де потрібно прийняти рішення?».

## Що запропонував Claude

Проблема: бойовий сервер — одна машина; копії на ньому самому гинуть разом із ним. Для старого модуля є нічний скрипт
копії й відновлення (на Mac щоночі 03:30, останні 7), у новому — лише перевірка цілісності й тест відновлення, без
скрипта копіювання і без копії поза сервером (ні в старого, ні в нового).

Чотири рішення з пропозиціями: (1) куди — Hetzner Storage Box, якщо сервер на Hetzner, інакше Backblaze B2;
(2) скільки — 30 щоденних копій; (3) ключ — копія шифрується так, що сервер може лише записати її, читає лише Богдан,
ключ у його менеджері паролів; (4) перевірка відновлення — раз після налаштування, потім раз на квартал.

## Що сказав Богдан

> добре давай роби

Хостера не назвав; Claude взяв Hetzner Storage Box (так само радить `deploy/README.md` старого модуля).

## Що зроблено (`acbae0e` у `~/module.build-next`, локально, не запушено)

- `scripts/backup.sh`: `pg_dump` (custom format), копія `packages/server/data` (assets, fonts, flow, mail, templates,
  library, anthropic) і `.env` (`BETTER_AUTH_SECRET` запечатує командні ключі Claude), інвентар SHA-256
  (`scripts/backup-manifest.ts manifest`), локально 30 останніх; з `BACKUP_AGE_RECIPIENT` — запечатана копія
  `<stamp>.tar.age` (age, публічний ключ; приватного на сервері нема); з `BACKUP_REMOTE` — `sftp` на Storage Box,
  там теж 30 останніх, локальну запечатану копію після вивантаження видаляє. Без recipient вивантаження відмовляє.
- `scripts/restore.sh`: drill — перевірка інвентаря, `pg_restore --exit-on-error --single-transaction` у тимчасову базу,
  кожен рядок `assets` має файл потрібного розміру, база видаляється; приймає й `.tar.age` з `-i <ключ>`.
- `scripts/systemd/module-build-backup.{service,timer}` — 03:30.
- `verifyRestoreBundle` перевіряє реальну розкладку (`database.dump`, `env`, `data/`, `data/assets`), а не вигадану
  репетиційну (`ai-usage`, `settings/ai-limits.json`); спека MB-BACKUP-001 переписана, BACKUP-AC7, CI ставить `age`.
- README «Backups»: налаштування Storage Box (age-keygen у Богдана, лише публічний ключ на сервер; ssh-ключ, порт 23;
  `/etc/module.build-next/backup.env`; таймер), drill, ручне відновлення в живу базу. `docs/decisions.md` — запис.
- Перевірки: `test:backup:postgres` 2/2 (перший прогін зловив неузгоджену фікстуру тесту — рядок assets без файла — не
  баг скрипта); architecture/backup.test.ts 14/14; typecheck, eslint, arch:check (37), arch:docs — чисто. Реальний
  прогін на dev-базі: бекап 420 МБ за 14 с, запечатана копія 432 МБ, drill 26 с (5 users, 109 files, 7377 assets);
  тимчасову копію (з `.env`) видалено.
- Не перевірено: вивантаження на справжній Storage Box і віддалене прибирання — сервера ще нема; ціни Hetzner/B2.
