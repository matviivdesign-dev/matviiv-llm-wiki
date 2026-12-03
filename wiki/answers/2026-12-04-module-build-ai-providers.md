---
type: answer
title: "Інші провайдери моделей у module.build (дизайн і код)"
created: 2026-12-04
updated: 2026-12-04
sources:
  - raw/notes/2026-12-04-module-build-ai-providers-ask.md
tags: [module-build, ade, ai, providers]
---
# Інші провайдери моделей у module.build (2026-12-04)

Питання: «ми можемо доабавити ось цих всіх провайдерів? … як для дизайну так і для коду» (`raw/notes/2026-12-04-module-build-ai-providers-ask.md`).
Батьківська сторінка: [[module-build]].

Зараз: лише Claude (проксі module.build або власний вхід) і Codex в ADE.

Групи за ціною роботи (сумісність API — з моїх знань, **неперевірено** на 2026-12):
- **Легко — API, сумісний з Anthropic, той самий Claude Code, лише адреса + ключ + модель:** DeepSeek, Moonshot / Kimi
  (і Kimi For Coding), Z.AI (GLM), OpenRouter. Працює і для дизайну, і для коду тим самим механізмом, що проксі.
- **Середньо — API, сумісний з OpenAI:** xAI, Google Gemini, Together, Fireworks, OpenCode Zen/Go. Через Codex з
  власним провайдером або перекладач запитів на сервері для Claude Code.
- **Важко — підписки з власними агентами, не ключі API:** Cursor, GitHub Copilot — окремі види агентів, перевірити їхні
  умови. Meta (Muse), SubQ — не знаю, яке в них API.
- **«Свій провайдер»** (адреса + ключ + модель) покриває все сумісне.

Ризик: інструменти дизайну писались під Claude; слабші моделі можуть гірше редагувати макети.
Рішення — за Богданом ([[waiting]]).
