# 2026-10-29 — module.build-next: пошта сервера через Resend — «так буде Resend»

Розмова з Claude Code (Fable 5.1), та сама сесія, що й `raw/notes/2026-10-29-module-build-backup-offhost.md`.
Після копій поза сервером Богдан спитав «що далі?»; Claude подав наступне рішення зі списку — пошту для сервера.

## Що запропонував Claude

Сервер шле листи (запрошення, підтвердження адреси — тепер обов'язкове для Claude, сповіщення про коментарі, запити
доступу) через SMTP; без нього листи лягають у папку на сервері. Два рішення: (1) сервіс — пропозиція Resend (уже
підключений у Богдана), альтернативи SMTP свого домену або Postmark; (2) адреса — `no-reply@<домен сервера>`, домен
треба підтвердити в сервісі.

## Що сказав Богдан

> так буде  Resend:

Домен не назвав.

## Що зроблено (`ea58a66` у `~/module.build-next`, локально, не запушено)

Коду SMTP-клієнта не міняли (`packages/server/src/mail.ts` уже вміє 465 TLS і STARTTLS). Додано:
- `packages/server/.env.example`: закоментовані `SMTP_HOST=smtp.resend.com`, `SMTP_PORT=465`, `SMTP_USER=resend`,
  `SMTP_PASSWORD=<Resend API key>`, `SMTP_FROM=module.build <no-reply@your-domain>` (параметри звірено з
  resend.com/docs/send-with-smtp 29.10: хост `smtp.resend.com`, 465/2465 TLS, 25/587/2587 STARTTLS, користувач `resend`,
  пароль — API-ключ).
- README «Mail»: домен і DNS (SPF, DKIM) у Resend, ключ лише з правом надсилання, `.env` лише на сервері, перевірка.
- `scripts/mail-check.ts`: `node --env-file=packages/server/.env scripts/mail-check.ts you@example.com` шле один лист
  через налаштований сервер; без `SMTP_HOST` чи без адреси — usage і код 1 (перевірено).
- `docs/decisions.md` — запис. tsc і eslint чисто.

Лишилось від Богдана: домен відправника. Лишилось після появи сервера: домен у Resend, ключ у `.env`, перший лист
через `mail-check.ts`.
