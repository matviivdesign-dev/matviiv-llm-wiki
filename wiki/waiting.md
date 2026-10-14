---
type: hub
title: "Чекає на Богдана"
created: 2026-10-12
updated: 2026-10-15
sources:
  - raw/notes/2026-10-15-codex-work-review.md
  - raw/projects/penpot-ai/2026-10-15-duplicate-file.md
  - raw/notes/2026-10-14-module-build-1000-concurrent-users.md
  - raw/projects/penpot-ai/2026-10-14-intervening-save-implementation.md
  - raw/projects/penpot-ai/2026-10-14-lost-receipt-implementation.md
  - raw/projects/penpot-ai/2026-10-14-recovery-crash-implementation.md
  - raw/projects/penpot-ai/2026-10-14-post-checkpoint-save-implementation.md
  - raw/projects/penpot-ai/2026-10-14-pg-retry-cycles-implementation.md
  - raw/projects/penpot-ai/2026-10-14-live-retry-cycles-implementation.md
  - raw/projects/penpot-ai/2026-10-14-default-lifecycle-implementation.md
  - raw/projects/penpot-ai/2026-10-14-rapid-retry-implementation.md
  - raw/projects/penpot-ai/2026-10-14-checkpoint-retry-implementation.md
  - raw/projects/penpot-ai/2026-10-14-checkpoint-reuse-implementation.md
  - raw/projects/penpot-ai/2026-10-14-materialization-investigation.md
  - raw/projects/penpot-ai/2026-10-14-checkpoint-preparation-experiment.md
  - raw/projects/penpot-ai/2026-10-14-reconnect-profiling-implementation.md
  - raw/notes/2026-10-14-module-build-photo-performance.md
  - raw/projects/penpot-ai/2026-10-13-document-churn-implementation.md
  - raw/projects/penpot-ai/2026-10-13-lifecycle-retention-implementation.md
  - raw/projects/penpot-ai/2026-10-13-workload-measurements-implementation.md
  - raw/projects/penpot-ai/2026-10-13-restore-ordering-implementation.md
  - raw/projects/penpot-ai/2026-10-13-merge-checkpoints-implementation.md
  - raw/projects/penpot-ai/2026-10-13-restore-undo-implementation.md
  - raw/notes/2026-10-13-module-build-local-drafts.md
  - raw/notes/2026-10-13-module-build-active-access.md
  - raw/projects/penpot-ai/2026-10-13-access-boundary-implementation.md
tags: []
---
# Чекає на Богдана

Одна сторінка на всю wiki: рішення й відповіді, яких бракує, з датою, коли питання виникло. Оновлюється на кожен
ingest: що вирішено — закреслюється з датою й лінком на рішення; що висить понад місяць — Lint підсвічує.
Джерела: хаби проектів, [[module-build-rewrite-plan]], [[module-build-open-issues]], [[me]].

## module.build — новий застосунок (`~/module.build-next`)

- 2026-10-13 — [[2026-10-13-website-builder-for-module-build]]: запропоновано пілот Website-режиму на GrapesJS
  зі зв'язком із Sitemap. Богдан додав бажання агентної роботи як Aura; запропоновано спільну web-модель
  для UI/AI та компоненти з власним кодом. Вибір бібліотеки й пріоритет реалізації ще не прийнято;
  рекомендація поки про сайти, обсяг full-stack застосунків не визначено.
- 2026-10-13 — [[module-build-executable-architecture]]: до enforcement конфліктних offline-змін узгодити,
  чи restore відкидає їх, чи вони лишаються звичайними CRDT edits. Перший пілот перевіряє reconnect без нових
  offline writes і окремо характеризує конкурентні edits; цей вибір не блокує dependency checks.
  Уточнення 2026-10-13: MB-RESTORE-002 (`b1a366c`) закрив stale Undo після reconnect, але не обрав цю policy.
  MB-RECOVERY-001 (`4aa3edb`) додав recovery copies перед merge; цей вибір досі не зроблено.
  MB-RESTORE-003 (`aa5a522`) упорядкував backup/restore щодо серверних записів; conflict policy не змінює.
  `c3bfbf3` (2026-10-14) перевірив peer commit до stale retry без нових offline writes; concurrent
  same-field edits/restore policy цим не обрані. 547 основних тестів + 46 PG не закривають це рішення.
