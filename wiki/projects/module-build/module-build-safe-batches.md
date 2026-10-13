---
type: project
title: "module.build-next — безпечні пакети правок"
created: 2026-10-13
updated: 2026-10-13
status: active
sources:
  - raw/notes/2026-10-13-module-build-safe-batches.md
tags: [architecture, testing]
---
# module.build-next — безпечні пакети правок

Зріз [[module-build-executable-architecture]] після [[module-build-application-edits]], хаб [[module-build]].
Богдан: «працюй далі». Feature `MB-BATCH-001`; baseline `a7d23c4`, контракт записано до коду.

## Контракт

- Model batch спочатку планується без live writes: помилка лишає документ, history, queues і stepKey незмінними.
- Тимчасовий стан copy-on-write, без копіювання всього файла; live commit зберігає property-level Yjs.
- Старі успішні операції, ID, порядок, undo/redo та frozen fixtures сумісні.
- Undo реєструється до notifications; observer error після commit не маскується під rejected input.
- Application derived phases та послідовні AI-операції не оголошуємо атомарними: вже виконане має undo,
  часткова помилка повідомляється явно. Renderer completion — окремий етап.

## Перевірки / стан

У роботі, результатів ще немає. Invalid mixed batches, serialization, observer errors, peer convergence,
merge/tag/redo, derived failures, frozen success fixtures, browser UI/AI/undo/save, повні checks і clean checkout.

## Межі

Не повна валідація schema, не crash/OOM recovery, не rollback усього AI turn чи renderer.
Offline/NFR та production-рішення — [[waiting]].
