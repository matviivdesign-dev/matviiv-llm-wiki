---
type: journal
title: "matviiv-video — журнал"
created: 2026-11-22
updated: 2026-11-22
sources:
  - raw/projects/matviiv-video/2026-09-29-build-session.md
  - raw/projects/matviiv-video/2026-09-30-editor-and-redesign-session.md
  - raw/projects/matviiv-video/2026-10-01-design-v5-session.md
  - raw/projects/matviiv-video/2026-10-01-supabase-session.md
  - raw/projects/matviiv-video/2026-10-01-auth-timeline-session.md
tags: []
---
# matviiv-video — журнал

Частина [[matviiv-video]]. Журнал станів по сесіях, найновіше зверху. 2026-11-22 сюди перенесено з хаба як є
історичні розділи «Статус» (2026-09-30 → 2026-10-01); хаб тримає лише поточний стан і наступний крок.

## Статус (2026-10-01, ніч; історія)

- **Дизайн v5 і Supabase на проді** (https://matviiv-video.vercel.app, гілка `main`).
- **Відкрита реєстрація** (`/signup`), **акаунти ізольовані**: ніхто не бачить чужих відео —
  і в застосунку, і на рівні бази (RLS). Запрошення прибрано. Деталі —
  [[matviiv-video-architecture]], рішення — [[matviiv-video-decisions]].
- Метадані переїхали з JSON у R2 до **Supabase** (проєкт `matviiv-video`, Франкфурт); файли
  відео — як і раніше в R2. Дані перенесено.
- Підтвердження email **вимкнено тимчасово** — немає SMTP (Resend відкладено).
- Функції Vercel перенесено в **fra1** + кеші: сторінки адмінки 250–320 мс замість 0,5–1 с.
- **Вхід і реєстрація** — картка за макетом Claude Design «Matviiv Auth» (на проді).
- **Адмін — окремий акаунт** `matviiv.design+admin@gmail.com`; основний акаунт Богдана —
  звичайний учасник (2026-10-01). Вхід в адмін-акаунт ще не перевірено.
- **Ліцензія AGPL рекордера не виконана**: DMG роздається, коду зміненої версії ніде нема
  (див. [[matviiv-recorder]]).
- **Matviiv Recorder 0.1.1** — лише режим Instant, без апселів Cap; форк закомічено локально.
  Див. [[matviiv-recorder]].
- Відкрите — [[matviiv-video-open-issues]].

## Статус (2026-10-01, вечір; історія)

- **Інтерфейс переведено на дизайн v5** (Claude Design «Matviiv Video v5»): робочий
  простір, сторінка відео й публічна сторінка, аналітика, сповіщення, завантаження з
  панелями, вікно share, меню акаунта. Деталі — [[matviiv-video-features]].
- **Код на GitHub**: приватний `matviivdesign-dev/matviiv-video`, гілка за замовчуванням
  `design-v5` (останній коміт `8f1cbf9`). Репо підключено до Vercel, але продакшн-гілка
  там `main` зі стартовим шаблоном — небезпечно, див. [[matviiv-video-open-issues]].
- **Matviiv Recorder 0.1.0** — нотаризований, квиток вшито; з'явилась Intel-збірка.
  Обидві на `/download`. Див. [[matviiv-recorder]].
- **Наступний великий крок — база даних** для команд і доступу до окремих відео:
  Supabase (особистий акаунт Богдана, окремий проєкт), Supabase Auth. Проєкт ще не
  створено. Див. [[matviiv-video-decisions]].

## Статус на 2026-09-30 (історія)

- **Платформа працює на проді**: https://matviiv-video.vercel.app (Vercel Pro, команда
  `matviivdesign`). Власний домен `video.matviiv.design` підключено у Vercel, але DNS ще
  вказує на старий хостинг — див. [[matviiv-video-open-issues]].
- **Matviiv Recorder 0.1.0** зібраний, підписаний Developer ID, лежить на `/download`;
  нотаризація Apple на момент запису — «In Progress» кілька годин.
- Інтерфейс англійською, самері пишуться українською.
- Код у `~/projects/matviiv-video` **ніде не закомічений** (за всю сесію жодного коміту).
- Фактичні витрати поки ≈ $0 понад Vercel Pro ($20/міс, був і раніше) і Apple Developer
  ($99/рік, був і раніше). Деталі — [[matviiv-video-infrastructure]].
