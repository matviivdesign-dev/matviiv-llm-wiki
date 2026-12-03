---
type: decision
title: ADE — підписка Claude лише через Claude Code, логіка ThinkRail лишається
created: 2026-11-01
updated: 2026-12-04
status: active
sources:
  - raw/notes/2026-11-01-ade-claude-only-via-claude-code.md
tags: [module-build, ade, thinkrail, claude-code, anthropic]
---

Рішення 2026-11-01 у [[module-build]] про ADE (форк ThinkRail): як він користується Claude. Богдан: «працюємо через
Claude Code… як у дизайн, але залишаємо всю логіку» ThinkRail (специфікації, скіли). Реалізовано у форку `e9014620`
(не запушено). Джерело — `raw/notes/2026-11-01-ade-claude-only-via-claude-code.md`.

## Що вирішено

- Підписка Claude в ADE — лише через офіційний Claude Code, як у Design: ADE передає завдання, Claude Code думає,
  інструменти ThinkRail виконує ADE.
- Anthropic напряму — тільки з API-ключем. Власний вхід ThinkRail/pi у підписку Claude вимкнено.
- Новий чат і фонові виклики за замовчуванням ідуть через Claude Code.

## Чому

Власний вхід pi бере токен підписки й шле запити від імені ADE, підписуючись «Claude Code»; правила Anthropic
дозволяють підписку лише в самому Claude Code. Для продукту, який Богдан продає, це ризик блокування й порушення умов.
Богдан спершу вважав, що цей вхід додали ми; перевірка показала, що він з upstream ThinkRail.

## Що очікую

Жоден чат ADE не йде з токеном підписки поза Claude Code; специфікації, скіли й TODO ThinkRail працюють так само.
Звірити в застосунку Богдана після збірки 1.2.1.

## Як пішло

TBD — після збірки 1.2.1. Відкрито: вхід ChatGPT (`openai — oauth`) того ж типу, правил OpenAI не знайдено.

2026-12-04: правило не змінилось, але Claude Code в ADE і Design тепер ходить і до інших провайдерів — з їхнім
ключем на їхній шлюз; без ключа запуск відмовляє — [[2026-12-04-module-build-model-providers]].
