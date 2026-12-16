---
type: answer
title: module.build — повний ручний тест усього продукту
created: 2026-12-17
updated: 2026-12-17
sources:
  - raw/notes/2026-12-17-module-build-full-manual-test-ask.md
  - raw/notes/2026-12-17-module-build-confirmed-working.md
  - raw/notes/2026-12-16-module-build-prod-4d27201f.md
  - raw/notes/2026-12-16-module-build-account-card-prod.md
  - raw/notes/2026-12-16-module-build-test-site-password.md
  - raw/notes/2026-12-15-module-build-test-mix.md
  - raw/notes/2026-12-14-module-build-agent-opens-sites.md
  - raw/notes/2026-12-14-module-build-feedback-files.md
  - raw/notes/2026-12-14-module-build-feedback-and-blink.md
  - raw/notes/2026-12-13-module-build-settings-sheets.md
  - raw/notes/2026-12-13-module-build-account-detail-sheets.md
  - raw/notes/2026-12-13-module-build-two-factor-sessions.md
  - raw/notes/2026-12-13-module-build-providers-in-account.md
  - raw/notes/2026-12-13-module-build-run-panel-and-keys.md
  - raw/notes/2026-12-13-module-build-ade-settings-sheet.md
  - raw/notes/2026-12-13-module-build-libraries-overlay.md
  - raw/notes/2026-12-13-module-build-evening-batch.md
  - raw/notes/2026-12-13-module-build-ai-switcher-right-artboard.md
  - raw/notes/2026-12-13-module-build-browser-agent-slides.md
  - raw/notes/2026-12-13-module-build-ade-web-download-panel.md
  - raw/notes/2026-12-13-module-build-notify-admin-install-film.md
  - raw/notes/2026-12-13-module-build-update-plaque-sheets.md
  - raw/notes/2026-12-13-module-build-chats-into-one.md
  - raw/notes/2026-12-13-module-build-place-chats-saved.md
  - raw/notes/2026-12-13-module-build-agent-ask-card.md
  - raw/notes/2026-12-13-module-build-centre-chat-favorites.md
  - raw/notes/2026-12-13-module-build-release-1-2-60-paint-erase.md
  - raw/notes/2026-12-13-module-build-home-handoff-real-cause.md
  - raw/notes/2026-12-12-module-build-prod-release.md
  - raw/notes/2026-12-12-module-build-code-frame-live.md
  - raw/notes/2026-12-12-module-build-code-frame-ai.md
  - raw/notes/2026-12-12-module-build-open-fig-built.md
  - raw/notes/2026-12-12-module-build-agent-connected-everywhere.md
  - raw/notes/2026-12-12-module-build-ade-clone-folder.md
  - raw/notes/2026-12-12-module-build-download-shown.md
  - raw/notes/2026-12-08-module-build-day.md
  - raw/notes/2026-12-04-module-build-ade-app-open.md
  - raw/notes/2026-12-04-module-build-ade-worktree-buttons.md
  - raw/notes/2026-12-04-module-build-ai-providers-built.md
  - raw/notes/2026-12-03-module-build-ready-for-dev-built.md
  - raw/notes/2026-11-29-module-build-day.md
  - raw/notes/2026-11-28-module-build-night.md
  - raw/notes/2026-11-27-module-build-day.md
  - raw/notes/2026-11-18-module-build-cookie-consent.md
  - raw/notes/2026-11-18-module-build-waitlist-letter.md
  - raw/notes/2026-11-18-module-build-email-analytics.md
  - raw/notes/2026-11-06-module-build-features-and-prod-check.md
  - raw/notes/2026-11-06-module-build-blender-and-1-2-20.md
  - raw/notes/2026-11-05-module-build-comments-export-drag-deploy.md
  - raw/notes/2026-11-05-module-build-favorites.md
  - raw/notes/2026-11-05-module-build-home-screen.md
  - raw/notes/2026-11-03-module-build-forgot-password.md
  - raw/notes/2026-11-02-module-build-workspace-integrations.md
  - raw/projects/penpot-ai/2026-12-05-module-build-flow-map-session.md
  - raw/projects/penpot-ai/2026-11-25-module-build-day-session.md
  - raw/projects/penpot-ai/2026-11-20-module-build-styles-stamps-changelog.md
  - raw/projects/penpot-ai/2026-11-17-module-build-notes-browser-video-share-deploy.md
  - raw/projects/penpot-ai/2026-11-17-module-build-website-tool-rail-landing-padding-deploy.md
  - raw/projects/penpot-ai/2026-11-16-module-build-login-header-deploy.md
  - raw/projects/penpot-ai/2026-11-15-module-build-3d-states-events-session.md
  - raw/projects/penpot-ai/2026-11-14-module-build-ade-pipeline-hotkeys-mcp.md
  - raw/projects/penpot-ai/2026-11-09-module-build-delivery-11-06-to-11-09.md
  - raw/projects/penpot-ai/2026-10-15-make-files-session.md
  - raw/projects/penpot-ai/2026-10-13-prototypes-viewer-port.md
  - raw/projects/penpot-ai/2026-10-13-import-comments-versions-search-port.md
  - raw/projects/penpot-ai/2026-10-07-sitemap-session.md
