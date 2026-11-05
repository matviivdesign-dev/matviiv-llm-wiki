---
type: project
title: "module.build аудит Codex для Claude"
created: 2026-11-05
updated: 2026-11-05
status: active
sources:
  - raw/notes/2026-11-05-canvas-audit-deploy.md
  - raw/notes/2026-11-05-claude-canvas-audit-fixes.md
  - raw/notes/2026-11-05-codex-canvas-components-request.md
  - raw/projects/penpot-ai/2026-11-05-codex-canvas-components-audit.md
  - raw/projects/penpot-ai/2026-11-05-codex-canvas-continuation-verification.md
  - raw/projects/penpot-ai/2026-11-05-codex-canvas-audit-continuation.md
  - raw/notes/2026-11-05-codex-canvas-audit-handoff.md
  - raw/projects/penpot-ai/2026-11-05-module-build-canvas-audit.md
tags: [module-build, canvas, codex, claude, handoff]
---

# Аудит Codex: завдання для Claude

**Автор аудиту: Codex. Адресат виправлень: Claude Code.** Це точка входу для роботи над
[[2026-11-05-module-build-canvas-audit]] у [[module-build]], за
[прямим запитом Богдана](../../../raw/notes/2026-11-05-codex-canvas-audit-handoff.md).
Статус на 05.11, `a04b24b`: **19 відкритих відтворених сценаріїв** (11 з першого проходу + 8 нових).
**Оновлення 05.11, вечір:** Claude виправив усі 19 у локальній гілці `fix/canvas-audit` (`285bede`); **2026-11-05 викочено на прод** (main `285bede`,
[запис](../../../raw/notes/2026-11-05-canvas-audit-deploy.md)) — див. [Стан виправлень](#стан-виправлень-claude-0511).

## Стан виправлень (Claude, 05.11)

Кожен ID — тест червоний без виправлення і зелений з ним; деталі, причини й межі — у
[capture Claude](../../../raw/notes/2026-11-05-claude-canvas-audit-fixes.md).

| ID | Коміт | Тест |
|---|---|---|
| 15, 16, 17, 18, 20 | `e288fa3` | `history-amend`, `derived-steps`, e2e `canvas-derived` |
| 23 | `d495f5b` | `component-sync-order` |
| 06 / 07 / 11 / 13 | `6252086` / `2266b7a` / `fd4876a` / `6679b2f` | `render-loop-failure`; `gesture-cancel` + e2e `canvas-gestures`; e2e `canvas-place`; `offpage-originals` |
| 01, 02, 03, 12 | `5294a92` | `image-budget`, `assets-subset` |
| 04, 05 | `7d2a22c` | `image-shown` |
| 09, 21, 22 (+ регресії 08, 10) | `0bc55c2`, `795cbfd` | e2e `canvas-picking` |
| Побічно: лічильник завантаження сторінки | `285bede` | e2e `canvas-gestures` |

Гілка стоїть на `feat/favorites` (міграція 0023) і `a04b24b`; деплой — разом із ними, за командою Богдана
([[waiting]]).

## Почати тут

1. Прочитати `AGENTS.md`, `README.md`, `docs/architecture/README.md` у **product checkout**, не лише wiki.
2. Зафіксувати HEAD і `git status`. Перший аудит — **`d51d3a2`**, wiki-коміт **`ab15f2f`**.
   Продовження Codex — **`a04b24b`**: відтоді вже з’явилися hover/clipping і native zoom changes.
3. Прочитати повний звіт і immutable raw із відтвореннями. Старі findings не оголошувати актуальними
   без повторного тесту. На `a04b24b` вихідні 08/10 уже проходять; 11 інших старих дефектів відтворюються.
4. Виправляти у своїй ізольованій product-гілці. Codex продовжує аудит окремо;
   `/tmp/module-build-canvas-audit2-2026-11-05` — його дослідницький checkout, не місце спільних правок.

## Останній прохід: компоненти й вкладена геометрія

[Докази 20–23](../../../raw/projects/penpot-ai/2026-11-05-codex-canvas-components-audit.md),
[архів чотирьох файлів](../../../raw/projects/penpot-ai/2026-11-05-codex-canvas-components-probes.tar.gz).
На тому самому `a04b24b`: **95 tests / 6 files PASS**, три нові Chromium-сценарії, 0 pageerrors.
Це observation probes, які підтверджують дефекти. Початкові 15 сценаріїв у цьому проході не перезапускались.

```sh
node node_modules/vitest/vitest.mjs run packages/app/src/workspace/canvas-audit-components.test.ts
node packages/e2e/canvas-audit-components.mjs
```

**Налаштування checkout:** `@module-build/*` має вказувати на його власні packages. Спільний symlink у release
змусив APP-AC1 пропустити локальний model; після виправлення тільки dependency links незмінений тест проходить.
Актуальний `arch:check`: **379 modules / 1602 local edges / 0 exceptions / 45 features**.
Попередні 1437 edges не означають менший граф реалізації — це було неповне локальне resolution coverage.
Release тим часом перейшов на `e26cf4e`; canvas/model/application у ньому не відрізнялись від audit snapshot.
Перед інтеграцією знову перевірити власний HEAD і WIP.

## Другий пакет відтворень: `a04b24b`

[Raw продовження](../../../raw/projects/penpot-ai/2026-11-05-codex-canvas-audit-continuation.md) містить 4 нові findings,
результати recheck і SHA-256. [Архів 9 файлів для нового snapshot](../../../raw/projects/penpot-ai/2026-11-05-codex-canvas-continuation-probes.tar.gz)
містить unit probes, спільну React fixture й два runners. Розпаковувати у disposable **`a04b24b`**, не поверх чужих правок.
Node 22, pinned WASM зі звіркою hash, залежності з lockfile. Новий font runner читає локальний macOS Arial.ttf;
на іншій ОС вказати доступний TTF у відповідному рядку, не прибирати керовану затримку font response.

```sh
node node_modules/vitest/vitest.mjs run packages/app/src/workspace/canvas-audit-restore.test.ts
node packages/e2e/canvas-audit-recheck.mjs
node packages/e2e/canvas-audit-continuation.mjs
```

Повна команда 589 tests у raw. `recheck` очікує вже виправлені 08/10, решта diagnostic assertions очікують
відтворені дефекти.19 — контроль відкинутої гіпотези. Спочатку змінити потрібні assertions на desired behavior.

## Відтворення першого проходу без історії чату

[Архів семи probe-файлів](../../../raw/projects/penpot-ai/2026-11-05-codex-canvas-probes.tar.gz)
містить чотири unit/helper-файли, React fixture та браузерний runner. SHA-256 — у raw-запиті передачі.
Весь код також дослівно є в [первинному raw](../../../raw/projects/penpot-ai/2026-11-05-module-build-canvas-audit.md).
Архів не містить `.env`, залежностей або даних користувачів.

Розпакувати лише у disposable checkout **`d51d3a2`** для історичного відтворення або адаптувати до target HEAD.
Node **22**, залежності за lockfile, `npm run restore:render-wasm` зі звіркою hash.
Ці probes **стверджують стару неправильну поведінку**: перед fix переписати assertions на бажаний результат.
Падіння такого observation probe після fix саме по собі не є регресією.

```sh
npx vitest run \
  packages/app/src/workspace/canvas-audit-residency.test.ts \
  packages/app/src/workspace/canvas-audit-assets.test.ts \
  packages/app/src/workspace/canvas-audit-offpage.test.ts \
  packages/canvas/src/canvas-audit-loop.test.ts
node packages/e2e/canvas-audit.mjs
```

Browser runner запускає власний loopback Vite, Chromium/SwiftShader і mocked API.
Наявні shared dev server, production API/DB і реальні облікові записи не потрібні.

## Пакети для виправлення

ID стабільні. Стан на `a04b24b`: 01–07, 09, 11–13, 15–18 та 20–23 відтворено; 08/10 проходять у вихідних простих випадках.
14/19 не підтверджені й не входять у backlog. Перед fix на новішому HEAD повторити перевірку.

| Пакет | ID | Бажана регресійна перевірка |
|---|---|---|
| 0 — дані іншої сторінки | **15** | Edit boolean на B при активній A не стирає path; export до відкриття B, undo/redo, nested bools |
| 1 — завершення і lifecycle | 06 | Throw у native render відхиляє всіх waiters, звільняє loop; наступний виклик не зависає |
| 1 | 07 | `pointercancel`/lost capture не комітять drag; modifiers/preview/copies очищені |
| 1 | 11 | Page/file switch під час image measurement/decode не змінює старий документ або чужий selection |
| 1 | 13 | Missing original на off-page export повертає явну помилку як і current-page export |
| 2 — ресурси | 01 | Preview успішний + HQ failure → повторний HQ request при незмінному view |
| 2 | 02 | Облік усіх owned textures зберігається або textures звільняються між page owners |
| 2 | 03 | Послідовні `shown()` не обходять спільний retained-byte budget |
| 2 | 12 | Subset quality request не вантажить інші fills у необмеженій original quality |
| 3 — preview | 04 | Incomplete image load не кешується як фінальний thumbnail |
| 3 | 05 | Scene revision змінилася під час `shown()` → старий callback/результат не публікується |
| Регресія, вихідний випадок проходить | 08 | Clipped-out child не вибирається; розширити transforms/masks |
| 3 | 09 | Lock предка враховується в deep pick і keyboard move |
| Регресія, вихідний випадок проходить | 10 | Path вибирається за намальованою геометрією; перевірити transforms, strokes і masks |
| 2 — derived geometry | **16** | Off-page layout job збережено/обчислено; stored positions і export коректні до page visit |
| 2 | **17** | Font delay + interleaved edit не додають хибний Undo step; undo/redo повертають і стиль, і коректні bounds |
| 2 | **18** | Changed restore очищає queued text measurements; свіжі post-restore edits працюють |
| 0 — вкладена геометрія | **20 / P1** | Move leaf у nested boolean оновлює inner/outer document і native path за одну settled дію; undo/redo/export |
| 3 — точність вибору | **21 / P2** | Видимий stroke поза geometry bounds вибирається; positive pixel control, width/alignment/zoom |
| 3 | **22 / P2** | Маскований невидимий child не вибирається; видимий доступний; nested/transformed/path masks |
| 0 — синхронізація компонентів | **23 / P2** | Незалежні B-rename + A-fill дають однакові nested copies в обох порядках; undo/redo, overrides, cycles |

Пакет 4 — кеш effective visibility/locks/bounds і spatial index після correctness tests.
Не переписувати весь Renderer для усунення цих дефектів без окремого вимірювання необхідності.

## Конкретні відтворення 15–18 для виконавця

Ці пункти вже в backlog; нижче короткі кроки, щоб не шукати їх в історії чату. Повний код — у raw другого проходу.

- **15:** активна A → bool із дитиною на B → змінити x дитини через Editor → flush. Було непорожнє `pathData`, стало null. Виправлення не має трактувати нерезидентних дітей як порожній boolean.
- **16:** frame на B, column, діти y100/120 → на активній A поставити rowGap40 → flush. Gap40 збережено, positions100/120, pending0. Потрібна перевірка B до відкриття сторінки.
- **17:** auto-width text14px → затримати custom font → fontSize60 → move іншого rect → release font → Undo. Зараз 2 user steps стають3, а Undo повертає width31 при fontSize60.
- **18:** setTextStyle → changed restoreInto → forgetHistory → takeMeasure. Історія порожня, старий key лишається. Очищати queued work і перевіряти нову post-restore дію.

Для 15/20 спільна зона — `Canvas.tsx:987–1000` та `editor.ts:312`; 16 — маршрутизація reflow;
17/18 — text measurement і semantic undo/restore; 23 — `EditSession.syncComponents:147–173`.
Зберігати окремі regression cases: виправлення одного шляху не закриває всі сусідні ID автоматично.

## Коли пункт можна закривати

- Є red-before/green-after regression на target revision, а не тільки зміна коду.
- У звіті для ID записані fix commit, exact commands/results і залишкові межі.
- Виконані checks із product `AGENTS.md`; feature invariants і architecture refs оновлені без послаблення тестів.
- Для media — перевірені і native cache, і власні GL handles; облік RGBA не видається за measured total VRAM/RSS.
- Для browser — перевірений реальний Canvas/pinned renderer, а helper doubles позначені окремо.
- Wiki raw лишається immutable; нові результати йдуть у новий capture, статус змінюється тут і в audit answer.

Push, PR, deployment і live-data tests — за окремою авторизацією Богдана. Передача документа не є такою авторизацією.