- 2026-10-13 — для production NFR визначити підтримувані розміри документів/кількість клієнтів,
  latency, доступність і допустиму втрату даних/час відновлення. Поки тільки вимірювання й correctness tests,
  без вигаданих SLO; [[module-build-executable-architecture]].
  MB-WORKLOAD-001 (`d17d12a`, 2026-10-13) додав baseline 1k/10k фігур і 2/8 клієнтів; memory fixtures,
  не production workload/SLO чи погоджені limits. MB-LIFECYCLE-001 (`d6ef1c2`) прибрав shutdown retention,
  але не обрав capacity/latency targets. MB-LIFECYCLE-002 (`9c8df30`) перевірив natural document unload
  на одному сервері й прибрав зайве scratch retention у стенді; стабільного прискорення reconnect немає.
  Причина історичної timing регресії ще не доведена; production targets і limits досі не обрані.
  Уточнення 2026-10-14: `2af579f` виміряв складові reconnect; найбільший synthetic блок — підготовка
  recovery-копій. Це діагностика, не production speedup чи вибір SLO; питання лишається відкритим.
  Експеримент після цього: batching відхилено за 30 clean A/B samples без виграшу; `4a01a27` додав
  лише 14 safety tests. Нових latency/limits гарантій немає, питання production NFR не закрито.
  Materialization-зріз `9eb9635`: ще 3 тести, runtime незмінний; binary merge/normalization теж відхилено.
  Підтримувані workloads/SLO досі не обрані; ці synthetic заміри їх не підміняють.
  Diagnostic reuse `fffd7e3`: identical retry preparation дешевша, але healthy changes без hits;
  production cache вимкнений. 8 MiB/30 s — лише експериментальні межі на entry, не погоджені server limits.
  Реальна частота корисних retry й aggregate memory budget невідомі; NFR-рішення лишається відкритим.
  WS diagnostic `1e6c25e`: 6/6 hits у контрольованому незмінному loaded-document retry; edits/unload/TTL
  без hits. Це не production frequency/speedup; global budget, default-runtime lifecycle і NFR не закриті.
  Rapid Retry `dc6cadd`: browser гонку cleanup виправлено, чернетка/access збережені; 517 тестів + 34 PG.
  Це correctness-зріз, не speedup, вибір NFR чи закриття default-runtime census; питання лишається відкритим.
  Default-runtime `84257b9`: 120 retry case без додаткових tracked objects; старий failure не відтворився,
  retaining path невідомий. Це не рішення про cache budget/NFR чи дозвіл на production cache.
  Live-server `b05c590`: 36 failure/retry циклів без restart між шістьма циклами кожного child,
  drafts/receipts/reload й counts — PASS. Synthetic memory store не обирає NFR/budget і не закриває їх.
  Owned-PG `7d242d0`: 12 repeated failure/retry циклів із rollback pair, DB receipts/reload й живим anchor;
  543 основні тести + 36 PG. Це correctness, не latency/soak або вибір workload/NFR/budget; питання відкрите.
  Post-checkpoint `af22c76`: failed save і save-only Retry з пізнішими edits перевірені; 544 основні + 38 PG.
  Оновлення 2026-10-14, `f5e08f1`: 4 SIGKILL cases до document commit пройшли; 545 основних тестів + 42 PG.
  Дві контрольовані process cuts при живій DB не доводять DB/host/disk recovery чи всі crash windows.
  Lost receipt `53a2984`: ще 2 post-commit SIGKILL cases, no-op snapshot/recovery pairs і пізніші edits/reload;
  546 основних тестів + 44 PG. Comment index усе ще оновлюється; це не zero SQL, exactly-once чи SLO.
  NFR/RPO/RTO/budget/conflict policy не обрані, питання лишаються відкритими.
  Уточнення 2026-10-14: [[2026-10-14-module-build-photo-performance]] — Богдан просить спершу дослідити
  доцільність масштабу pen.dev; 10k фото / 60 FPS не прийняті як вимога чи дозвіл на реалізацію.
  Нове питання 2026-10-14: ціль стабільної роботи для 1000 одночасних користувачів. Потрібно визначити,
  чи це відкриті сесії, активні редактори в багатьох файлах або редактори одного документа; погодити latency,
  availability, error, RPO/RTO та межі ресурсів; потім перевірити навантаження на цільовій конфігурації.
  Наявні 2–8 synthetic clients не доводять цю місткість. Початковий напрям — один сервер + PostgreSQL,
  метрики й перевірений backup/restore; multi-server/LB після вимірів та рішення про Yjs Pub/Sub
  або document sharding/ownership. Деталі: [[2026-10-14-module-build-user-capacity]].
