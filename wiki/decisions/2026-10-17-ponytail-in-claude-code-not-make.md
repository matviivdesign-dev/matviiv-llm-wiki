---
type: decision
title: Ponytail — у Claude Code для роботи над module.build, не в агента Make
created: 2026-10-17
updated: 2026-10-17
status: active
sources:
  - raw/projects/penpot-ai/2026-10-17-ponytail.md
  - raw/projects/penpot-ai/2026-10-17-ponytail-wiki.md
tags: [module-build, claude-code, tooling]
---

Рішення Богдана 2026-10-17 після спроби вбудувати плагін Ponytail в агента Make-сторінок [[module-build-next]]. Джерело —
`raw/projects/penpot-ai/2026-10-17-ponytail.md`; журнал — [[module-build-log]].

## Що вирішено

- Ponytail («найменша зміна, що повністю працює», review / audit / debt, band із вартістю) — інструмент для того, хто
  пише код module.build: стоїть у Claude Code в `~/module.build-next` і в `~/matviiv-llm-wiki` (звідки Богдан теж веде
  module.build), область `local` (2026-10-17, v5.3.1). Review / audit із сесії wiki — з назвою теки:
  «/ponytail-audit ~/module.build-next».
- В агенті Make його немає: зроблене (рівні, Review / Audit, смуга) прибрано, патч збережено поза репо.

## Чому

- Перше правило Ponytail — на розмитий запит будувати найменшу версію — суперечить обіцянці Make «справжній робочий
  застосунок», а дизайнери пишуть розмито. Із full за замовчуванням змінились би всі Make-чати.
- «Звіт без змін коду» в Make тримався б лише на інструкції; самоперевірки лишались би в застосунку користувача.
- Для розробки самого module.build правила доречні як є: це код, а не продукт для дизайнера.

## Що очікую

Менше зайвого коду в сесіях Claude Code над module.build. Не перевірено: як Ponytail уживається з `AGENTS.md` репо і з
довгими пакетами переносу. Смуга, Review і Audit для Make (без правил) — окрема можлива ідея, не замовлена.
