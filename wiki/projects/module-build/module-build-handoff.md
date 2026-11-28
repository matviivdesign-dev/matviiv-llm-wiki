---
type: project
title: "module.build — передача роботи наступній сесії"
created: 2026-10-17
updated: 2026-11-05
status: active
sources:
  - raw/notes/2026-11-05-codex-canvas-audit-handoff.md
  - raw/projects/penpot-ai/2026-10-23-package27-pen3d-sitemap-nodes-slides.md
  - raw/projects/penpot-ai/2026-10-15-package26-agent.md
  - raw/projects/penpot-ai/2026-10-15-package25-dashboard-teams-account.md
  - raw/projects/penpot-ai/2026-10-15-reaudit-module-features.md
tags: [module-build, handoff, how-to]
---

**Актуальна передача 05.11 від Codex:** [[module-build-codex-canvas-audit]].
Нижче — історична передача переносу 17.10, не поточний стан checkout чи живих сервісів.

Як іншій сесії Claude Code продовжити перенос [[module-build-next]] 1 в 1 зі старого module.build: де що лежить,
хто ще працює в тому самому дереві, як запускати тести й комітити, щоб не зачепити чужого. Що саме лишилось —
[[module-build-remaining-scope]]; оцінка часу — [[2026-10-17-module-build-remaining-estimate]]; хаб — [[module-build]].
Записано 2026-10-17 сесією, що вела пакети 18–26g (останній її коміт `bc367d5`).

## Де що

| Що | Де | Правило |
|---|---|---|
| Новий застосунок | `~/module.build-next`, гілка `main` (HEAD `c520fb5` на 2026-10-17; `origin` на GitHub, `main` на 85 комітів попереду, не запушено) | комітити лише свої файли; push — лише за командою Богдана |
| Старий модуль (еталон) | `~/module.build` (живий на :9001), плагін `plugins/module.build-src/src/`, міст `…/bridge/`, `~/module.build/ai-store/` | лише читати; ним користуються інші сесії |
| Penpot зі латкою старого модуля | `~/.cache/penpot-frontend/src/penpot/frontend/src/app/main/` | лише читати |
| Звірки (з file:line) | `raw/projects/penpot-ai/2026-10-15-reaudit-{shortcuts,menus,panels,module-features}.md` | імутабельні; поточний стан кожного пункту — у [[module-build-remaining-scope]] |
| Рішення застосунку | `~/module.build-next/docs/decisions.md` | на кожен пакет — розділ, найновіший зверху, перед розділом попереднього пакета |
| Правила репозиторію | `~/module.build-next/AGENTS.md` (його веде Codex) | перед комітом: typecheck, `npm test`, `npm run arch:check`, `npm run arch:docs -- --check`; без `eslint-disable`; виконавці `new Promise` — з тілом у фігурних дужках |

## Хто ще працює в дереві

- **Codex** (архітектурний трек; [[parallel-claude-sessions]]): у робочому дереві лежать його незакомічені зміни —
  CI, `AGENTS.md`, `README.md`, `architecture/*`, `package.json`, `package-lock.json`, `eslint.config.mjs`,
  `playwright.config.ts`, `scripts/*`, `vendor/render-wasm/`, частини `Canvas.tsx`, `ColorPopover.tsx`,
  `IconsPage.tsx`, `RefsPage.tsx`, `BoardPage.tsx`, `FlowPage.tsx`, `SitemapPage.tsx`, `SlidesTab.tsx`,
  `agent/bridge.ts`, `penpot-import.ts`, кількох e2e (переважно `new Promise((r) => { setTimeout(r, …); })` і
  порядок імпортів). Їх **ніколи не стейджити**. У wiki — його правки в `wiki/index.md`, `wiki/log.md`,
  `module-build-executable-architecture.md` і два `raw/notes/2026-10-14-*`.
- **Інша сесія Claude** веде «Shader layers» (коміти `56bbc4b`…`c520fb5`, 2026-10-16/17) — нова функція, не перенос.
- **Архітектурний трек 2026-10-17** веде й сесія Claude (`raw/notes/2026-10-17-module-build-continue-until-complete.md`,
  `…-fullstack-readiness.md`): release readiness, full-stack тести, міграції, backup / restore; черга —
  `docs/architecture/release-readiness.md`. На 2026-10-17 у дереві ~136 чужих незакомічених змін.
