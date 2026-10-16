---
type: project
title: "module.build-next — безпечні пакети правок"
created: 2026-10-13
updated: 2026-10-13
status: active
sources:
  - raw/projects/penpot-ai/2026-10-13-access-boundary-implementation.md
  - raw/projects/penpot-ai/2026-10-13-safe-batches-implementation.md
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

## Результат (2026-10-13)

Реалізовано локально: `9efd444`, після wiki-плану `0887d62`. Деталі й команди —
`raw/projects/penpot-ai/2026-10-13-safe-batches-implementation.md`.

- Один planner + copy-on-write overlay; після успішної перевірки — property-level journal у Yjs.
  Invalid mixed batch не залишає часткових змін. Frozen success fixtures не змінено.
- History записується до callbacks; `CommittedBatchError` відрізняє applied error від rejection.
  `EditStepError` називає failed application phase; завершені фази й AI-операції лишаються undoable.
- До виправлення відтворено **11 failures**. Чиста копія exact commit: **391 тест + 2 PostgreSQL**,
  typecheck, arch/docs/diff — пройдені. 177 modules / 685 edges / 5 features, ті самі **2 exceptions**.
- Окремий browser test пройшов: actual UI/AI, rejected batch, explicit partial/observer error + undo,
  renderer і save/retry/reconnect. Це local-only evidence, не remote CI.
- Паралельні Sitemap-зміни збережено; старий застосунок, live data, push/deploy не зачіпались.

## Наступний зріз

Реалізовано 2026-10-13: [[module-build-access-boundary]] (`d8290d4`) після wiki-плану `54f22ab` —
real HTTP/new WS admission, fresh sessions і chat/file access; 15 інтеграційних перевірок.
Відкликання вже відкритих WS subscriptions лишається наступним окремим зрізом.

## Межі

Не повна валідація schema, не crash/OOM recovery, не rollback усього AI turn чи renderer.
Offline/NFR та production-рішення — [[waiting]].
