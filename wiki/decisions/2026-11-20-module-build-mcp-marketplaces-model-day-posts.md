---
type: decision
title: "module.build: MCP у маркетплейсах агентів і пост у день нової моделі"
created: 2026-11-20
updated: 2026-11-20
status: active
sources:
  - raw/notes/2026-11-20-module-build-promotion-mcp-new-models.md
  - raw/research/reports/Просування pen dev Paper та аналогів.md
  - raw/research/research_notes/Просування pen dev Paper та аналогів/paper.md
  - raw/research/research_notes/Просування pen dev Paper та аналогів/pencil.md
  - raw/research/research_notes/Просування pen dev Paper та аналогів/ai_design_peers.md
tags: [module-build, marketing, mcp]
---
# module.build: MCP у маркетплейсах агентів і пост у день нової моделі

Рішення Богдана 2026-11-20 про просування [[module-build]] («давай це зафіксуцємо»,
[джерело](../../raw/notes/2026-11-20-module-build-promotion-mcp-new-models.md)). Взято з дослідження
[[2026-11-20-design-tools-promotion]].

## Що вирішено

1. Вхід для чужих агентів: MCP-сервер module.build, який Claude Code, Cursor і Codex ставлять з їхніх маркетплейсів
   плагінів, а не лише командою з термінала.
2. Коли виходить нова модель — підтримати її в module.build за 24–72 години і викласти про це пост.

Як саме (канал постів, хто стежить за моделями, коли MCP іде в `main` і Mac-реліз) — не вирішено, питання у [[waiting]].

## Чому

- Paper: після Desktop + MCP (2026-02-24) ARR виріс у 25 разів за місяць — слова самої Paper, база не названа. Ставиться
  з маркетплейсу Claude Code, з маркетплейсу Cursor, кнопками «Add to» і командою Codex.
- Pencil (pen.dev) ріс через розширення VS Code / OpenVSX і MCP для агентів, без реклами й без Product Hunt; нові моделі
  додає за кілька днів після виходу.
- Magic Patterns підключив Sonnet 4.5 «within 24 hours of its release»; tldraw запустив Make Real за два дні після
  GPT-4V (за оцінкою засновника ~22 млн переглядів за 30 днів).
- Обидва ходи коштують дні розробки й час, не гроші. Вбудований агент і MCP не конкурують: перший — для тих, хто прийшов
  у продукт, другий приводить тих, хто сидить у своєму агенті.

## Що очікується

- Частку реєстрацій із маркетплейсів агентів видно в аналітиці за джерелом (UTM / PostHog) — без позначки джерела рішення
  не звірити.
- Пост у день нової моделі збирає більше охоплення, ніж звичайний пост.
- Ризик із дослідження: на вірусному сплеску впадуть ліміти (tldraw, Onlook), тож денний ліміт агента — до першого
  такого посту.

## Як пішло

TBD — заповнюється пізніше, при lint або новому джерелі.