- **Аудит Ponytail** усього репозиторію (2026-10-17, код не мінявся): `raw/projects/penpot-ai/2026-10-17-module-build-next-audit.md` —
  знахідки якості й безпеки, окремо від паритету; перед правкою файла глянути, чи там нема зауваг до нього.
- Тому: перед стейджингом `git diff --cached --quiet` (індекс порожній), стейджити по шляху; у файлі з чужими
  змінами — лише свої шматки (рецепти нижче).

## Живий застосунок

- Vite :5173, API :5180 (`node --watch`, падає на синтаксисі — підняти `touch packages/server/src/main.ts`),
  Hocuspocus :5181. Під час прогону e2e **не правити файли застосунку й сервера** (перезапуск зриває тести).
- Міст Claude Code Богдана — :9003, окремий процес без watch: **не перезапускати**. На :9013 — чийсь тестовий міст
  у watch з фейковим `claude`.
- e2e вхід: `bogdan@example.test` / `password123` (тестовий акаунт локальної БД). Агент без Anthropic:
  `localStorage["mb.agent.fake"]="1"` (відповідає `packages/server/src/anthropic-fake.ts`).
- ComfyUI (вузли Nodes): **ніколи не переривати й не чистити чергу** — `nodes.mjs` з масових прогонів виключено.
- Тестовий профіль у старому модулі (`mb.audit.<час>@example.com`) — облікові дані у
  `~/.config/module-build/penpot-test-account.txt` (600; не друкувати). Видалити профіль після фінальної звірки.
- Рахунки за модель: 2026-10-17 агенти аудиту впали на «Credit balance is too low» — перед великою роботою агентами
  перевірити баланс ключа API.
- Пароль Богдана до його акаунта в локальній БД — спитати в нього; ключі API ніде не друкувати. Для Claude Code
  2026-10-17 додано `apiKeyHelper` у `~/.claude/settings.json` (ключ у Keychain, сервіс `anthropic-api-key`).

## Тести

- Юніт: `npx vitest run packages --maxWorkers=2` (585 тестів на `bc367d5`).
- e2e — скрипти `packages/e2e/<name>.mjs` проти живого застосунку (кожен створює й видаляє свій файл). Не для
  масових прогонів: `nodes` (ComfyUI), `presence`, `edit` (потребують аргументів), `compare`, `penpot-reference`
  (виходять з 2), `zz-*` (тимчасові). Повний прогін (~122 сценарії) — лише як ворота перед великим злиттям.
- Вкладка Agent — типова ліва вкладка; тест, що починає з Layers, після входу ставить
  `localStorage.setItem("mb.leftTab", JSON.stringify("layers"))`.
- Падіння, що «то є, то нема», — шукати причину (відтворити під навантаженням), не перезапускати й не ховати повтори.
- На 2026-10-23 (`7ab594d`): 893 юніт-тести. `nodes.mjs` без `FLOW_RUN=1` ComfyUI не чіпає і зелений — його можна
  ганяти; він ~10 днів падав непомітно саме тому, що його обходили. PDF і Word для тестів робить
  `packages/e2e/fixtures/documents.mjs` (`agent-documents.mjs`, `sitemap-context.mjs`).

Прогін кількох сценаріїв (зберегти як `run-e2e.sh`):

```bash
#!/bin/bash
cd ~/module.build-next || exit 1
for n in "$@"; do
  out=$(node "packages/e2e/$n.mjs" 2>&1); code=$?
  oks=$(printf '%s\n' "$out" | grep -c '^ok  '); fails=$(printf '%s\n' "$out" | grep -c '^FAIL')
  printf '%s\n' "$out" | grep -E '^FAIL|pageerror|Error' | head -20
  echo "== $n: exit $code, $oks ok, $fails failed"
done
echo DONE
```

## Коміт без чужих змін

1. `git diff --cached --quiet` — індекс порожній. Свої файли без чужих змін — `git add <шлях>`.
2. Файл, де є й чужі шматки (Codex): або взяти з робочого файла лише свої шматки
   (`git diff HEAD -- f > p`, відфільтрувати, `git apply --cached --recount`), або зібрати версію для індексу
   «HEAD + мої зміни» й покласти її напряму:
   `h=$(git hash-object -w файл-для-індексу) && git update-index --cacheinfo 100644,$h,<шлях>`
   (для виконуваного файла — `100755`). Так робилось для `agent/bridge.ts`, `fixtures/fake-claude.mjs`,
   `agent-bridge.mjs`: у версію для індексу повертався HEAD-ний вигляд рядків Codex.
