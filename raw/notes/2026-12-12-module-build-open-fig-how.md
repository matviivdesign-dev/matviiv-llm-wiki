# module.build: як відкривати файл .fig — 2026-12-12

Контекст: після порівняння з OpenPencil Богдан процитував «Людина відкриває свій файл Figma за хвилину, нічого не
переносячи» і спитав: «як нам таке теж зробити?». Перевірено за кодом `~/module.build-next` (`origin/main`
`975b32e5`, 2026-12-12) і GitHub/npm OpenPencil. Нічого не змінювалось і не запускалось.

## Що вже є в module.build

- Вставка з буфера Figma працює: `packages/app/src/workspace/figmaWorker.ts` читає Kiwi з HTML буфера читачем Grida
  (`packages/app/vendor/grida-io-figma/io-figma.js`), дає вузли у формі REST API Figma (`figmaTypes.ts`).
- `figmaBuild.ts` (651 рядок) будує з цих вузлів шари; `figmaPaste.ts` — три входи в одну функцію `land()`: буфер
  Figma, наш плагін Figma, Figma link агента (`importFigma`).
- У тому ж вендореному файлі Grida є `readFigFile`, `parseFile`, `parseFileFromStream` і розпакування ZIP — читання
  цілого `.fig`. Застосунок їх не викликає; пошук `.fig` у `apps/` і `packages/` нічого не дав.

## Що є в OpenPencil

`@open-pencil/fig`, `@open-pencil/kiwi`, `@open-pencil/scene-graph` — на npm, версія 0.18.0, MIT. `fig` читає і пише
архів `.fig`, але віддає вузли у власний SceneGraph (залежить від `scene-graph`), не у форму REST.

## Висновок асистента

Читач `.fig` у module.build уже лежить; бракує входу для файлу: вибір файлу на дашборді → `readFigFile` у тому ж
воркері → ті самі вузли → `land()`. Нове: сторінки файлу → сторінки module.build, картинки з архіву, великі файли.
Пакет OpenPencil потрібен лише якщо захочеться зберігати назад у `.fig`.
