---
type: source
title: "module.build-next — аудит Ponytail (2026-10-17)"
created: 2026-10-17
updated: 2026-10-26
sources:
  - raw/projects/penpot-ai/2026-10-26-audit17-proxy.md
  - raw/projects/penpot-ai/2026-10-24-audit-fixes-2.md
  - raw/projects/penpot-ai/2026-10-24-audit-fixes.md
  - raw/notes/2026-10-17-module-build-release-gates-commit.md
  - raw/notes/2026-10-17-module-build-recovery-runtime-gates.md
  - raw/notes/2026-10-17-module-build-http-close-verification.md
  - raw/projects/penpot-ai/2026-10-17-module-build-next-audit.md
tags: [module-build, audit, security]
---

Аудит усього репозиторію [[module-build-next]] скілом `/ponytail:ponytail-audit`, у ніч з 16 на 17 жовтня 2026, два
проходи. Сесія Claude Code `a1b2d107`, HEAD `c520fb5` плюс 82 → ~136 незакомічених змін інших сесій. Код не змінювався.
Обидва звіти й дев'ять звітів агентів дослівно лежать у `raw/projects/penpot-ai/2026-10-17-module-build-next-audit.md`.
Частина [[module-build]]. Попередній аудит архітектури, ще старого модуля, — [[module-build-architecture-audit]] (2026-10-09).

## Ключові тези

- Припущене навантаження таке: команда агенції з 5–20 людей на одному сервері; у файлі кілька людей і агент; файли до
  10 000 шарів; застосунок відкритий цілий день. Конфігу деплою в репо немає.
- Знайдено 40 пронумерованих знахідок (1–20 у першому проході, 21–40 у другому) і ще 38 дрібніших (12 + 26, перелік у
  raw). Lean за обидва проходи: можна прибрати ~3 700 рядків і 2 залежності (`loro-crdt`, `zod` з кореня, разом зі
  спайками).
- Вердикт другого звіту:
  - перед виходом сервера в інтернет закрити 1, 22, 2 і 3;
  - 21 виправляється одним рядком;
  - далі редактор (23, 24), бо в це влучає кожен;
  - потім модель (5, 6, 7, 25).
- Ноутбук дизайнера в безпеці: bridge запускає `claude` з `--tools ""` і `--setting-sources local`, тож Bash і файли
  вимкнені.

