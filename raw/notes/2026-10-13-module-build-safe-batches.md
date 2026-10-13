# module.build-next — safe operation batches, contract before code

2026-10-13. Богдан: «працюй далі», після результату application extraction і пропозиції виправити
пакети, що залишають часткові зміни без undo. Попередня вимога wiki-first зберігається.
Baseline code `a7d23c4`, wiki `f761f3b`; локальні паралельні Sitemap/uk/styles зміни не чіпаємо.

Перевірено Document.applyWithInverse, History.apply, EditSession.apply та встановлені Yjs/lib0:
операції виконуються в live Yjs transaction, помилка виходить до повернення forward/inverse, тому
History не бачить ранніх записів. Create також інтегрує node до обчислення fractional index.
Yjs transaction не є rollback; observer error може виникнути вже після запису.

Feature MB-BATCH-001. Намір: відхиляти невалідні model batches до live запису й не втрачати undo
успішного commit через observer error. Success semantics старих snapshots незмінні.

Контракт:
- Побудова плану всіх operations у послідовному тимчасовому стані. Copy-on-write overlay читає
  наявні nodes; не encode/decode або clone всього документа на кожен edit. Єдиний executor операцій,
  не друга незалежна реалізація create/update/move/delete.
- Invalid parent, цикл, malformed operation/properties або помилка fractional index: нуль live
  writes/notifications, незмінні nodes/Yjs state, undo/redo, pending renderer queues і stepKey.
- Create→update/move/delete усередині валідного batch, prefixes, missing-node no-ops, точні ID/order,
  inverse operations і старі fixture outputs зберігаються.
- Приймаємо переносні data properties (JSON-подібні дані й binary Uint8Array), відхиляємо функції,
  циклічні значення та runtime objects, які не є DTO, до commit. Це не повна schema-validation всіх полів.
- Live commit лишається property-level Yjs; не замінюємо Document, не snapshot-restore, не стираємо
  чужих concurrent updates. History entry реєструється до observer notifications; post-commit error
  явно відрізняється від rejected input і не втрачає можливість undo/redo.
- EditSession: rejected first batch не просуває stepKey/seq; помилка derived phase не оголошується
  rollback цілого application step. Уже завершені фази мають undo; renderer completion окремий.
- Agent apply_operations лишається послідовним: раніші успішні operations можуть лишатися при
  наступній помилці. Браузерний тест має перевіряти чесне повідомлення і undo, без blind replay.

Докази: failing invalid mixed batches; create/delete/move/order/alias і serialization checks;
pre-existing undo/redo/merge/tag; observer failure; peer не бачить rejected edits; derived-phase failure;
frozen success fixtures; відсутність full document cloning; actual UI/agent browser regression;
full type/test/arch/docs, clean commit checkout і isolated PostgreSQL regression.

Не обіцяємо rollback arbitrary user callbacks, process crash/OOM, атомарність усього AI turn або всіх
derived phases/renderer. Server auth, remote release gates, offline policy/NFR — окремі зрізи.
Нових architecture exceptions/послаблень checks, push/deploy чи змін старого module.build не буде.
