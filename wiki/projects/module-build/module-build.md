---
type: project
title: "module.build"
created: 2026-10-03
updated: 2026-11-26
status: active
sources:
  - raw/projects/penpot-ai/2026-11-26-module-build-protection-session.md
  - raw/projects/penpot-ai/2026-11-26-module-build-api-keys-security-check.md
  - raw/projects/penpot-ai/2026-11-26-module-build-audit-rollout.md
  - raw/projects/penpot-ai/2026-11-25-module-build-audit-pass-2-session.md
  - raw/projects/penpot-ai/2026-11-25-module-build-audit-fixes-session.md
  - raw/projects/penpot-ai/2026-11-25-module-build-day-session.md
  - raw/projects/penpot-ai/2026-11-25-module-build-system-audit.md
  - raw/projects/penpot-ai/2026-11-23-module-build-load-test.md
  - raw/projects/penpot-ai/2026-11-23-pressbuilder-module-build-video.md
  - raw/notes/2026-11-21-module-build-paddle-signup-site-check.md
  - raw/notes/2026-11-20-module-build-promotion-mcp-new-models.md
  - raw/projects/penpot-ai/2026-11-20-module-build-sasha-feedback-effects-drag.md
  - raw/projects/penpot-ai/2026-11-20-module-build-styles-stamps-changelog.md
  - raw/notes/2026-11-18-module-build-posthog-fresh-project.md
  - raw/notes/2026-11-18-module-build-analytics-actions.md
  - raw/notes/2026-11-18-module-build-analytics-gaps-closed.md
  - raw/notes/2026-11-18-module-build-cookie-consent.md
  - raw/notes/2026-11-18-module-build-consent-stats.md
  - raw/notes/2026-11-18-module-build-waitlist-letter.md
  - raw/notes/2026-11-18-module-build-email-analytics.md
  - raw/projects/penpot-ai/2026-11-18-module-build-dashboard-chat-sidebar-dark-icon-deploy.md
  - raw/projects/penpot-ai/2026-11-18-module-build-mac-1-2-36-mo-landing.md
  - raw/projects/penpot-ai/2026-11-16-module-build-next-steps-deploy.md
  - raw/projects/penpot-ai/2026-10-11-rewrite-research-and-plan.md
  - raw/projects/penpot-ai/2026-10-03-build-session.md
tags: []
---
# module.build

Свій дизайн-застосунок з вбудованим AI-агентом: Богдан пише задачу в чаті, і Claude малює прямо у відкритому файлі.
Почався 2026-10-03 як локальний Penpot з чатом у стилі Pencil (`raw/projects/penpot-ai/2026-10-03-build-session.md`);
з 2026-10-08 називається **module.build** (раніше penpot-ai; що навмисно лишилось зі старою назвою — [[module-build-setup]]).
2026-10-11 вирішено переписати все: старий застосунок на Penpot — `~/module.build`, новий свій — `~/module.build-next`
([[module-build-rewrite-plan]], `raw/projects/penpot-ai/2026-10-11-rewrite-research-and-plan.md`). Історія сесій і всі
давніші стани хаба — [[module-build-log]]; питання до Богдана — лише в [[waiting]]. Батьківська сторінка — [[me]].

## Мета

- Чат як у Pencil, де можна підключити **свого** Claude — через підписку Claude Code або API-ключ («опціонально через
  api і не через api»).
- Спершу — для команди ~10 дизайнерів на власному сервері ([[module-build-setup]]); 2026-10-09: «Можеш все фіксанути.
  І підготувати продукт до проду і спільного використання». Сервер — Hetzner (рішення 2026-10-09,
  [[module-build-decisions]]), прод на ньому з 2026-11-02 ([[2026-11-02-module-build-production-deploy]]).
  Продаж — [[module-build-selling]].

## Зараз (2026-11-26)

- **Захист ключів і копій** (2026-11-26, вечір): на його «спочатку робимо захист і тоді 8 наступний пунктів» —
  live `0e7abf47` і `36660c7d` (22:49, 23:34): відкриті бандли копій більше не лишаються на диску (30 старих прибрано після репетиції
  відновлення, диск 63 → 37 ГБ), копія перед релізом запечатана, окремий `KEY_SEAL_SECRET` з ротацією (`reseal.ts`),
  «востаннє використано» на ключі, листи при зміні ключа. Ранковий огляд помилявся: Storage Box працював з 22.11.
  З восьми покращень зроблено перф-пін у гейті, інструкцію «сервер з нуля», uptime-монітор Sentry; решта чекає його
  рішень — [[2026-11-26-module-build-protection-and-eight-points]] (там і викатка).
