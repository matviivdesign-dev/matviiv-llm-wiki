# module.build: позиціонування — 2026-11-09

Сесія Claude Code у `~/matviiv-llm-wiki`. Питання Богдана дослівно: «яке позиціонування можна придумати» і скріншот борда
«Landing — 1440». Варіанти — пропозиція асистента, не рішення; на клієнтах не перевірялись.

## Текст на скріншоті

- Заголовок: «Design it. Ship it. Same file.»
- Плашка: «Design, code and agents in one file».
- Абзац: «module.build is a design tool with an agent development environment inside. Draw the interface, then let Claude
  Code build it in your repository, right next to the design.»
- Меню: Product, ADE, Sign in, Get started. Кнопки: Get started, Download the desktop app.
- Перемикачі: Design file with AI, Sitemap, 3D, Presentation, Make, ADE.

## Як подають себе конкуренти (читано 2026-11-09)

- Figma, https://www.figma.com/: «The full-stack creative canvas»; «Move fast in the right direction on an AI-native
  canvas»; «Dev tools that take you all the way to production».
- pen.dev, https://www.pen.dev/: «pen.dev is an agentic canvas for building bold ideas»; «Design with agents, refine every
  detail on canvas, and ship it back to code»; «Use with ChatGPT or Claude subscription, add API keys or connect via MCP».
- Paper, https://paper.design/: «design incredible»; «Paper connects your teams, agents, code, and data on a single design
  space»; «the connected canvas for teams shipping with agents».
- Onlook, https://www.onlook.com/workflows/claude-code: візуальний шар для Claude Code (за пошуком, опис самого Onlook).
- Subframe: окремий застосунок, що віддає React і Tailwind (порівняння від самого Subframe, не перевірено незалежно).

## Стан продукту, важливий для обіцянок

- Сайт із репозиторію на полотні поруч із дизайном: гілка `feat/site-on-canvas`, HEAD `9ebf5a4` (2026-11-05), локально,
  на справжньому Vercel не перевірено. Коментар до елемента сайту, на який відповідає агент через ADE MCP, там само.
- ADE — форк ThinkRail, доходить до людей у складі Mac-застосунку (пам'ять сесій, 2026-11-09).
- Sitemap, Presentation, 3D, Make, GitHub/Vercel для робочого простору є на production за записами до 2026-11-07.
- ШІ йде на ключі людини, команди або сервера лише для дозволених адрес; у ціну місця не входить (`6c93d4d`).
- Правила Anthropic: кожен користувач входить сам, незмінений Claude Code, перепродавати не можна.
  Перед продажем лишається підтвердити це в Anthropic (`wiki/projects/module-build/module-build-selling.md`).
- Figma: 5 екранів через агента коштують 300+ кредитів, коли кредити закінчуються, платні AI-дії вимикаються
  (https://help.figma.com/hc/en-us/articles/33459875669015-How-Figma-AI-credits-work).
