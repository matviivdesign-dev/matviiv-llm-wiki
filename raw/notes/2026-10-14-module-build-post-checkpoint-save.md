# module.build-next save failure after checkpoint

2026-10-14. Богдан: «Наступне», після `7d242d0` та пропозиції перевірити помилку збереження
документа після успішного checkpoint. План до коду, не звіт про виконання.

Розширити existing access PostgreSQL suite та MB-RECOVERY-001/MB-PERSISTENCE-001. Власний disposable
PostgreSQL, production HTTP/session/WS/store adapters. Два synthetic випадки: 1k/cookie і 10k/raw-token.
Recovery-пара успішно commit, offline update доходить до live peers; далі injected document-save
metadata failure має відкотити bytes/modified time і повернути failed receipt без revision.

Чернетка, live peers та recovery-пара лишаються. Пізніші local/peer edits не губляться. Повторна
спроба при активному fault теж failed; після зняття fault save-only Retry записує поточний стан,
не повторює merge, не додає recovery-пару й не змінює вже підготовлені snapshots. Receipt hash
звірити з DB до cleanup. Повторне підтвердження без змін не повинно змінювати modified time;
fresh provider після natural unload має прочитати остаточний стан. Інший файл працює під час fault.

Reuse existing SQL fault control; додати test-only witness фактичного document-store failure,
не підміняти production auth/storage. Окремий SaveState unit regression: recovery notice не означає
saved і не прибирає failed status; Retry чекає нового відповідного receipt. Це не browser UI/IDB proof.
Спочатку негативний контроль без ввімкненого fault, потім справжня ін'єкція та повний прогін.
Якщо знайдеться runtime defect — окремий regression/fix, а не послаблення очікувань.

Перевірити unit/type/arch/generated docs та обидві owned PostgreSQL suites на чистому коміті;
browser додатково, якщо зміниться runtime/UI. Зберегти невдалі спроби та фінальні scalar reports.
Межі: не DB/process crash між commits, не багатосерверна атомарність, не soak/performance/SLO.
Кеш off, NFR/conflict policy не обираємо. Без push/PR/deploy/live DB/старого module.build;
чужі Sitemap/i18n/styles/e2e edits зберегти. План і результат у wiki окремо, пошук scoped.
