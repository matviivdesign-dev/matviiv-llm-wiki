# 2026-11-01 — ADE: підписка Claude лише через Claude Code, логіка ThinkRail лишається

Контекст: сесія Claude Code. Розмова про три способи, якими ADE (форк ThinkRail) доходить до Claude.

## Що сказав Богдан (близько до тексту)

- «в think rail там вхід через api», «лише ми добавили» — вважав, що вхід у підписку додали ми.
- «Ми ж зараз беремо підписку Claude через Claude-код, як у дизайні. Цьому ж немає порушення правил. Паралельно в нас
  є варіант підключитися до Claude-кода через API-ключ. Все. В чому проблема?»
- Після пояснення: «Ти можеш зробити те, як у нас працює дизайн, іменно логіка, що ми працюємо через Claude Code, що
  IDE передає їй завдання як у дизайн, але ми залишаємо всю логіку Syncreal. Ну тобто специфікації, скілли й тому
  подібне.» («Syncreal» — ThinkRail, розпізнавання голосу.)

## Що перевірено

- Вхід у підписку Claude є в самому ThinkRail (upstream, група «Subscriptions»: «Use your existing Claude, ChatGPT, or
  Copilot plan»). Ми додали лише провайдер Claude Code (форк `080852b8`).
- Бібліотека pi-ai з підписковим токеном шле запити як Claude Code: `user-agent: claude-cli`, `x-app: cli`, режим
  `claude-code-20250219`, перший рядок «You are Claude Code…» (`anthropic-messages.js`, рядки 815–829, 886, 947).
- У `~/.pi/agent/auth.json` Богдана — вхід `anthropic` типу oauth і `openai` типу oauth (дивився лише тип).
- Дві діри, через які чат ішов би цим шляхом навіть при виборі Claude Code: новий чат за замовчуванням брав першу
  модель pi (`anthropic · claude-opus-4-8`); фонові виклики (підсумок плану, опис PR) — `anthropic · claude-haiku`.

## Що зроблено (форк `e9014620`, гілка `module-build`, не запушено)

- Власний вхід anthropic через підписку в ADE вимкнено: Anthropic приймає лише API-ключ. Збережений вхід Богдана лишився
  у файлі, але ADE його не використовує (файл не чіпали).
- Новий чат починається на Claude Code, коли він встановлений; фонові виклики беруть Haiku через Claude Code.
- У Settings → Providers підпис групи Subscriptions: «ChatGPT or Copilot… A Claude plan works through Claude Code» (4 мови).
- ThinkRail-логіка без змін: системний промпт, скіли, інструменти специфікацій ідуть у Claude Code через MCP, інструменти
  виконує ADE.
- Перевірка 2026-11-01 на тестовому ADE (24352/24353): вкладка Subscription — лише Claude Code і OpenAI, без «anthropic
  Sign in»; вкладка API — Anthropic «Add key» першим; Settings: Connected = Claude Code + OpenAI. Чат на Claude Opus 5.5
  через Claude Code перелічив скіли ThinkRail (writing-specs, spec-graph, shipping-a-pr…) і spec-інструменти (spec_get,
  spec_create, spec_validate…) і пройшов TODO-цикл; фоновий виклик пішов `claude -p claude-haiku-5-5`. Тести сервера 22/22,
  pre-commit (межі модулів, typecheck) зелений.

## Не зроблено

- ChatGPT-вхід (`openai — oauth`) не чіпали: правил OpenAI про це не знайдено.
- Застосунок Богдана ще на старому ADE: зміна дійде з новою збіркою застосунку (1.2.1).
- Субагенти й стиснення історії через Claude Code окремо не перевіряли.
