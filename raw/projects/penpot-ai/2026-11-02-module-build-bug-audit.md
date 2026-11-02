# module.build bug audit evidence 2026-11-02

Джерело: локальна сесія Codex 2026-11-02; запит Богдана дослівно: «візьми в роботу build module та досліди глибино проект найди баги».
Об'єкт: /Users/bogdanmatviiv/module.build-next. Окремий legacy /Users/bogdanmatviiv/module.build не змінювався.
Це capture результатів аудиту; жодних підтверджених production-інцидентів цей запис не встановлює.

## Snapshot і межі

- Git HEAD: 7459fdfa028762a53718919c32373e46f7b4b383. Повторно звірений наприкінці; не змінювався.
- Node 22.22.3 через Herd; системний Node 25 для перевірок не використано.
- Working tree: стороння зміна packages/model/src/penpot-import.ts (4 insertions/4 deletions) та untracked e2e/zz-*.
- Source files нижче byte-equal до HEAD; їх не редагували. Загальний test/typecheck/browser виконаний на наявній робочій копії.
- Огляд: Hono routes/auth/Share/team/file/bulk/media, Hocuspocus access/persistence, Yjs/document/history/pages/variables/export, chat queue; вибірково bridge/Desktop.
- Немає повного source coverage, production/deployment/TLS або desktop-runtime аудиту; немає запуску всього PostgreSQL/fullstack-набору.
- Owned PostgreSQL 17.6: production HTTP composition, справжні cookies/sessions, синтетичні акаунти й файли. Fixture генерує DDL зі schema через Drizzle, а не проганяє migration history.
- Кожний DB-контейнер створений із ownership label і видалений у finally. Live DB / .env / реальні акаунти не читались. SMTP не використовувався, листи синтетичні.
- Перші дослідні запуски fixture записували synthetic outbox в ignored packages/server/data/mail за стандартним шляхом; фінальний збережений runner ізолює MAIL_DIR та ASSETS_DIR в temp і примусово вимикає SMTP.
- Один пробний тест кошика спершу викликав permanent DELETE замість trash і був некоректним; виправлено лише тестовий trigger на /teams/:id/files/trash. Фінальний доказ нижче — повторний прогін.

## Результати перевірок

### unit.log

```text
> module.build-next@0.0.0 test
> vitest run


 RUN  v5.0.3 /Users/bogdanmatviiv/module.build-next


 Test Files  164 passed (164)
      Tests  1061 passed (1061)
   Start at  15:54:42
   Duration  50.55s (tests 86%, import 12%, transform 2%)

    Isolate  164 workers spawned · ~62ms startup each (spawn + environment, per file)
             at least ~5.02s faster with isolate: false — reuses workers across files instead of one per file
```

### typecheck.log

```text
> module.build-next@0.0.0 typecheck
> npm run typecheck --workspaces --if-present && tsc -p tsconfig.spikes.json && tsc -p tsconfig.architecture.json


> @module-build/app@0.0.0 typecheck
> tsc -p .


> @module-build/application@0.0.0 typecheck
> tsc -p .


> @module-build/bridge@0.0.0 typecheck
> tsc -p .


> @module-build/canvas@0.0.0 typecheck
> tsc -p .


> @module-build/model@0.0.0 typecheck
> tsc -p .


> @module-build/schema@0.0.0 typecheck
> tsc -p .


> @module-build/server@0.0.0 typecheck
> tsc -p .
```

### architecture.log

```text
> module.build-next@0.0.0 arch:check
> node scripts/architecture.ts check

Architecture OK: 374 modules, 1562 local edges, 0 exact exceptions, 42 feature(s).
```

### browser.log

```text
> module.build-next@0.0.0 test:persistence:browser
> vitest run --config vitest.browser.config.ts


 RUN  v5.0.3 /Users/bogdanmatviiv/module.build-next


 Test Files  4 passed (4)
      Tests  4 passed (4)
   Start at  16:01:03
   Duration  67.26s (tests 99%, import 1%)
```

### lint.log