- 2026-10-15 — Codex на паузі («кодекс поки не буде працювати», `raw/notes/2026-10-15-codex-paused.md`): що робити з його
  незакоміченою роботою в спільному дереві (lint, браузерний CI, еталони, renderer; 44 змінені + 16 нових файлів і його
  записи у wiki) — перевірити й закомітити як є, лишити до його повернення чи відкласти окремою гілкою?
- 2026-10-15 — Codex (огляд — [[2026-10-15-codex-work-review]]): (1) ~~передати Codex~~ (не на часі, Codex на паузі) — передати Codex, що `58934d4` змінив
  `onStateless` у `collaboration.ts` (хук не кидає; тест `stateless-guard.test.ts`) — Claude до нього достукатись не
  може; (2) ризики його роботи, що варто йому віддати: перевірка доступу ходить у БД на кожне WS-повідомлення й кожні
  2 с без кешу (проти цілі 1000 користувачів), збій перевірки за 3 с закриває файл усім, кожен клієнт шле повний
  документ на збереження після чужих правок; (3) `~/module.build-next/test-results/` — 4 ГБ копій від його
  контейнерних прогонів: прибрати?; (4) винятки архітектури (цикл `ImageSection.tsx` ↔ `Properties.tsx`) спливають
  2026-11-13 — розв'язати цикл продуктовій сесії до того?
- 2026-10-13 — Паралельні сесії ([[parallel-claude-sessions]]; архітектурна — це Codex, уточнено 2026-10-15): архітектурна й продуктова сесії працюють в одному
  `~/module.build-next`, а спільний checkout wiki стоїть на гілці `ingest/module-build-executable-architecture` — туди
  ж ліг і запис про лінійки. Давати кожній сесії окремий worktree (код і wiki) чи лишати спільний з правилом «лише свої
  файли»?
- 2026-10-11 — створити репозиторій на GitHub; назва (`module.build-next` у `matviivdesign-dev`?). Поки лише локально.
- 2026-10-11 — з якого моменту старий module.build отримує лише виправлення.
- 2026-10-11 — хто з дизайнерів дає «щоденний список» задач і 3 найскладніші файли для перевірки паритету.
- 2026-10-11 — чи потрібен plugin API для сторонніх плагінів у новому застосунку.
- 2026-10-12 — документи як вкладення агента і бюджети ключа команди — робити в етапі 3 чи відкласти.
- 2026-10-13 — 3D у новому застосунку: живе 3D у Present (рух, камера за курсором) і скло на прозорому знімку шару
  відкладено; робити після модулів чи не треба зовсім.
- 2026-10-13 — 3D як у raspberry.luruke.com ([[2026-10-13-raspberry-3d-for-module-build]]): ставити «рівень 1» (імпорт
  GLB/KTX2, текстури й sheen, HDRI, пост-обробка, софтбокси) у план після модулів етапу 4? Запропонований порядок після
  розмови про Meshy: імпорт GLB → світло і пост → генерація з фото через Meshy (API, ~30 кредитів за модель) → моделювання
  в редакторі (3D-текст, скруглення). Богдан попросив «зафіксуй у wiki», явного «так, робимо» не було. Чи буде Blender у
  пайплайні — без нього «така сама» малина неможлива, лише імпорт готової.
- 2026-10-13 — Animate у новому застосунку: подивитись на своїй машині (Arc), чи грає сцена без артефактів — у headless
  Chromium на знімках була чорна смуга, яку рушій не малює (композитинг знімка); і чи потрібні живі 3D-шари у сцені.
- 2026-10-13 — Figma у новому застосунку: перевірити на своїй машині справжній ⌘C з Figma desktop і плагін «Link to
  module.build» проти нового мосту. Порт той самий, що й у старого Figma link (9003): поки працює новий міст, старий
  лінк не підніметься — лишати так? Приклад «⌘C/⌘V дуже погано переносить макет» (2026-10-09) тепер є з чим порівняти.
- 2026-10-13 — Бібліотеки в новому застосунку (Fonts, Icon Library, Ref Library): у старому видаляти могли лише автор або
  власник / адмін команди, у новому — будь-хто з команди; лишати так до переїзду? І подивитись на своїй машині: шрифт
  команди у тексті, Lucide з Iconify (мережа), вставку картинок і лінків у Ref Library.
