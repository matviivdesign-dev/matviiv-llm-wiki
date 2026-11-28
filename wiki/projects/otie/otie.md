---
type: project
title: "Otie"
created: 2026-10-15
updated: 2026-10-23
status: active
sources:
  - raw/notes/2026-10-18-otie-app-store-readiness.md
  - raw/projects/otie/2026-10-15-promo-video-session.md
  - raw/projects/otie/2026-10-15-languages-performance-session.md
  - raw/projects/otie/2026-10-15-competitors-research.md
  - raw/projects/otie/2026-10-16-release-audit-search-session.md
  - raw/projects/otie/2026-10-16-production-audit.md
  - raw/projects/otie/2026-10-16-evening-bughunt-sandbox-appstore.md
  - raw/projects/otie/2026-10-17-hunts-2-3-appstore-prep.md
  - raw/projects/otie/2026-10-18-settings-notifications-session.md
  - raw/projects/otie/2026-10-18-hunts-update-chip-plaque-session.md
  - raw/projects/otie/2026-10-19-old-copy-jump-to-live-crash.md
  - raw/projects/otie/2026-10-18-evening-chat-switch-hunt-round3.md
tags: [macos, swift, mlx, translation]
---
# Otie

Нативний macOS-застосунок для живого перекладу системного звуку (дзвінки, вебінари, уроки, відео): розпізнавання на
Mac (Whisper / Parakeet / Apple Speech), переклад локальною MLX-моделлю чи Gemini, після дзвінка — мовці, підсумок,
чат по сесії й по всій бібліотеці. Власний код Богдана, © Bogdan Matviiv (пропрієтарний); репо починалось як форк
`umutcetinkaya/live-translator`, що був лише орієнтиром — його коду не лишилось (2026-10-16). Репо —
`~/projects/live-translator`, нотатки по фічах — `macos/DEVNOTES.md`, беклог релізу — `macos/RELEASE-BACKLOG.md`,
Obsidian `Projects/Otie/`. Джерела — `raw/projects/otie/`. Батьківська сторінка — [[me]].

## Зараз (2026-10-23)

- Канал — Mac App Store ([[2026-10-16-otie-app-store-sandbox]]). Код до App Store готовий: пісочниця, згода на хмару,
  маніфест приватності; чернетки політики й опису — у `macos/app-store/` — [[otie-app-store]]. Mac Богдана в
  пісочниці з 2026-10-16.
- 2026-10-18: Налаштування, рядок меню, сповіщення ([[otie-notifications]]); удень — два раунди полювання на баги
  (28 виправлень і ще 6 більших), звук після закриття вікна сесії, тост у куті, чип оновлень на Sparkle (лише збірка з
  сайту; без ключа неактивний), плашка сесії за `Canvas-31`, усі 4 P1 з аудиту 2026-10-18 — [[otie-log]],
  [[otie-release]].
- 2026-10-18, вечір: третій раунд полювання — 26 виправлень, з них 5 P2 аудиту (№4, 5, 8, 9, 10) і дві регресії від
  правок того ж дня; чат при перемиканні з Mac на хмару несе в хмару попередню локальну розмову —
  [[2026-10-18-otie-chat-local-to-cloud]] (останній огляд).
- 2026-10-19: Otie впав на 64-й хвилині справжньої зустрічі — переповнення стека від живого рядка з усієї сесії;
  виправлено з тестами, разом із напівпрозорою кнопкою «До живого». Після перезавантаження стартувала стара копія з
  `/Applications` (2026-10-03) — [[otie-log]].
- Код (2026-10-23): останній коміт `a0aefc2` (запушено 2026-10-18 о 16:37 у `feat/uk-localization-and-session-ui`);
  не закомічено мої файли 2026-10-18 і виправлення 2026-10-19. Otie не запущений; збірка `dist/` (2026-10-19 10:06)
  має виправлення 2026-10-18, без виправлення падіння й «До живого». Наживо не перевірено: плашку в попапі, чип, тост
  у куті, установку оновлення, відновлення перерваної зустрічі.

## Наступний крок (2026-10-23)

Богдан: перезбірка з виправленням падіння й запуск (Otie має запропонувати відновити перервану зустріч), коміт,
заміна старої копії в `/Applications`; історія чату при перемиканні на хмару; ключ Sparkle і перевірка установки; що з
рештою P2 аудиту (№6, 7 і ще чотири) та знахідками, що потребують рішень; App Store (домен, платність, рейтинг,
акаунт) — [[waiting]]. Я: після «так» — коміт лише своїх файлів і перезбірка з гейтом запису.

## Сторінки проекту

- [[otie-log]] — журнал сесій.
- [[otie-release]] — готовність до релізу 1.0: що закрито, що чекає рішень.
- [[otie-app-store]] — Mac App Store: аудит, пісочниця, згода на хмару, що лишилось.
- [[otie-notifications]] — сповіщення: кут вікна або системні, 11 тем, вимикачі.
- [[otie-search]] — індекс сесій, пошук за змістом, чат по бібліотеці.
- [[otie-languages]] — мови розпізнавання й пари перекладу.
- [[otie-performance]] — перемикання вкладок і орб на Core Animation.
- [[otie-promo-video]] — промо-ролик на 30 с.
- Огляди: [[2026-10-18-otie-chat-local-to-cloud]] (чат при перемиканні на хмару), [[2026-10-15-otie-competitors]] (конкуренти), [[2026-10-16-vecturakit-grdb]] (VecturaKit і GRDB),
  [[2026-10-15-otie-also-recognize]] («Також розпізнавати»).
- [[2026-10-18-otie-app-store-readiness]] — аудит готовності до Mac App Store 18.10: блокери P1, наявна основа, умови подання.