```text
> module.build-next@0.0.0 lint
> eslint . --max-warnings 0


/Users/bogdanmatviiv/module.build-next/packages/e2e/zz-p3-icc.mjs
  11:43  error  Return values from promise executor functions cannot be read  no-promise-executor-return

/Users/bogdanmatviiv/module.build-next/packages/e2e/zz-p3-probe.mjs
  41:83  error  Return values from promise executor functions cannot be read  no-promise-executor-return
  46:68  error  Return values from promise executor functions cannot be read  no-promise-executor-return

/Users/bogdanmatviiv/module.build-next/packages/e2e/zz-refs-shot.mjs
  57:43  error  Return values from promise executor functions cannot be read  no-promise-executor-return

✖ 4 problems (4 errors, 0 warnings)
```

## Фінальний replay збереженим runner

```text
{"id":"AUDIT-M1","pruned":["page"],"undo":true,"pageRestored":true,"appContentRestored":false}
{"id":"AUDIT-M2","visible":["00000000-0000-0000-0000-000000000000","A","child","B"],"repaired":["A"],"exportedShapeFiles":["files/file/pages/page/00000000-0000-0000-0000-000000000000.json"],"remainingAfterPageDelete":["A","B","child"]}
{"id":"AUDIT-M3","expected":{"name":"space","value":24},"actual":{"name":"spacing","value":24}}
{"id":"AUDIT-M3-modern","expected":{"name":"Renamed","modes":2},"actual":{"name":"Renamed","modes":["Mode 1"]}}
RangeError: Maximum call stack size exceeded
AUDIT-P1 {"before":404,"move":204,"attackerAfter":200,"formerOwnerAfter":404}
AUDIT-P2 {"file":404,"scopedAsset":404,"unscopedAsset":200,"pixelsMatch":true}
AUDIT-P3 {"privateFileListedInTrash":true,"emptyTrash":204,"remainingRows":0}
AUDIT-P4 {"attackerBefore":404,"signup":200,"emailVerified":false,"victimFile":200,"role":"editor","versionCreated":201}
 Test Files  1 passed (1)
      Tests  4 passed | 82 skipped (86)
Removed the disposable test container and its test-data volume.
```

Проби assert-ять наявність дефекту; PASS означає успішне відтворення, не коректність продукту. 82 інші HTTP tests fixture пропущені через -t AUDIT.
Переможець конфлікту Variables залежить від Yjs client ID; будь-яка з двох незалежних правок губиться.

## Відтворені проблеми

1. P1 / AUDIT-P4: власний invitation-link дозволяє зайняти чужий незареєстрований email без mailbox verification. Email-grant іншого workspace одразу дає editor; читання 200, створення версії 201. Пряма SQL-підстановка victim identity не використовувалась.
2. P1 / AUDIT-P1: editor, якому private file віддає 404, переносить весь non-default project у власний workspace (204), стає owner цього файла (200), колишній owner отримує 404.
3. P2 / AUDIT-P2: відомий UUID картинки private file, ?file scope -> 404, без scope -> 200 і ті самі PNG bytes. Потрібне членство у workspace; enumeration UUID не доведено.
4. P1 / AUDIT-P3: owner відправляє private file у trash; editor без доступу бачить його у global trash, очищає його (204), SQL row відсутній. Інший прояв неповного ACL на bulk routes.
5. P1 / AUDIT-M1: A видаляє Make page; B синхронізує і викликає звичайний startup prune; A undo -> page відновлена, app source відсутній. Модельний two-client доказ; UI новим сценарієм не автоматизовано.
6. P2 / AUDIT-M2 + cycle: два локально валідні зустрічні moves створюють цикл. Scene показує три вузли, Penpot export їх пропускає, page-delete залишає сиріт. Frames cycle + generateHtml -> RangeError. Code-gen throw підтверджений функцією, не production crash.
7. P2 / AUDIT-M3-modern та AUDIT-M3: renameCollection vs addMode губить одну зміну на нових records; concurrent legacy migration + rename/value також губить одну зміну. Обидва детерміновано сходяться на неповному результаті, хоча переможець залежить від client ID.

