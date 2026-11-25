---
type: answer
title: "module.build-next: виправлення 20 знахідок аудиту (2026-11-25)"
created: 2026-11-25
updated: 2026-11-26
sources:
  - raw/projects/penpot-ai/2026-11-26-module-build-audit-rollout.md
  - raw/projects/penpot-ai/2026-11-25-module-build-audit-fixes-session.md
  - raw/projects/penpot-ai/2026-11-25-module-build-system-audit.md
tags: [module-build, audit, architecture, performance, delivery]
---
# module.build-next — виправлення 20 знахідок аудиту

Богдан: «можеш тоді фіксанути всі ці пробелми модуля» (2026-11-25, одразу після аудиту
[[2026-11-25-module-build-system-audit]]), потім «викочуй все + зафіксуй максимально детально в wiki». Для
[[module-build]]. Хід сесії, цифри й усі перевірки — у `raw/projects/penpot-ai/2026-11-25-module-build-audit-fixes-session.md`;
викатка — у `raw/projects/penpot-ai/2026-11-25-module-build-audit-fixes-rollout.md`. Номери нижче — знахідки аудиту.

**Де робилось.** Окремий worktree у scratchpad-каталозі сесії від `origin/main` `bad344fe` (стан на 19:48 за Києвом),
гілка `fix/audit-2026-11-25`, власний `npm ci` (і в `pipeline/`). Чужі робочі каталоги `~/module.build-next*` не чіпали.
Порядок: сервер і доставка → модель документа → клієнт → Mac-застосунок і ADE → тести. 21 коміт, 90 файлів,
+851 / −3044 рядки (з нотатками релізу 1.2.49).

## Стан

- Гілка запушена в `main` 2026-11-25 о 22:23 за Києвом: `origin/main` = `c58dea32` (`chore(desktop): 1.2.49`), чистий
  fast-forward від `bad344fe`.
- Гейт `mac.yml` на `c58dea32` зелений: run 45694552511, `check` 20:23:50–20:29:14 UTC (5,4 хв, уперше з
  `arch:check`, Postgres-наборами, сканами), `browser` 20:29:17–20:35:57 UTC (6,7 хв; `test:production` +
  `test:fullstack`).
- Прод і Mac 1.2.49 — ще не викочено (станом на 22:40): SSH на сервер не проходить, 1Password-агент відмовляє в
  підписі ключа «Hetzner» («communication with agent failed», ключ у списку агента є). Потрібно підтвердження запиту
  1Password / Touch ID від Богдана; далі — `sh scripts/ship.sh` і `bash scripts/release-mac.sh` з
  `~/module.build-next-ship` (уже на `c58dea32`). Див. «Викатка».
- 2026-11-25, 23:57: поки викатка стояла, зроблено другий прогін — [[2026-11-25-module-build-audit-pass-2]]: 42 коміти
  поверх `c58dea32`, `main` = `091eed40`. Викатка тепер спільна і йде з `091eed40`; `~/module.build-next-ship` на ньому.
- 2026-11-26: викочено — прод о 01:26 (live `091eed40`, smoke зелений), Mac 1.2.49 опубліковано о 01:34; хід викатки —
  у [[2026-11-25-module-build-audit-pass-2]] («Викатка») і `raw/projects/penpot-ai/2026-11-26-module-build-audit-rollout.md`.

## Сервер і доставка

1. **Шаблон минав чергу імпорту** — `e1885c0d`, `packages/server/src/api.ts`. Було: маршрут шаблону розпаковував
   `.penpot`-архів прямо в процесі, без черги й перевірки розміру; завантаження файла йшло через `importing.then(run,
   run)` з `archiveTooBig` у дочірньому процесі. Стало: спільний `importInTurn(projectId, bytes, by)` — обидва маршрути
   по одному, не більше двох у черзі на людину (`importers`), з тією самою перевіркою розміру; відповідь «Another import
   is under way» для обох. Файли `spikes/` і `tsconfig.spikes.json` видалено в цьому ж коміті (уточнення до raw: не в
   `260a1a13`; там прибрано лише залежності `loro-crdt` і `zod` з `package.json`).
