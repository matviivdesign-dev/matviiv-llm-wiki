# module.build-next — shared application edits implementation evidence

2026-10-13. Продовження дозволу Богдана «далі роби». Контракт записано перед кодом:
`raw/notes/2026-10-13-module-build-application-edits.md`, wiki commit `a334c2a`.
Початкова ревізія коду `0372472a3a1910266707b453de594fe49e5879b3`; результат локально на main:
`a7d23c431994d6b1d54d01e56b7d3ee27698aa03` — Extract shared headless application edit pipeline from Editor.

## Реалізація

Новий пакет `@module-build/application`: публічні EditSession, EditOptions, EditSessionDependencies.
Session отримує ті самі Document, History, Variables, Styles, що й Editor; зберігає seq/stepKey та
черги reflows/bools. Editor створює одну session на свій lifetime і делегує step, stepKey, refit,
takeReflows і takeBools. Виклики resize читають делегований stepKey. Public Editor API сумісний.

Перенесено 12 методів зі старого Editor. Read-only AST-порівняння тіл методів із git show 0372472
підтвердило точну текстову рівність; step перейменовано в apply. Порядок:
history.apply + override marking → group/grid settling → component sync → variables → styles.
Самі layout/boolean обчислення, renderer modifiers і store-specific undo координація лишилися в app.
Немає нового command bus, глобального singleton, remote capability registry чи дубльованих stores.

Архітектурна policy: app → public application → public model → schema; application не має app/canvas/DOM,
model/schema/canvas не можуть імпортувати application. Feature `MB-APPLICATION-001`, 4 core AC й окремий
APP-BROWSER1 з посиланням на collected browser test. 174 production modules, 675 local edges,
7 components, 4 features, ті самі 2 точні UI-cycle exceptions. Нових exceptions немає.
Оновлені AGENTS.md, README, architecture README, generated docs і context command.

## Test-first і frozen baseline

До extraction захоплено `architecture/fixtures/application-before.json`: старі Yjs snapshots,
повні initial/final nodes, returned lines, undo keys, depths, renderer queues, SHA256 node states
після кожного apply та кожного undo/redo. Старі файли не перегенеровувалися після перенесення.
Capture recipe перевіряє старий commit і незмінність Editor; вона не запускається автоматично.

4 старі Editor-сценарії пройшли перед змінами; 6 нових перевірок впали через відсутність application
і його policy. Після extraction 14 нових unit/architecture перевірок проходять:
- Обидва шляхи (Editor і EditSession) збігаються з 4 frozen сценаріями: group refit/empty/merge/tag,
  grid reparent/delete/bool queues, component sync/user override/internal, variables/styles і modes.
- Перевіряються undo/redo та повторне завантаження з Yjs snapshot.
- Fresh Node process активно блокує imports canvas, app, React/WASM і виконує edit/refit/undo без DOM.
- Actual dependency graph, manifest, negative runtime/type/private-entry directions.
- Injected side stores залишаються актуальними; cancel tag включає derived changes; queue coalescing
  бере останній ключ, draining не перевикористовує повернену Map; errors не приховуються.

## Browser evidence

`npm run test:persistence:browser` тепер запускає окремий `vitest.browser.config.ts` і
`packages/app/test/application.browser.test.ts`. Wrapper запускає існуючий ізольований Workspace
harness, який додатково викликає `packages/e2e/application-edits.mjs`. Default npm test виключає
нові *.browser.test.ts, як і *.postgres.test.ts; browser command обов'язковий для цього локального доказу,
але remote CI не додавався. Gate не послаблювали: acceptance посилається на collected .test.ts.

APP-BROWSER1 і SAVE-BROWSER1 пройшли. Перевірено:
- Actual ArrowRight UI edit і реальний agent runTool(apply_operations), без LLM/API запиту.
- Дві AI-операції з mergeKey згортаються в один undo; UI undo через клавіатуру повертає попередній стан.
- П'ять AI creates із $n references, реальне renderer flex placement; UI boolean union із двох shapes,
  непорожній обчислений path; renderer writes не додають зайвих history entries; повні undo/redo snapshots.
- Помилка пізнішої AI-операції лишає попередню виконану, яку можна undo.
- Saved, save failed/retry, Editor identity, offline/reconnect і відсутність browser runtime errors.

Перший варіант нового harness намагався створити пустий bool, потім дітей окремими AI-операціями:
старий settle видаляє пусті групи, тому такий fixture некоректний. Harness виправлено на підтримувану
UI union-команду над існуючими shapes; assertion про renderer completion/undo збережено, production
поведінку не міняли. Прямий harness пройшов; collected wrapper повторно пройшов (1 test, 15.48 s).
Screenshots успішного прямого запуску:
`/var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-save-ui-qXuWl5/`.
Browser працював у спільному checkout із локальними renderer artifacts і паралельними UI-змінами,
не на production і не в чистій artifact-free копії. HTTP identity/metadata mocked, WS store in-memory.

## Чиста перевірка точного коміту

`/tmp/module-build-application-check.Jg1aOY`, detached `a7d23c4`, npm ci: 525 packages.
Немає .env або renderer WASM; чистий git status. Node 22.22.3.
- npm run typecheck — пройдено, application/model/schema без DOM.
- npm test — 40 files / 375 tests passed (14 нових порівняно з 361).
- npm run arch:check — 174 modules / 675 edges / 2 exact exceptions / 4 features.
- npm run arch:docs -- --check та git diff --check — пройдено.
- npm run test:persistence:postgres — 2 passed, disposable PostgreSQL 17.6, test container і volume видалено.
- arch:context MB-APPLICATION-001 у робочому checkout: policy.ok true, refs існують.

## Виявлені межі / наступне

Важливий існуючий дефект: failed model batch може змінити ранні nodes, не записати history entry і
не завершити settle. Test явно демонструє x=99 після наступного invalid move, depth=0, undo=false.
Це не новий regression і не atomicity guarantee. Agent застосовує операції окремо, тому раніші успішні
операції мають history; інша partial-failure семантика теж перевірена. Наступний reliability зріз —
безпечна обробка помилок пакетів з явним контрактом, а не приховування ризику документацією.

`internal` стосується component overrides, не authorization. Не обіцяємо повний headless renderer,
завершений рефакторинг Editor, всі історичні документи/pixel parity, server auth/offline policy,
production NFR, remote required checks, HA чи deployment. Component traversal bound 64 не змінено.
Непов'язані uk.ts, styles.css, SitemapPage.tsx, sitemap-more.mjs залишені як були; старий module.build
і його live services не чіпалися. Push/PR/deploy не було. Offline/NFR питання waiting без змін.
