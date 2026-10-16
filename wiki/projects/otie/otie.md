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
tags: [macos, swift, mlx, translation]
---
# Otie

Нативний macOS-застосунок для живого перекладу системного звуку (дзвінки, вебінари, уроки, відео): розпізнавання на
Mac (Whisper / Parakeet / Apple Speech), переклад локальною MLX-моделлю чи Gemini, після дзвінка — мовці, підсумок,
чат по сесії й по всій бібліотеці. Власний код Богдана, © Bogdan Matviiv (пропрієтарний); репо починалось як форк
`umutcetinkaya/live-translator`, що був лише орієнтиром — його коду не лишилось (2026-10-16). Репо —
`~/projects/live-translator`, нотатки по фічах — `macos/DEVNOTES.md`, беклог релізу — `macos/RELEASE-BACKLOG.md`,
Obsidian `Projects/Otie/`. Джерела — `raw/projects/otie/`. Батьківська сторінка — [[me]].

## Зараз (2026-10-16)

- Готуємо реліз 1.0: аудит знайшов 29 блокерів, найгостріші закрито (автозбереження сесій без діалогу, чернетка живої
  сесії, тихий звук, мови, завантаження лише за кнопкою, git і ліцензія) — [[otie-release]].
- Новий пошук: індекс сесій на GRDB, пошук за змістом (Qwen3-Embedding), чат по всій бібліотеці з посиланнями на
  миті — [[otie-search]].
- Аудит на баги й безпеку перед продакшеном пройдено: 5 High (серед них ключ Gemini у кеші на диску) і ~20 менших
  закрито, P0 без рішень Богдана — теж (VoiceOver, контраст, заглушки, повтор підсумку) — [[otie-release]].
- Усе закомічено в `feat/uk-localization-and-session-ui` (до `4e793f1`), не запушено; 344 тести, 0 падінь. Збірка з
  `macos/dist/` запущена; у `/Applications` — стара збірка 3 жовтня.

## Наступний крок (2026-10-16)

Рішення Богдана для релізу (безкоштовно чи платно, домен, хост для DMG і оновлень, нотаризація) і перевипуск ключа
Gemini — у [[waiting]]; паралельно — P1 з беклогу (облік пам'яті між моделями, хеші моделей перекладу).

## Сторінки проекту

- [[otie-log]] — журнал сесій.
- [[otie-release]] — готовність до релізу 1.0: що закрито, що чекає рішень.
- [[otie-search]] — індекс сесій, пошук за змістом, чат по бібліотеці.
- [[otie-languages]] — мови розпізнавання й пари перекладу.
- [[otie-performance]] — перемикання вкладок і орб на Core Animation.
- [[otie-promo-video]] — промо-ролик на 30 с.
- Огляди: [[2026-10-15-otie-competitors]] (конкуренти), [[2026-10-16-vecturakit-grdb]] (VecturaKit і GRDB),
  [[2026-10-15-otie-also-recognize]] («Також розпізнавати»).
