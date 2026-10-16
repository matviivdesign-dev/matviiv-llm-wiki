---
type: project
title: "matviiv-video"
created: 2026-09-30
updated: 2026-10-02
status: active
sources:
  - raw/projects/matviiv-video/2026-09-29-build-session.md
  - raw/projects/matviiv-video/2026-09-30-editor-and-redesign-session.md
  - raw/projects/matviiv-video/2026-10-01-auth-timeline-session.md
  - raw/projects/matviiv-video/2026-10-01-design-v5-session.md
  - raw/projects/matviiv-video/2026-10-01-supabase-session.md
  - raw/projects/matviiv-video/2026-10-02-security-session.md
tags: []
---
# matviiv-video

Власний відеохостинг замість підписки Vimeo: Богдан завантажує й записує відео, зберігає
їх у своєму Cloudflare R2 і ділиться посиланнями з різними правами доступу. Виріс у
платформу з транскриптами/самері на AI, коментарями, мультиакаунтами за запрошенням,
адмін-дешбордом і власною десктопною програмою запису екрана **Matviiv Recorder**
(відкритий форк Cap).

Джерела: `raw/projects/matviiv-video/2026-09-29-build-session.md` (сесія 2026-09-29 → 30),
`raw/projects/matviiv-video/2026-09-30-editor-and-redesign-session.md` (редактор за текстом, перший
дизайн v5, 2026-09-30 → 10-01),
`raw/projects/matviiv-video/2026-10-01-design-v5-session.md` (дизайн v5, релізи, GitHub, база),
`raw/projects/matviiv-video/2026-10-01-supabase-session.md` (прод, Supabase, реєстрація, швидкість, Recorder 0.1.1),
`raw/projects/matviiv-video/2026-10-01-auth-timeline-session.md` (вхід/реєстрація за макетом «Matviiv Auth», таймлайн, режими рекордера, адмін-акаунт),
`raw/projects/matviiv-video/2026-10-02-security-session.md` (аудит безпеки й виправлення, Recorder 0.1.1 на /download, адмін-доступ).

## Статус (2026-10-02)

- **Проведено аудит безпеки й виправлено все, що можна в коді**: 2 критичні діри (захоплення
  чужого відео, прямий запис у базу), ліміт місця, rate limits, бюджет AI, вхід рекордера через
  підтвердження, CSP й інші заголовки. Прод — збірка `fffkp9jxb`. Деталі — [[matviiv-video-security]].
- На проді також новий дизайн v5 (перемикач трьох відео на home, кнопка «Download for Mac»).
- **Matviiv Recorder 0.1.1** (Apple Silicon + Intel, нотаризовано) — на `/download`.
- Адмін-акаунт `matviiv.design+admin@gmail.com` працює (пароль задано через одноразове посилання).
- Перший сторонній користувач зареєструвався 2026-10-01.
- За Богданом: перевипуск ключів R2/Workers AI, Resend, капча, AGPL рекордера —
  [[matviiv-video-open-issues]].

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

## Що вміє (коротко)

- Завантаження з браузера будь-якого розміру напряму в R2; запис з програми (Instant /
  Studio). Посилання одразу після Stop.
- Одне автопосилання на відео з режимами: «Only me» / «Anyone with the link» /
  «Password»; свій slug, термін дії, скачування, embed, «Start at».
- Плеєр з перемикачем якості (HLS 2160/1080/720), транскрипт + самері + розділи з
  таймкодами (Cloudflare Workers AI), коментарі й реакції з прив'язкою до моменту.
- Мультиакаунти за запрошенням, окремі бібліотеки, ліміти місця; адмін-дешборд.

Повний перелік — [[matviiv-video-features]].

## Сторінки проєкту

- [[matviiv-video-features]] — усі функції по модулях
- [[matviiv-video-editor]] — редактор за текстом (Studio): вирізи, таймлайн, експорт файлу
- [[matviiv-video-design-v5]] — редизайн робочого простору за макетом Claude Design
- [[matviiv-video-architecture]] — стек, дані в R2, авторизація, API, конвеєри відео й AI
- [[matviiv-recorder]] — десктопна програма: форк Cap, ліцензія, збірка, підпис
- [[matviiv-video-infrastructure]] — Cloudflare, Vercel, домени, змінні, вартість
- [[matviiv-video-decisions]] — ключові рішення з причинами
- [[matviiv-video-security]] — модель доступу, захисти після аудиту, залишкові ризики
- [[matviiv-video-gotchas]] — технічні пастки й як їх обійшли
- [[matviiv-video-open-issues]] — що лишилось і наступні кроки

## Звідки взялося

Мета Богдана — «не платити підписку Vimeo» і мати свої записи у себе. За одну сесію
проєкт розрісся від MVP до SaaS-подібної платформи: більшість функцій — за референсами
Vimeo (завантаження, посилання, якість) і Cap/Loom (бічна панель, реакції, запис
екрана). Частину UI бібліотеки паралельно робила інша сесія Claude (див.
[[matviiv-video-architecture]]).

Суперечність, яку варто бачити: стартова ціль — не платити підписку Vimeo, а наприкінці
платформа тримається на Vercel Pro ($20/міс) і Apple Developer ($99/рік). Обидва були в
Богдана й до проєкту, але повна вартість володіння вже не нуль. Для порівняння, яке
звучало в сесії: 1 ТБ у Vimeo — тариф Advanced ~$65/міс (оцінка Claude, неперевірено),
1 ТБ у R2 — ~$15/міс.