tags: [module-build, testing]
---

Питання Богдана дослівно: «я говорю про тестування не тільки того що зробили недавно».

Зібрано з: [[module-build]], [[module-build-features]], [[module-build-next]], [[module-build-flow-map]],
[[module-build-animate]], [[module-build-pen3d]], [[module-build-sitemap]], [[module-build-make]],
[[module-build-durable-save]], [[module-build-testing]], [[answers/2026-12-13-module-build-test-plan]].

**Де тестувати.** Усе без позначки — на проді app.module.build і в Mac-застосунку 1.2.64 (прод `4d27201f`,
2026-12-16). Позначене «(тест)» є лише на test.module.build і в тестовому застосунку «module.build Test» (синій Mo);
ці пункти докладно розписані в розділі 10 [[answers/2026-12-13-module-build-test-plan]], тут — лише посилання
(§10.x). Пароль тестового сайту — файл `~/.config/module-build/test-password`. Не так — скрін і одне речення, що
бачиш. Пункти з «(неперевірено)» взято з записів сесій без окремого джерела в `raw/`.

**Що означає «авто».** Після пункту в дужках названо автотест, який перевіряє ту саму поведінку (файли з
`~/module.build-next-testmix/packages`). `fullstack.test.ts` і `production.test.ts` ідуть у CI на кожен пуш у main;
`*.test.ts` — юніт-тести. Сценарії `*.mjs` поки запускаються лише вручну на стенді (нічний прогін налаштовується), тож
«авто» біля .mjs означає, що скрипт є, а не що він недавно пройшов. Агента в сценаріях грає підставний Claude — якість
справжньої моделі лишається ручною. Вигляд, відчуття, звук і відео, а також Mac-застосунок по-справжньому — завжди руками.
«Частково авто» — логіку перевірено, решту (вигляд, справжній лист, справжній вхід) клацнути. Разом (2026-12-17):
89 повністю авто, 59 частково, 22 лише руками.

## 1. Сайт

- [ ] **Лендінг.** module.build (лендінг на головній). → Сторінка з меню-шапкою, промо, форма; на вузькому екрані не ламається.
  Нова історія «вікно апки» (тест, §10.1).
- [ ] **Шапка сайту з акаунтом.** Увійди й відкрий сайт. → Картка: ім'я, «Signed in», Open app, Download app,
  Account settings, Sign out (прод з 2026-12-16).
- [ ] **Кнопка кукі.** Закрий банер кукі. → Маленька кнопка в куті колонки поруч із Contact, не накладається.
- [ ] **Банер кукі вперше.** Нове вікно інкогніто → будь-яка сторінка сайту. → Банер; вибір запам'ятовується після (частково авто: consent.test.ts)
  перезавантаження, повторно не питає.
- [ ] **For companies.** /companies. → Сторінка для студій відкривається, лінк є в шапці.
- [ ] **Changelog.** /changelog. → Список релізів, англійською й українською; без назв інших продуктів. (частково авто: Changelog.test.ts)
- [ ] **Downloads.** /downloads. → Кнопка завантаження Mac-застосунку, файл качається. Без іконки й Release notes — (авто: site-downloads.mjs)
  лише на тесті (§10.16).
- [ ] **Privacy і Terms.** /privacy, /terms. → Відкриваються, з екрана входу є лінки на них.
- [ ] **Waitlist.** Залиш адресу у формі очікування. → Лист від Богдана з номером місця (від 50). (частково авто: signup-requests.test.ts, signup-requests.mjs)
- [ ] **Лист-запрошення.** Запроси нову адресу у воркспейс. → Лист з ім'ям, коротке посилання /i/… веде одразу на (частково авто: invitations.test.ts)
  форму реєстрації; мова листа — як у формі запиту.
- [ ] **Видалене посилання.** Відкрий посилання Share на видалений файл. → Зрозуміла сторінка «нема», без поломки.
  Відоме: там марна кнопка Reload (карта флоу, 2026-12-06).
- [ ] **Community на проді.** → Заглушка «Coming soon» (на тесті — працює).

## 2. Акаунт і вхід

- [ ] **Реєстрація поштою.** Нова адреса → Sign up. → Лист підтвердження; у бічній панелі картка «Confirm your
  e-mail address» з «Send the letter again», поки не підтверджено.
- [ ] **Вхід поштою і вихід.** → Потрапляєш на дашборд у свій останній воркспейс; Sign out повертає на вхід. (частково авто: password.mjs, pickTeam.test.ts)
- [ ] **Забув пароль.** «Forgot password» → лист → новий пароль. → Входить з новим, старий не працює. (авто: forgot-password.mjs)
- [ ] **Вхід через Google.** → Акаунт створено / знайдено, без пароля. (частково авто: desktop-signin.mjs)
- [ ] **Вхід у Mac-застосунок через браузер.** Mac → Sign in. → Відкривається браузер, після входу апка вже в (частково авто: desktop-signin.mjs)
  акаунті.
