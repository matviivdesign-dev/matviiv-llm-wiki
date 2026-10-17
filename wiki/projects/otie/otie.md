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
- Три раунди агентів — близько 100 виправлень; 554 тести, 0 падінь (`24ecd83`, 2026-10-17); push відкладено —
  [[otie-release]].
- 2026-10-18: доведено Налаштування (тексти, ⓘ, пам'ять моделей, «Подяки» й вікно ліцензій), рядок меню з власною
  іконкою, «Кілька мов у сесії», сповіщення ([[otie-notifications]]), перевірка пам'яті на «Почати запис».
- Не закомічено (2026-10-18 02:16): 69 змінених файлів разом з іншими сесіями, HEAD `46806e8`; збірка й цільові
  тести зелені. Otie перезапущено о 02:16; нові екрани, запис у пісочниці й вікно згоди наживо не перевірено.

## Наступний крок (2026-10-18)

Богдан: подивитися нові екрани наживо й вирішити, чи комітити; рішення для App Store (домен і пошта, платність,
віковий рейтинг, «ти»/«ви», акаунт розробника) і питання агентів — [[waiting]]. Я: після «так» — розкласти зміни на
логічні коміти лише зі своїми файлами; зсув мікрофона в збереженому m4a.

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
