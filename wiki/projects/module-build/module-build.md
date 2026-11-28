---
type: project
title: "module.build"
created: 2026-10-03
updated: 2026-11-28
status: active
sources:
  - raw/notes/2026-11-28-module-build-night.md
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

## Зараз (2026-11-28)

- **Ніч 2026-11-28** ([[2026-11-28-module-build-night]]):
  - Сайт: хедер і меню, /downloads, ролик ADE на все вікно без пропущених кадрів, без .dmg на iPhone. Запушено в
    `main` `3117f754` (~02:43), деплой ішов; Caddy для /downloads — після нього.
  - Апка: виправлено локально в чотирьох гілках, не в `main`:
    - 35 знахідок аудиту канвасу;
    - мигання й курсор з Option, Shift + клік у тексті;
    - мертва зона закритої колонки, плашка AI chat, скролбари, дев'ять крапок ADE;
    - ADE більше не вбиває сам себе SIGKILL;
    - `design_look` у прихованій вкладці ([[2026-11-28-mcp-calls-answer-under-60s]]).
  - Далі — Mac 1.2.54 з усім цим (його «і після того викочуй на мак апку»).
- **Захист ключів і копій** (2026-11-26, вечір): на його «спочатку робимо захист і тоді 8 наступний пунктів» —
  live `0e7abf47` і `36660c7d` (22:49, 23:34): відкриті бандли копій більше не лишаються на диску (30 старих прибрано після репетиції
  відновлення, диск 63 → 37 ГБ), копія перед релізом запечатана, окремий `KEY_SEAL_SECRET` з ротацією (`reseal.ts`),
  «востаннє використано» на ключі, листи при зміні ключа. Ранковий огляд помилявся: Storage Box працював з 22.11.
  З восьми покращень зроблено перф-пін у гейті, інструкцію «сервер з нуля», uptime-монітор Sentry; решта чекає його
  рішень — [[2026-11-26-module-build-protection-and-eight-points]] (там і викатка).
- **25–26.11:** аудит системи (20 знахідок) і другий прогін (46 з 55) виправлено й викочено 2026-11-26 (прод `091eed40`,
  Mac 1.2.49) — [[2026-11-25-module-build-audit-fixes]], [[2026-11-25-module-build-audit-pass-2]]; день 25.11 — [[module-build-log]].
- **Продаж** (2026-11-21): Богдан заповнював форму продавця (судячи з полів — Paddle), чи завершена — невідомо; сайт
  перевірку ще не пройде: немає цін, Refund Policy й оплати в Terms (`main` `c761735f`) — [[module-build-selling]].
- Старіше (16–23.11: місткість, відео, Styles, аналітика, дашборд, 3D, готовність) — у [[module-build-log]].
- **Відкрите** (2026-11-20): повільна зміна розміру з ефектами, New file на дашборді «не відкриває» — у [[waiting]].
  2026-11-25: підкреслення — вирішено робити; одиниці line height у списку стилів — зроблено локально (`6414aca8`).

## Наступний крок (2026-11-28)

- Після живого `3117f754`: рядок /downloads у Caddy на сервері. Потім злити `fix/canvas-audit-2`,
  `fix/drag-blink-shift-click`, `fix/small-ui-2026-11-28` і `fix/ade-design-awake`, прогнати гейт, викотити веб і
  Mac 1.2.54. `tabs:awake` перевірити в справжній Mac-апці.
- Його відповіді: картинки з сайтів в ADE, «Sign in» на /downloads — у [[waiting]].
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