- [ ] **Блок після невдалих спроб.** П'ять разів поспіль неправильний пароль. → Вхід тимчасово блокується (авто: login-lock.test.ts)
  (неперевірено).
- [ ] **Двофакторка й активні сесії.** → Як у [[answers/2026-12-13-module-build-test-plan]] §4. (авто: two-factor.mjs)
- [ ] **SSO організації.** (Якщо є організація з SSO) вхід адресою домену. → Перекидає на провайдера SSO. (авто: organizations-sso.mjs)

## 3. Home і дашборд

- [ ] **Home за замовчуванням.** Після входу. → Home з промтом, фоном, кнопками під промтом; вкладка Recent. (частково авто: design-home.mjs)
- [ ] **Промт з Home.** Тип агента (Design / Website / App / SMM / Graphics) → промт → Enter. → Новий файл у своїй (частково авто: design-home.mjs)
  вкладці, агент одразу починає. Перевір і в Mac, і в браузері.
- [ ] **Recent.** Відкрий 2–3 файли. → Найновіші першими, мініатюри актуальні. (авто: dashboard-more.mjs, features.mjs)
- [ ] **Проєкти.** «+» біля Projects → новий проєкт; перейменуй, перемісти файл з проєкту в проєкт. → Одразу видно (частково авто: dashboard-more.mjs, dashboard-organise.mjs)
  в бічній панелі; довга назва обрізається «…».
- [ ] **Новий файл кожного типу.** New file → Design, Board, Slides, Nodes, 3D (Build — лише тест). → Кожен (частково авто: new-board-slides.mjs, one-page-files.mjs)
  відкривається своїм редактором, на дашборді — своя мініатюра.
- [ ] **Drafts.** Файл без проєкту. → Лежить у Drafts. (авто: design-home.mjs)
- [ ] **Duplicate / Rename / Delete файлу.** Меню картки. → Копія «… (copy)»; видалений — у Trash. (авто: duplicate.mjs, features.mjs)
- [ ] **Trash.** Віднови файл з Trash і видали назавжди інший. → Відновлений на місці, другий зник. (авто: dashboard-organise.mjs)
- [ ] **Favorites.** Зірочка на проєкті. → З'являється в Favorites, виділення одне. (авто: favorites.mjs)
- [ ] **Shared with me.** Хтось ділиться з тобою файлом або проєктом. → Він у Shared with me, ти не стаєш членом (авто: project-share.mjs, file-share.mjs)
  воркспейсу.
- [ ] **Пошук.** Пошук на дашборді за частиною назви. → Знаходить файли. (авто: dashboard-organise.mjs, dashboard-keys.mjs)
- [ ] **Імпорт.** Import → .penpot і .fig (або перетягни .fig на дашборд). → Новий файл, сторінки на місці, (частково авто: penpot-import.mjs, figmaBuild.test.ts)
  картинки завантажені. Компоненти з .fig розгорнуті, змінні й стилі — ні.
- [ ] **Синхронізація Home.** Створи файл в іншій вкладці / в колеги. → Home оновлюється сам, без перезавантаження.
- [ ] **Сповіщення.** Дзвіночок: згадка в коментарі, запрошення. → Запис з посиланням на місце. (частково авто: comments-full.mjs, comment-guest-mentions.mjs)
- [ ] **Перемикач воркспейсів.** Меню воркспейсу. → Особисті й організації окремо; перемикання міняє проєкти. (авто: teams.mjs, organizations-ui.mjs)
- [ ] **Картка Mac-застосунку.** У браузері на Mac. → Картка «module.build for Mac» над Trash, × ховає назавжди. (частково авто: desktop.test.ts)
- [ ] **Рейка Home: Design / ADE / MCP / Plugin / Download / Feedback.** → Див. §3 [[answers/2026-12-13-module-build-test-plan]]; (частково авто: dashboard-more.mjs, feedback.mjs)
  Feedback — нижче, розділ 7.
- [ ] **Бібліотеки: Fonts, Icons, Refs.** Завантаж шрифт, іконку, картинку в Refs. → Картка з'являється; деталі (частково авто: fonts.mjs, refs.mjs)
  плашкою на правій половині (Fonts, Icons), у Refs — бокова колонка; шрифт доступний у файлах.
- [ ] **Вузьке вікно.** → Кнопки шапки ховають слова, назва проєкту лишається.
- [ ] **Екран ADE у браузері.** Не в апці → ADE. → Mo, плитки Mac / Windows / Linux, Notify me. (частково авто: dashboard-more.mjs)
- [ ] **Завантаження.** Відкрий важкий файл. → Mo заповнюється знизу з відсотком, без білого екрана. (частково авто: boot.mjs)

## 4. Налаштування

- [ ] **Акаунт «листом».** Settings: General, Profile (фото з кадруванням), Notifications, AI providers, Stats, (частково авто: account.mjs, account-more.mjs)
  Delete account. → Кожен лист праворуч над дашбордом, збереження одразу (деталі — §4 плану).
