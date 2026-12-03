---
type: decision
title: module.build — інші провайдери моделей через Claude Code і Codex, ключі на Маку
created: 2026-12-04
updated: 2026-12-04
status: active
sources:
  - raw/notes/2026-12-04-module-build-ai-providers-ask.md
  - raw/notes/2026-12-04-module-build-ai-providers-research.md
  - raw/notes/2026-12-04-module-build-ai-providers-built.md
tags: [module-build, ade, design, providers, claude-code, codex]
---

Рішення 2026-12-04 у [[module-build]]: моделі інших провайдерів для дизайну й коду («як для дизайну так і для коду»).
Дослідження — [[2026-12-04-module-build-ai-providers]]; на пропозицію Богдан: «давай роби це». Продовжує
[[2026-11-01-ade-claude-only-via-claude-code]]: агентів не міняємо, міняємо лише, куди вони ходять.

## Що вирішено

- Перший крок — шість провайдерів «за ключем» (DeepSeek, Kimi, Z.AI, OpenRouter, Fireworks, Meta), OpenRouter ще й
  входом через браузер, плюс «свій провайдер»: адреса, ключ, модель і тип API (Anthropic Messages або OpenAI Responses).
- Запускає той самий Claude Code (на шлюзі провайдера) або Codex (Responses) — нового агента не пишемо.
- Ключі лише на Маку: один файл, кожен ключ зашифровано Keychain; не на сервер, не в аргументи, не в лог.
- Підключення — лише в ADE (Settings → Models); Design показує ті самі моделі й посилається туди.
- Не зараз: Gemini (потрібен перекладач запитів), Cursor і Copilot (це окремі агенти), «coding plans» (Z.AI Coding
  Plan, Kimi For Coding тощо — лише для їхніх програм).

## Чому

У шести провайдерів офіційна сторінка «Claude Code з нашим API» — найменше нового коду. Вхід кнопкою для сторонніх
застосунків дозволяє лише OpenRouter (і Copilot через SDK). Порожній ключ відкидається скрізь, щоб Claude Code не
відніс власний вхід людини в Claude на чужу адресу — те саме правило, що 2026-11-01.

## Що очікую

Модель провайдера працює в чаті Design і в ADE так само, як Claude, крім картинок там, де модель їх не бачить.
Anthropic не гарантує Claude Code з чужими моделями — можливі збої інструментів.

## Як пішло

- 2026-12-04: зроблено, на тестовому сайті й у тестовій апці `a3a47eb1`. Справжнім ключем не перевірено.
- Рішення агента, які чекають згоди Богдана ([[waiting]]): «effort» не передається, підключення лише в ADE, ключ з
  входу OpenRouter без окремої перевірки, без OpenAI Chat Completions.