2. **Деплой без відкату** — `36729b4d`, `scripts/deploy.sh` (переписано, 43 рядки). `deploy.sh release <sha>` /
   `deploy.sh rollback`. Реліз: копія через `scripts/backup.sh` у `/var/backups/module.build-next/deploys` (п'ять
   слотів, окремо від 30 нічних, без Storage Box), код на коміт (`npm ci` лише якщо змінився lockfile), міграції,
   файли релізу в `packages/app/dist` (спершу ассети, потім html), `dist/assets` старші за 30 днів видалено, рестарт,
   `/ready` до 20 с. Невдала міграція або неготовий сервер → `back()`: попередній реліз із `releases/LOG` повертається
   (код, файли, рестарт). На сервері нічого не збирається: `scripts/ship.sh` шле зібране з Мака в `releases/<sha>` і
   самі скрипти (`deploy.sh`, `backup.sh`, `backup-manifest.ts`) у `/usr/local/lib/module-build`. Міграції лише вперед:
   відкат лишає новішу базу. Таймаут `/ready` той самий, що й раніше (20 × 1 с).
3. **ADE від чужого акаунта** — `25df68d9`, `pipeline/app/src/main/embed.ts`, `team.ts`. Було: один «поточний сайт» на
   весь процес і кеш токенів за URL сайту; після зміни акаунта в Design ADE діяв від попереднього. Стало: `views: Map<
   WebContents, { show, site }>` — кожна вкладка ADE тримає сайт свого акаунта, обробники `team:*` беруть сайт
   відправника (`siteOf(e)`), `signedIn(e)` по вкладці; `tokens = new WeakMap<Site, string>()` — кеш за об'єктом сайту.
   Shortcut у коді: доступ до Design для ядра (`shareDesign`) — останній приєднаний або сфокусований таб.
4. **Агенти з усім `~/.claude`** — `7976d786`, `pipeline/app/src/main/settings.ts`, `pipeline/core/src/services/projects.ts`.
   `userConfig: false` за замовчуванням (і `s.userConfig ?? false`): агенти ADE не беруть MCP-сервери, скіли, плагіни й
   хуки людини, поки вона не ввімкне «My agent settings» у налаштуваннях ADE. `bypassPermissions` лишено — це задум
   ADE; коментар у коді каже чому.
5. **Кнопки ADE в мертвий порт** — `51194a17`, `packages/app/src/routes/AdePane.tsx` (−169 рядків), `Dashboard.tsx`,
   `i18n/uk.ts` (+4), `architecture/features/ade-link.ts`. Було: панель ADE на дашборді опитувала `:24343` (ThinkRail,
   якого немає з 2026-11-13), «Start code» створював репозиторій і падав, «Link to ADE…» слав POST туди ж. Стало:
   панель — статична підказка (браузер: «ADE працює в module.build для Mac» + посилання на завантаження; Mac-застосунок:
   «ADE не запущено, вийди й відкрий знову»); `adeCode(project)` = `api.startProjectCode` на сервері (репозиторій GitHub
   і проєкт Vercel у воркспейсі) і відкриття ADE; «Link to ADE…» і `AdeLinkDialog` видалено (прив'язка репозиторію —
   у самому ADE, `pipeline/app/src/main/team.ts`). Каталог `architecture/` і `docs/architecture/generated.md`
   перегенеровано; запис у `docs/decisions.md` (трек Codex).
11. **Лист валив запрошення** — `4b88f541`, `packages/server/src/invitations.ts`, `file-share.ts`. `sendMail(...)` на
   запрошення, реєстраційне запрошення, шеринг файла й проєкту тепер з `.catch` у `console.error`: рядки вже записані,
   посилання можна скопіювати; відповідь, як і раніше, каже «надіслано». `shortCodeOf`: збіг короткого коду (23505) —
   нова спроба, інша помилка — кидається далі (було: будь-яка помилка ковталась).
