---
type: project
title: "module.build-next — незалежна схема документа"
created: 2026-10-13
updated: 2026-10-13
status: active
sources:
  - raw/projects/penpot-ai/2026-10-13-application-edits-implementation.md
  - raw/projects/penpot-ai/2026-10-13-schema-separation-implementation.md
  - raw/notes/2026-10-13-module-build-schema-separation.md
tags: [architecture, testing]
---
# module.build-next — незалежна схема документа

Наступний зріз [[module-build-executable-architecture]] після [[module-build-durable-save]]. Дозвіл Богдана
«роби», стартовий стан і контракт до коду — `raw/notes/2026-10-13-module-build-schema-separation.md`.

## Мета

Модель документа не повинна імпортувати рендерер заради типів чи чистих функцій. Feature: `MB-SCHEMA-001`.

## Контракт

- Окремий `schema`: спільні типи, Shape, геометрія SVG, font ID; model і canvas використовують його public API.
- DOM, WebGL/WASM, байтові адаптери рушія лишаються у canvas; старий canvas API сумісний через re-exports.
- Формат документів, undo і save contract незмінні; 12 model→canvas винятків мають зникнути, UI-цикл не чіпаємо.
- Перевірки: граф залежностей, headless import із забороненим canvas, незмінні fixtures до/після,
  старий Yjs snapshot → edit → undo/redo → reload; typecheck без DOM, повна регресія та clean checkout.

## Зараз (2026-10-13)

Реалізовано локально: `0372472`, після wiki-плану `e7d11dd`. Початкова ревізія — `2d1b991`.
Результати: `raw/projects/penpot-ai/2026-10-13-schema-separation-implementation.md`.

- `schema` — окремий пакет; модель більше не імпортує canvas. DOM/WASM і байтові адаптери лишились у canvas.
- 12 зайвих залежностей прибрано: **14 → 2 точні винятки**, без послаблення правил.
- 4 нові перевірки спочатку впали; після перенесення всі 5 нових тестів пройшли.
- Чиста копія `0372472`: **361 тест + 2 PostgreSQL-тести**, typecheck без DOM для model/schema,
  arch/docs/diff checks пройдені. Headless-процес працює з документом при активно забороненому canvas.
- Незмінні fixtures до/після: типові дані, font ID, геометрія, scene, старий Yjs snapshot і undo/redo.
  Браузерний Workspace save/retry/reconnect теж пройшов; це не повний pixel-regression.
- Без push/deploy; паралельні Sitemap-зміни збережено. Editor ще залежить від рендерера.

## Наступний крок

2026-10-13: перший shared apply уже виділено — [[module-build-application-edits]] (`a7d23c4`).
Далі безпечна обробка failed batches; інші renderer-coupled capabilities ще лишаються в Editor.
Production/offline рішення — [[waiting]]; зміни формату й повний рефакторинг Editor сюди не входять.
