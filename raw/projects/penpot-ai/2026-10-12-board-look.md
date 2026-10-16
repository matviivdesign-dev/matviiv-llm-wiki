# module.build-next: 12 жовтня 2026, ніч — дошка у вигляді старої на Penpot

Богдан надіслав скріншот дошки зі світлим інтерфейсом Excalidraw: «чому дизайн борди в такому вигляді? борда має бути
як версії на penpot». Стара дошка (`board.html` у `module.build-src`) ховала тулбар Excalidraw (`.shapes-section`),
меню, `.zoom-actions`, `.undo-redo-buttons`, `.help-icon`, Library; мала свій бар «як у Penpot» (`board.js`), темне
полотно з крапками (`placeDots`), виділення кольором Penpot, `filter: none` на інтерактивному полотні, стікери на
окремому шарі без фільтра, властивості в правій панелі Penpot (`board-panel.js` керував прихованим `.App-menu__left`).

- Зроблено: `BoardRail` у Workspace замість Rail на дошці; `BoardControls {zoomTo, zoomBy, setTool}` і `onState`
  (зум, активний інструмент); CSS `.board-page .excalidraw …` ховає chrome, вимикає фільтр на обох полотнах
  (`.theme--dark .excalidraw__canvas { filter: none }`), змінні `--color-selection/--color-primary…` на наш акцент —
  специфічність треба `.board-page .excalidraw.theme--dark`, інакше правило Excalidraw перекриває; крапки через CSS-
  змінні `--dot-step/x/y` з `onChange`; `viewBackgroundColor: "transparent"`, `currentItemStrokeColor: #e4e4e7`.
- Стікер: `tidyStickies` в `onChange` — поки вибраний стікер, `currentItemStrokeColor` = чорнило `#1E1E1E`, інакше
  світлий; текст у стікері виправляється `newElementWith(e, {strokeColor, textAlign: left, verticalAlign: top})`;
  Excalidraw перекладає bound text сам (перевірено пробою: 2 рядки, зверху зліва).
- Проміжний стан правки (два `boardRef`) на мить показав Богданові червоний оверлей Vite — ми ділимо один dev-сервер.
- Нові іконки: diamond, eraser, export. Далі: властивості дошки в правій панелі Design.