- **День 2026-11-25** (`raw/projects/penpot-ai/2026-11-25-module-build-day-session.md`): на проді лист-запрошення за
  його дошкою (`e251b45f`: коротке посилання, ім'я, українська) і плашка Mac-апки (`bad344fe`, поки в кутку). Локально
  10 комітів чекають «так»: плашки бічної панелі за дошкою «Sidebar · notices», реєстрація за запрошенням без
  підтвердження пошти, стилі тексту в одиницях Units, сітка під час перетягування. Ще локально: Polygon і Star,
  проекти ADE окремо для кожного акаунта, Auto layout → Stack. Не знайдено, чому клік по файлу в Mac-апці інколи лишає
  на дашборді. Підкреслення як у Figma — почато. Деталі — [[module-build-log]].
- **Другий прогін багів** (2026-11-25, 23:05–23:57): сім read-only аудитів поверх виправленого коду — 55 знахідок,
  46 закрито 42 комітами (я + три агенти у своїх worktree), гейт локально зелений, запушено в `main` (`091eed40`),
  гейт `mac.yml` зелений другою спробою (00:22; перша впала під навантаженням Mac).
  Найгостріше з нового: три дірки в ще не запущеному `deploy.sh` першого прогону, Cmd+Q убивав агентів ADE до питання
  «Leave / Stay», «Apply all» віддавав чужий коментар агентові як інструкцію. Викочено разом з першим прогоном
  2026-11-26: прод о 01:26 (live `091eed40`), Mac 1.2.49 о 01:34 — [[2026-11-25-module-build-audit-pass-2]].
- **Аудит системи й архітектури — виправлено** (2026-11-25, увечері): усі 20 знахідок аудиту `e251b45f`
  ([[2026-11-25-module-build-system-audit]]) закрито 20 комітами в гілці `fix/audit-2026-11-25` від `bad344fe`;
  на його «викочуй все» запушено в `main` (`c58dea32`, з версією Mac 1.2.49), гейт зелений (22:36); прод і Mac
  викочено 2026-11-26 о 01:26 і 01:34 разом з другим прогоном — [[2026-11-25-module-build-audit-fixes]]. Найбільше — модель: створити 10 000 шарів 732 мс замість 6 771, продублювати — 3,1 с замість
  35; сервер: шаблони через чергу імпорту, деплой з відкатом; ADE від свого акаунта; `arch:check` знову зелений.
  Гейти зелені (typecheck, lint, 1 473 юніти, pipeline, arch:check); три e2e-скрипти червоні й до гілки (стенд без
  мосту). Що ще й рішення, які я прийняв сам, — [[module-build-log]] і [[waiting]].
- **Місткість** (2026-11-23, тест на test.module.build, `main` `8dbc376f`): один Node тримає 100 людей, що водять
  курсором, на 62 % ядра; межа — 200–300. До перших 100 людей сервера досить; ризик — один сервер без копій поза ним і
  без сповіщень — [[2026-11-23-module-build-load-test]].
- **Відео** (2026-11-23): ролик у PressBuilder, який знімає AI, змонтовано як у фільмі; коментарі на кадрах —
  [[module-build-video]]. Богдан ще не дивився.
- **Прод** (`main` `7ab4d24c`, 2026-11-20): відгуки Саші — стилі ефектів і сіток, ] і [, заміна виділеного тексту,
  меню; блок Styles у Design; перетягування фрейма з ефектами без лагу (рушій, `b9f70e4f`). Уночі перед тим
  (`1621a75f`): стилі з назвою одразу, штампи під коментарями, changelog до 1.2.40.
- **Аналітика й листи** (18–19.11, `main` `e8606d74`): PostHog з нуля, лише після згоди в cookie-банері; згоди — у
  своїй базі й адмінці. «Ранній доступ» замість черги: номер від 50 і лист від Богдана з подарунком — стікерами Мо в
  Telegram.
- **Дашборд і Mac** (2026-11-18): AI-чат справа на дашборді (`395e145e`; справжній Claude у ньому ще не пробували),
  бокова панель за артбордом; Mac 1.2.36 (`bae74954`) з іконкою Мо. Маскот у центрі лендингу — локально `36b26baa`.
- **3D** (2026-11-16): 3D-гілки злито в `main` і викочено; останнє — сцени зі Spline (сервер на `d0c09e6`). Деталі —
  [[module-build-pen3d]].
- **Продаж** (2026-11-21): Богдан заповнював форму продавця (судячи з полів — Paddle), чи завершена — невідомо; сайт
  перевірку ще не пройде: немає цін, Refund Policy й оплати в Terms (`main` `c761735f`) — [[module-build-selling]].
- **Готовність** (огляд 2026-11-16): альфа й пілот за рахунком — так, відкритий запуск — ні; CI не запускається через
  оплату GitHub — [[2026-11-16-module-build-launch-readiness]].
- **Відкрите** (2026-11-20): повільна зміна розміру з ефектами, New file на дашборді «не відкриває» — у [[waiting]].
  2026-11-25: підкреслення — вирішено робити; одиниці line height у списку стилів — зроблено локально (`6414aca8`).

## Наступний крок (2026-11-26)

- Після викатки захисту (2026-11-26): покласти `KEY_SEAL_SECRET` у 1Password; раз на квартал — репетиція
  відновлення своїм ключем age; відповісти на питання з [[waiting]] (Blender, стори, `SHUTDOWN-AC10`, гілки, 2FA, KMS).
- Після викатки аудиту (2026-11-26, 01:34; [[2026-11-25-module-build-audit-pass-2]]): рукою перевірити Cmd+Q у Mac
  1.2.49 з незбереженим файлом і робочим агентом (Stay → Leave; сценарій у [[waiting]]) і глянути Sentry за перші
  години проду на `091eed40` (42 коміти другого прогону поверх 21 першого).
- Викатка (2026-11-25): «так» на 10 комітів `feat/desktop-app-plaque` і Mac-реліз з рядками журналу вкладок; окремо —
  `feat/stack-name`, `feat/ade-per-account` (спершу сервер), `feat/polygon-star` ([[waiting]]).
- Продаж (2026-11-21): Богдан вирішує ціни й строк повернення — тоді сторінка цін, Refund Policy і розділ про оплату в
  Terms ([[module-build-selling]], [[waiting]]).
- Просування (2026-11-20): MCP у маркетплейсах Claude Code і Cursor і пост у день нової моделі —
  [[2026-11-20-module-build-mcp-marketplaces-model-day-posts]]; огляд конкурентів — [[2026-11-20-design-tools-promotion]].
- З 2026-11-18: подивитися маскота на лендингу й вирішити про пуш `36b26baa`; перевірити чат дашборду на справжньому
  Claude; вирішити про «рев'ю» в ньому. Питання — у [[waiting]].

## Огляди

Останній огляд — [[2026-11-26-module-build-protection-and-eight-points]] (захист зроблено й викочено; Storage Box був
з 22.11; з восьми покращень чотири з половиною, решта — його рішення); перед ним
[[2026-11-26-module-build-api-keys-security]] (захист ключів користувачів: що є, ризик у копіях, план до KMS); перед ним [[2026-11-25-module-build-audit-pass-2]] (другий прогін: 7 аудитів, 55 знахідок, 46 виправлено),
перед ним [[2026-11-25-module-build-audit-fixes]] (виправлення всіх 20 знахідок аудиту, по пунктах), ще раніше
[[2026-11-25-module-build-system-audit]]; того ж дня порівняння з pen.dev і Paper —
[[2026-11-25-pen-dev-paper-collaboration-engine]] (2026-11-25: аудит системи й архітектури, 20 знахідок, що
виправляти першим); перед ним [[2026-11-23-module-build-load-test]] (скільки людей тримає один сервер — 100 активних
на 62 % ядра), далі [[2026-11-20-design-tools-promotion]] (просування pen.dev, Paper та аналогів); стан продукту — [[2026-11-16-module-build-launch-readiness]]. Давніші огляди — під їхніми датами в
[[module-build-log]] і в [[index]].

## Сторінки проєкту

- [[module-build-log]] — журнал сесій, найновіше зверху; сюди винесено історію хаба (2026-10-12 і 2026-11-22)
- [[2026-11-25-module-build-audit-pass-2]] — другий прогін багів 2026-11-25: 7 аудитів, 55 знахідок, 46 виправлено 42 комітами; рішення мої, ризики, що пропущено, викатка
- [[2026-11-25-module-build-audit-fixes]] — виправлення 20 знахідок аудиту 2026-11-25 по пунктах: що було, що змінено (файли, коміти), виміри, перевірки, викатка
- [[module-build-video]] — ролики про module.build у PressBuilder: AI знімає апку, монтаж як у фільмі, коментарі на кадрах
- [[module-build-ade-mcp-2026-11-14]] — 13–14.11: новий ADE злито в `main`, хоткеї на проді, MCP з термінала локально; виміри вартості
- [[module-build-release-2026-11-09]] — викочено 06–09.11: Enterprise, SSO, аудити, вкладка браузера, Mac 1.2.24; що не перевірено
- [[module-build-codex-canvas-audit]] — аудит полотна від Codex для Claude Code (2026-11-05): сценарії, критерії, архів
- [[module-build-pen3d]] — Pen 3D: сцени, 3D-шари, Blender, Spline-подібні стани й матеріали
- [[module-build-parity]] — перенос до 100 %: пакети й прогрес звірки зі старим модулем
- [[2026-11-02-module-build-measured-optimization]] — ресурси, React, черги, 100-session workload і межі результату
- [[2026-11-02-module-build-complete-audit-fixes]] — реалізовані виправлення, перевірки й міграція старих медіа
- [[2026-11-02-module-build-architecture-research]] — відтворені архітектурні слабкості та п'ять етапів покращення
- [[2026-11-02-module-build-performance]] — виміряні оптимізації дерева, експорту й стартового JS; серверні та GPU обмеження
- [[2026-11-02-module-build-bug-audit]] — аудит 2026-11-02: сім відтворених багів, докази, репродукції й порядок виправлення
- [[module-build-remaining-scope]] — що лишилось до 1 в 1 (2026-10-17): 226 пунктів по пакетах 26–29, план імпорту 28a–28h
- [[module-build-handoff]] — як іншій сесії продовжити перенос: де що, чужі зміни в дереві, тести, коміт без чужого, запис у wiki
- [[module-build-next-audit]] — аудит усього `~/module.build-next` (2026-10-17): 40 знахідок за рівнями, перевірки, що не читали
- [[module-build-executable-architecture]] — план, критерії готовності й результати перевірюваної архітектури нового застосунку
- [[module-build-durable-save]] — наступний зріз: підтверджений запис, помилки БД, retry без повторного restore
- [[module-build-schema-separation]] — модель без залежності від рендерера: контракт, перевірки й стан
- [[module-build-application-edits]] — спільний apply правок у renderer-independent application
- [[module-build-safe-batches]] — невалідні пакети без запису, надійне undo після помилок observers
- [[module-build-access-boundary]] — доступ на HTTP і нових WS-сесіях
- [[module-build-active-access]] — active WS guards і локальні чернетки
- [[module-build-setup]] — Docker/Colima, compose, nginx, launchd, команди; ціна сервера для команди
- [[module-build-architecture]] — як чат вбудований, пісочниця, провайдери, міст, браузер, розкладка
- [[module-build-features]] — усі функції чату й переробленого UI
- [[module-build-decisions]] — рішення з причинами
- [[module-build-gotchas]] — помилки, на які натрапили, і як виправили
- [[module-build-testing]] — тести й що реально перевірено
- [[module-build-open-issues]] — що лишилось і ідеї
- [[module-build-figma-import]] — перенесення макетів і дизайн-систем з Figma (дослідження 2026-10-04)
- [[module-build-selling]] — чи можна продавати: MPL-2.0 дозволяє, але своя назва, відкриті патчі Penpot, Claude за правилами Anthropic (дослідження 2026-10-06); стан для продажу (2026-11-09), Paddle і вимоги до сайту (2026-11-21)
- [[module-build-animate]] — режим Animate: анімації з меню й ключові кадри як в After Effects, таймлайн, вхід усередину блоків, сцена зі скролом, експорт відео, що вміє Claude, обмеження
- [[module-build-renderer]] — WebGL-полотно: як ми стоїмо між Penpot і рендером, що змінює наша збірка, виміри, як перезібрати
- [[module-build-make]] — Make-файли: робочий застосунок, який будує агент, як у Figma Make (2026-10-15, `e1c1983`)
- [[module-build-sitemap]] — Sitemap-сторінки: мапа сайту з логікою Relume (сторінки деревом, секції, глобальні Navbar / Footer, генерація Claude), чого з Relume немає
- [[module-build-flow]] — Nodes-файли: ноди, що роблять картинки (у коді — flow)
- [[module-build-3d-research]] — дослідження open-source 3D-редакторів як Spline (2026-10-07)
- [[module-build-architecture-audit]] — аудит архітектури 2026-10-09: як влаштовано, що добре, 11 головних ризиків, проблеми по шарах, план, що вже виправлено
- [[module-build-editor-panels]] — макети панелей і дашборду з Claude Design (2026-10-09…10, злито в `main` 2026-10-10): етапи з комітами, що зроблено, що свідомо інакше, тести, як подивитись
- [[module-build-rewrite-plan]] — план переписування: етапи 0–7 і їхній стан
- [[module-build-next]] — новий застосунок: що є, як влаштовано, як запустити, чого немає
- [[module-build-linkedin]] — пости для LinkedIn
