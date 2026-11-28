---
type: theme
title: Перенос старих перевірок знаходить справжні баги нового застосунку
created: 2026-10-15
updated: 2026-11-05
sources:
  - raw/projects/penpot-ai/2026-11-05-codex-canvas-components-audit.md
  - raw/projects/penpot-ai/2026-11-05-codex-canvas-audit-continuation.md
  - raw/projects/penpot-ai/2026-11-05-module-build-canvas-audit.md
  - raw/projects/penpot-ai/2026-11-04-figma-image-storage-sources.md
  - raw/projects/penpot-ai/2026-11-04-module-build-image-storage-research.md
  - raw/projects/penpot-ai/2026-11-04-module-build-offsite-backup-plan.md
  - raw/projects/penpot-ai/2026-11-03-module-build-capacity-followup.md
  - raw/projects/penpot-ai/2026-11-03-module-build-role-pricing.md
  - raw/projects/penpot-ai/2026-11-03-module-build-subscription-economics.md
  - raw/projects/penpot-ai/2026-11-03-module-build-server-economics.md
  - raw/projects/penpot-ai/2026-11-02-module-build-commercial-assessment.md
  - raw/projects/penpot-ai/2026-11-02-module-build-production-deploy.md
  - raw/projects/penpot-ai/2026-11-02-module-build-deploy-rehearsal.md
  - raw/projects/penpot-ai/2026-11-02-module-build-single-server-resources.md
  - raw/projects/penpot-ai/2026-11-02-module-build-measured-optimization.md
  - raw/projects/penpot-ai/2026-11-02-module-build-complete-audit-fixes.md
  - raw/projects/penpot-ai/2026-11-02-module-build-server-media-research.md
  - raw/projects/penpot-ai/2026-11-02-module-build-lifecycle-research.md
  - raw/projects/penpot-ai/2026-11-02-module-build-architecture-research.md
  - raw/projects/penpot-ai/2026-11-02-module-build-performance.md
  - raw/projects/penpot-ai/2026-11-02-module-build-bug-audit.md
  - raw/projects/penpot-ai/2026-10-17-shader-layers-drag-fixes.md
  - raw/projects/penpot-ai/2026-10-23-package27-pen3d-sitemap-nodes-slides.md
  - raw/notes/2026-11-05-module-build-e2e-check-all.md
  - raw/notes/2026-11-05-module-build-canvas-feel.md
  - raw/projects/penpot-ai/2026-10-15-grid-picker-palettes.md
  - raw/projects/penpot-ai/2026-10-13-module-tests-animate-nodes-parity.md
  - raw/projects/penpot-ai/2026-10-15-sitemap-notes-spaces-server-fix.md
  - raw/projects/penpot-ai/2026-10-15-pen3d-parity.md
  - raw/projects/penpot-ai/2026-10-15-slides-zoom-lens-board-parity.md
tags: [module-build, testing]
---

У [[module-build-next]] модулі старого module.build (Animate, Nodes, Sitemap, Pen 3D, Slides, дошка) вже мали свої
e2e, менші за старі, і пункт 8 етапу 4 [[module-build-rewrite-plan]] — пройти решту старих перевірок модуль за
модулем — виглядав як хвіст. У кожному модулі цей прохід знаходив не лише непокриті перевірки, а й справжні баги, яких
власні тести нового застосунку не ловили. Джерела — записи сесій 2026-10-13 і 2026-10-15 у шапці.

## Що повторюється

- Своя e2e модуля зелена, а стара перевірка на тій самій поведінці падає: бракує дрібниці (переклад, клавіша) або
  поведінка ламається в місці, куди свої тести не ходили (перезавантаження, undo, повторний показ).
- Частина знахідок — поза модулем: падіння спільного сервера, вибір сторінки після перезавантаження.

## Приклади з джерел

- 2026-10-13 — Animate і Nodes: неперекладені рядки в завантаженні й меню вузлів
  (`raw/projects/penpot-ai/2026-10-13-module-tests-animate-nodes-parity.md`).
- 2026-10-15 — Sitemap: неперекладені рядки панелі Add, бракувало Z-лупи; новий e2e двічі поклав спільний dev-сервер —
  необроблена відмова перевірки доступу (`58934d4`;
  `raw/projects/penpot-ai/2026-10-15-sitemap-notes-spaces-server-fix.md`).