- 2026-10-13 — Що далі після етапу 4: хвости модулів (Sitemap простори / нотатки / контекст — простори, нотатки й Z
  зроблено 2026-10-15, контекст чекає рішення про документи; Nodes мінімапа й агент, 3D
  живе у Present, Animate 3D-шари і прекомпозиція, решта старих e2e-перевірок), етап 5 (компоненти, Variables, стилі,
  прототипи, експорт) чи етап 6 (сервер і переїзд)? Без відповіді за планом іде етап 5. Пішов 2026-10-13: компоненти,
  перший зріз (`f777a72`); питання лишається — зупинятись на хвостах модулів чи етапі 6, чи йти етапом 5 далі.
- 2026-10-13 — Компоненти: перевірити на своїй машині ⌘K, вкладку Components, перевизначення, Reset, swap (ім'я
  компонента у Design), Update main і варіанти (⌘K на головному, випадайки на копії). Питання «що перше — swap /
  Update main чи Variables» знято того ж дня за замовчуванням: swap і Update main (`672433d`), варіанти (`79b6a29`) і
  бібліотеки між файлами (`b73b7bf`; «Share as library» у меню файлу, книжка у вкладці Components) зроблено; далі за
  планом Variables з режимами.
- 2026-10-13 — Перетягування: перевірити на своїй машині виправлення зникання (фігура з дошки з обрізанням тепер видна і
  лягає на сторінку чи в дошку під курсором, `27de72e`); сказати, якщо десь іще зникає — з якої дошки й куди тягнули.
- 2026-10-13 — Variables: перевірити вкладку й вікно (шестикутник ліворуч), прив'язку заливки / ширини через шестикутник
  на полі, режим дошки у Design; сказати, чи потрібні перші аліаси, проміжки розкладки чи імпорт токенів (`02dd59f`).
- 2026-10-13 — Стилі: перевірити закладку біля Fill (Save as style, список стилів), вкладку Assets і рядок Text style;
  сказати, чи потрібні стилі тіней і сіток та імпорт токенів зі старого модуля (`ca382bd`).
- 2026-10-13 — Прототипи: перевірити вкладку Prototype (стрілки, ручка на шарі, «Start a flow here») і Present з
  переходами та оверлеями; сказати, чи потрібні першими прокрутка в дошці, коментарі у viewer чи посилання назовні (`eb5811e`).
- 2026-10-13 — Тема й мови: перемкнути Light і Українську (меню акаунта або головне меню файлу) і сказати, чи
  годяться терміни (дошка, шари, ресурси, обведення) і чи потрібна мова за замовчуванням українська для всієї команди,
  а не за мовою браузера (`5e757c5`, `62ef853`).
- 2026-10-13 — Імпорт, коментарі, версії, пошук: імпортувати свій справжній `.penpot` з Penpot 2 (New ▾ › Import
  .penpot…); перевірити коментарі (@, крапки непрочитаного, дзвіночок), History (Save version, Show, Restore) і ⌘F;
  сказати, чи потрібні до переїзду дизайн-токени з .penpot і порівняння версій (`58b2a53`…`6091398`).
- 2026-10-13 — Запрошення в команду: у новому застосунку їх немає — другу людину в команду зараз можна додати лише в
  базі (так робить тест коментарів). Робити запрошення до переїзду (етап 6) чи команди переїдуть разом з людьми через
  `--mirror`?
- 2026-10-13 — Експорт і зображення: перевірити секцію Export (PNG / SVG / PDF, zip), ⇧⌘E, секцію Image (обрізка,
  корекції, Reset); сказати, чи SVG годиться для ваших іконок і чи треба обрізку прямо на полотні (`f82d2d0`, `39c1f78`).
- 2026-10-13 — Тестовий файл `slides-speed` (тестовий акаунт) без дошки S1 з 2026-10-11: відновити переімпортом із
  Penpot — це видалити пошкоджений файл у локальній базі й імпортувати знову. Робити?
- 2026-10-13 — Повернута група й пароль: повернути групу (кут у Design або кутовою ручкою) і подивитись рамку; змінити
  пароль у меню акаунта на дашборді (`b0e5476`, `af7071f`). Уточнення 2026-10-13: після [[module-build-access-boundary]]
  (`d8290d4`) protected HTTP/new WS admission перевіряє DB session без очікування 5-хвилинного кешу.
  Уже відкриті WS subscriptions не відкликаються миттєво; 5 хвилин не є їх гарантованим timeout. Оновлення 2026-10-15:
  після `970ccd5` відкриті файли перевіряються кожні 2 с; текст діалогу виправлено на «вихід одразу» (`c69071d`).
  ~~UI policy active access чекала погодження.~~ Вирішено 2026-10-13: «Можемо зробити як у фігмі» —
  локальна IndexedDB-чернетка замість RAM-only, offline окремо від revoke, recovery після перевірки прав;
  [[module-build-active-access]]. Це ще не рішення щодо конфліктів offline edits із version restore.
