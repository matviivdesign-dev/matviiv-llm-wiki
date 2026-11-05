---
type: project
title: "module.build аудит Codex для Claude"
created: 2026-11-05
updated: 2026-11-05
status: active
sources:
  - raw/notes/2026-11-05-codex-canvas-audit-handoff.md
  - raw/projects/penpot-ai/2026-11-05-module-build-canvas-audit.md
tags: [module-build, canvas, codex, claude, handoff]
---

**Автор аудиту: Codex. Адресат виправлень: Claude Code.** Це точка входу для роботи над
[[2026-11-05-module-build-canvas-audit]] у [[module-build]], за
[прямим запитом Богдана](../../../raw/notes/2026-11-05-codex-canvas-audit-handoff.md).
Статус на 05.11: backlog підготовлений; Claude цією сесією не запускався, призначення виконавця не підтверджено.

## Почати тут

1. Прочитати `AGENTS.md`, `README.md`, `docs/architecture/README.md` у **product checkout**, не лише wiki.
2. Зафіксувати HEAD і `git status`. Перший аудит — **`d51d3a2`**, wiki-коміт **`ab15f2f`**.
   Продовження Codex — **`a04b24b`**: відтоді вже з’явилися hover/clipping і native zoom changes.
3. Прочитати повний звіт і immutable raw із відтвореннями. Старі findings не оголошувати актуальними
   без повторного тесту: зокрема, 08/10 міг змінити `d28f657`.
4. Виправляти у своїй ізольованій product-гілці. Codex продовжує аудит окремо;
   `/tmp/module-build-canvas-audit2-2026-11-05` — його дослідницький checkout, не місце спільних правок.

## Відтворення без історії чату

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

ID зберігаються з первинного звіту. **Відтворено** означає на первинному `d51d3a2`, не автоматично на target HEAD.

| Пакет | ID | Бажана регресійна перевірка |
|---|---|---|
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
| 3 — picking | 08 | Clipped-out child не вибирається; звірити з `d28f657` |
| 3 | 09 | Lock предка враховується в deep pick і keyboard move |
| 3 | 10 | Path вибирається за намальованою геометрією; перевірити transforms, strokes і masks |

Пакет 4 — кеш effective visibility/locks/bounds і spatial index після correctness tests.
Не переписувати весь Renderer для усунення цих дефектів без окремого вимірювання необхідності.

## Коли пункт можна закривати

- Є red-before/green-after regression на target revision, а не тільки зміна коду.
- У звіті для ID записані fix commit, exact commands/results і залишкові межі.
- Виконані checks із product `AGENTS.md`; feature invariants і architecture refs оновлені без послаблення тестів.
- Для media — перевірені і native cache, і власні GL handles; облік RGBA не видається за measured total VRAM/RSS.
- Для browser — перевірений реальний Canvas/pinned renderer, а helper doubles позначені окремо.
- Wiki raw лишається immutable; нові результати йдуть у новий capture, статус змінюється тут і в audit answer.

Push, PR, deployment і live-data tests — за окремою авторизацією Богдана. Передача документа не є такою авторизацією.