- 2026-10-15 — Pen 3D: жива сцена в Present перестворювалась кожні ~1,5 с (`raw/projects/penpot-ai/2026-10-15-pen3d-parity.md`).
- 2026-10-15 — Не стара перевірка, а характеризаційний тест архітектурного треку: перенос комірок сітки з Penpot додав
  перестановку шарів у злитий крок, і тест показав давню ваду undo — пізніші зворотні операції йшли після ранніх
  (`8a7ae28`; `raw/projects/penpot-ai/2026-10-15-grid-picker-palettes.md`, [[2026-10-15-recapture-fixture-on-intended-change]]).
- 2026-10-15 — Дошка: зсув стрілками не був кроком undo — ⌘Z стирав останню фігуру; файл після перезавантаження завжди
  відкривався на першій сторінці (`raw/projects/penpot-ai/2026-10-15-slides-zoom-lens-board-parity.md`).
- 2026-10-23 — Nodes: перевірка «вид той самий після перезавантаження» (стара `ai-flow-view`) показала, що після
  reload вид не ставився взагалі — ні збережений, ні fit: документ ще не прийшов, а вид уже «поставлено» (`7ab594d`).
  Pen 3D: нова перевірка «Scene's view, потім Done» знайшла інерцію камери після скидання (`5664483`).
- 2026-10-23 — `nodes.mjs` падав непомітно ~10 днів: його не ганяли масово (через ComfyUI), а після того як типовою
  стала вкладка Agent, його клік «у порожнє місце» потрапляв у поле чату (`3ad67dc`; `raw/projects/penpot-ai/2026-10-23-package27-pen3d-sitemap-nodes-slides.md`).

- 2026-10-17 — Не стара перевірка, а перший дотик Богдана: шейдерні шари мали 65/65 зелених e2e, а перетягування шару й
  скраб повзунка одразу показали баги (рух лишався на старому місці; повзунок ховав рух). Свої тести перевіряли стани у
  спокої, не посеред жесту (`c520fb5`; `raw/projects/penpot-ai/2026-10-17-shader-layers-drag-fixes.md`).

## Те саме з власними e2e (2026-11-05)

Тести, які після зміни не проганяли, відстають від продукту. У двох сесіях за день повний прогін знайшов таке:
- **Застарілі тести.** Панель звузили 2026-10-31. Подвійний клік відкриває редактор шляху. У меню додався пункт.
- **Справжній баг.** ⌥⌘H у Preview з 2026-11-02 відкривав «Історію» під схованим інтерфейсом.

Джерела: `raw/notes/2026-11-05-module-build-e2e-check-all.md`, `raw/notes/2026-11-05-module-build-canvas-feel.md`.

## Що з цього випливає

Кількість e2e на модуль не каже, наскільки модуль готовий: старі перевірки ходять в інші місця. Відкрите питання —
чи проходити так само решту (Nodes: мінімапа, правки агентом) до того, як братись за етап 6 ([[waiting]]).

## Доповнення 2026-11-02

[[2026-11-02-module-build-bug-audit]]: 1061 unit і 4 browser tests пройшли, але нові probes знайшли сім багів.
Це вже не перенос старих тестів: per-file access був покритий, а bulk move/trash і взаємодія cleanup з чужим Undo — ні.
Повторюється межа висновку: зелені тести засвідчують перевірені сценарії, а не повноту поведінки.

02.11, наступний прохід: [[2026-11-02-module-build-performance]] — старий full-stack сценарій створення файлу
виявив ранній клік без результату під час завантаження проєктів. Контрольована затримка справжнього запиту
перетворила випадкове падіння на відтворюваний тест; виправлено доступність кнопки, не збільшено timeout (`eacfe7a`).

02.11, [[2026-11-02-module-build-architecture-research]]: тест одного asset in-flight був зелений, але два виклики
з чергою по 12 картинок дали 18 fetch. Широкий export-тест не виявляв переповнення стека глибокого дерева.
Узагальнення перевірки залежить від форми даних і перекриття життєвих циклів, не лише від кількості вузлів.

02.11, [[2026-11-02-module-build-lifecycle-research]]: тест фінального save з idle-черги не покривав ACK старого in-flight запису.
Перестановка двох completion змінює результат; guard початкового loading не захищає від старої відповіді іншого workspace.

02.11, [[2026-11-02-module-build-server-media-research]]: пряма заборона private asset не покриває підставний reference у доступному файлі;
тест JSON не покриває Yjs decode, а порожня 304-відповідь не доводить відсутність читання байтів на сервері.