13. **Прибирання ресурсів читало все за раз** — `5c1857ee`, `packages/server/src/assets.ts` (+`assets.test.ts`).
   `strikeIn(text, left, slice)`: байти рядка по мегабайту з перекриттям 35 символів (id на межі шматка видно цілим),
   `setImmediate` між шматками — один файл на 64 МБ більше не тримає всі запити секундами; `if (!left.size) return`
   — зупинка, коли викреслювати нічого. Тест: id через межу шматка знаходиться.
14. **«Прочитано» з гонкою** — `10de2570`, `packages/server/src/comments.ts`. Було select-then-upsert; стало один
   `insert … onConflictDoUpdate` з `greatest(excluded.read_at, read_at)`: дві вкладки не відкочують одна одну.
15. **Міст запускав CLI чотири рази за 2 с** — `8b99e1dc`, `packages/bridge/src/main.ts`. Кеш стану агентів 1,5 с →
   10 с під опитуванням картки раз на 2 с.
19. **Доставка** — `36729b4d` (копія на реліз у локальні п'ять слотів, `dist/assets` прибираються, збірки на сервері
   нема), `450392b3` (`scripts/release-mac.sh`: `pipeline/` типізується й тестується перед `npm run build`;
   `pipeline/core/src/lifecycle.test.ts` — `rmSync` з повторами, падав на зайнятих файлах).
20. **Мертві перевірки** — `260a1a13`. `.github/workflows/mac.yml`: гейт на Mac-ранері тепер `check:deploy` (lint,
   typecheck, `arch:check`, `arch:docs --check`, юніти, access на Postgres) + `test:persistence:postgres`,
   `test:migrations:postgres`, `test:backup:postgres`, `security:secrets` (gitleaks), `test:security`,
   `security:dependencies` (`npm audit`); job `browser` — `build:app`, `test:production`, `test:fullstack`.
   `ci.yml` (hosted) — лише `workflow_dispatch`. `architecture/`: `features/project-memory.ts` → `workspace-wiki.ts`
   (після перейменування wiki → Memory), `catalog.ts`, `policy.ts` (правило на цикли), `system.ts`, тести;
   `arch:check` — «Architecture OK: 497 modules, 2108 local edges, 0 exact exceptions, 52 feature(s)» (було 134 цикли).
   `README.md` «Running» переписано; `production.test.ts` з моками; бенч-скрипти через `sceneWeb()`.
   Поза аудитом: `6b74f84d` — подвійний `GET /api/mcp` у `http.ts`.

## Модель документа

6. **Слухач на кожну обгортку** — `3e393476`, `packages/model/src/document.ts`. Було: кожен `new Document(doc)` (сервер
   робить такий на кожне збереження, `comments.ts`) вішав свій `beforeObserverCalls` і ніколи не знімав. Стало:
   модульний `counters = new WeakMap<Y.Doc, { changes; shape }>()`, `countersOf(doc, nodes)` — один слухач на Y.Doc,
   який рахує `changes` (будь-яка транзакція) і `shape` (зміни карти вузлів або `parent`/`index`); кеш дітей кожної
   обгортки перебудовується, коли її `kidsAt !== counters.shape`. Тест: `doc._observers.get("beforeObserverCalls").size
   === 1` для кількох обгорток, інвалідація між обгортками, лічильник `changes`.
7. **Планувальник O(N) на вузол** — той самий коміт, `operation-plan.ts`, `node-tree.ts`. Було: `childrenOf` плану
   перебирав усі вузли на кожен create/move (дублювання 10 000 шарів — 21,8 с за звітом агента, 35 с у моєму вимірі);
   `delete` і `setPageOfSubtree` — рекурсивні (переповнення стека на ~9 000 рівнів). Стало: ледачий індекс `kids: Map<
   Uuid, [key, Uuid][]>` з `siblings(parent)`, `place`/`unplace` з бінарною вставкою за `siblingOrder`; `keyAt` через
   `keysBetween`; delete — ітеративна черга; `setPageOfSubtree` — ітеративно з `seen`. Тест: create/move/delete за один
   крок дають порядок `[[D,E,A],[B]]`.
