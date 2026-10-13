# module.build-next — shared application edit pipeline: contract before code

2026-10-13. Богдан: «далі роби». Продовження узгодженого roadmap після schema separation;
попередня вимога «перед тим зафіксуй все у wiki» залишається чинною.

Перевірено локально: code main 0372472a3a1910266707b453de594fe49e5879b3, wiki 5f9ba59.
Паралельні зміни uk.ts, styles.css, SitemapPage.tsx, sitemap-more.mjs не належать цьому зрізу.
Старий ~/module.build і live services не чіпаємо; push/deploy не авторизовані.

Обраний зріз MB-APPLICATION-001: винести спільну координацію Editor.step в пакет application.
UI-методи й agent apply_operations вже проходять через цей шлях. Document, History, Variables,
Styles інжектуються як наявні об'єкти; не створюємо дубльованих сховищ або generic command bus.

Контракт:
- application залежить від public model, не app/canvas/DOM; model/schema не залежать від application.
- Зберігаємо порядок: operations + override marking → group/grid maintenance → component sync →
  variables → styles. Ключ, tag, internal, empty batch, undo/redo і повернені повідомлення сумісні.
- Layout/boolean work повертається чергами ID + undo key; renderer виконує її в UI-адаптері.
- Headless apply не означає завершений renderer layout. internal не є permission bypass.
- Undo grouping не є atomic Yjs transaction; поточна partial-failure семантика не змінюється.
- Фіксуємо стару поведінку до extraction, додаємо failing architectural/behavioral tests, потім переносимо.
- Перевіряємо headless процес із blocked app/canvas, negative dependency rules, старі snapshots,
  реальні компоненти/variables/styles/групи/grid, UI/agent adapter й isolated browser undo/save.
- Повні tests/typecheck/arch/docs, clean checkout; exceptions не додаємо й policy не послаблюємо.

Не входить: весь Editor, renderer algorithms, server authorization, offline conflict policy,
production NFR, release infrastructure. Результатів реалізації на момент запису немає.
