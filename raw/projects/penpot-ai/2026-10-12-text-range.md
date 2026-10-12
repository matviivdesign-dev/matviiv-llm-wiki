# module.build-next: 12 жовтня 2026, день — стиль виділеного фрагмента під час набору

Та сама сесія `ce43a942`, після нотаток. Коміт в `~/module.build-next` після цієї нотатки.

- Рушій: `text_editor_get_selection` дає anchor/focus як (абзац, зсув у символах); редактор править вміст фігури на
  місці й тримає спани; експорту «застосувати стиль до виділення» немає; `text_editor_set_cursor_from_offset(x, y)`
  попри назву бере точку. Згорнута каретка місця не віддає.
- Модель `text-content.ts`: `TextPlace`, `TextRange`, `orderedRange`, `cutAt`, `joined` (однакові спани зливаються),
  `applyRangeStyle(content, range, patch)`, `wordRangeAt`, `spansInRange`. 3 тести.
- `renderers.ts`: `setTextRangeProvider / textRangeOf`; Canvas реєструє постачальника (виділення рушія для тексту, що
  редагується); `Editor.setTextStyle(id, patch, range?)` питає його; `onCaptureKeyDown` обробляє ⌘B ⌘I ⌘U.
- `Editor.setText`: порожній запис пропускається; синхронізація після `textstyle:` приєднується до його ключа
  (`History.topKey`).
- Пастки: після Enter у полі Design фокус лишається в полі — наступні ⌘B у тесті йшли в поле (тест повертає фокус
  на `text-capture`); `tools.mjs` один раз завис на очікуванні filechooser після двох ⌘Z (повтор пройшов) — за цим
  стежити.
