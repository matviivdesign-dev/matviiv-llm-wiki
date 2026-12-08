---
type: project
title: "matviiv-video"
created: 2026-09-30
updated: 2026-12-08
status: active
sources:
  - raw/notes/2026-12-08-matviiv-video-base-awake.md
  - raw/notes/2026-12-08-costter-video-own-servers.md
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

## Зараз (2026-10-02)

- **База в Supabase (2026-12-08):** була на паузі, розбуджена; щоденний запит не дає їй заснути (`970c113` на проді).
- **Переїзд на Hetzner (2026-12-08):** [[2026-12-08-own-servers-for-costter-and-video]]. Проба на Mac працює, прод ще на Vercel; гілка `hetzner` (`8fce9f4`, локально).
- **Проведено аудит безпеки й виправлено все, що можна в коді**: 2 критичні діри (захоплення
  чужого відео, прямий запис у базу), ліміт місця, rate limits, бюджет AI, вхід рекордера через
  підтвердження, CSP й інші заголовки. Прод — збірка `fffkp9jxb`. Деталі — [[matviiv-video-security]].
- На проді також новий дизайн v5 (перемикач трьох відео на home, кнопка «Download for Mac»).
- **Matviiv Recorder 0.1.1** (Apple Silicon + Intel, нотаризовано) — на `/download`.
- Адмін-акаунт `matviiv.design+admin@gmail.com` працює (пароль задано через одноразове посилання).
- Перший сторонній користувач зареєструвався 2026-10-01.
- Давніші стани (2026-09-30 → 2026-10-01) — [[matviiv-video-log]].

## Наступний крок (2026-10-02)

За Богданом: перевипуск ключів R2/Workers AI, Resend, капча, AGPL рекордера — [[matviiv-video-open-issues]];
питання — у [[waiting]].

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
- [[matviiv-video-log]] — журнал станів, найновіше зверху (історичні «Статус», 2026-09-30 → 2026-10-01)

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
