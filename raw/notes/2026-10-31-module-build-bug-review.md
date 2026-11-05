# 2026-10-31 — module.build: ревю багів (code-review 1a2707c..c80e922)

Богдан: «Досліди баги», потім «Просто провнди ревю багів».

Ревю `/code-review` по `~/module.build-next` `1a2707c..HEAD` (66 комітів після аудиту, HEAD `c80e922`), 15 знахідок.
Сам у коді перевірив #2, #3, #8 (підтверджено) і #4 (найімовірніше так). Решта — зі звіту ревю, не перевірено.
Не дивились: великі UI-зміни (ColorPopover, imageEdit, styles.css), імпорт Penpot, e2e-скрипти.

1. `packages/bridge/src/blender.ts:46` — скрипт Blender лежить у документі й рендериться автоматично у всіх, хто має
   сторінку в режимі Blender; пісочниця закриває лише $HOME і мережу → хто може редагувати файл, запускає Python на
   чужих Mac (писати в /opt/homebrew/bin, `open`). Потрібне рішення.
2. `packages/server/src/documents.ts:37/70` — readOnly ставиться раз при з'єднанні; зниження ролі (Edit→View) не
   доходить до вже відкритих з'єднань.
3. `packages/server/src/file-share.ts:63` — GET /files/:id/share віддає email-и всіх запрошених і власника будь-кому,
   хто відкриває файл (зокрема за посиланням «Anyone»).
4. `packages/server/src/api.ts:97` — роль файлу, піднята через Share, дає глядачу воркспейсу видаляти, дублювати й
   розшарювати файл. Потрібне рішення.
5. `packages/app/src/workspace/local-draft.ts:128` — discard() стирає офлайн-журнал інших вкладок → правки закритої
   офлайн-вкладки губляться.
6. `packages/server/src/ade.ts:23` — новий токен ADE мовчки відкликає попередній (друге ADE-проект чи комп'ютер).
7. `packages/server/src/teams.ts:350` — Recent: 20 найновіших рядків беруться до фільтра; чужі файли з Share
   витісняють свої.
8. `playwright.fullstack.config.ts:6` — `expect: { timeout: 15_000 }` опинився в коментарі.
9. `packages/app/src/workspace/useDocument.ts:135` — `generation` не скидається при зміні файлу → наступний файл
   пропускає перевірку доступу.
10. `packages/app/src/workspace/Properties.tsx:1672` — констрейни: наступний стан рахується від збереженого, а
    підсвічується ефективний (клік Right дає right замість leftright).
11. `packages/app/src/workspace/CropDialog.tsx:53` — обрізка з пропорцією на краю картинки втрачає пропорцію (1:1 на
    1000×500 не обрізає).
12. `packages/server/src/preview.ts:18` — ключ кешу `live:N` повторюється після перезавантаження документа → публічний
    перегляд може показати старе.
13. `packages/server/src/file-share.ts:226` — повільно: «Shared with me» до 200 запитів підряд; кожна картинка/шрифт
    стороннього користувача обходить увесь документ.
14. `packages/bridge/src/main.ts:289` — невалідна назва моделі `codex:…` → `codex exec -m -sonnet-5-5`.
15. `packages/app/src/workspace/sceneOps.ts:62` — scene3d з `settings: null` мовчки «успішний».
