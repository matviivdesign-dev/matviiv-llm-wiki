# module.build-next: 12 жовтня 2026, ніч — решта дошки

Та сама сесія `ce43a942`, після першого зрізу дошки. Коміт в `~/module.build-next` після цієї нотатки.

- Стікер: `convertToExcalidrawElements([{type:"rectangle", …, customData:{sticky:"body", color}}])` +
  `updateScene({elements, appState:{selectedElementIds}, captureUpdate: IMMEDIATELY})`; кольори й розмір зі старого
  `board-app.jsx` (STICKY_COLORS, 240); порожній label не кладеться — текст друкують у контейнер самі.
- Зум: `zoomAbout` через `appState.offsetLeft/offsetTop/scrollX/scrollY/zoom` (сцена = (client − offset)/zoom − scroll);
  wheel у capture на контейнері з preventDefault+stopPropagation глушить власний обробник Excalidraw (він на
  `.excalidraw`); ковзання — rAF по log-шкалі, кубічне easing; обірване ковзання приземляється в ціль. Числа зі
  старого `lense`: 0,0057/px, ×1,3, 180/240 мс, 1%–20000%.
- Піл у Workspace: `boardZoomRef` з `{to, by}` і `onZoom` → стан; на дошці піл кличе їх замість `zoomAt`.
- Вид сторінки: `localStorage["mb.board-view:<pageId>"]` пишеться у flush (той самий 300 мс), читається в `initialData`.
- `setPageKind` править `meta` сторінки; меню сторінок — `Menu className="ctx"` з `position: fixed`.
- `read_document`: гілка для дошки через `Boards(ctx.document).elementsOf(pageId)`.
- Після 2× скріншотів: піл присутності наїжджав на кнопку Sticky — перенесено в `renderTopRightUI` вайтборду
  (`topRight` проп, `.board-top .pill-shell { position: static }`); темна тема Excalidraw інвертує кольори на
  полотні (крем → коричневий), тому вайтборд світлий (`theme="light"`), кнопки ряду перестилізовано під світле.
