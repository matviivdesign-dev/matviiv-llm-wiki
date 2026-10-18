---
type: project
title: "Otie"
created: 2026-10-15
updated: 2026-10-18
status: active
sources:
  - raw/projects/otie/2026-10-15-promo-video-session.md
  - raw/projects/otie/2026-10-15-languages-performance-session.md
  - raw/projects/otie/2026-10-15-competitors-research.md
  - raw/projects/otie/2026-10-16-release-audit-search-session.md
  - raw/projects/otie/2026-10-16-production-audit.md
  - raw/projects/otie/2026-10-16-evening-bughunt-sandbox-appstore.md
  - raw/projects/otie/2026-10-17-hunts-2-3-appstore-prep.md
  - raw/projects/otie/2026-10-18-settings-notifications-session.md
  - raw/projects/otie/2026-10-18-hunts-update-chip-plaque-session.md
tags: [macos, swift, mlx, translation]
---
# Otie

Нативний macOS-застосунок для живого перекладу системного звуку (дзвінки, вебінари, уроки, відео): розпізнавання на
Mac (Whisper / Parakeet / Apple Speech), переклад локальною MLX-моделлю чи Gemini, після дзвінка — мовці, підсумок,
чат по сесії й по всій бібліотеці. Власний код Богдана, © Bogdan Matviiv (пропрієтарний); репо починалось як форк
`umutcetinkaya/live-translator`, що був лише орієнтиром — його коду не лишилось (2026-10-16). Репо —
`~/projects/live-translator`, нотатки по фічах — `macos/DEVNOTES.md`, беклог релізу — `macos/RELEASE-BACKLOG.md`,
Obsidian `Projects/Otie/`. Джерела — `raw/projects/otie/`. Батьківська сторінка — [[me]].

## Зараз (2026-10-18)

- Канал — Mac App Store ([[2026-10-16-otie-app-store-sandbox]]). Код до App Store готовий: пісочниця, згода на хмару,
  маніфест приватності; чернетки політики й опису — у `macos/app-store/` — [[otie-app-store]]. Mac Богдана в
  пісочниці з 2026-10-16.
- 2026-10-18: Налаштування, рядок меню, сповіщення ([[otie-notifications]]); удень — два раунди полювання на баги
  (28 виправлень і ще 6 більших), звук після закриття вікна сесії, тост у куті, чип оновлень на Sparkle (лише збірка з
  сайту; без ключа неактивний), плашка сесії за `Canvas-31`, усі 4 P1 з аудиту 2026-10-18 — [[otie-log]],
  [[otie-release]].
- Код (2026-10-18 18:30): `a0aefc2` запушено о 16:37 у `feat/uk-localization-and-session-ui`; після нього не
  закомічено 24 мої файли. Otie перезапущено о 18:15:43 — без виправлення чату (№3). Наживо не перевірено: плашку в
  попапі, чип, тост у куті, установку оновлення.

## Наступний крок (2026-10-18)

Богдан: ключ Sparkle і як перевірити установку, чи комітити, що з 10 P2 аудиту; App Store (домен, платність,
рейтинг, акаунт) — [[waiting]]. Я: після «так» — коміт лише своїх файлів, перезбірка з виправленням чату, P2 з аудиту.

## Сторінки проекту

- [[otie-log]] — журнал сесій.
- [[otie-release]] — готовність до релізу 1.0: що закрито, що чекає рішень.
- [[otie-app-store]] — Mac App Store: аудит, пісочниця, згода на хмару, що лишилось.
- [[otie-notifications]] — сповіщення: кут вікна або системні, 11 тем, вимикачі.
- [[otie-search]] — індекс сесій, пошук за змістом, чат по бібліотеці.
- [[otie-languages]] — мови розпізнавання й пари перекладу.
- [[otie-performance]] — перемикання вкладок і орб на Core Animation.
- [[otie-promo-video]] — промо-ролик на 30 с.
- Огляди: [[2026-10-15-otie-competitors]] (конкуренти), [[2026-10-16-vecturakit-grdb]] (VecturaKit і GRDB),
  [[2026-10-15-otie-also-recognize]] («Також розпізнавати»).
