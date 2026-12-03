# 2026-12-04 — module.build: провайдери моделей, дослідження

Продовження `raw/notes/2026-12-04-module-build-ai-providers-ask.md`. Богдан дослівно, з чотирма знімками pen.dev
(Cursor — ключ `crsr_…` з Integrations; xAI — «Sign in with SuperGrok or X Premium» з кодом у браузері або API key;
OpenCode Go — ключ `sk-…`; Open Router — «Sign in with OpenRouter» або API key):

> досліджуй тоді

Нижче — звіти чотирьох агентів-дослідників (лише офіційна документація, читано 2026-12-04; живими ключами нічого не
перевірялось). «неперевірено» — те, чого агенти не знайшли в офіційних джерелах.

## Вхід через акаунт («Sign in»), відкритий стороннім застосункам

- **OpenRouter** — так, документований OAuth PKCE: браузер → `openrouter.ai/auth?callback_url=…` → ключ користувача,
  оплата з його кредитів; localhost-callback на будь-якому порту.
- **GitHub Copilot** — так, Copilot SDK (GA 2026-06-02): OAuth або GitHub App, оплата з підписки користувача. Але це
  власний агент Copilot, не API моделей.
- **xAI** — технічно є device-code вхід (`auth.x.ai`), ним користуються Hermes, OpenCode, OpenClaw; офіційної програми
  для сторонніх нема (лише «select partners»), частина тарифів SuperGrok дає 403. Сіра зона.
- **Google Gemini** — вхід підпискою в сторонніх застосунках прямо заборонено. Лише API-ключ.
- Решта — лише ключ.

## Кодингові підписки (не для нас)

Z.AI GLM Coding Plan — прямо заборонено зі «своїх застосунків/SaaS» і через проксі. Kimi For Coding — лише програмування,
не можна міняти User-Agent. OpenCode Go — для «coding agents», умови OpenCode Console «лише для власного внутрішнього
використання». Meta Muse Code — «лише для Muse Code». Тобто в Design — ніяк; в ADE — хіба Claude Code/Codex людини
напряму, без нашого сервера.

## За ключем: через що запускати

- **Claude Code (є офіційні інструкції, Anthropic-сумісна адреса):** DeepSeek (`api.deepseek.com/anthropic`), Moonshot/Kimi
  платформа (`api.moonshot.ai/anthropic`), Z.AI звичайний API, OpenRouter (`openrouter.ai/api`), Fireworks
  (`api.fireworks.ai/inference`), Meta Muse (`api.meta.ai`), OpenCode Console (умови ризиковані). Усі вони мають і
  офіційний шлях через Codex.
- **Лише Codex (Responses API):** xAI (Anthropic-сумісність «fully deprecated»), SubQ (temperature лише 1), Together
  (пряме підключення Claude Code — неперевірено).
- **Ні Claude Code, ні Codex напряму:** Google Gemini — лише Chat Completions, без Responses і без Anthropic-формату;
  потрібен перекладач запитів. Codex з 2026 приймає лише `wire_api="responses"`.
- **Cursor** (з ~2026-11-30 перейменовано на «Grok Build»): ключ запускає їхній агент (SDK / Cloud Agents API); прямо
  сказано «not a standalone model-inference API». Окремий вид агента, оплата з плану Cursor.

## Застереження

- Anthropic: Claude Code з не-Claude моделями через шлюз «не підтримується» — працює, але без гарантій.
- Картинки для агента дизайну: DeepSeek `v4-pro` мовчки замінює зображення на «[Unsupported Image]» — для дизайну
  потрібна `deepseek-flash`; Kimi приймає картинки лише base64; Z.AI — лише серії GLM-5.4 і GLM-5.3-Flash.
- Назви моделей міняються часто — брати список моделей наживо (`/models`), не зашивати.
- pen.dev (docs.pencil.dev, 2026-12-01): провайдери в Settings → Agents; свій провайдер = Base URL, ключ, Model ID і тип
  API (OpenAI Completions / OpenAI Responses / Anthropic Messages). Вхід для Meta, xAI, Kimi, OpenRouter — лише в
  десктопі. Чи pen.dev ганяє Cursor/Copilot через їхні SDK — неперевірено.
