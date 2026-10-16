# module.build-next: 12 жовтня 2026, день — нотатки й стилі файлу як контекст агента

Та сама сесія `ce43a942`, після відновлення ходу. Коміт в `~/module.build-next` після цієї нотатки.

- Модель `context.ts`: `noteKindOf`, `noteText` (перший текст-дитина), `notesOf(document, page)`, `fileStyles`
  (топ-10 кольорів і топ-8 текстових стилів, нотатки й їхні діти виключені), `contextBlocks` (`<context_notes>` лише
  context-нотаток із непорожнім текстом, екрановані; `<file_styles>`); `text.ts` пише `note(kind)#id`. Тест.
- Канвас: `note` у draw-інструментах; клік/перетягування ставить дошку `#ffe58a` з `meta.note: "context"` і текст
  `auto-height` з відступом 12 одним кроком (`note:<id>`), відкриває текст для набору; `finishEditing` для тексту
  нотатки виділяє нотатку і не видаляє порожній текст.
- Design: секція Note (Drop виду context / prompt, кнопка Run для prompt → `CustomEvent("mb:agent-run", {text,
  note})`); Workspace ловить, тримає `agentRun` у стані, відкриває вкладку Agent і передає `run` пропсом; AgentTab
  бере його, коли `loaded` (чати запитано) і не `running`, та шле `send(text, "<prompt_note>…")`.
- AgentTab `send(given?, extraBlock?)`: перед текстом — ненадіслані контексти варіантів, `contextBlocks`, блок
  нотатки. Системний промпт: чиї слова інструкції, нотатки — матеріал.
- Підміна API тепер відповідає на останнє повідомлення дизайнера (раніше — на перше), і каже «I read N context
  notes», «From a prompt note», «Styles noted».
- Пастки: перша версія слала Run подією прямо в AgentTab, якого ще не було на екрані (вкладка Layers) — повідомлення
  губилось; друга — `send` раніше, ніж завантажились чати, і відкривала новий чат.