8. **Цикл батьків валив обходи** — `7c5f1602`, `structure.ts`. `outermost` з `seen` і прапорцем `inside` (обидві групи
   циклу лишаються зовнішніми; було: обидві випадали, Delete ставав no-op), `cloneOps` і `copyPayload` з `seen`,
   `ancestorsOf` — цикл while із `seen` (було `RangeError`). Тест «a loop in the tree…».
16. **Create із зайнятим id** — `3e393476`, `operation-plan.ts`. Було: тихо брався новий id, undo потім дублював
   вузол. Стало: `node … is there already` з `inverse: []` — `History.apply` такий крок відкидає; тест: повторний
   create → той самий вузол, глибина 1.
18. **Агент читав `document.all()` на кожен екземпляр** — `86be1ecb`, `components.ts`. `mains = new WeakMap<Document,
   { at; byComponent }>()`: головні екземпляри за компонентом — один прохід на стан файлу (мемо за `document.changes`),
   усередині транзакції — прямий прохід; `componentsOf` через `Map`. Поза аудитом: `text.ts` `pageToText` на id шару
   каже «`<id>` is a <type>, not a page: read it as a layer» замість падіння. Тести в `components.test.ts`,
   `text-read.test.ts`.

**Виміри** (Node, скрипт у scratchpad, гілка проти `origin/main`): створити 10 000 шарів — 732 мс проти 6 771 мс;
продублювати 10 000 — 3 123 мс проти 35 199 мс; `pageToText` сторінки з 2 000 копій — 26 мс проти 3 364 мс.

## Клієнт

9. **Повний пересил сторінки в рушій** — `c0c86b72`, `packages/app/src/workspace/Canvas.tsx`, `testHooks.ts`,
   `packages/e2e/other-page-edits.mjs`. `sendPage(r, again, named)`: при повторному надсиланні без фокуса, піднятих,
   закріплених шарів і без ремонту дерева (`part`) рушій отримує `setShape` лише для фігур, у яких змінився
   `parentId`, `type`, список дітей або які названі у `changed`; інакше — як було, `setShapes` усієї сторінки.
   Спостерігач тепер завжди додає id у `changed` (шар, пересунутий і змінений за один крок). `testHooks().sentShapes`;
   e2e: новий шар на сторінці → `sentShapes === 2`. Спроба `content-visibility: auto` на рядках Layers відкочена
   (обрізала індикатор перетягування, намальований на 1 px за межею рядка).
10. **Layers на версії всього файла** — `aac03849`, `routes/Workspace.tsx`. `pageVersion = useDocumentVersion(document,
   page ? \`page:${page}\` : "all")` для ефекту фокуса, `selectedNodes`, `<Layers version>`, `LayerSearch`,
   `PrototypeTab`; `version` ('all') лишено решті.
17. **`EditStepError` у UI** — `d71176ab`, `workspace/editor.ts` (+`editor-step-error.test.ts`). `step()` ловить
   `EditStepError`: для людини — `console.error` і порожній результат; для агента (`outside`) і для інших помилок —
   кидається далі. Тест: `step` → `[]`, `apply` → кидає.

## Mac-застосунок і ADE

12. **Update вбивав агентів ADE** — `927f30d1`, `desktop/main.mjs`. `holdQuit(force)` без `restart`: Update із сайту
   чекає на робочих агентів так само, як Cmd+Q, `will-quit` міняє застосунок, коли вони закінчили. Поза аудитом:
   `helper.log` понад 1 МБ перейменовується у `.old` при старті (ріс усе життя встановлення).
   3 і 4 — вище.

## Тести

- `1cdb0e40`: `packages/e2e/fullstack.test.ts` (PREVIEW-AC4) і `workspace-boundaries.mjs` читали шрифт зі `spikes/`,
  якого ніколи не було в git; тепер `FONT` = Verdana з `/System/Library/Fonts/Supplemental/` на Mac, DejaVu Sans на
  Linux. `architecture/lint.test.ts` без шляху `spikes/`; `dashboard-more.mjs` очікує нову панель ADE й меню без «Link
  to ADE…».
- `c58dea32`: `desktop/package.json` 1.2.49, нотатки релізу англійською й українською (тест на однакові групи й
  кількість рядків, без назв конкурентів — зелений).

