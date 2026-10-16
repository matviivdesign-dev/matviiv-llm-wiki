# module.build: виконувана архітектура — розмова і дозвіл на реалізацію

Дата: 2026-10-13. Джерело: розмова Богдана з Codex у персональній wiki, надані скріншоти доповіді,
read-only перевірка `/Users/bogdanmatviiv/module.build-next` до початку реалізації (HEAD `901465b`).
Це запис розмови й перевірених спостережень, не твердження про вже виконану реалізацію.

## Запит Богдана

Спочатку: «як и можемо органіщзувати написання коду ось таки чином … щоб добитись архітектурно ідеального рішення».
На скріншоті: `intent → constraints → ac → contracts → tests → code` замість `prompt → code`.
Далі: «досліди і онови підхід», «напиши просто та лаконічно як нам це імплементувати і у якому вигляді?»,
«що цн дасть?», «як це буде працювати?», «як нам це імпелментвати?», «ми все врахували ?».
Дозвіл на роботу: **«тоді бери в роботу і імплементовуй але перед тим зафіксуй все у wiki»**.

## Проблеми на скріншотах

- Намір продукту й архітектура існують у головах; рішення розпорошені по коду, конфігурації, документації.
- Документація відстає; prompts стають тимчасовим сховищем рішень; AI бачить окремі файли, втрачає систему.
- Після ітерацій виникає architectural drift; ADR не забезпечує виконання рішення; AC не пов'язані з кодом.
- Не задані NFR: latency, availability, consistency, security, limits.
- Компоненти повторно реалізуються, порушення залежностей виявляються пізно; контекст збирається вручну.
- Не видно композиції: порядок, паралельність, маршрутизація, multiplexing, runtime-взаємодії.
- Типи описують локальні контракти, але не всю систему; локальні оптимізації накопичують accidental complexity.

## Узгоджений напрям

Repo-native TypeScript-модель архітектури + автоматичні перевірки + специфікації фіч + генерована документація.
Цикл: problem → intent → impact → architecture delta → invariants/NFR → AC → contracts → tests → code →
перевірка фактичного графа → runtime evidence → уточнення моделі.

Три різні види доказів: задумана архітектура, фактична структура коду, спостережувана поведінка.
Жоден із них не доводить автоматично правильність двох інших. Діаграми й context pack — похідні;
канонічні contracts залишаються у виконуваному коді. Модель містить посилання, не дублікати всіх типів.

Форма: `architecture/system.ts`, `capabilities.ts`, `flows/`, `features/`, `nfr.ts`,
scripts `arch:check`, `arch:context`, `arch:docs`; derived docs у `docs/architecture/`.
Features пов'язують intent, affected components, AC, constraints, contracts і конкретні тести через сталі ID.
Context pack містить ревізію коду, релевантні правила, upstream/downstream, existing capabilities та обмеження доказів.
Правила і контракти змінюються явно; виняток має owner, причину, точні ребра і дату перегляду.

## Послідовність впровадження

1. Поточні пакети app/server/model/canvas/bridge; extraction imports з dependency-cruiser;
   allowlist, цикли, unresolved imports, public entry points; точний baseline наявних порушень.
   Нове порушення має зупиняти локальну перевірку й CI; baseline не переписується автоматично.
2. Один наскрізний пілот — version restore: два клієнти, live Yjs transaction, reconnect, comments,
   persistence і відмова в доступі. Відокремлюємо model, transport і реальну DB-перевірку.
3. Shared schema та application capabilities — поступово, після аналізу реальних imports.
   Не вигадувати вже наявні пакети й не переносити renderer-залежний Editor у headless application.
4. Розширити перевірки до інших flows: edit/sync/store, UI/agent commands, import/assets, render/export.
5. Відтворювані release checks, WASM artifact, DB migrations, rollback/restore, operational NFR.
   GitHub remote і branch protection лишаються окремим зовнішнім кроком, не зробленим локальним YAML.

Ця перша ітерація: кроки 1–2, feature/flow опис пілота, context/docs generator і локальний CI-equivalent gate.
Решта — явний план міграції, а не обіцянка одним PR перемістити всю бізнес-логіку.

