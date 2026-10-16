# module.build-next: repeated failure/retry on one live server

2026-10-14. Богдан: «далі». Продовження після default-runtime census `84257b9`:
перевірити повторні checkpoint failures і Retry без перезапуску сервера між циклами.

План до коду: розширити MB-LIFECYCLE-002 окремим real-WS diagnostic, перевикориставши
production composition, fixture/census/save protocol і bounded default-runtime child runner.
Один сервер і окремий anchor-файл живуть усі шість циклів. Reused/distinct target-файли,
з peer та без нього; кожен цикл має невдалий checkpoint, збережену чернетку та успішний Retry.
Додатковий denied retry не може застосувати зміни/викликати writer; після повернення дозволу
та сама чернетка має відновитися. Без shadow cache: перевіряємо поточний production path.

Критерії: failed checkpoint не змінює live/stored design; після Retry клієнти й store збігаються,
receipt відповідає записаним bytes; target природно unload і fresh provider перевіряє reload;
anchor редагується/зберігається між циклами. Counts після кожного циклу рівні live baseline,
після завершення — initial baseline. Перший mismatch зберігаємо без повторного census до green;
optional heap тільки власного synthetic process. Помилки сценарію не видаємо за memory leak.

TDD, повні локальні тести/type/arch/docs і bounded 1k/10k batch на чистому коміті.
Якщо runtime змін не буде, PG/browser не повторюємо; якщо виявиться runtime defect — окремий
regression/fix і відповідні PG/browser перевірки. Оновити canonical wiki фактичними результатами.
Це не multi-day soak, production auth/DB, speedup або доказ відсутності будь-яких витоків.
Старий intermittent retaining path невідомий; production cache вимкнений. NFR/budget/conflicts
не обираємо. Без push/PR/deploy/live DB, старого module.build і сторонніх Sitemap/i18n/styles edits.
