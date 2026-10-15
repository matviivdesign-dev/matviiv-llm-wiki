---
type: project
title: "Otie"
created: 2026-10-15
updated: 2026-10-15
status: active
sources:
  - raw/projects/otie/2026-10-15-promo-video-session.md
  - raw/projects/otie/2026-10-15-languages-performance-session.md
tags: [macos, swift, mlx, translation]
---
# Otie

Нативний macOS-застосунок для живого перекладу системного звуку (дзвінки, вебінари, уроки, відео): розпізнавання на
Mac (Whisper / Parakeet / Apple Speech), переклад локальною MLX-моделлю чи Gemini, після дзвінка — мовці, конспект,
чат по сесії. Форк `umutcetinkaya/live-translator`, Python-оригінал замінено на Swift. Репо — `~/projects/live-translator`,
нотатки по фічах — `macos/DEVNOTES.md` і Obsidian `Projects/Otie/`. Сторінка у wiki — з 2026-10-15. Джерела —
`raw/projects/otie/`. Батьківська сторінка — [[me]].

## Зараз (2026-10-15)

- Мови: кожна пара перекладу — From (одна або кілька мов, «Також розпізнавати») → To; Whisper вибирає мову кожної
  фрази лише з мов пари. На записі уроку 2026-10-01 рядків чужою мовою стало 0 замість 11 на 100 фраз. Деталі —
  [[otie-languages]], огляд «чи це нормальна фіча» — [[2026-10-15-otie-also-recognize]].
- Швидкодія: вкладки перемикаються без перебудови (95 → 49 мс на клік), орб на Core Animation (40–50 % → 0.1–0.4 %
  CPU у спокої) — [[otie-performance]].
- Нічого з роботи 2026-10-15 не закомічено; на гілці `feat/uk-localization-and-session-ui` лежать і незакомічені
  правки від 2026-10-03. Нова збірка — `macos/dist/Otie.app`; у `/Applications` стара збірка 3 жовтня.
- Промо-ролик на 30 с з англійською озвучкою — `~/Desktop/otie-30s.mp4` ([[otie-promo-video]]).

## Наступний крок (2026-10-15)

Закомітити роботу логічними комітами, переглянути наживо меню сесії, кнопки під час запису й усі екрани на мінімальній
ширині вікна, потім — покращення «Також розпізнавати» з огляду. Рішення за Богданом — у [[waiting]].

## Сторінки проекту

- [[otie-log]] — журнал сесій.
- [[otie-languages]] — мови розпізнавання й пари перекладу: як працює, заміри, ризики.
- [[otie-performance]] — перемикання вкладок і орб на Core Animation: заміри до/після.
- [[otie-promo-video]] — промо-ролик на 30 с.
- Останній огляд: [[2026-10-15-otie-also-recognize]].