## Перевірено

- На кінцевому дереві: `typecheck` 0, `lint` 0, `npm test` 241 файл / 1 473 тести (1 пропущений), `pipeline/`
  typecheck 0 і 226 + 99 тестів, `arch:check` OK, `arch:docs` перегенеровано, `build:app` зібрано;
  `test:fullstack` 17 з 17 (5,6 хв).
- e2e на тимчасовому стенді (person за запрошенням, `vite preview` збірки, одноразовий Postgres, `:9003`
  перехоплено): `other-page-edits`, `structure`, `duplicate`, `paste-over`, `group-frame`, `layers`, `layers-deep`,
  `layers-more`, `page-switch`, `scrub-undo` — зелені.
- Три скрипти червоні однаково на гілці й на `origin/main` (окремий worktree, та сама збірка стенду):
  `delete-leftovers` (4 FAIL), `dashboard-more` (клік по Trash перекрито), `assets-groups` (клік по «List view»
  перекрито). Причина — картка підключення агента (`.agent-mini`, 480 px) без живого мосту накриває низ лівої
  колонки; скрипти писані під стенд із підключеним мостом.

## Не зроблено

- Браузерні набори `performance.browser.test.ts` (IMAGE-WASM) і `documents.browser.test.ts` — червоні ще до гілки
  (з аудиту), не в гейті; `test:visual` — лише hosted.
- Знахідка 7 з огляду доставки аудиту (лічильник у debugger-тесті мосту) — правдоподібна, не відтворена.
- Мертві ключі `i18n`; три e2e-скрипти вище (стенд з мостом або прибрана картка).
- Electron не запускав (його екран): `desktop/` і `pipeline/` перевірені юнітами й typecheck.
- Виміри моделі — з Node, не з браузера; часткові `setShape` у рушії перевірено лише e2e-скриптами.

## Рішення, прийняті мною (Богдан може повернути; у [[waiting]])

- Update із сайту чекає агентів ADE (аудит 12 ставив це питанням).
- `userConfig` в ADE вимкнено за замовчуванням.
- Лист, що не пішов, не ламає запрошення/шеринг; відповідь каже «надіслано», помилка — в лозі сервера.
- «Link to ADE…» і `AdeLinkDialog` прибрано з дашборда.
- `architecture/` (трек Codex) правив сам; `spikes/` з `loro-crdt` і `zod` видалено; `ci.yml` лише вручну.

## Відхилення від правил сесії

Перший прогін e2e на моєму стенді не перехоплював запити сторінок до мосту `127.0.0.1:9003`: картка підключення
кілька хвилин питала живий міст Богдана `GET /health` раз на 2 с (без CORS-заголовка для чужого origin, тож застосунок
відповіді не бачив; міст на запит рахує кешований стан агентів). Лише читання. Другий прогін і базовий — із перехопленням.

## Викатка

Зроблено 2026-11-25 до 22:40: версія 1.2.49 з нотатками (`c58dea32`), пуш у `main`, гейт зелений (вище),
`~/module.build-next-ship` переведено на `c58dea32` (чисте дерево). Не зроблено: `ship.sh` (прод) і `release-mac.sh`
(Mac 1.2.49) — обидва починаються з SSH на `root@2.31.101.221` через 1Password-агент, який о 22:10–22:40 чотири рази
відмовив у підписі. Що саме сталось під час викатки — TBD, дописати після неї (бракує самої викатки).
2026-11-25, 23:57: у `main` поверх `c58dea32` ліг другий прогін (`091eed40`); викатка піде з нього — хід і результат
дописувати в [[2026-11-25-module-build-audit-pass-2]], тут лише лінк.
2026-11-26: зроблено — прод 01:24–01:26 (`ship.sh`, перший запуск нового `deploy.sh`: копія лише БД, міграції 40/0,
`ready=200`, smoke зелений, live `091eed40`), Mac 1.2.49 01:26–01:34 (`release-mac.sh`, нотаризовано, 1.2.48 у
`prev-1.2.48/`). Хід — у [[2026-11-25-module-build-audit-pass-2]].