Пропозиції: verified identity для email grants; per-file ACL і транзакційна авторизація bulk-операцій; реальна provenance/ACL медіа; undo-aware side-data retention; єдине canonical tree для renderer/export/delete/codegen; field-level collections і безпечна міграція nested maps. Реалізацію не виконували.
Старий аудит 2026-10-17 не вважався поточним: наприклад, VersionView перевіряє result.saved, history bounded 100, transient images retry, equal index keys обробляються. Повного re-audit всіх старих пунктів немає.

## Збережені скрипти

Запуск із кореня wiki на Node 22, з Docker та залежностями module.build-next:

```sh
node raw/projects/penpot-ai/2026-11-02-audit-runner.mjs
```

Runner відмовляється працювати на іншому HEAD. Він бере test fixture з checkout, переписує лише його relative imports у temp, додає власні probes і використовує repository-owned DB lifecycle. Джерела не змінюються. Можна задати MODULE_BUILD_REPO для checkout того самого коміту.
Повні логи локально: output/audits/module-build-2026-11-02/. У git збережено цей текст, код проб і hash evidence, не синтетичні session/email tokens із повного stdout.

- [2026-11-02-audit-access-probes.ts](2026-11-02-audit-access-probes.ts) SHA-256 `87ad70395c7d009f6f2edd8a6d4643e526d5d4bc7b0a4d283a9be07ae6207439`
- [2026-11-02-audit-cycle-probe.ts](2026-11-02-audit-cycle-probe.ts) SHA-256 `783b0b8b1406c79b849b8b16a9c2a0a170c0c1c244efc48fc1118b0733a70efe`
- [2026-11-02-audit-model-probes.ts](2026-11-02-audit-model-probes.ts) SHA-256 `afdf7c2c32774c378d5099600e0cfa6b1b79f4c393ebd02ded1db94b4861d748`
- [2026-11-02-audit-runner.mjs](2026-11-02-audit-runner.mjs) SHA-256 `e53f51c8996e29abd67e2b9895921c28d5451f25a86d7c4423e3e375b0f95aa4`

## Перевірені причини у коді

Шляхи відносно module.build-next; оригінальні рядки snapshot. Для кожного файла перевірено byte equality з HEAD.

### packages/server/src/auth.ts

SHA-256 `f6e7064c28b278df885d290238997135d3c4e19d1b55601ae09f6994ff8fc680`

```text
24:   // The app's origin (in development both spellings of the local host) and the admin's (admin.ts).
25:   trustedOrigins,
26:   database: drizzleAdapter(db, { provider: "pg", schema: authSchema }),
27:   emailAndPassword: { enabled: true, minPasswordLength: 8 },
28:   // The address is confirmed by a letter: on signing up (the invitation's link proves nothing, its sender can read
29:   // it; only a confirmed address counts for AI_ALLOWED_EMAILS and AI_ADMINS) and on changing it (Penpot's
30:   // change-email: the link goes to the new address and the change is made when it is followed).
31:   emailVerification: {
32:     sendOnSignUp: true,
33:     sendVerificationEmail: async ({ user, url }) => {
34:       await sendMail({ to: user.email, subject: "Confirm your e-mail address", text: `Hello!\n\nConfirm ${user.email} as the address of your module.build account: ${url}\n\nIf you did not ask for it, ignore this letter.\n` });
35:     },
36:   },
56:       create: {
57:         before: async (user, context) => {
58:           // Enforce at the account-write boundary, including auth.api callers.
59:           // Merely knowing an invited address is not possession of its invitation.
60:           const token = context?.headers?.get("x-module-invitation");
61:           // A workspace's invitation, a file's (Share, file-share.ts: a client signs up to open the file), or the
62:           // global admin's to module.build itself.
63:           const invitation = token ? ((await invitationByToken(token)) ?? (await fileInvitationByToken(token)) ?? (await signupInvitationByToken(token))) : null;
64:           if (!invitation || ("expired" in invitation && invitation.expired) || invitation.email !== user.email.trim().toLowerCase()) {
65:             throw new APIError("FORBIDDEN", { code: "INVITATION_REQUIRED", message: "A valid invitation for this email address is required." });
66:           }
67:           return { data: { ...user, ...words(user) } };
68:         },
```

