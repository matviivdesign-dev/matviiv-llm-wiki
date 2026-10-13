---
type: project
title: "module.build-next — спільний application edit pipeline"
created: 2026-10-13
updated: 2026-10-13
status: active
sources:
  - raw/projects/penpot-ai/2026-10-13-safe-batches-implementation.md
  - raw/projects/penpot-ai/2026-10-13-application-edits-implementation.md
  - raw/notes/2026-10-13-module-build-application-edits.md
tags: [architecture, testing]
---
# module.build-next — спільний application edit pipeline

Зріз [[module-build-executable-architecture]] після [[module-build-schema-separation]], хаб [[module-build]].
Богдан: «далі роби». Feature `MB-APPLICATION-001`; початкова ревізія `0372472`.

## Контракт до коду

- `application` координує застосування правок, групування undo, group/grid maintenance,
  sync компонентів, variables/styles. UI й AI користуються одним шляхом через сумісний Editor.
- Наявні Document/History/Variables/Styles передаються в session, без дублювання сховищ.
- Залежності: app → application → model → schema. application без canvas/DOM; policy ловить порушення.
- Renderer отримує черги layout/boolean ID з undo key через UI-адаптер; алгоритми рендера не переносимо.
- Стара поведінка, порядок side effects, merge/tag/internal, повідомлення й undo/redo незмінні.
- `internal` не є авторизацією; undo grouping не гарантує atomic rollback. Часткові помилки не приховуємо.

## Результат (2026-10-13)

Реалізовано локально: `a7d23c4`, після wiki-плану `a334c2a`. Деталі —
`raw/projects/penpot-ai/2026-10-13-application-edits-implementation.md`.

- `EditSession` у пакеті application; Editor делегує shared step, stepKey, refit і черги renderer work.
  12 тіл методів точно відповідають старому коду; немає дубльованих stores чи нового command bus.
- До перенесення: 4 старі сценарії пройшли, 6 нових перевірок впали. Після: 14 нових тестів проходять.
  Frozen snapshots/undo/redo однакові через application і Editor; blocked app/canvas import проходить.
- Чиста копія коміту без .env/WASM: **375 тестів + 2 PostgreSQL**, typecheck та arch/docs/diff checks.
  174 modules / 675 edges / 4 features; **2 exceptions**, нових немає.
- Окремий браузерний тест пройшов: UI-клавіатура + реальний AI-dispatcher, flex і boolean renderer
  completion, undo/redo, partial tool failure та save/retry/reconnect. Це local-only, не remote CI.
- Паралельні Sitemap-зміни збережено; push/deploy не було.

## Наступний крок

На baseline `a7d23c4` помилка другої model operation могла залишити першу зміну **без undo**.
2026-10-13 це виправлено окремим [[module-build-safe-batches]] (`9efd444`): планування до live writes,
undo до notifications, явні post-commit errors. Application phases та послідовний AI turn не атомарні;
успішні попередні фази undoable. Далі — session/HTTP/WS isolation у наступному контракті.

## Межі

Перший application зріз, не весь Editor. Headless apply не завершує renderer layout. Production/offline
рішення — [[waiting]]; нові dependency exceptions, формат документів і release сюди не входять.