## Уточнення після критичного перегляду

1. `permission: file:write` і `undo: true` — декларації. Авторизація має реально виконуватись на server HTTP/WS;
   client dispatcher не є security boundary. Import checker не доводить security/undo/correctness.
2. Поточний Editor імпортує renderer; спочатку pure operations і ports, потім shared capabilities.
3. Одна дія може мати кілька Yjs transactions, об'єднаних в один undo step (typing уже так працює).
   Undo/compensation задається для конкретного command; restore має backup і скидання старого undo.
4. Restore — live CRDT edit. Reconnect без нових offline writes не повинен відміняти restore.
   Справжні offline edits — конкурентні зміни; загальне «restore завжди перемагає» не ухвалено.
5. WS sync не є durable acknowledgement. У коді debounce 1500 ms, maxDebounce 10000 ms.
   Потрібні ясний saved-state contract, crash/restart tests, backup restore і document/assets consistency.
6. Потрібні версіонування форматів документа/API/tools, сумісність старої вкладки, міграції та rollback даних.
7. Не дозволяти AI послаблювати правило задля green CI. Для критичних очікувань незалежні приклади;
   тест повинен ловити навмисне порушення, а не лише повторювати implementation.
8. CI має бути відтворюваним: isolated fixtures, WASM provenance, service lifecycle, без live user data.
   Швидкі structural checks на кожну зміну; дорожчі integration/performance checks за релевантним scope.
9. Власник визначає product tradeoffs, latency/load profiles, limits, availability, RPO/RTO.
   Відсутню ціль позначати неузгодженою, не вигадувати production SLO. Безпека не вимірюється error budget.
10. Архітектурна модель не є універсальним runtime orchestrator і не гарантує відсутність усіх багів.

## Критерії готовності першої ітерації

- `arch:check` проходить на чинному коді й падає на новій забороненій залежності/циклі/невалідному винятку.
- Baseline точний: нове ребро в уже відомій проблемній парі пакетів теж блокується.
- `arch:context -- MB-ARCH-001` збирає пілот з реально існуючими файлами та тестами; невідомий ID — помилка.
- `arch:docs --check` виявляє застарілий generated output; детермінована генерація.
- Пілот перевіряє restore двом підключеним клієнтам, reconnect stale client без offline writes,
   збереження comments, повторний restore, write після reconnect та відновлення persisted bytes.
- Transport тести запускаються ізольовано, без WASM/live Penpot/особистої БД; їхня межа явно описана.
- typecheck, unit/architecture/integration checks; wiki містить фактичний результат та залишкові питання.

## Спостереження до змін

README показував незавершені spikes, тоді як `docs/decisions.md` уже описував Stage 5.
`.github/workflows/ci.yml` запускав лише npm ci, typecheck, npm test; engine/E2E залежали від Mac.
`git remote -v` порожній. `model` залежить від `canvas` (типи й pure helpers), не лише типи.
У checkout чужі незакомічені зміни guides/snapping: Canvas.tsx, editor.ts, model index/types/snap/import і guides.
Вони не входять до цієї роботи. Live Penpot у `~/module.build` не є ціллю змін.

## Першоджерела дослідження

- C4: https://c4model.com/ і https://c4model.com/diagrams/dynamic
- Structurizr: https://docs.structurizr.com/
- Fitness functions: https://www.thoughtworks.com/en-ca/insights/books/building-evolutionaryarchitectures-second-edition
- Architecture tests: https://www.archunit.org/userguide/html/000_Index.html
- TypeScript dependency analysis: https://github.com/sverweij/dependency-cruiser
- Policy-as-code: https://www.openpolicyagent.org/docs
- SLO: https://sre.google/workbook/implementing-slos/
- ADR: https://github.com/architecture-decision-record/architecture-decision-record
- CI enforcement: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
- Hocuspocus lifecycle: https://tiptap.dev/docs/hocuspocus/server/hooks

OPA, Backstage та власний великий architecture framework не потрібні для першої ітерації.