### packages/server/src/teams.ts

SHA-256 `7aaa09531722b878f6656aa8f4759f53c8af22a3aeba2b784e13a7ee483abd85`

```text
220:     .select({ file: files, teamId: projects.teamId, team: teamMembers.role, inProject: projectMembers.userId, invited: fileMembers.role, password: filePasswords.hash, granted: filePassGrants.password })
221:     .from(files)
222:     .innerJoin(projects, eq(projects.id, files.projectId))
223:     .leftJoin(teamMembers, and(eq(teamMembers.teamId, projects.teamId), eq(teamMembers.userId, userId)))
224:     .leftJoin(projectMembers, and(eq(projectMembers.projectId, files.projectId), eq(projectMembers.userId, userId)))
225:     .leftJoin(users, eq(users.id, userId))
226:     .leftJoin(fileMembers, and(eq(fileMembers.fileId, files.id), eq(fileMembers.email, sql`lower(${users.email})`)))
227:     .leftJoin(filePasswords, eq(filePasswords.fileId, files.id))
228:     .leftJoin(filePassGrants, and(eq(filePassGrants.fileId, files.id), eq(filePassGrants.userId, userId)))
229:     .where(which);
230: }
231: function accessOf(row: Awaited<ReturnType<typeof accessRows>>[number], userId: string): Access | null {
232:   const f = row.file, link = shareRoleOf(f.shareRole);
233:   const inWorkspace: Role | null = row.team ? normalRole(row.team) : null;
234:   // Kept to its project's people, the file is not the workspace's to the others: they come in as anyone else would.
235:   const teamRole = inWorkspace && (f.teamAccess !== "project" || row.inProject || f.createdBy === userId || roleCanManage(inWorkspace)) ? inWorkspace : null;
236:   let role = teamRole;
237:   const raise = (to: Role) => { if (!role || RANK[to] > RANK[role]) role = to; };
238:   if (row.invited) raise(shareRoleOf(row.invited));
239:   if (teamRole && f.shareAccess === "workspace") raise(link);
240:   if (f.shareAccess === "anyone" && (!row.password || row.granted === row.password)) raise(link);
241:   return role ? { file: f, teamId: row.teamId, role, member: row.team !== null, teamRole } : null;
473: export async function trashOf(teamId: string) {
474:   await purgeTrash();
475:   const rows = await db
476:     .select({ file: files, project: projects })
477:     .from(files)
478:     .innerJoin(projects, eq(projects.id, files.projectId))
479:     .where(and(eq(projects.teamId, teamId), or(isNotNull(files.deletedAt), isNotNull(projects.deletedAt))))
480:     .orderBy(desc(files.deletedAt), desc(files.modifiedAt));
481:   const empty = await db.select().from(projects).where(and(eq(projects.teamId, teamId), isNotNull(projects.deletedAt)));
482:   const byProject = new Map<string, typeof projects.$inferSelect & { files: (typeof files.$inferSelect)[] }>();
483:   for (const p of empty) byProject.set(p.id, { ...p, files: [] });
484:   for (const r of rows) {
485:     const entry = byProject.get(r.project.id) ?? { ...r.project, files: [] };
486:     entry.files.push(r.file);
487:     byProject.set(r.project.id, entry);
488:   }
489:   return [...byProject.values()];
490: }
491:
492: export async function restoreTrash(teamId: string) {
493:   const ids = (await db.select({ id: projects.id }).from(projects).where(eq(projects.teamId, teamId))).map((p) => p.id);
494:   if (!ids.length) return;
495:   await db.update(projects).set({ deletedAt: null }).where(inArray(projects.id, ids));
496:   await db.update(files).set({ deletedAt: null }).where(inArray(files.projectId, ids));
497: }
498:
499: export async function clearTrash(teamId: string) {
500:   const ids = (await db.select({ id: projects.id }).from(projects).where(eq(projects.teamId, teamId))).map((p) => p.id);
501:   if (!ids.length) return;
502:   await db.delete(files).where(and(inArray(files.projectId, ids), isNotNull(files.deletedAt)));
503:   await db.delete(projects).where(and(inArray(projects.id, ids), isNotNull(projects.deletedAt), eq(projects.isDefault, false)));
504: }
505:
515: export async function moveProject(projectId: string, teamId: string) {
516:   await db.update(projects).set({ teamId }).where(eq(projects.id, projectId));
517:   const ids = (await db.select({ id: files.id }).from(files).where(eq(files.projectId, projectId))).map((f) => f.id);
518:   if (ids.length) await unlinkAcrossTeams(ids);
519: }
520:
```