02.11, [[2026-11-02-module-build-complete-audit-fixes]]: виправлення доступу перевірено разом із дозволеним copy/library/export,
а не лише забороною витоку. Старий 413 з уже готовим final snapshot виявив ще один порядок втрати даних.

02.11, [[2026-11-02-module-build-measured-optimization]]: оптимізація черги виявила reuse старої receipt між файлами/документами;
окремий catch-and-retry тест спіймав регресію самого coalescing. Менше jobs не може замінити доказ правильного запису.

02.11, [[2026-11-02-module-build-single-server-resources]]: кількість queue slots треба звіряти з реальними службовими повідомленнями;
256/file відмовляли100 hot sessions,512 пройшли. Саме видалення native image record не доводить GL cleanup;
перевірені handles і export pixels дають окремі докази.

02.11, [[2026-11-02-module-build-deploy-rehearsal]]: після merge новіших змін старий browser-тест виявив
перенесення History з вкладки в меню; збережено всі recovery assertions. Окремо rehearsal backup/migration
виявив дефіцит історичних provenance-даних: зелена збірка не робить live-міграцію сумісною.

Пізніше 02.11, [[2026-11-02-module-build-production-deploy]]: дозволений cutover виконано з явним відомим обмеженням.
Backup integrity, delivery і legacy availability — різні результати:227 файлів цілі,14 прив’язок недоступні.

02.11, [[2026-11-02-module-build-commercial-assessment]]: регресійні/навантажувальні перевірки підтверджують лише свої сценарії.
Готовність продавати потребує окремого доказу користі, оплати й повторного використання; тестовий лічильник цього не доводить.

03.11, [[2026-11-03-module-build-server-economics]]: навіть реальні low-load CPU/RAM metrics не встановлюють user-capacity.
Фіксовані ресурси дешево діляться на платників, але30повних копій множать storage; сценарій витрат потребує retention і пікових тимчасових файлів.

03.11, [[2026-11-03-module-build-subscription-economics]]: покриття сервера двома платниками не дорівнює окупності продукту.
Комісії, support time, AI та вартість заміни відписок змінюють поріг; усі припущення відокремлені від фактичних рахунків.

03.11, [[2026-11-03-module-build-subscription-economics]]: при $7/$20 важливі склад команди й одна комісія за її рахунок.
Пороги потрібно рахувати за paid-role mix і support cost, а не лише загальною кількістю акаунтів.

03.11, [[2026-11-03-module-build-server-economics]]: навіть server-side heap/document не є RAM/user або capacity.
Потрібно враховувати одночасні унікальні файли, тимчасові копії й затримки; малий pilot target не видавати за tested limit.

04.11, [[2026-11-03-module-build-server-economics]]: успішне завантаження бекапа ще не доводить відновлення БД разом із медіа.
Скорочення локального retention має спиратися на перевірений restore; перенесення full copies не усуває remote duplication.

04.11, [[2026-11-04-module-build-image-storage]]:36,74% повторного payload доведено hash census, але це не unused media.
Фізична дедуплікація має зберегти логічні права/історію; previews додають storage заради меншого трафіку, а LOD не замінює derivatives.

04.11, [[2026-11-04-module-build-image-storage]]: API hash/reuse не доводить глобальну фізичну дедуплікацію.
Figma high-res може бути вже зменшеним імпортом; не плутати швидкий display pipeline з архівом оригіналів.

05.11, [[2026-11-05-module-build-canvas-audit]]: 630 цільових тестів проходять, але нові fault/race probes відтворюють
13 прогалин. `arch:check` перевіряє граф, тоді як 64 MiB у контракті вже розходяться з 128/256 MiB у коді.
Бюджет і lifetime потребують перевірки поведінки на межах page switch, preview, export та failure.

05.11, продовження того ж аудиту на `a04b24b`: контракт restore обіцяє очищення pending renderer work,
але його тест перевіряє лише reflow/bools. Нова перевірка text measure знаходить пропущену чергу.
Окремо загальна document queue губиться або псує geometry при споживанні Canvas однієї сторінки.
Потрібні перевірки повноти сімейства робіт і їхніх власників, а не лише наявності окремих reset-викликів.

05.11, третій прохід [[2026-11-05-module-build-canvas-audit]]: незалежні зміни властивостей у різному порядку
дають різні nested component copies, хоча звичайні sync tests проходять. До перевірок залежностей потрібні
перестановки незалежних операцій і кілька рівнів вкладення. Graph PASS також залежить від resolution:
workspace links у сусідній checkout приховали частину локальних edges; незмінений APP-AC1 виявив це.
