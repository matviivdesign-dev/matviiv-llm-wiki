---
type: project
title: "module.build — відео в PressBuilder"
created: 2026-11-23
updated: 2026-11-23
status: active
sources:
  - raw/projects/penpot-ai/2026-11-23-pressbuilder-module-build-video.md
tags: [module-build, video]
---
# module.build — відео в PressBuilder

Як робити ролики про [[module-build]] руками AI: [PressBuilder](https://github.com/xaidan777/PressBuilder) (озвучка →
сцени на Canvas → MP4), доповнений зйомкою апки, монтажем як у фільмі й коментарями на кадрах. Джерело —
`raw/projects/penpot-ai/2026-11-23-pressbuilder-module-build-video.md`. Батьківська — [[module-build]].

## Зараз (2026-11-23)

- `~/projects/PressBuilder`, гілка `feat/ai-shoot` (`09abc10`), лише локально — чужий репозиторій, не пушити.
  Редактор: `npm run dev` → http://localhost:5180.
- Ролик `module-build` у режимі фільму (`b7b8602`): його озвучка й музика з фільму поверх сирої зйомки фільму, апка на
  весь кадр, розчинення між слайдами, камера «чат крупно — загальний план — крупно готове». `out/module-build.mp4`, 2:02 —
  Богдан ще не дивився.

## Як працює

- **AI знімає апку**: сценарій дій у `shots/<name>.mjs` → `node tools/shoot.mjs <id> <name>` → відео + мітки й курсор.
  Вхід в акаунт — сам Богдан через `--headed`.
- **Що редагується**: усе, що намалювала сцена (текст, знак, кнопка), — у редакторі. Вміст запису апки — ні, це відео:
  правлять сценарій стенду фільму (`~/projects/module-build-mo-film/stand/`) і перезнімають (~8 хв) в окрему папку.
- **Коментарі на кадрах** (`09abc10`): C + клік по кадру → коментар з часом і точкою; фраза «поправь по комментариям <id>»
  дає агенту картинки кадрів з точками; після правки агент відповідає й ставить «виправлено».

Відкрите (що змінити в записі апки, мигання на сторінці landing) — у [[waiting]].
