---
type: answer
title: "Інші провайдери моделей у module.build (дизайн і код)"
created: 2026-12-04
updated: 2026-12-04
sources:
  - raw/notes/2026-12-04-module-build-ai-providers-ask.md
  - raw/notes/2026-12-04-module-build-ai-providers-research.md
  - raw/notes/2026-12-04-module-build-ai-providers-built.md
tags: [module-build, ade, ai, providers]
---
# Інші провайдери моделей у module.build (2026-12-04)

Питання: «ми можемо доабавити ось цих всіх провайдерів? … як для дизайну так і для коду», потім «досліджуй тоді»
(`raw/notes/2026-12-04-module-build-ai-providers-ask.md`, дослідження — `raw/notes/2026-12-04-module-build-ai-providers-research.md`).
Батьківська сторінка: [[module-build]].

Зараз (2026-12-04): лише Claude (проксі module.build або власний вхід) і Codex в ADE. Design і ADE запускають ті самі
CLI на Маку, тож провайдер, підключений раз, працює в обох.

За дослідженням офіційних документацій (живими ключами не перевірено):
- **Ключ + Claude Code, офіційно:** DeepSeek, Kimi (платформа), Z.AI (звичайний API), OpenRouter, Fireworks, Meta Muse.
  Усі ще й через Codex. Найдешевший шлях — механізм проксі, що вже є.
- **Лише Codex:** xAI, SubQ, Together. **Через перекладач:** Google Gemini (нема ні Responses, ні Anthropic-формату).
- **Вхід кнопкою, дозволений стороннім:** OpenRouter (OAuth) і GitHub Copilot (Copilot SDK). xAI — сіра зона,
  Google — заборонено.
- **Окремі агенти, не моделі:** Cursor (тепер «Grok Build») і GitHub Copilot.
- **Не можна:** кодингові підписки (Z.AI Coding Plan, Kimi For Coding, OpenCode Go, Muse Code) — лише в їхніх
  інструментах; в Design ніяк.
- Ризики: Anthropic не гарантує Claude Code з чужими моделями; частина моделей не бачить картинок (DeepSeek v4-pro).

Зроблено того ж дня (на «давай роби це»): шість за ключем, OpenRouter ще й входом, свій провайдер; ключі в Keychain;
підключення в ADE → Settings → Models, моделі — і в чаті Design. Живими ключами не перевірено —
`raw/notes/2026-12-04-module-build-ai-providers-built.md`.

Рекомендація була: перший крок — список провайдерів у налаштуваннях зі збереженням ключа на Маку: шість «ключ + Claude
Code», OpenRouter ще й кнопкою входу, і «свій провайдер» (адреса, ключ, модель, тип API — як у pen.dev). Далі Codex-група,
потім Gemini, наприкінці Cursor і Copilot. Рішення — за Богданом ([[waiting]]).