3. Перевірити саме індекс: розгорнути його в окрему теку з посиланнями на `node_modules` і прогнати перевірки там
   (зберегти як `idx-check.sh`, `S` — своя тимчасова тека):

```bash
#!/bin/bash
S=<scratch>; R=~/module.build-next
rm -rf $S/idx && mkdir -p $S/idx/node_modules/@module-build && cd $R && git checkout-index -a --prefix=$S/idx/
for e in $R/node_modules/* $R/node_modules/.bin; do b=$(basename $e); [ "$b" = "@module-build" ] && continue; ln -s $e $S/idx/node_modules/$b; done
for l in $R/node_modules/@module-build/*; do n=$(basename $l); t=$(readlink $l); ln -s $S/idx/packages/$(basename $t) $S/idx/node_modules/@module-build/$n; done
for p in app model server; do [ -d $R/packages/$p/node_modules ] && ln -s $R/packages/$p/node_modules $S/idx/packages/$p/node_modules; done
cd $S/idx && npm run typecheck 2>&1 | grep -E "error TS" | head -10; echo "typecheck done"
# далі в $S/idx: npm run arch:check; npm run arch:docs -- --check; npx vitest run packages --maxWorkers=2
```

   Якщо `arch:docs --check` каже про розбіжність — `npm run arch:docs` у `$S/idx` і покласти
   `docs/architecture/generated.md` в індекс через `hash-object` / `update-index`.
4. Нова залежність: `package-lock.json` змінений Codex, тож lock для коміту будувати окремо — у порожній теці
   розкласти `package.json` усіх воркспейсів і `package-lock.json` з HEAD, замінити `packages/app/package.json`
   своїм, `npm install --package-lock-only --ignore-scripts`, перевірити, що додано лише свої пакети, і покласти
   lock в індекс через `hash-object`. У робочому дереві — звичайний `npm install` (2026-10-15 він ще й доставив
   пакети, яких бракувало під lock Codex).
5. Коміт англійською з рядком `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Не пушити.

Конвенції коду: коментарі й назви англійською, як навколо; кожен `t("…")` має переклад у
`packages/app/src/i18n/uk.ts` (множини — `UK_PLURAL`), інакше падає i18n-тест; брати наявні компоненти й вигляд, не вигадувати
нового; ціль — старий модуль з латкою, не стоковий Penpot
([[2026-10-15-parity-target-is-old-module]]); зміна схеми БД — `cd packages/server && npx drizzle-kit push`.

## Запис у wiki після пакета

Сирий запис `raw/projects/penpot-ai/<дата>-package<N>-<тема>.md`; рядок пакета в [[module-build-parity]] і стан у
[[module-build-remaining-scope]]; [[module-build-log]] (зверху); хаб [[module-build]] («Зараз», «Наступний крок»);
[[me]]; [[waiting]]; запис у `wiki/log.md`. У `wiki/log.md` і `wiki/index.md` лежать чужі незакомічені правки: свій
запис дописати в робочий файл і окремо покласти в індекс версію «HEAD + свій запис» (`git show HEAD:wiki/log.md`,
дописати, `hash-object`, `update-index`). Гілка wiki — `ingest/module-build-executable-architecture` (запушена
2026-10-15). Пошук: `qmd collection remove matviiv-wiki && qmd collection add . --name matviiv-wiki --mask "**/*.md"`,
п'ять `qmd context add` (тексти — у записі lint 2026-10-12 у `wiki/log.md`), `qmd embed -c matviiv-wiki`.

## Прибрати наприкінці

- 22 тимчасові скрипти `packages/e2e/zz-*.mjs` / `zz-*.ts` (не в git; створені цією роботою).
- Тестовий профіль старого модуля (див. вище).
- Чернетки e2e, що лишились у тестовому акаунті, — лише після відповіді Богдана ([[waiting]]).

## Як працювати з Богданом

Відповідати українською, просто й коротко; перший перевірений результат показувати рано, без багатогодинної тиші. 2026-10-15 сесія йшла ~8 годин у режимі «бери наступне», і Богдан спитав
чому — довгі відрізки погоджувати. 2026-10-17 Claude Code налаштовано брати ключ API з Keychain; чим саме
оплачується робота (ключ чи підписка), показує `/status` — якщо ключем, кожна година коштує грошей.
