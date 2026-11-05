---
type: answer
title: "module.build наступні зміни архітектури"
created: 2026-11-02
updated: 2026-11-02
sources:
  - raw/projects/penpot-ai/2026-11-02-module-build-complete-audit-fixes.md
  - raw/projects/penpot-ai/2026-11-02-module-build-lifecycle-research.md
  - raw/projects/penpot-ai/2026-11-02-module-build-architecture-research.md
tags: [module-build, architecture, performance, research]
---
# module.build наступні зміни архітектури

> Оновлення 2026-11-02: конкретні відкриті дефекти виправлено локально в `5a10a12`;
> [[2026-11-02-module-build-complete-audit-fixes]]. Нижче — історичний зріз, не поточний open status.


Питання Богдана: «досліджуй далі як можна покращити та оптимізувати архітектуру проекту».
Найближчі зміни мають прибрати дубльовану роботу в медіа, читанні дерева й серверному кеші.
На runtime `eacfe7a` це перевірено двома локальними пробами; план і уточнення опису кешу закомічено як
**`952ce67`** на тій самій **`fix/audit-access-and-data`**. Runtime у цій сесії не змінено.
Проєкт — [[module-build]]; [джерело з кодом проб і сирими результатами](../../raw/projects/penpot-ai/2026-11-02-module-build-architecture-research.md).
Попередні впроваджені оптимізації — [[2026-11-02-module-build-performance]].

## Що відтворено

| Ділянка | Результат обох проб | Причина |
|---|---|---|
| Медіа | Два виклики для тих самих 12 картинок: **18 fetch**, максимум **12 одночасно** | Шість workers на кожен виклик; ресурс у черзі ще не позначено як зайнятий |
| Кешований preview | П'ять читань незміненого документа 10k: **5 серіалізацій, близько 10,3 МБ сумарно** | Стан кодується до перевірки кешу проєкції |
| Медіакеш після секунди | До expiry: **0** серіалізацій на 5 hits; після: **5**, хоча документ незмінний | У незмінного entry не оновлюється час перевірки |
| Глибокий експорт | Ланцюжок 1k проходить; **5k і 10k — RangeError** | Рекурсивний обхід переповнює стек |
| Цикл батьків | `pageTree` зберігає дві фігури, preview повертає лише сторінку | Два читачі використовують різні правила відновлення дерева |
| Місткість кешу | 33 набори сторінок одного файлу витісняють перший | Ліміт стосується 32 комбінацій файл/сторінки, не 32 файлів |

Для 10k вузлів медіана теплого preview-hit — **13,3 та 14,3 мс** у двох запусках.
Повернено той самий масив вузлів, тому це справді cache hit. 10,3 МБ — сума закодованих байтів,
не одночасна пам'ять і не мережевий трафік.

Проби синтетичні: справжні preview/model/Yjs; versions/share adapters замінені контрольованими функціями,
медіа — fake fetch і renderer stub. Це не виміри HTTP, PostgreSQL, GPU, WAN або місткості production.
Поріг переповнення стека залежить від runtime; звичайна сторінка з 5000 шарами не є ланцюжком глибиною 5000.

## Порядок архітектурних змін

### 1 Спільна черга медіа для редактора

Один `AssetScheduler` на життєвий цикл renderer володіє чергою, активними запитами та retry.
Усі ключі резервуються до першого await; повторний запит приєднується до наявного promise.
Покоління сторінки та scope доступу визначають споживачів: закриття старої сторінки не скасовує ресурс,
який потрібен новій. Браузерні fetch/ImageBitmap залишаються поза model/application.

**Критерій:** 12 картинок у двох викликах дають 12 fetch і максимум 6 одночасно; окремі набори також ділять ліміт.
Перевірити retry, новий scope після denial, dispose, пізній decode та очікування ресурсів перед експортом.
Viewport, thumbnails і GPU eviction — окремий крок після профілювання фото; semaphore не обмежує GPU-пам'ять.

### 2 Єдиний ітеративний читач дерева

Розвинути наявний `pageTree` у спільний обхід для export, HTML, preview і scene.
Явний стек прибере залежність від глибини JS-викликів; frame у контексті обходу прибере повторний пошук предків.
Почати з індексу на одну операцію. Постійний incremental index потребує власних правил інвалідації.

