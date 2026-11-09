# Claude Design як конкурент module.build — 2026-11-09

Сесія Claude Code у `~/matviiv-llm-wiki`. Після відповіді, чому люди обирають Figma, а не Claude Code, Богдан дослівно:
«так але ж є клод дизайн». Перший розбір позиціонування (`raw/projects/penpot-ai/2026-11-09-module-build-positioning.md`) Claude Design
не порівнював. Сам продукт не запускався; нижче описи зі сторінок, читано 2026-11-09.

## Офіційне

- https://www.anthropic.com/news/claude-design-anthropic-labs (квітень 2026): «Comment inline on specific elements, edit text directly, or use
  adjustment knobs to tweak spacing, color, and layout live»; «Claude builds a design system for your team by reading your codebase and design
  files»; експорт Canva, PDF, PPTX, HTML; передача в Claude Code; «Anyone can build code-powered prototypes with voice, video, shaders, 3D and
  built-in AI». Вузлів, генерації зображень і шарів сторінка не згадує.
- https://support.claude.com/en/articles/17440474-move-from-standalone-claude-design-to-claude: «Claude Design now lives in Claude»; нові дизайни
  створюються як артефакти; claude.ai/design закривається 2026-12-14, після чого лише читання; чати й коментарі не переносяться, публічні лінки перестануть працювати.

## Вторинне

- https://www.unite.ai/anthropic-launches-claude-dashboards-and-motion-takes-docs-out-of-beta/: Design переїхав у розмови 2026-09-16; Docs, Slides і Design вийшли
  з бети на всіх планах, включно з Free (2026-10-08); Motion у беті для Team і Enterprise; дизайн можна ділити поза організацією, якщо дозволив адмін.
- https://html.to.design/blog/export-claude-design-projects-to-figma: нативного експорту у Figma немає (продавець плагіна для Figma).
- https://explainx.ai/blog/claude-design-june-2026-update-design-sync-2026: у червні WYSIWYG-редагування перетягуванням і двобічна синхронізація з Claude Code;
  у серпні `/design` у Claude Code (research preview).
- https://www.sentisight.ai/how-similar-is-claude-design-to-figma-and-canva/: добре для чернеток і презентацій, не заміна виробничих файлів Figma.
- https://animaapp.com/blog/ai-design-en/what-is-claude-design/: немає історії версій і розвиненого мультиплеєра (конкурент, могло застаріти після вересня).

## Figma (пресреліз і стенограма III кварталу 2026)

Виторг +43%, NDR 131%; квартал завершився 2026-09-30, до виходу Design із бети. У дзвінку Claude Design і Anthropic не згадані.

## Висновки асистента, не рішення

- Генерацією дизайну за запитом module.build не виграє: той, хто платить за Claude, має це без доплати.
- 3D саме по собі не відрізняє. Відрізняє ручне редагування: шари, сцена з об'єктами, граф нодів (`origin/main` `ebec916`).
- «No credits» діє проти Figma, але не проти Claude Design.
- Ризик платформи: агент module.build працює на Claude Code, постачальник тепер ще й конкурент.
