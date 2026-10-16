---
type: project
title: "Otie"
created: 2026-10-15
updated: 2026-10-16
status: active
sources:
  - raw/projects/otie/2026-10-15-promo-video-session.md
  - raw/projects/otie/2026-10-15-languages-performance-session.md
  - raw/projects/otie/2026-10-15-competitors-research.md
  - raw/projects/otie/2026-10-16-release-audit-search-session.md
  - raw/projects/otie/2026-10-16-production-audit.md
  - raw/projects/otie/2026-10-16-evening-bughunt-sandbox-appstore.md
tags: [macos, swift, mlx, translation]
---
# Otie

Нативний macOS-застосунок для живого перекладу системного звуку (дзвінки, вебінари, уроки, відео): розпізнавання на
Mac (Whisper / Parakeet / Apple Speech), переклад локальною MLX-моделлю чи Gemini, після дзвінка — мовці, підсумок,
чат по сесії й по всій бібліотеці. Власний код Богдана, © Bogdan Matviiv (пропрієтарний); репо починалось як форк
`umutcetinkaya/live-translator`, що був лише орієнтиром — його коду не лишилось (2026-10-16). Репо —
`~/projects/live-translator`, нотатки по фічах — `macos/DEVNOTES.md`, беклог релізу — `macos/RELEASE-BACKLOG.md`,
Obsidian `Projects/Otie/`. Джерела — `raw/projects/otie/`. Батьківська сторінка — [[me]].

## Зараз (2026-10-16, вечір)

- Канал — Mac App Store ([[2026-10-16-otie-app-store-sandbox]]). Аудит: можна; п'ять блокерів закрито в коді —
  пісочниця в обох збірках, закладки на папки, без закритого API, без власних оновлень, згода на хмару; ШІ за
  замовчуванням на Mac — [[otie-app-store]].
- Mac Богдана вже в пісочниці: конфіг, 36 сесій, Whisper і журнал перенесено в контейнер, моделі склоновано (2026-10-16).
- Два раунди полювання на баги агентами: у першому 56 виправлень злито; другий (моделі й GPU, підсумки й бібліотека,
  налаштування) — у роботі. Новий пошук — одна панель з чатом і чіпами джерел — [[otie-search]].
- 467 тестів, 0 падінь (`57f8d2a`), не запушено. Наживо не перевірено: запис у пісочниці, вікно згоди.

## Наступний крок (2026-10-16)

Богдан: тестовий запис у пісочниці; рішення для App Store (домен і пошта, платність, віковий рейтинг, «ти»/«ви»,
акаунт розробника) — [[waiting]]. Я: злити раунд 2, нагадування в онбордингу про запис учасників.

## Сторінки проекту

- [[otie-log]] — журнал сесій.
- [[otie-release]] — готовність до релізу 1.0: що закрито, що чекає рішень.
- [[otie-app-store]] — Mac App Store: аудит, пісочниця, згода на хмару, що лишилось.
- [[otie-search]] — індекс сесій, пошук за змістом, чат по бібліотеці.
- [[otie-languages]] — мови розпізнавання й пари перекладу.
- [[otie-performance]] — перемикання вкладок і орб на Core Animation.
- [[otie-promo-video]] — промо-ролик на 30 с.
- Огляди: [[2026-10-15-otie-competitors]] (конкуренти), [[2026-10-16-vecturakit-grdb]] (VecturaKit і GRDB),
  [[2026-10-15-otie-also-recognize]] («Також розпізнавати»).