- 2026-10-13 — Лінійки, напрямні, сітки: увімкнути ⇧R, витягти напрямну з лінійки на дошку, подивитись розділ GUIDES
  (рядки, «+» із сітками) і піксельну сітку від 800 % (⇧'). Рішення до підтвердження: лінійки за замовчуванням
  вимкнені (у макетах їх немає; Penpot вмикає) — лишати так?; напрямні видно й без лінійок (свій перемикач ⌘'), бо
  GUIDES із макета додає їх і без лінійок; колір напрямних — макета `#f0567a`, не Penpot `#ff3277` (`bcddb3a`, `f97be79`).
- ~~2026-10-12 — Sitemap у новому застосунку: запропонований порядок і чи звужувати обсяг.~~ Вирішено 2026-10-12:
  Богдан «Роби все»; перший зріз у `3392be6` (2026-10-13), решта (простори, нотатки, контекст, Z) — після модулів,
  див. [[module-build-next]]. 2026-10-15: Z-лупа, нотатки й кілька мап зроблено (`cf83cfc`, `a249924`).
- 2026-10-15 — Sitemap: подивитись на своїй машині нотатку (N або кнопка на рейці, клік на полотні, автор унизу) і
  кілька мап (лінія «+» під останньою → «Sitemap 2», її бриф у Design, Delete sitemap у меню смуги, ⌘Z). Не
  перевірено у браузері Богдана.
- 2026-10-15 — Duplicate file: спробувати з меню застосунків, головного меню й картки дашборду (`067a7f9`); копія
  без коментарів оригіналу — як у Penpot; лишати так?

## module.build — старий, на Penpot (`~/module.build`)

- 2026-10-10 — push `main` (`018dd36`) і wiki: обидва незапушені; push лише за командою.
- 2026-10-09 — сервер Hetzner і домен; ключ API для команди (рішення «Hetzner, ключ на сервері» є, розгортання немає).
- 2026-10-10 — чи ховати посилання «Source code» (веде на заглушку, публічний репозиторій відкладено).
- 2026-10-10 — перевірити в Arc після перезавантаження вкладки: New File 7 і сліди після видалення.
- 2026-10-10 — що з модулів далі на старому (дошки, Animate, Sitemap, Nodes; «Modules…» на дашборді; спільні
  налаштування команди). Після рішення переписати (2026-10-11), можливо, знято — підтвердити.
- 2026-10-09 — Geist / Geist Mono в інтерфейсі старого. У новому застосунку Geist уже є; питання лишається тільки
  для старого.
- 2026-10-09 — «Help & info» поруч із прибраним «Power up your plan» — прибирати теж?
- 2026-10-09 — «⌘C/⌘V дуже погано переносить макет» — потрібен приклад (скопійований фрейм і посилання).
- 2026-10-07 — чи зникло мерехтіння сцени в Animate під час руху курсора часу.
- 2026-10-06 — продаж: що саме продавати (хостинг / пакет / встановлення й підтримка). Назва вирішена 2026-10-08.
- 2026-10-04 — стікери над світлим дизайном: кольори з бібліотеки «Pencil»? Потрібен скриншот.
- 2026-10-04 — чи додати лінійкам напівпрозору підкладку.

## Інші проекти

- 2026-10-01 (за [[me]]) — [[matviiv-video]]: DNS/CORS і прод-гілка Vercel.

## Сама wiki

- 2026-10-12 — wiki задумана як особиста, фактично на 95 % це журнал module.build: `me.md` стоїть на TBD у «Зараз»,
  «Areas», «Відкриті питання»; `themes/`, `decisions/`, `people/`, `journal/` порожні. Або почати класти особисте у
  `raw/` (щоденник, нотатки), або визнати wiki робочою і прибрати порожні розділи.
- 2026-10-12 — qmd: колекція `ddd-wiki` має update-cmd `git pull --rebase`, який падає на гілці без upstream і обриває
  `qmd update` для всіх колекцій. Прибрати команду (`qmd collection update-cmd ddd-wiki ''`) або дати гілці upstream —
  рішення за тобою, бо це налаштування робочої wiki.
