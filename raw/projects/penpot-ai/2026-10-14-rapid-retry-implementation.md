# module.build-next — Workspace rapid Retry

Дата: 2026-10-14. Продовження за «роби». План до коду: wiki `2407076`,
`raw/notes/2026-10-14-module-build-rapid-retry.md`.
Код: `dc6caddbe5eae4cfa3cbd5d9299afbb718470721`, parent `1e6c25e`.
Репозиторій `/Users/bogdanmatviiv/module.build-next`; старий `module.build` не змінювався.

## Відтворено перед виправленням

Реальний Workspace/useDocument, локальний Hocuspocus WS server, synthetic checkpoint failure,
mocked HTTP identity/file/version endpoints. Test-only WebSocket wrapper затримує доставлення
native close event до app listener; сам socket справді закривається, readyState = 3.
Це контрольована гонка порядку обробки, не вимірювання WAN чи фізичної затримки закриття.

На baseline production code реальна кнопка Retry recovery повернула canvas до завершення cleanup:
assertion `editing stays suspended until old transport closes`, actual 1, expected 0;
browser regression RED, 38,14 s. Тест зупинився на цій перевірці: постійне зависання після release
окремо не вимірювалося. Pinned @hocuspocus/provider 4.7.0 у connect() повертається одразу,
коли status ще Connected; document failure і disconnect request не означають завершений cleanup.

## Мінімальна реалізація

- `transport-close.ts`: waitForTransportClose перевіряє status disconnected і webSocket null,
  слухає disconnect/destroy, підтримує AbortSignal, завжди прибирає listeners і timer.
- `useDocument.ts`: спершу cleanup старого transport, потім НОВІ HTTP identity/file checks,
  після них звичайні provider attach/connect. Та сама Document і user/file draft, без нового transport API.
- Наявний retrying guard об'єднує повторні натискання. Unmount abort і existing attempt/disposed
  checks не дозволяють запізнілому retry відновити знищений документ.
- 10 s deadline завершує очікування помилкою, редактор лишається заблокованим; пізніший явний Retry
  може повторити перевірку. Це локальне налаштування, не погоджений latency SLO.
- MB-RECOVERY-001 доповнено invariant/contract/flow/AC9/BROWSER2 та межами доказів;
  generated docs і guide оновлено. Жодного нового dependency exception чи обходу auth.

## Тести та перевірки

9 unit regressions: already closed, actual cleanup vs document close/stale socket, abort,
already aborted, null/false/0 abort reasons, destroy, timeout та наступний explicit wait.
Початковий noop stub: 5 failing, 1 passing. Додані falsy-abort тести спіймали truthiness error;
виправлено reject для всіх визначених причин, без зміни очікуваного контракту.
У timeout тесті handler підключено до advanceTimers через Promise.all, щоб не створювати
штучний unhandled rejection від запізнілої assertion.

RECOVERY-BROWSER2 перевіряє:

1. Подвійне натискання реальної Retry до close cleanup: canvas не повертається, новий preflight
   ще не стартує; після release рівно одне нове WS, одна успішна checkpoint спроба/пара,
   та сама Document, правильний persisted state і fresh save receipt.
2. Зміна акаунта або заборона доступу під час wait: свіжий preflight блокує reconnect/writer,
   чернетка збережена; після відновлення права окремий явний Retry успішний.
3. Same-page Router unmount під час wait: пізній close не запускає socket/writer; при повторному
   відкритті чернетка відновлена через наявний IndexedDB journal.

Робоче дерево: 517 тестів / 58 файлів, typecheck, arch/docs, browser пройшли.
Фінальна незалежна чиста копія саме dc6cadd (npm ci --ignore-scripts, Node 22.22.3):

- 517 основних тестів / 58 файлів — PASS, 14,77 s;
- typecheck усіх workspaces/spikes/architecture — PASS;
- arch:check — PASS: 193 модулі, 719 local edges, 16 features, ті самі 2 exact exceptions;
- arch:docs -- --check — PASS;
- owned PostgreSQL 17.6: 31 access + 3 persistence — PASS;
- collected browser wrapper — PASS, 49,99 s; перевіряє всі попередні markers і RECOVERY-BROWSER2;
- git diff --check — PASS, git status --short порожній.

Тестові Docker containers 04f4f5707d94 і 6cdfbcba77c7 та їхні test-data volumes видалено самим
owner-checked runner. Live DB/account не використовувалися. Це локальні runtime/DB докази,
не remote CI чи production release certification.

## Артефакти й відтворення

- `2026-10-14-rapid-retry-verification.md` — повний stdout перевірок чистої копії, команда/межі.
- `2026-10-14-rapid-retry-context.json` — MB-RECOVERY-001, clean revision dc6cadd,
  238 fingerprinted files, SHA256 `431a715a56731c1b9cc2dea6e8927744c31402b21b92eba99bc5c1ba5239e7e7`.
- `2026-10-14-rapid-retry-saved.png` — браузерний saved UI після rapid Retry; SHA256
  `958a09eec114c24ed402f7d05e627a7f4f36e6129640e699f82dea3df387f3f3`.
- Clean checkout: `/private/tmp/module-build-rapid-retry-final.OWlopw/checkout`.
- Browser temp artifacts: `/var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-save-ui-LPLc9l`.

Browser використовує наявні local renderer artifacts, не нову reproducible WASM build.
JS/WASM скопійовані без змін із module.build-next/vendor/render-wasm у ignored paths чистої копії;
SHA256 до/після ідентичні:

- JS: `9a8120d5b2f14b9bcfa2b7f6ff53305ed08b19c7d4288cbbf68fc5a9a797d644`;
- WASM: `c19f59973e553e79ef6ff4cf9a3c9976167a2931177fe1fb194040b56a64d9c0`;
- tracked build.json: `34d77f23c8f094d7da39f18028c4154ccb7376090b9b88a2fd0d99b5f9e05690`.

build.json повідомляє Penpot 2.18.3, built 2026-10-09; це provenance наявних bytes,
не перевірка вихідного toolchain. npm ci повідомив 18 vulnerabilities (6 high); remediation поза зрізом.

## Що не закрито

Production cache вимкнений, speedup reconnect не вимірювався. Попередній default-runtime
all-object census failure/retaining-path uncertainty лишається окремим наступним дослідженням.
Ніяких global cache budget, production SLO, conflict policy, повної offline/Figma parity не обрано.
HTTP у browser mocked; реальні session/access/commit перевірки — окремі PG suites, не єдиний full-stack E2E.
Тест timeout unit-level; сценарій browser із повними 10 s очікування не додано.

Чужі зміни i18n/uk.ts, styles.css, SitemapPage.tsx і untracked sitemap-more.mjs збережені й
не включені до коміту. Push/PR/deploy/змін старого module.build не було. Wiki/raw докази локальні.