### packages/server/src/api.ts

SHA-256 `28bb739cc1a1e72d54a7e98addf8323424938be374d65b2507c6b1bf43397fc0`

```text
663: api.get("/teams/:teamId/trash", async (c) => {
664:   const { teamId } = c.req.param();
665:   if (!(await t.isMember(c.get("userId"), teamId))) return forbidden(c);
666:   return c.json({ days: t.TRASH_DAYS, projects: await t.trashOf(teamId) });
667: });
668: api.post("/teams/:teamId/trash/restore", async (c) => {
669:   const { teamId } = c.req.param();
670:   if (!(await t.isMember(c.get("userId"), teamId))) return forbidden(c);
671:   await t.restoreTrash(teamId);
672:   return c.body(null, 204);
673: });
674: api.delete("/teams/:teamId/trash", async (c) => {
675:   const { teamId } = c.req.param();
676:   if (!(await t.isMember(c.get("userId"), teamId))) return forbidden(c);
677:   await t.clearTrash(teamId);
678:   return c.body(null, 204);
1254: api.post("/projects/:projectId/:action", async (c) => {
1255:   const { projectId, action } = c.req.param();
1256:   const project = await t.projectById(projectId, true);
1257:   if (!project) return missing(c);
1258:   if (!(await t.isMember(c.get("userId"), project.teamId))) return forbidden(c);
1259:   if (action === "trash") {
1260:     if (project.isDefault) return c.json({ error: "the Drafts stay" }, 400);
1261:     await t.trashProject(project.id);
1262:   } else if (action === "restore") await t.restoreProject(project.id);
1263:   else if (action === "pin" || action === "unpin") await t.pinProject(c.get("userId"), project.id, action === "pin");
1264:   else if (action === "move") {
1265:     // To another team where I may edit (Penpot's move-project); the Drafts stay.
1266:     const body = (await readJson(c.req.raw)) as { teamId?: unknown };
1267:     const teamId = typeof body.teamId === "string" && isResourceId(body.teamId) ? body.teamId : null;
1268:     if (project.deletedAt || !teamId || teamId === project.teamId) return missing(c);
1269:     if (project.isDefault) return c.json({ error: "the Drafts stay" }, 400);
1270:     if (!(await mayEdit(c.get("userId"), teamId))) return forbidden(c);
1271:     for (const file of await t.filesOf(project.id)) {
1272:       const state = await vs.currentState(file.id);
1273:       if (!state) return missing(c);
1274:       await transferMedia(state, project.teamId, teamId, file.thumbnailAssetId);
1275:     }
1276:     await t.moveProject(project.id, teamId);
1277:   }
```

### packages/server/src/asset-ownership.ts

SHA-256 `582af0c4cc7815c1e958804b4ba307131bccf6c01d0282a8839bc213c64c42c5`

```text
30: export async function readableAsset(assetId: string, userId: string): Promise<boolean> {
31:   if (!isResourceId(assetId)) return false;
32:   const own = await db.execute<{ allowed: boolean }>(sql`select exists (
33:     select 1 from assets where id=${assetId}::uuid and uploaded_by=${userId}
34:     union all select 1 from "user" u join assets a on a.id::text=u.image and a.uploaded_by=u.id where u.image=${assetId} and (u.id=${userId} or exists (
35:       select 1 from team_members a join team_members b on a.team_id=b.team_id where a.user_id=u.id and b.user_id=${userId}
36:     ))
37:   ) as allowed`);
38:   if (own[0]?.allowed) return true;
39:   const memberships = await db.execute<{ team_id: string }>(sql`select team_id from team_members where user_id=${userId}`);
40:   for (const { team_id } of memberships) if (await assetInTeam(assetId, team_id)) return true;
41:   return false;
42: }
```

