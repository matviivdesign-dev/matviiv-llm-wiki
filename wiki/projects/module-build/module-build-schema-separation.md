---
type: project
title: "module.build-next — незалежна схема документа"
created: 2026-10-13
updated: 2026-10-13
status: active
sources:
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

План зафіксовано перед кодом; початкова ревізія `2d1b991`. Реалізація та результати ще не заявлені.

## Наступний крок

Виконати цей контракт, потім виділяти renderer-independent application capabilities по одному сценарію.
Production/offline рішення — [[waiting]]; зміни формату й повний рефакторинг Editor сюди не входять.