- [ ] **Тема й мова.** Перемкни світлу / темну й українську / англійську. → Увесь інтерфейс, без темних плям у світлій. (частково авто: theme-a11y.mjs, i18n.mjs)
- [ ] **Гарячі клавіші.** (тест, §10.5). (авто: custom-shortcuts.mjs)
- [ ] **API-токени.** (тест, §10.11).
- [ ] **Воркспейс: General.** Назва, аватар. → Міняється в меню воркспейсу. (авто: teams.mjs, account-more.mjs)
- [ ] **Members і запрошення.** Запроси людину поштою з роллю, зміни роль, прибери. → Лист приходить; роль діє (частково авто: teams.mjs, workspace-boundaries.mjs)
  (viewer не редагує); прибраний втрачає доступ.
- [ ] **Share файлу.** Share → запроси поштою як viewer / editor; посилання. → Людина відкриває файл з правами ролі; (авто: file-share.mjs)
  коротке посилання /s/… відкриває файл.
- [ ] **Share проєкту.** Share на проєкті → адреса. → Проєкт з усіма файлами в «Shared with me» у тієї людини (авто: project-share.mjs)
  (неперевірено).
- [ ] **Ключ і підписка AI.** Settings → AI providers: підключи Claude (підписка через Mac) або свій ключ; ключі (частково авто: claude-keys.mjs, providers.test.ts)
  інших провайдерів. → Ключ видно лише останніми 4 символами; Mac бачить його без повторного введення.
- [ ] **Ключ воркспейсу.** Workspace settings → AI. → Рядок Workspace key у перемикачі AI біля артборда. (частково авто: claude-keys.mjs)
- [ ] **Пам'ять воркспейсу.** Workspace settings → Memory. → Записи агента видно, можна читати / видалити. (частково авто: wiki.test.ts)
- [ ] **Інтеграції GitHub і Vercel.** Workspace settings → Integrations → Connect GitHub, Connect Vercel. → Своє (частково авто: integrations.test.ts, make-deploy.mjs)
  вікно вибору акаунта; після повернення — «Connected»; список репозиторіїв.