### packages/server/src/media-access.ts

SHA-256 `ce0d3600d08afbb5e6c1bc48d339b893fe06e15239d8d1ec9dba1f78c6e51f6d`

```text
28: export async function mayReadAsset(request: Request, assetId: string): Promise<boolean> {
29:   const url = new URL(request.url);
30:   // A supplied share scope narrows access even if this browser is also a member.
31:   if (url.searchParams.has("share")) {
32:     const preview = await previewOf(url.searchParams.get("share")!, url.searchParams.get("file") ?? undefined);
33:     return Boolean(preview && previewMedia(preview.content).images.has(assetId) && await assetInTeam(assetId, preview.info.teamId));
34:   }
35:   if (url.searchParams.has("file")) {
36:     const scope = await fileScope(request, url.searchParams.get("file")!, (m) => m.images.has(assetId));
37:     return Boolean(scope?.image(assetId) && await assetInTeam(assetId, scope.teamId));
38:   }
39:   const session = await freshSession(request.headers);
40:   return Boolean(session && await readableAsset(assetId, session.user.id));
41: }
```

### packages/app/src/routes/Workspace.tsx

SHA-256 `23cec90aca5dd69d8f8973a0dab4d061e4b9cabc407486b06d34282e16e3c20b`

```text
470:   }, [editor, readOnly, inspectMode, noCopy]);
471:   // A file opened to edit: the own data of pages gone since, and variables still kept as one list, put in order.
472:   useEffect(() => {
473:     if (!live?.synced || !liveDocument || readOnly) return;
474:     prunePageData(liveDocument);
475:     new Variables(liveDocument).migrateRecords();
476:   }, [live?.synced, liveDocument, readOnly]);
```

### packages/model/src/pages.ts

SHA-256 `c9d3d3e25df78b372b880eb7f7da461618d2e36504544f2423dced414111f04d`

```text
129: // The own data of pages no longer in the file, removed: a deleted Make page kept its 9.8 MB against the file's
130: // budget. Done when a file is opened to edit, when no one's undo of the delete is still to come.
131: // shortcut: another person's undo of a page they deleted a moment ago brings the page back without its data.
132: export function prunePageData(document: Document): string[] {
133:   const gone: string[] = [];
134:   document.doc.transact(() => {
135:     for (const name of PAGE_DATA_MAPS) {
136:       const root = document.doc.getMap(name);
137:       for (const page of [...root.keys()]) if (document.get(page)?.type !== "page") { root.delete(page); gone.push(page); }
138:     }
139:   });
140:   return gone;
141: }
```

### packages/model/src/operation-plan.ts

SHA-256 `e658f1af884940a4f08396e12aa49efd9ea43b976671473a0de22c84c2741105`

```text
82:         const id = this.tryResolve(op.id);
83:         if (!id || !this.nodes.has(id)) return { line: `no node ${short(op.id)} to delete`, forward: op, inverse: [] };
84:         // The subtree, parents first, as the creates that bring it back.
85:         const recreate: Operation[] = [];
86:         const seen = new Set<Uuid>(); // (two groups moved into each other at once by two people make a loop)
87:         const collect = (n: Uuid) => {
88:           if (seen.has(n)) return;
89:           seen.add(n);
90:           const y = this.nodes.get(n)!;
91:           const node: Record<string, unknown> = {};
92:           y.forEach((v, k) => {
93:             if (!TREE_KEYS.has(k)) node[k] = v;
94:           });
95:           recreate.push({ op: "create", id: n, parent: y.get("parent") as Uuid, indexKey: String(y.get("index")), node: node as unknown as NodeProps });
96:           for (const c of this.childrenOf(n)) collect(c);
97:         };
98:         collect(id);
99:         for (const r of recreate) this.nodes.delete(r.op === "create" ? r.id! : "");
100:         return { line: `deleted ${short(id)} (${recreate.length} node${recreate.length === 1 ? "" : "s"})`, forward: { op: "delete", id }, inverse: recreate };
```

