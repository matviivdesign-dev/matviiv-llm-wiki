# module.build — Mac 1.2.61 вийшов (2026-12-13)

Контекст: сесія Claude Code, Богдан: «випускай мак апку».

- Версія 1.2.61 і release-notes (New: огляд сторінки в чаті браузера, Import питає куди, питання карткою, збережені
  чати, картинки в чатах простору й браузера, Paint і Erase, плашка оновлення з Mo; Improved: однаковий список чатів,
  Slides, коротша панель пера, відео встановлення, листи 4px; Fixed: Design → ADE, MCP ↔ Plugin). Коміт `a2a7a788`.
- Перевірки в shiptest зелені (lint, arch, docs, secrets, 1763 тести), main 28647a8a → a2a7a788, CI зелений.
- `release-mac.sh`: «published Mac 1.2.61», 1.2.60 збережено в prev-1.2.60/, release exit 0. spctl: «Notarized
  Developer ID». Стрічка оновлень app.module.build/download/latest-mac.yml каже 1.2.61.
- Сайт перезібрано (`ship.sh`, live a2a7a788) — сторінка змін показує 1.2.61.
- Підписаний застосунок руками не відкривався.