**Критерій:** експорт 10k-deep завершується зі збереженими порядком, parent/frame IDs і звичайними export hashes.
Preview зберігає allowlists і scope: ремонт циклу не може підтягнути приватну сторінку.
Перевірити cross-page parents, невідомі типи та вкладені image sources. Узгодити читачі через явну політику,
а не передавання сирого документа гостю.

### 3 Ревізія документа перед серіалізацією

Дешево отримувати identity/revision живого документа, перевіряти ключ проєкції й кодувати стан лише при зміні.
`server/persistence.ts` уже використовує цей принцип для підтвердженого save receipt.
Вміст preview, receipt збереження та право доступу залишаються різними сутностями.

**Критерій:** повторні live hits не створюють snapshots; зміна, новий Y.Doc і новий page scope оновлюють результат.
Перевірка link/file після storage await зберігається. Для закритих документів потрібен окремий узгоджений
DB revision/read contract; не кешувати їх за приблизним часом.
Перед інтеграцією: mutation-during-await, revocation, deletion, comments/assets, eviction, owned access-PG і guest browser.
Кількість entries та retained-byte budget — різні обмеження; байтову межу ще треба обґрунтувати вимірами.

### 4 Розділити Canvas і Workspace за відповідальністю

| Файл на `eacfe7a` | Рядків | Локальних runtime-залежностей | Викликів useEffect |
|---|---:|---:|---:|
| Workspace | 1663 | 69 | 60 |
| Canvas | 4080 | 42 | 29 |
| Dashboard | 1860 | 25 | 24 |
| Server API | 1312 | 33 | 0 |

Editor має 160 методів у 1652 рядках. Це концентрація відповідальностей, не вимір повільності.
Graph check: **374 модулі, 1568 локальних зв'язків**, з них 1359 runtime; винятків політики немає.
Високий fan-in публічного model index очікуваний. Hook counts охоплюють весь файл, включно з допоміжними компонентами.

Виділити scene synchronization, asset lifetime, interactions і shell/panel state.
Зберегти одного власника document/History/EditSession та undo keys для renderer completion.
Глобальні renderer/flush/asset waiters поступово передавати як session adapter під час виділення цих частин.

Canvas уже оновлює змінені фігури раз на кадр, але робить `findIndex` для кожного ID.
Map ID → slot може прибрати сканування, якщо коректно перебудовується після reorder/delete.
`useDocumentVersion` має 16 call sites; observer і batching уже спільні, але node-зміна сповіщає всіх.
Спершу React profile активної/прихованої сторінки, drag та AI batch; потім вузькі підписки зі стабільними snapshots.
Новий state manager для цього не обґрунтований.

### 5 Явні серверні сценарії та обмеження черг

Частина API вже розділена на routers/services. Решту file/share/media/version сценаріїв виносити малими порціями,
зберігаючи Hono middleware, resource IDs і актуальні права. Членство у workspace не замінює file authorization.

Document turns і persistence серіалізують операції на файл, але не мають власної межі довжини/байтів черги.
Це властивість коду, не відтворене production-перевантаження. Спершу вимірювати queued/active, wait time,
encode work та event-loop delay; потім вводити admission до мутації й коректне скасування очікування.
Ліміт WS payload або 10 PostgreSQL-з'єднань не обмежує всю чергу.

## Що зберегти та що ще не доведено

Зберегти Yjs, schema/model/application, спільний UI/AI EditSession, порядок операцій і commit receipts.
Потреба в microservices, заміні state library або Redis/LB replicas з цих вимірів не випливає.
Кілька серверів потребують document ownership/routing, shared assets, fencing і failover/durability tests;
[[2026-10-14-module-build-user-capacity]]. File-level media provenance — окремий security-пріоритет
[[2026-11-02-module-build-bug-audit]], який не закривається оптимізацією кешу.

На `952ce67`: **1075 unit PASS**, lint/typecheck/architecture/generated docs/diff PASS.
Тимчасові проби прибрано з checkout і збережено в raw з інструкціями відтворення.
Browser і PG suites для документаційного коміту не повторювали; production FPS, memory budgets і SLO не встановлено.
**План локально закомічений; runtime-фікси нових знахідок ще не реалізовані. Push/deploy не було.**

Продовження 02.11: [[2026-11-02-module-build-lifecycle-research]] — scheduler має враховувати споживачів і lifecycle,
а dashboard/chat потребують окремих identity/finalization guards. Нові знахідки ще не виправлені.
