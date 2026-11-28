# 2026-11-02 — module.build: пошта через Resend працює на проді

Що сказав Богдан і що зроблено.

- «і давай налаштуємо resent щоб можна було приймати запрошення» (раніше того ж дня). Далі Богдан сам: додав домен
  module.build у Resend (акаунт matviiv.design, регіон Ireland eu-west-1), DNS через «Auto configure» GoDaddy —
  «module.build successfully connected to Mail!»; «вроді як все працює» (домен Verified 06:54); «зберіг api» —
  ключ у 1Password (особистий акаунт, сейф module.build, запис «Resend API Key»).
- Я перевірив DNS (2026-11-02): `send.module.build` → псевдонім на `send.forge.rmta.net` (MX і SPF Resend),
  `resend._domainkey` — DKIM; `_dmarc`, A-запис і корінь домену не змінились.
- На сервері в `packages/server/.env` додано `SMTP_*` (smtp.resend.com:465, від `module.build <no-reply@module.build>`);
  ключ перенесено з 1Password, не показуючи; попередній `.env` збережено як `.env.before-resend`.
- Тестовий лист `scripts/mail-check.ts` на matviiv.design@gmail.com — надіслано (2026-11-02). Сервер `module-build`
  перезапущено, `/ready` 200.
- Що це дає на проді (8be314b): листи запрошень у команду, підтвердження адреси, коментарі тепер ідуть. Розділ
  «Запрошення» в адмінці (`4434012`) ще не задеплоєно.
