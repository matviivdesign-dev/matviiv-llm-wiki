# module.build-next default runtime lifecycle

2026-10-14. Богдан: «далі», після Workspace rapid Retry (`dc6cadd`).
Наступний крок: перевірити звільнення пам'яті після reconnect без вимкнення фонової компіляції V8.

План до коду:

1. Відтворити constructor census на існуючих шести synthetic WS retry сценаріях у bounded fresh
   Node children зі звичайною компіляцією. Не міняти очікувані counts і не повторювати failed check до green.
2. Зберігати кожний результат, execArgv, revision/hash і перший mismatch. За потреби знімати heap лише
   власного synthetic child, не користувацького процесу; розрізняти count-time і snapshot-time evidence.
3. Відокремити утримання тестовим стендом, compiler roots та production lifecycle. Виправляти лише
   підтверджену причину, зі regression test; якщо збій не відтворився, не оголошувати його виправленим.
4. Перевірити tooling/tests/type/architecture на чистому коміті. Якщо змінюється runtime access/persistence,
   додатково прогнати owned PG і browser. Оновити wiki фактичним результатом та наступним кроком.

Критерії: відтворюваний default-runtime режим, обмежені ресурси/час, жодного прихованого compiler flag,
raw reports з усіх спроб, точні counts без ослаблення. Production cache вимкнений, speedup не заявляємо.
Не обираємо global memory budget, conflict policy чи NFR замість Богдана. Без push/PR/deploy/live DB,
без змін старого module.build; чужі Sitemap/i18n/styles edits зберігаємо.