| № | Що | Де (головне) | Рівень |
|---|----|--------------|--------|
| 1 | Завантажений SVG чи HTML з `.penpot` запускає скрипт на домені застосунку | `server/src/assets.ts:53-67` | must |
| 2 | Без `NODE_ENV=production` сервер працює як dev: `/dev/outbox`, ліміт входу вимкнений | `server/package.json:8`, `api.ts:355` | must |
| 3 | Зареєструватися може будь-хто, ключ Claude команди доступний кожному акаунту | `auth.ts:22-26`, `anthropic.ts:73` | must |
| 4 | Share-посилання віддає весь документ, а не вибрані сторінки | `server/src/documents.ts:58-62` | must |
| 5 | `childrenOf` обходить усі вузли, тож кожна правка O(n²) від розміру файла | `model/src/node-tree.ts:52-58` | must |
| 6 | Власні зміни в копії компонента тихо відкочуються | `model/src/components.ts:281-305` | must |
| 7 | Дві одночасні вставки в одне місце дають однакові ключі порядку | `model/src/node-tree.ts:99-115` | must |
| 8 | Зміна на іншій сторінці повністю перемальовує твій канвас | `Canvas.tsx:810-823` | should |
| 9 | Панорамування і вкладки Slides/Components щокадру обходять сторінку | `Canvas.tsx:3893`, `SlidesTab.tsx:46` | should |
| 10 | Копії 65-го і наступних мейнів не оновлюються (`round < 64`) | `application/src/edit-session.ts:157` | should |
| 11 | Двоє правлять одну колекцію змінних, правка одного губиться | `model/src/variables.ts:265, 410` | should |
| 12 | Перші записи на нових сторінках sitemap/flow/3D/board можуть зникнути | `model/src/sitemap.ts:427-440` та ін. | should |
| 13 | Зустрічні переміщення груп: експорт і видалення сторінки їх не бачать | `model/src/operation-plan.ts:64, 86` | should |
| 14 | SVG на 1 095 байтів дає 699 052 шари | `model/src/svg-import.ts:505-516` | should |
| 15 | Повторені S/T у шляху дають неправильну криву | `schema/src/path.ts:58-156` | should |
| 16 | «Відкрити посилання» приймає `javascript:` (у Chromium з `noopener` не виконується) | `prototype.ts:126`, `Present.tsx:426` | nice |
| 17 | Бічний браузер bridge пускає до localhost і LAN | `bridge/src/browser.ts:75-84` | should |
| 18 | Дубльована вкладка без кінця перепідключається до bridge | `bridge/src/main.ts:578-584` | should |
| 19 | Разові проби `e2e/zz-*` (781 рядок) і спайки (~2 500) | `packages/e2e/zz-*`, `spikes/` | nice |
| 20 | Однакові хелпери в кількох копіях (~190 рядків) | `agent/tools.ts:490` та ін. | nice |
| 21 | Текст веб-сторінки вставляється в промпт агента без екранування | `app/src/agent/AgentTab.tsx:44` | must |
| 22 | Немає `bodyLimit`, один великий запит кладе весь сервер | `server/src/http.ts:12-31` | must |
| 23 | Скраб X/Y рахує від застарілого `node.x` і ставить шар не туди | `Properties.tsx:1524-1525` | must |
| 24 | Завислий жест зливає undo, і один ⌘Z відкочує години роботи | `editor.ts:114`, `Properties.tsx:258` | must |
| 25 | Update main із вкладеним компонентом ламає копії | `model/src/components.ts:779-794` | must |
| 26 | Завдання Flow, що закінчилось після виходу зі сторінки, затирає вузол | `FlowPage.tsx:517-560` | must |
| 27 | Експорт у `.penpot` і назад мовчки губить сторінки й змінні | `model/src/penpot-export.ts:377-468` | must |
| 28 | Натиск на великому виділенні замерзає на секунди | `Canvas.tsx:1499-1508`, `editor.ts:79` | must |
| 29 | Figma Link: `figma.currentUser` без дозволу в маніфесті ламає `info()` | `figma-plugin/code.js:228-230` | must |
| 30 | Undo людини й агента перемішуються | `editor.ts:114`, `agent/tools.ts:706` | should |
| 31 | Команда може лишитися без власника (гонка) | `server/src/api.ts:180-232` | should |
| 32 | Розмір документа й awareness у Hocuspocus нічим не обмежені | `server/src/collaboration.ts:34-36` | should |
| 33 | Стек undo росте без межі | `model/src/history.ts:36, 88-97` | should |
| 34 | Після одного збою мережі картинка лишається порожньою до F5 | `app/src/workspace/assets.ts:12-59` | should |
| 35 | Канвас не відновлюється після втрати WebGL-контексту | `Canvas.tsx:509-557`, `canvas/src/driver.ts:247` | should |
| 36 | Агент може видалити сторінку, навіть останню | `agent/tools.ts:672-674` | should |
| 37 | Через API агент щоразу платить за всю розмову (без prompt cache) | `agent/run.ts:48-59` | should |
| 38 | Причина flake `CHURN-AC4`: `destroy()` не чекає закриття сервера | `scripts/workload/live-retry.ts:168, 176` | should |
| 39 | CI стане червоним, якщо закомітити `eslint.config.mjs` без 27 файлів | `.github/workflows/ci.yml:50-51` | should |
| 40 | Сторінка версій каже «відновлено», коли зберегти не вдалося | `routes/VersionView.tsx:60-69` | should |

## Перевірки (2026-10-17, ~01:00–02:00)

- Typecheck зелений.
- Lint: 9 помилок; потім зелений на диску, але лише разом із незакоміченими правками (знахідка 39).
- `npm test`: 727/729 (`CHURN-AC4` і два `release-ci`, поки інша сесія правила `ci.yml`), потім 729/729.
- `CHURN-AC4` окремо 3/3 і під навантаженням 3/3 зелені.
- `npm audit`: 21 вразливість (6 high), усі транзитивні, досяжних під час роботи застосунку не знайдено.
- Перевірено й гаразд:
  - архітектурні перевірки ловлять підкладені порушення;
  - preview Make ізольований;
  - усі 97 викликів HTTP-клієнта і 521 виклик `/api` в e2e мають маршрут;
  - SSRF-захист справний;
  - SVG-іконки віддаються з CSP-sandbox.

## Стан знахідок (2026-10-17 ~02:50, `c520fb5` + робоче дерево)

- 2 виправлено частково, незакомічено, іншою сесією: MB-CONFIG-001 не дає стартувати в production з dev-секретом.
  Скрипт `start` досі без `NODE_ENV=production`, `/api/dev/outbox` закритий лише перевіркою `NODE_ENV`.
- 1, 21, 22, 23 перевірено grep: не виправлені. Решту повторно не перевіряли.
- Та сама сесія оновила залежності: `npm audit` 21 → 11, 0 high.
- Що й на якому треку виправляти — питання в [[waiting]].

## Що змінилось у wiki

- Нова сторінка (ця) і джерело в `raw/`.
- [[module-build]]: рядок у «Зараз» і лінк у «Сторінки проєкту».
- [[module-build-log]]: запис 2026-10-17.
- [[parallel-claude-sessions]]: приклад, як аудит ішов поруч з архітектурним треком.
- [[waiting]]: питання щодо пріоритетів знахідок.

## Суперечності й сумніви

- Знахідку 2 перший звіт описав неточно. Підроблена dev-секретом cookie не відкриває ні API застосунку, ні зміну пошти
  чи пароля, бо ті перевіряють сесію в базі. Вона відкриває лише `update-user`, `list-sessions` і `unlink-account`.
  Must лишається через `/dev/outbox` і вимкнений ліміт входу.
