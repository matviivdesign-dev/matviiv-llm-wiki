# module.build-next: 12 жовтня 2026, день — перетягування рядків у шарах

Та сама сесія `ce43a942`, після варіантів агента. Коміт в `~/module.build-next` після цієї нотатки.

- Модель: `Document.keysAt(parent, position, n, except)` (`generateNKeysBetween` між сусідами списку без `except`),
  `relocateOps(document, ids, parent, position)` (outermost у порядку z, без тих, що є предками цілі; лише page /
  frame / group / bool як батько). Тест у `structure.test.ts`.
- Редактор: `relocate(ids, parent, position)` як крок (рамки груп підганяються).
- Layers: `onRowDown/Move/Up` на рядках (pointer capture після 4 px), рядок під вказівником через `elementsFromPoint`,
  зона за часткою висоти (0,25 / 0,75 для контейнерів, 0,5 інакше), класи `dragging`, `over-top`, `over-bot`,
  `over-in`; після дропу згорнутий батько розкривається, рухомі лишаються виділеними; `suppressClick` на один тик,
  щоб click після дропу не змінював виділення.
- Між іншим: попередній коміт (варіанти) мав помилку типів у стані меню (`"variants"`), яку e2e через Vite не ловлять —
  виправлено тут; надалі перед комітом ганяти `tsc` окремо від ланцюжка з `grep`, який може обірвати `&&`.
