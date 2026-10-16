# module.build-next: 12 жовтня 2026, день — агент: вкладення-картинки й рецензент

Та сама сесія `ce43a942`, після структури й трансформацій (за домовленістю «потім решта агента»). Коміт `0e8627d`.

## Що зроблено

- `agent/attachments.ts`: `attachmentFrom(file)` (createImageBitmap → OffscreenCanvas ≤ 1568 px → PNG, якщо base64 ≤
  1,4 млн символів, інакше JPEG 0,9), `imageFiles(items)`. У `AgentTab`: стан `attachments`, прихований
  `input[type=file]` за кнопкою +, `onPaste` поля, drag-over/drop на композер, мініатюри з хрестиком, image-блоки
  перед текстом, `images` у записі транскрипту (data URL), бабл з `.pics`.
- `request_critique`: у `tools.ts` спільний `pictureOfTarget(ctx, what)`, `ToolContext.critique?`; у `run.ts`
  `critique(settings, image, brief, signal, onUsage)` (одноразовий `messages.create`, `CRITIC_PROMPT`, адаптивне
  мислення й medium effort окрім Haiku); у `bridge.ts` `critiqueViaBridge` (той самий `runTurnViaBridge` з
  `tools: []`, `resume: null`, `maxSteps: 1`, модель рецензента); у мосту `main.ts` — без інструментів не додаються
  `--strict-mcp-config`, `--mcp-config` і `--allowedTools`. `detailOf` → текст рецензента під карткою; `summarise`
  рахує пункти списку. Налаштування `criticModel` (Opus типово, «The chat's model»). Max просить критику.
- Підміни: `anthropic-fake.ts` — запит без `tools` → відповідь рецензента JSON-ом; крок 3 — `request_critique`;
  фінальний текст каже, скільки картинок бачив. `fake-claude.mjs` — без `--mcp-config` → відповідь рецензента; у
  головному ході викликає `request_critique` (не для «second»).
- Тести: `agent.mjs` 19 (мініатюра, бабл з картинкою, «I saw 1 attached picture», третя картка з текстом, після
  перезавантаження картинка і три картки), `agent-bridge.mjs` 8 (рецензент другим запуском без інструментів).

## Нотатки

- Живий міст на 9003 запущено через `node --watch`, тож зміну `main.ts` він підхопив сам.
- Критик через міст — це другий паралельний `claude -p` поруч із головним (ліміт мосту — 4 ходи на панель).