- 16 у headless Chromium спростовано (з `noopener` скрипт не виконався), тому рівень знижено до nice. Safari і Firefox
  не перевіряли.
- 13 підтверджено частково: групи на канвасі не зникають, але експорт і видалення сторінки їх не бачать, а видалення
  падає.
- 38: архітектурний запис того ж дня (`raw/notes/2026-10-17-module-build-release-security-shutdown.md`) називає
  причину розбіжності при shutdown «не доведеною». Аудит указав конкретну: `destroy()` не чекає `httpServer.close()`.
  Виправленням це не перевірено.
- 29 зроблено висновком із документації Figma, у Figma desktop не перевіряли. Заміри фризів (5, 28) зроблено в Node
  без рушія, у браузері буде повільніше. Більшість відтворень робили агенти скриптами, які не збережено. Сам Claude
  звірив з кодом 4, 5, 8, 10, 16–18, 21–23, 29, 38 і ліміт входу.
- Не читали:
  - Rust render-wasm (на диску лише патч);
  - job `fullstack` у CI (додано посеред аудиту);
  - `Workspace.tsx`, Timeline, нутрощі `figmaBuild`, більшу частину Properties, Layers, GridEditor, PathEditor;
  - у моделі: `animate.ts`, `code-gen.ts`, `styles.ts`, `variants.ts`, `prototype.ts`, `make.ts`;
  - конфіг Caddy.

## Оновлення після snapshot — 2026-10-17, архітектурний трек

Докази: `raw/notes/2026-10-17-module-build-recovery-runtime-gates.md` та
`raw/notes/2026-10-17-module-build-http-close-verification.md`; стан — [[module-build-executable-architecture]].
Початкові findings вище залишено як snapshot, не переписано заднім числом.

- #1: direct SVG script execution відтворено браузером, після sandbox CSP/nosniff script заблоковано,
  image decode працює. Public visibility незмінна; кешовані старі responses потребують deployment плану.
- #2: npm start примусово production до імпорту main; перевірено missing config та NODE_ENV override.
  Це не перевірка реального TLS/proxy/deployment чи захист довільного ручного запуску main.ts.
- #22: binary upload caps застосовуються до stream, oversized photo 413 перевірено. JSON/text/slow requests
  та загальні resource budgets не закриті.
- #38: premature HTTP completion підтверджено й виправлено. Але HTTP barrier без diagnostic sleep все ще
  дає count failures; твердження snapshot про повністю встановлену причину flake наразі не підтверджене.
- #39: lint config і потрібні source fixes разом у `f898290`; exact staged copy пройшла fresh npm ci,
  lint/type/arch/docs і 764 тести. Remote CI цього коміту ще не запускали.
- Dependency review: 0 high/critical, 7 moderate + 4 low. Твердження старого звіту «жодна не досяжна»
  не є прийнятим security verdict: reviewed paths мають межі, KaTeX compatibility upgrade відкритий.

## Стан на 2026-10-24 (`d70f258`, локально, не запушено)

Звірка й виправлення — `raw/projects/penpot-ai/2026-10-24-audit-fixes.md` і `raw/projects/penpot-ai/2026-10-24-audit-fixes-2.md`. На `7ab594d` з 24 знахідок було виправлено 4 (1, 2, 4, 22), частково 2 (3, 32),
відкрито 18.

- Виправлено 24.10, кожна з тестом, що без правки падає: 23, 24 (`a75e3cf`), 6, 25 (`bac3f4a`), 7 (`3d36e63`),
  26 (`275c92b`), 21, 36 (`32b2650`), 28 (`78cc406`, 2 265 → 14 мс), 35 (`ca5df42`). Нові тести знайшли ще два
  баги: після скрабу фокус ішов у поле і ⌘Z не працював; після втрати WebGL новий рушій не отримував фігур.
- 5 не підтвердився на реальному файлі (19 539 вузлів): прозорість 16 мс, зсув 19 мс, дублювання 65 мс.
- 32 — за рішенням Богдана «як у Фігмі» (`1a70474`): бюджет 64 МБ збереженого стану, з 90 % попередження всім у
  файлі, на 100 % нові шари не створюються; сервер відмовляє в додаванні з 125 %. Межа «кілька МБ» зламала б
  найбільший файл (14,1 МБ).
- Друга порція 24.10: 10 (`e92f7b1`), 29 (`ba49217`), 37 (`5155791`), 14 (`73ff79b`), 8 (`deec725`), 27 (`d70f258`;
  попутно напрямні й сітки сторінки теж губились в архіві), 17 частково (`bb8ebd2`; перенаправлення підресурсів не
  перевіряються — потрібен проксі в мості).
- Відкриті на `d70f258`: 3 (чекає рішення — [[waiting]]), 17 частково; 5 не підтвердився.
- 26.10, `3550b1c`: решту 17 закрито — кожне з'єднання бічного браузера йде через проксі мосту, що перевіряє
  адресу, до якої з'єднується (перенаправлення й DNS rebinding теж). Відкрита лише 3 ([[waiting]]).