### packages/model/src/penpot-export.ts

SHA-256 `4517dd24b7580a8935abd6222e16137c58c5afbcedcb46973804e266b32f364e`

```text
473:     entries.set(`${base}/pages/${page.id}/${ROOT}.json`, root);
474:     const walk = (parent: Uuid) => {
475:       for (const id of doc.childrenOf(parent)) {
476:         const n = doc.get(id);
477:         if (!n) continue;
478:         entries.set(`${base}/pages/${page.id}/${id}.json`, shapeJson(doc, n, page.id, file.id, images, collections));
479:         walk(id);
480:       }
481:     };
482:     walk(page.id);
483:   });
```

### packages/model/src/code-gen.ts

SHA-256 `5515033234a9451e92af3e56ced6c7f0a526844f48e8e1ae11e8a06993409e62`

```text
588: export function generateHtml(doc: Document, n: Node, svgOf: (id: Uuid) => string, level = 0, o: CodeGenOptions = {}): string {
589:   const indent = "  ".repeat(level);
590:   const cls = `shape ${n.type} ${shapeSelector(n)}`;
591:   let html: string;
592:   const kids = doc.childrenOf(n.id).map((id) => doc.get(id)!).filter(Boolean);
593:   if (svgMarkup(n)) html = `${indent}<div class="${cls}">\n${svgOf(n.id)}\n${indent}</div>`;
594:   else if (n.type === "text") html = `${indent}<div class="${cls}">\n${textHtml(n)}\n${indent}</div>`;
595:   else if (!kids.length) html = `${indent}<div class="${cls}">\n${indent}</div>`;
596:   else {
597:     const ordered = n.flex || n.grid ? [...kids].reverse() : kids;
598:     html = `${indent}<div class="${n.type} ${shapeSelector(n)}">\n${ordered.map((k) => generateHtml(doc, k, svgOf, level + 1, o)).join("\n")}\n${indent}</div>`;
599:   }
600:   if (hasWrapper(doc, n)) html = `<div class="${shapeSelector(n)}-wrapper">${html}</div>`;
601:   return `${indent}<!-- ${n.type}: ${(n.name ?? "").replace(/--/g, "- -")} -->\n${html}`; // a name "--><script>" stays a comment
602: }
```

### packages/model/src/variables.ts

SHA-256 `f419b2beca8cb39c6255b2c483fe8cb65a3565d101076ca51138e868ef344a9a`

```text
252: export function writeCollections(root: Y.Map<unknown>, collections: Collection[], remove: Uuid[] = []): void {
253:   const vars = keptIn(root);
254:   for (const { variables, ...c } of collections) {
255:     if (JSON.stringify(readRecord(root.get(c.id))) !== JSON.stringify(clone(c))) root.set(c.id, clone(c));
256:     const keep = new Set(variables.map((v) => v.id));
257:     for (const v of vars.get(c.id) ?? []) if (!keep.has(v.id)) root.delete(VAR + v.id);
258:     variables.forEach((v, order) => writeRecord(root, VAR + v.id, { ...clone(v), collection: c.id, order }));
259:   }
345:   // Collections still kept as one entry (before 2026-10-26) written as records, once, when a file is opened to edit:
346:   // two people deleting two of their variables each rewrote the one list, and one deletion came back. Not an undo
347:   // step. Two people opening at once write the same records.
348:   migrateRecords(): void {
349:     const old = this.read().filter((c) => Array.isArray((this.root.get(c.id) as { variables?: unknown } | null)?.variables));
350:     if (old.length) this.document.doc.transact(() => writeCollections(this.root, old), "migrate");
351:   }
352:
380:   renameCollection(id: Uuid, name: string): void {
381:     const c = this.get(id);
382:     const clean = name.trim();
383:     if (!c || !clean || clean === c.name) return;
384:     this.write([{ ...c, name: uniqueName(clean, this.read().filter((x) => x.id !== id).map((x) => x.name)) }]);
385:   }
386:
387:   deleteCollection(id: Uuid): void {
388:     if (this.root.has(id)) this.write([], [id]);
389:   }
390:
391:   // A new mode: every variable takes the default mode's value in it.
392:   addMode(collectionId: Uuid, name?: string): VariableMode | undefined {
393:     const c = this.get(collectionId);
394:     if (!c) return undefined;
395:     const mode = { id: crypto.randomUUID(), name: uniqueName(name?.trim() || `Mode ${c.modes.length + 1}`, c.modes.map((m) => m.name)) };
396:     this.write([{ ...c, modes: [...c.modes, mode], variables: c.variables.map((v) => ({ ...v, values: { ...v.values, [mode.id]: v.values[c.defaultMode] ?? VARIABLE_DEFAULTS[v.type] } })) }]);
397:     return mode;
398:   }
399:
```

