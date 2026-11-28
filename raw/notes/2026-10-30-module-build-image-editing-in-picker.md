# 2026-10-30 — module.build: редагування зображення живе у пікері, не в секції правої панелі

Контекст: та сама сесія Claude Code, одразу після перенесення вигляду старого пікера у секцію Image
(`b48b2ec`, `raw/notes/2026-10-30-module-build-image-editing-look.md`). Богдан надіслав скриншот секції Image у
правій панелі:

> редагування зображення не має ось тут в правій пнелі відображатись воно появляєтсья коли клікаєш на
> зобраення на правій панелі

Тобто: як у старому модулі — секції немає, редагування відкривається у пікері заливки по кліку на картинку у
рядку Fill.

## Що зроблено (коміт `63196ae` у `~/module.build-next`, не запушено)

- Секцію Image з Design-вкладки прибрано (`Properties.tsx`); `ImageSection.tsx` став `CropDialog.tsx` — лише
  вікно обрізки. Виняток для циклу Properties ↔ ImageSection у `architecture/exceptions.ts` зник разом із нею
  (`arch:check`: 0 винятків).
- Усе з секції тепер у вкладці Image пікера (`ColorPopover.tsx`): прев'ю, рядок Crop + Image ratio під ним,
  Rotate and flip, Adjust з Reset біля підпису, Keep aspect ratio (колишнє Fill / Stretch) і Select image
  (колишнє Replace: поверх картинки зберігає корекції; нова картинка тримає пропорції, як і раніше в пікері —
  так перевіряє `fill.mjs`). Image ratio приходить у пікер колбеком `onImageRatio` з рядків заливки шару.
- Пікер прокручується всередині вікна (`max-height: calc(100vh - 16px); overflow-y: auto`) — так само, як
  старий `image-edit.js` робив із пікером Penpot; перевірено у вікні 700 px: список «Recent colors» знизу
  відкривається вгору і не обрізається.
- Прибрано рядки uk.ts «image fit|Fill», «image fit|Stretch» і дві підказки Fill/Stretch.
- e2e `image-edit.mjs` і `color-more.mjs` переписано на пікер (відкрити по кліку на свотч `.img`, Escape закриває).

## Перевірено

`image-edit.mjs` 15/15, `color-more.mjs` і `fill.mjs` зелені, vitest app 39 файлів / 159 тестів, tsc, eslint,
`arch:check`, `arch:docs` перегенеровано; скриншоти пікера на 2× у вікні 900 і 700 px. `docs/decisions.md` —
новий запис «Image editing lives in the picker's Image pane».
