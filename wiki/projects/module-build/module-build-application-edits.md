---
type: project
title: "module.build-next — спільний application edit pipeline"
created: 2026-10-13
updated: 2026-10-13
status: active
sources:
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

## Докази готовності

Frozen baseline до extraction; failing tests → implementation; headless import з blocked app/canvas;
negative policy; реальні model operations і side effects; UI/AI adapter + isolated browser undo/save;
повні tests/typecheck/arch/docs та clean checkout. На момент плану результати ще не заявлені.

## Межі

Перший application зріз, не весь Editor. Headless apply не завершує renderer layout. Production/offline
рішення — [[waiting]]; нові dependency exceptions, формат документів і release сюди не входять.
