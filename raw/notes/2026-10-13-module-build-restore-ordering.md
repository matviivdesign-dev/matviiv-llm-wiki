# Backup + restore ordering — plan before implementation

Дата: 2026-10-13. Богдан: «Давай далі», після запропонованого захисту резервного копіювання й
відновлення від паралельних правок. Baseline коду 4aa3edb; wiki 93da8a4. Старий module.build не чіпати.

Перевірено: versions.restoreVersion спочатку викликає createVersion/currentState поза per-file turn,
а restoreLiveVersion бере turn лише для direct.transact. Між snapshot/DB insert і apply можуть пройти
інший restore або WS edit. Попередній backup тоді не є безпосереднім станом перед restore.

## MB-RESTORE-003: узгоджена серверна операція

- Використати існуючі document turns, не створювати другу чергу. Додати scoped live-document API,
  що утримує direct connection і per-file turn протягом async preparation, apply та спроби flush.
  Усередині scope — raw trusted transaction без повторного захоплення тієї самої черги.
- restoreLiveVersion має отримувати обов'язкову preparation-функцію. Production preparation
  повторно перевіряє pinned HTTP session/user/file після очікування, зберігає точний server-before
  snapshot у наявну History із synchronous_commit=on, і ще раз перевіряє доступ перед apply.
- Два restore одного файла виконуються послідовно; WS/reconnect і trusted direct edits не проходять
  між backup snapshot і apply. Інші файли не блокуються. Черга відпускається при кожній помилці.
- Backup failure => live state/revision не змінені, restored notice відсутній. Backup може залишитися
  після наступної відмови доступу/збою. Збій flush після apply зберігає контракт applied=true/saved=false;
  без автоматичного повторного restore, без rollback уже доставлених peer updates.
- Це single-process ordering, не ACID transaction між PostgreSQL і Yjs, не distributed lock і не захист
  від untransmitted client edits/raw writes поза composition. CRDT conflict policy не змінюється.
- Коментарі, restore revision, no-op semantics, local drafts, checkpoint copies, History UI й save receipts
  зберігаються. Named versions/autosaves не потребують нової схеми. Retention лишається чинним.

## Докази

Спершу failing regression з затриманим backup/конкурентною операцією. Далі isolated WS ordering,
два restore, помилки backup/store, інший файл, cleanup. Реальна owned PostgreSQL: HTTP restore з
затриманим insert, правильні backup snapshots, denied/revoked під час очікування, rollback/no apply,
200/202 без повтору операції. Попередні тести, type/architecture/generated docs і browser regression;
повторення на чистому коміті. Жодних live account/DB тестів, push, PR чи deploy.

## Межі

Серіалізація всередині одного процесу не блокує авторизаційні зміни в іншій DB transaction: recheck
скорочує TOCTOU, але не є атомарною permission+write операцією. Час очікування черги/DB pool та розміри
документів ще не обмежені погодженими NFR. Поки чекає запис backup/flush, same-file writes чекають;
клієнт може тимчасово показувати saving/timeout. Restore-декодування/довільні observer errors не
отримують загального rollback. Політика offline conflicts і production SLO — у wiki/waiting.md.