- [ ] **Власні MCP-сервери агента.** Налаштування чату → «Your MCP servers» → https-адреса. → Агент питає дозволу (частково авто: servers.test.ts)
  перед викликом (Allow / Always / Don't allow) (неперевірено).
- [ ] **Connected agents (MCP без ключа).** (тест, §10.7). (авто: mcp-signin.mjs)
- [ ] **Вебхуки.** (тест, §10.11). (частково авто: webhooks.test.ts)
- [ ] **Організація.** /org: General, People, Workspaces, Rules, Audit, SSO. → Місця рахуються; правило «AI off» (авто: organizations.mjs, organizations-ui.mjs)
  вимикає агента в файлах; дії видно в Audit; SSO налаштовується по кроках.

## 5. Редактор Design

**Полотно й інструменти**
- [ ] **Рух полотна.** Колесо, Space + перетягування, щипок; Command + колесо, «+» / «−», Shift + 1 / Shift + 2. → (частково авто: zoom-steps.mjs, hand-stuck-command.mjs)
  Плавно, точка під курсором стоїть; рука не перемикається в зум (стара вада із залиплим Command).
- [ ] **Інструменти.** Frame (F), прямокутник, еліпс, лінія, стрілка, перо, олівець, текст, картинка, Code. → (авто: tools.mjs, design-bar.mjs)
  Малюють, після малювання — назад до Move; варіанти інструментів відкриваються стрілкою.
- [ ] **Пресети Frame.** Frame → список розмірів. → Фрейм потрібного розміру. (авто: layout-fields.mjs)
- [ ] **Пресети, коротше перо, Paint і Erase.** (тест: [[answers/2026-12-13-module-build-test-plan]] §6). (частково авто: path-paint-erase.mjs)
- [ ] **Виділення.** Клік, Shift + клік, рамка, Command + клік у глиб групи, подвійний клік. → Ховер-рамка синя, (частково авто: select.mjs, canvas-picking.mjs)
  назва фрейма підсвічується.
- [ ] **Трансформації.** Тягни, змінюй розмір, обертай (курсор обертання біля кута), Shift тримає пропорції. → (авто: transform.mjs, gaps.mjs)
  Прилипання до пікселя й до сусідів, червоні відстані.
- [ ] **Option.** Виділи шар, тримай Option. → Відстані до внутрішнього фрейма; Option + перетягування — копія. (авто: option-drag.mjs, distances.mjs)
- [ ] **Перетягування в / з фрейма.** Шар за межі фрейма й назад. → Не зникає під час руху, стає дитиною потрібного (авто: drag-drop.mjs)
  фрейма.
- [ ] **Undo / Redo.** Command + Z, Shift + Command + Z після кожного з дій вище. → Повертає крок у крок. (авто: edit.mjs, structure.mjs)
- [ ] **Копіювання.** Command + C / V, Command + D, Shift + Command + V (на місце виділення), Shift + Command + R. → (авто: paste-over.mjs, desktop-paste.mjs)
  Як очікується; вставка файлу з Finder і картинки з браузера.
- [ ] **Арифметика в полях.** У W набери `100*2`. → 200. (авто: calc.test.ts)
- [ ] **Лінійки й напрямні.** Shift + R. → Лінійки; з них тягнуться напрямні. (авто: rulers-guides.mjs)
- [ ] **Контури.** Command + Y. → Режим контурів, компоненти фіолетові. (авто: outlines.mjs)
- [ ] **Мінімапа і масштаб.** Капсула «− % +», мінімапа внизу ліворуч. → Клік по мінімапі переносить вид. (авто: minimap.mjs)
- [ ] **Edit / Preview.** Перемикач зверху або «\\». → Панелі зникають; Escape повертає. (авто: penpot-toggles.mjs, preview-mode.mjs)

**Шари й сторінки**
- [ ] **Layers.** Перейменування подвійним кліком, перетягування в дереві, сховати / закріпити, групування (авто: layers.mjs, layers-more.mjs)
  (Command + G) і розгрупування. → Полотно слідує за деревом.
- [ ] **Пошук шару.** Пошук на панелі інструментів. → Знаходить і виділяє. (авто: search.mjs)
- [ ] **Pages.** «+» → Design page / Board page / Sitemap page / Nodes / Divider; перейменуй, перетягни. → Розділювач (авто: pages.mjs, one-page-files.mjs)
  — лінія з підписом, клік нікуди не веде.

**Властивості**
- [ ] **Fill / Stroke.** Колір, градієнт, картинка; `#rrggbbaa`; піпетка. → Колір видно на полотні одразу. (авто: fill.mjs, color-more.mjs)
- [ ] **Картинка в заливці.** Вкладка Image → Rotate and flip, Adjust (експозиція, контраст…), Reset. → Оригінал (частково авто: image-edit.mjs)
  вертається.
- [ ] **Пунктир Dash / Gap, обведення по сторонах.** (тест, §10.9, §10.12). (авто: engine-sides-limits.mjs, effects.mjs)
- [ ] **Радіус, прозорість, blend.** → Змінюються, у коді ті самі значення. (авто: design-more.mjs, inspect.mjs)
- [ ] **Ефекти.** Тінь, внутрішня тінь, blur, кілька тіней. → На полотні й в експорті; великий фрейм з ефектами (авто: effects.mjs, drag-effects.mjs)
  тягнеться без гальм. Відоме: повільна зміна розміру з ефектами — відкрите питання.
- [ ] **Constraints.** Left / Right / Center / Scale, змінюй розмір батька. → Діти поводяться за прив'язками. (авто: constraints.mjs)

**Текст**
- [ ] **Набір і стилі.** Шрифт, вага, розмір, міжрядковий (Multiplier / % / px), трекінг, вирівнювання, регістр. → (авто: text-props.mjs, fallback-fonts.mjs)
  Новий текст одразу з рамкою; українські літери в усіх рядках.
- [ ] **Додаткові налаштування тексту.** Картка advanced. → Значення застосовуються. (частково авто: text-trim.mjs)
- [ ] **Шрифти.** Свій шрифт з Fonts. → Є у списку шрифтів файлу. (авто: fonts.mjs)
- [ ] **Контури тексту.** Convert to Outlines, Command + E (Flatten). → Кириличні рядки всі на місці. (авто: flatten.mjs)
- [ ] **Списки в тексті.** (тест, §10.8). (авто: text-lists.mjs, text-lists.test.ts)

**Stack (автолейаут)**
- [ ] **Shift + A.** На шарах і на фреймі з лейаутом. → Обгортає, напрям за тим, як стоять шари; без стрибків; (авто: layout-more.mjs, stack-direction.test.ts)
  діти лишаються Fill.
- [ ] **Hug / Fill / Fixed, gap, padding.** → Розміри поводяться очікувано; край фрейма прилипає до вмісту. (авто: auto-layout-panel.mjs, resize-to-fixed.mjs)
- [ ] **Min / max.** (тест, §10.12). (авто: engine-sides-limits.mjs)

**Компоненти, стилі, змінні**
- [ ] **Компонент.** Command + K, копія, перевизначення в копії, Update main. → Копія з позначкою на назві, фіолетова; (авто: components.mjs)
  зміна головного доходить до копій.
- [ ] **Бібліотека.** Share as library → в іншому файлі підключи, встав компонент; зміни в бібліотеці. → «N copies to (авто: library.mjs)
  update» → Update переносить зміни.
- [ ] **Стилі кольору й тексту.** Створи, застосуй з Assets / плашки стилю. → Клік на плашку відкриває список стилів; (авто: assets.mjs, style-edit.mjs)
  ручна правка відв'язує.
- [ ] **Змінні.** Variables → колекція, режими, Color / Number / String / Boolean; прив'язка в полях. → Найповніше — (авто: variables.mjs, variables-bind.mjs)
  тест (§10.4, §10.10, §10.14); на проді — базова таблиця й прив'язки з полів.

**Експорт**
- [ ] **Export.** Секція Export: PNG / JPG / SVG / PDF / AVIF, масштаби, суфікс, кілька рядків. → Файли без (авто: export.mjs, pdfMerge.test.ts)
  архіву; кілька PDF — окремі або один.
- [ ] **Shift + Command + E.** → Діалог експорту всього вибраного. (авто: export.mjs)
- [ ] **Код.** Вкладка Code / Inspect: CSS, HTML, Copy as CSS. → Значення збігаються з панеллю; `@keyframes` для (авто: inspect.mjs, code-gen.test.ts)
  анімованих шарів.

**Прототип і показ**
- [ ] **Prototype.** Вкладка Prototype: зв'язок на іншу дошку (push, overlay), потік. → Стрілки на полотні. (авто: prototype.mjs)
- [ ] **Present.** ▶ → перегляд: клік за зв'язком, Back, overlay закривається поза ним, стрілки між дошками, Escape. (авто: viewer.mjs, prototype-more.mjs)
- [ ] **Версії.** History → Save version з назвою → зміни → Restore. → Файл як був; коментарі лишились. (авто: versions.mjs)

**Animate**
- [ ] **Анімація з меню.** Вкладка Animate → Fade / Slide / Grow… на шар. → Грає в таймлайні. (авто: animate.mjs)
- [ ] **Ключі.** Секундомір → ключі позиції, масштабу, обертання, прозорості, розміру; ручки розміру на полотні. → (авто: animate.mjs, animate-size.mjs)
  Ромби на доріжці; рамка виділяє кілька ключів.
- [ ] **Сцена й експорт.** Scene settings → розмір → Export MP4 / WebM / GIF. → Відео відповідає таймлайну. (частково авто: animate.mjs)
- [ ] Відоме: шар із ключами розміру всередині такого самого ще розтягується; прив'язок right у CSS нема.

**3D, шейдери, код**
- [ ] **3D-файл.** Фігури, світло, Move / Rotate / Scale (W / E / R), Objects, Scenes. → Сцена на все вікно, Command + Z (авто: pen3d.mjs, pen3d-tools.mjs)
  працює.
- [ ] **Стани й події 3D.** Стан об'єкта + подія (клік / наведення). → У Preview переходить між станами. (авто: pen3d-states.mjs)
- [ ] **3D у макеті.** Кнопка 3D / картка 3D scenes → перетягни сцену на полотно. → Шар-знімок; у Present сцена жива. (авто: pen3d-layers.mjs, pen3d-view.mjs)
- [ ] **Blender.** 3D-сторінка в Mac-апці без Blender. → Планка «немає Blender» з посиланням і «Перевірити ще раз». (авто: blender-needs.mjs)
- [ ] **Шейдер-шар.** Додай шейдер. → Рухається на полотні й у Present. (авто: shader-layers.mjs)
- [ ] **Кодовий фрейм.** Інструмент Code після Frame → кнопка AI → запит. → Агент кодить у фреймі. Деталі нових змін — (частково авто: code-frame-agent.mjs)
  тест §10.2.
- [ ] **Website на полотні.** Інструмент Website → адреса. → Жива сторінка у фреймі. (авто: site-canvas.mjs)
- [ ] **Ready for dev.** Виділи дошку → «Mark ready for dev». → Синя позначка dev; в ADE — плашка з пропозицією (авто: ready-for-dev.mjs, ade-ready-for-dev.mjs)
  worktree; після зміни дизайну — нове сповіщення.

**Великі файли**
- [ ] **Швидкість.** Відкрий найбільший файл, зум і скрол, розгорни Layers. → Без підвисань; вставка SVG на тисячі (частково авто: many-layers.mjs, shadow-zoom.mjs)
  контурів не гальмує файл.

## 6. Інші типи файлів

- [ ] **Board.** Стікери (кольори, автор), фігури, стрілки, олівець, текст; сітка точок; Export image (Shift + Command + E). (авто: board-basics.mjs, board-tools.mjs)
  → Масштаб і місце зберігаються після перезавантаження; мінімапа є.
- [ ] **Slides.** → Як у [[answers/2026-12-13-module-build-test-plan]] §7; плюс ▶ показ на весь екран, стрілки, Escape. (авто: slides.mjs, slides-more.mjs)
- [ ] **Sitemap page.** Бриф → Generate sitemap; Enter / Backspace у секціях; перетягування сторінок; Set as home page; (частково авто: sitemap.mjs, sitemap-more.mjs)
  Navbar / Footer глобальні. → Агент будує мапу, Command + Z працює.
- [ ] **Nodes.** Порожня сторінка → ноди Prompt / File / Image, з'єднання, запуск. → Картинка в Image. (частково авто: nodes.mjs, nodes-view.mjs)
  Відоме: на проді генератора картинок нема (огляд 2026-12-02), тож Run може не дати результату.
- [ ] **Build-файл (колишній Make).** (тест: вимкнено на app.module.build) Опиши застосунок → прев'ю праворуч, (авто: make.mjs, make-deploy.mjs)
  Phone / Tablet / Desktop; Deploy у GitHub + Vercel; Edit mode.

## 7. Спільна робота

- [ ] **Курсори.** Той самий файл у двох акаунтах. → Курсор із табличкою, у кожного свій постійний колір; правки (авто: presence.mjs, user-colors.mjs)
  видно одразу.
- [ ] **Плашка людей і Following.** Клік на аватар. → Твій вид іде за ним, чип «Following…»; Escape або свій рух (авто: follow.mjs)
  вимикає.
- [ ] **Коментар.** C → клік → текст з @згадкою. → Точка з аватаркою; згаданий отримує сповіщення. (авто: comments.mjs, comments-full.mjs)
- [ ] **Коментар областю.** Протягни рамку в режимі коментаря. → Коментар на область (не на 3D-сторінках).
- [ ] **Відповіді, реакції, emoji, картинки.** → Будь-який emoji, картинка у відповідь (Shift + Command + K); (авто: comment-media.mjs, comment-writing.mjs)
  ліміт 5000 знаків; ненадіслані слова лишаються, якщо закрити.
- [ ] **Колонка коментарів.** All / Yours / Mentions, Resolve. → Фільтри працюють. (авто: comments-panel.mjs)
- [ ] **AI-коментар і Apply.** Режим ✦ AI або Apply на коментарі. → Агент править, «Applied» + Undo повертає. (авто: comments-panel.mjs, comment-composer.mjs)
- [ ] **Сховати коментарі.** View → Hide comments. → Бульбашки зникли. Групи коментарів при віддаленні — тест §10.9. (авто: main-menu.mjs, comment-groups.mjs)
- [ ] **Відеокоментар.** Кнопка коментаря → Video → 3-2-1 → запис з камерою й мікрофоном, пауза, Stop → надіслати. → (частково авто: video-comments.mjs, video-share.mjs)
  Інший бачить і чує без тріску; Share під відео дає посилання /v/…, дивитися може будь-хто.
- [ ] **Feedback.** Рейка → Feedback: текст, файли, запис екрана → Send. → Приходить в адмінку (Feedback). (авто: feedback.mjs)

## 8. AI

- [ ] **Підключення агента.** Без підключення відкрий чат. → Картка Connect; після підключення на дашборді відкритий (авто: agent-connect.mjs)
  файл бачить його без повтору.
- [ ] **Чат воркспейсу, Memory, файлу, браузера.** → [[answers/2026-12-13-module-build-test-plan]] §1–2; нове меню чатів (частково авто: dashboard-chat.mjs, desktop-browser-chat.mjs)
  — тест §10.15.
- [ ] **Агент малює в файлі.** «Зроби лендінг кав'ярні». → Шари з'являються наживо, курсор агента з табличкою, (частково авто: agent.mjs, agent-cursor.mjs)
  кроки в чаті; Command + Z відкочує хід.
- [ ] **Виділене в контексті.** Виділи шар → «зроби темнішим». → Над полем плашка виділеного; міняє саме його. (частково авто: agent-page-context.mjs)
- [ ] **Референс.** Встав картинку / PDF у чат. → Агент бачить і використовує. (частково авто: agent-documents.mjs, attachment-imports.mjs)
- [ ] **Перемикач AI біля артборда.** Провайдер, модель, effort; My / Workspace key. → Наступний хід іде цією (частково авто: effort.test.ts, providerModel.test.ts)
  моделлю.
- [ ] **Типи агента.** Website / App / SMM / Graphics. → Результат під тип (сайт секціями, пост квадратом…). (частково авто: agent-kinds.mjs, kinds.test.ts)
- [ ] **Варіанти.** 2–3 варіанти. → Окремі артборди поруч. (частково авто: frame-ai.mjs)
- [ ] **Картка питань.** Розмите прохання. → Питання карткою з варіантами. (авто: agent-ask.mjs, AskCard.test.ts)
- [ ] **Агент відкриває сайт.** У Mac: «імпортуй сайт <адреса>». → Сторінка шарами в файлі. Анімації при скролі — тест (частково авто: desktop-site-import.mjs, page-read-settle.mjs)
  §10.3.
- [ ] **Протухлий вхід Claude.** (Якщо трапиться) → Картка «увійти знову», а не сирий 401. (частково авто: errorWords.test.ts)
- [ ] **Ліміт GitHub.** (Якщо трапиться) → Зрозумілий текст «GitHub isn't taking more requests…».

## 9. ADE

- [ ] **Проєкти.** New project / Clone / Add repository. → Питає теку; проєкт у лівій панелі; проєкти воркспейсу (частково авто: ade-new-project.mjs)
  видно всім з обличчями, хто в них.
- [ ] **Worktree.** Новий worktree → Push, Update / Merge main, Open in, Preview, Delete. → Кожна кнопка робить своє; (частково авто: desktop-tasks.mjs)
  Delete питає.
- [ ] **Чат ADE.** Завдання агенту в worktree. → Пише код у своїй теці; терміналом, перевірками, app_open користується
  сам; результат відкривається у вкладці.
- [ ] **Провайдери в меню моделей.** → Підключені зі своїми моделями, решта ведуть у Settings. (частково авто: providers.test.ts)
- [ ] **Перший чат worktree.** Додай іншу вкладку. → Порожній перший чат не зникає.
- [ ] **Terminal.** Відкрий термінал. → Працює, без «posix_spawn failed». (частково авто: desktop-tasks.mjs)
- [ ] **Run panel.** (тест) Запусти dev-сервер. → Вивід і адреса.
- [ ] **PR.** Відкрий PR з worktree. → PR у GitHub воркспейсу, картка PR у чаті.
- [ ] **Ready for dev → ADE.** Дошка з позначкою dev. → Плашка «відкрити worktree»; агент бачить дизайн. (авто: ade-ready-for-dev.mjs)
- [ ] **Агент правит дизайн.** З ADE: «зміни колір кнопки в макеті». → Правка у відкритому файлі Design; закритий (авто: ade-design-edit.mjs, design-relay.test.ts)
  файл відкривається вкладкою.
- [ ] **Delete project.** ••• → Delete project. → Зникає з ADE, тека й гілки на диску лишаються; поки агент працює —
  відмовляє з причиною.
- [ ] **Agents після Quit.** Command + Q, поки агент працює. → Апка ховається й закривається, коли агент закінчить. (авто: ade-keeps-working.mjs)
- [ ] **Налаштування ADE «листом», Plan mode.** (тест: лише тестова апка).
- [ ] **Design ↔ ADE.** → §3 і §10.13 плану. (частково авто: ade-overlay.mjs)

## 10. Mac-застосунок

- [ ] **Вкладки.** Кілька файлів, Home, ADE, браузер. → Command + T / W, перетягування вкладок; позначка «агент працює» (частково авто: desktop.mjs, desktop-busy.mjs)
  на вкладці; клік по файлу на Home відкриває з першого разу.
- [ ] **Вкладка браузера.** Адреса або пошук, назад / вперед. → Сторінки відкриваються. (авто: desktop-browser.mjs)
- [ ] **Capture і перетягування.** Option + 2 / 3 / 4 (Area / Visible / Page); тягни картинку зі сторінки. → Картка: (авто: desktop-browser.mjs)
  зберегти в Refs або на полотно.
- [ ] **Import з вкладки браузера.** → Питає, в який файл; сторінка шарами там, де її показав браузер, з лініями. (авто: page-import.mjs)
- [ ] **Чат біля сторінки.** → §2 плану. (авто: desktop-browser-chat.mjs)
- [ ] **Оновлення.** Коли вийде нова версія. → Плашка «Update Ready»: Install and Restart / Install on next launch; (частково авто: desktop-update.mjs)
  перезапуск з новою версією. Плашка з Mo — тест.
- [ ] **Завантаження.** Plugin / будь-яке завантаження. → Finder відкривається з виділеним файлом. (частково авто: desktop-downloads.mjs)
- [ ] **Відеокоментар у Mac.** → Перший раз питає мікрофон; запис іде. (авто: desktop-video.mjs)
- [ ] **Release notes / About.** Меню застосунку. → Відкриваються. (частково авто: desktop-whats-new.mjs, password.mjs)
- [ ] **Перезапуск.** Закрий апку з відкритими файлами й ADE. → Після запуску вкладки відновлені. (частково авто: desktop.mjs)
- [ ] **Тестова апка поруч.** «module.build Test» (синій Mo). → Відкриває test.module.build, не прод.

## 11. Збереження й надійність

- [ ] **Статус збереження.** Зміни щось. → «Saving…» → «Saved»; після перезавантаження все на місці. (авто: fullstack.test.ts, save-state.test.ts)
- [ ] **Без інтернету.** Вимкни Wi-Fi, працюй, увімкни. → «Offline», потім «Saved», нічого не загубилось. (авто: save-resilience.mjs, local-drafts.mjs)
  Повтори й режим лише для перегляду — тест §10.6.
- [ ] **Дві вкладки.** Той самий файл у двох вкладках, правки в обох. → Обидві бачать зміни одна одної. (авто: edit.mjs)
- [ ] **Закриття з незбереженим.** Command + Q у Mac одразу після правки. → Питає «Leave this file?» або дочікується (частково авто: desktop.mjs)
  збереження (перевірка ще відкрита у [[waiting]]).
- [ ] **Видалений файл в іншій вкладці.** → Банер одразу (на тесті — §10.6). (частково авто: save-state.test.ts)
- [ ] **Reduce motion.** macOS → Accessibility → Reduce motion → відкрий меню редактора. → Меню у вікні, не за краєм
  (на стенді відкривались за вікном; у Mac не перевірено).

**Не тестуємо: лише локально.** Шейдер-панель з рейки (`feat/shader-picker`), стани шару (`feat/hana`), гілки файлу
(`feat/file-branches`), назва «Stack» в усьому інтерфейсі (`feat/stack-name`), Duplicate у свої Drafts, Start with a
prompt у Nodes, сірі моделі Codex (`2f8f6463`), промо-фільм на лендінгу, шапка сайту плитками.