### packages/model/src/records.ts

SHA-256 `4c1f8367bccdb223726acd075410e5cdaf5034e0c462be599573c27ee0ed08ec`

```text
1: import * as Y from "yjs";
2:
3: // A record kept as a Yjs map, each field its own key (one more map for `values`, a mode each): two people's edits
4: // to different fields both stay, where a record written whole took the later one. A record written whole (before
5: // 2026-10-29) reads as it is and becomes a map when next written; only what changed is written.
6: // shortcut: two people's first edits to one whole record still race (each replaces it with a map), once per record.
7: export function writeRecord(root: Y.Map<unknown>, key: string, record: Record<string, unknown>): void {
8:   let y = root.get(key);
9:   if (!(y instanceof Y.Map)) { y = new Y.Map<unknown>(); root.set(key, y); }
10:   const map = y as Y.Map<unknown>;
11:   for (const k of [...map.keys()]) if (!(k in record)) map.delete(k);
12:   for (const [k, v] of Object.entries(record)) {
13:     if (k === "values" && v && typeof v === "object") {
14:       let vals = map.get(k);
15:       if (!(vals instanceof Y.Map)) { vals = new Y.Map<unknown>(); map.set(k, vals); }
16:       const inner = vals as Y.Map<unknown>;
17:       for (const m of [...inner.keys()]) if (!(m in (v as object))) inner.delete(m);
18:       for (const [m, x] of Object.entries(v as Record<string, unknown>)) if (JSON.stringify(inner.get(m)) !== JSON.stringify(x)) inner.set(m, x);
19:     } else if (JSON.stringify(map.get(k)) !== JSON.stringify(v)) map.set(k, v);
20:   }
21: }
22:
23: // The record as plain data, written whole or as a map.
24: export const readRecord = (v: unknown): unknown => (v instanceof Y.Map ? v.toJSON() : v);
```

### packages/model/src/scene.ts

SHA-256 `44fd19922391c500c68f088ed9695a1d22412dcd3cd188142f89eb11c02d9158`

```text
20: export function pageTree(nodes: Node[], pageId: Uuid): { byId: Map<Uuid, Node>; children: Map<Uuid, Uuid[]>; repaired: Uuid[] } {
21:   const byId = new Map<Uuid, Node>();
22:   for (const n of nodes) if (n.id !== pageId) byId.set(n.id, n);
23:   const parentOf = new Map<Uuid, Uuid>();
24:   for (const n of byId.values()) parentOf.set(n.id, n.parent);
25:
26:   // Resolve from the page down; whatever never resolves hangs from a missing
27:   // parent or a loop and goes under the page, the lowest id first so every
28:   // reader repairs the same way.
29:   const resolved = new Set<Uuid>([pageId]);
30:   const repaired: Uuid[] = [];
31:   let pending = [...byId.keys()];
32:   while (pending.length) {
33:     const next: Uuid[] = [];
34:     for (const id of pending) {
35:       if (resolved.has(parentOf.get(id)!)) resolved.add(id);
36:       else next.push(id);
37:     }
38:     if (next.length === pending.length) {
39:       const missing = next.filter((id) => !byId.has(parentOf.get(id)!));
40:       const pick = (missing.length ? missing : next).sort()[0]!;
41:       parentOf.set(pick, pageId);
42:       repaired.push(pick);
43:       continue;
44:     }
45:     pending = next;
46:   }
```
