# module.build lifecycle research — 2026-11-02

Запит Богдана дослівно: «дальше продовжуй дослідження». Попередня умова: «на тій самій гілці».
Checkout: /Users/bogdanmatviiv/module.build-next-audit-fixes; branch `fix/audit-access-and-data`.
Досліджено `952ce67e6511f1304494e621f1a995ddb535a0d2`, runtime `eacfe7a`.
Документація результатів: `e94f46e`; runtime цього проходу не змінено, push/PR/deploy не виконано.

## Висновки й межі

# Editor lifecycle research — 2026-11-02

Research at `952ce67` (runtime `eacfe7a`) on `fix/audit-access-and-data`.
These findings are open; this document does not change runtime behavior.
Complete probe sources/results are archived in the personal wiki at
`raw/projects/penpot-ai/2026-11-02-module-build-lifecycle-research.md`.

## Dashboard: an older workspace load can select a mutation target

`packages/app/src/routes/Dashboard.tsx`, `load`, `chooseTeam`, and `newFile`:
`load` chooses a team before awaiting projects, then writes lists without checking
that the team/load is still current. Clearing lists and disabling New file during
loading does not prevent an older completion from replacing the newer lists.

Two fresh Chromium contexts against a freshly built app reproduced this schedule:
hold Alpha projects; select Beta; observe Beta projects; release Alpha projects.
The selector still says Beta, the project list shows Alpha, and clicking New file
sends POST `/api/projects/project-team-a/files`.
All API responses were synthetic; the POST was intercepted and denied after
recording its target. No real file was created. The fixture user owns both teams;
this establishes incorrect workspace/action binding, not an authorization bypass.

Priority: fix before further dashboard performance changes. Assign each load a
monotonic generation and selected team/user identity. Commit related lists together
only if current; guard error/finally/loading state too. Bind actions to the same
identity. Abort can reduce wasted work but cannot replace completion checks.
Regression cases should include both completion orders, stale failures, reloads,
rapid A/B/A switching, unmount, and the actual creation target.

## Chat: an older ACK can close the queue before the final snapshot

`packages/app/src/agent/chatSave.ts`, `ChatSaveQueue.closeAfterNextSave` and `flush`:
closing is a boolean, so an already in-flight write can satisfy closure. A later
`save` is ignored after closure. `AgentTab.tsx` requests closure during cleanup,
aborts the running agent, and persists the final stopped state in its finalizer.
Those producers do not have a final-snapshot handshake with the queue.

Controlled promises using the real queue reproduced:
`save(Running) -> closeAfterNextSave -> ACK -> save(Stopped)` writes only Running.
The control order, with Stopped enqueued before the ACK, writes both snapshots.
This is queue-level evidence plus caller inspection, not a full AI UI/DB reproduction
or a claim about production frequency. Existing idle-queue final-save coverage does
not cover an older in-flight ACK winning this race.

Priority: explicit final-snapshot barrier, such as sealing with the final payload
or a producer completion sequence. An old ACK must not satisfy it. Preserve one
write at a time, coalescing, visible errors/retry and no automatic tool replay.
Test both ACK orders, failures/retry, size rejection and producer cancellation.
Durable tab-crash recovery and cross-tab ordering remain separate requirements.

## Fonts: deduplication must retain all consumers

`packages/app/src/workspace/assets.ts`, `loadFonts`: the in-flight set suppresses
another request but does not register the new shape or let its caller await the
existing completion. The first invocation owns only its original shape set.
With one held font request and two text shapes introduced by separate calls, the
real loader fetched once and explicitly relaid only the first shape. The second
call returned wanted=0/relaid=0 before the resource became ready.

The probe used real loader and Renderer methods with fake fetch/font bytes/WASM.
It proves a missing explicit layout consumer; it does not establish the eventual
pixel result or exclude internal WASM invalidation.

Extend the proposed media scheduler with resource promises and consumer sets scoped
to renderer/page generations. Joining work must join its completion, not merely skip
downloads. Release departed consumers without cancelling work still needed elsewhere.
Test late joins, page switches, font variants, errors and retry.

## Fonts: a deferred relay can call a disposed renderer

A second controlled schedule loads font A, holds font B, calls the real
`Renderer.dispose`, then releases B. B's per-font disposed check prevents storing
B, but the outer relay loop still calls `updateTextLayout` for A. That driver method
has no disposed guard and dispatches to `_force_update_shape_text_layout_for`.
The probe recorded one such dispatch after disposal. Cleanup/GL/WASM functions were
stubs: no GPU crash, freed-memory access or corruption was demonstrated.

Check the renderer generation before completion side effects, including the final
relay, and protect the renderer boundary. Test disposal after partial completion
and replacement with a new renderer. Cancellation is an optimization alongside
ownership checks, not proof that a previously resolved continuation cannot run.

## Preserve existing boundaries and measure separately

`useDocument` already checks disposal/attempt identity after asynchronous access
work. Local-draft cleanup drains queued appends before closing its database.
Canvas cleanup cancels its frame work and settles flush waiters. Preserve these
semantics; do not replace durable drains with blanket cancellation.

The common issue is result ownership across lifecycle changes. Targeted fixes do
not require a new global application framework. Heap retention, GPU lifetime, FPS,
production latency and capacity remain unmeasured. Prior media/cache/deep-tree
findings in [optimization-review.md](optimization-review.md) remain open, including
private-media provenance; this review does not resolve their security scope.

## Відтворення

Node v22.22.3. Тимчасовий unit probe встановлено за початковим шляхом
`packages/app/src/workspace/lifecycle-research.test.ts`, виконано:
`npx vitest run packages/app/src/workspace/lifecycle-research.test.ts`.
Browser probe: `packages/e2e/lifecycle-research.mjs`; після `npm run build:app` виконано
`node packages/e2e/lifecycle-research.mjs`. Обидва тимчасові файли прибрано перед основними checks.
Це characterization probes на чинному коді, не acceptance tests, що узаконюють дефект.
Перший browser запуск упав на неправильному role selector (button замість menuitemcheckbox).
Виправлено selector та synthetic API fixtures, runtime не змінювався. Фінальний запуск — 2 свіжі contexts.
Весь HTTP API перехоплено, foreign origins заблоковано; запис файлу зупинено synthetic403 після запису target.

## Unit probe source

```ts
// Temporary research of existing behavior; not a permanent acceptance test.
import { expect, test, vi } from "vitest";
import { writeFileSync } from "node:fs";
import { Renderer, type Shape } from "@module-build/canvas";
import { loadFonts } from "./assets.ts";
import { ChatSaveQueue } from "../agent/chatSave.ts";
const tick=async()=>{for(let i=0;i<8;i++)await Promise.resolve();};
const id=(n:number)=>`00000000-0000-4000-8000-${String(n).padStart(12,"0")}`;
const shape=(n:number,ref="font-a")=>({id:id(n),text:{paragraphs:[{spans:[{text:"Hello",fontRef:ref,fontId:id(ref==="font-a"?101:102),fontWeight:400}]}]}}) as unknown as Shape;
const font=()=>new Response(new Uint8Array([79,84,84,79,...new Array(16).fill(0)]),{headers:{"content-type":"font/otf"}});
function renderer(){const layouts:{id:string;disposed:boolean}[]=[],stored:string[]=[];const r=Object.assign(Object.create(Renderer.prototype),{_disposed:false,isFontStored:()=>false,storeFont:(id:string)=>stored.push(id),handle:1,m:{_clean_up:()=>{},GL:{deleteContext:()=>{}},_force_update_shape_text_layout_for:(...words:number[])=>layouts.push({id:words.join(":"),disposed:r.disposed})}}) as Renderer;return{r,layouts,stored};}

test("capture overlapping font consumers, disposed relay and final chat save ordering",async()=>{
 const out:Record<string,unknown>={};
 let release!:()=>void;let gate=new Promise<void>(r=>release=r),asked=0;
 vi.stubGlobal("fetch",async()=>{asked++;await gate;return font();});
 try{
  const {r,layouts}=renderer();
  const first=loadFonts(r,[shape(1)]),second=await loadFonts(r,[shape(2)]);
  release();const initial=await first;
  out.fontJoin={fetches:asked,first:initial,second,layoutCalls:layouts.length};expect(layouts.length).toBe(1);
 }finally{vi.unstubAllGlobals();}
 gate=new Promise<void>(r=>release=r);
 vi.stubGlobal("fetch",async(url:string)=>{if(url.includes("font-b"))await gate;return font();});
 try{
  const {r,layouts,stored}=renderer();const pending=loadFonts(r,[shape(1),shape(2,"font-b")]);
  await vi.waitFor(()=>expect(stored.length).toBe(1));
  r.dispose();release();const result=await pending;
  out.fontDispose={stored:stored.length,result,wasmCallsAfterDisposal:layouts.filter(x=>x.disposed).length};
 }finally{vi.unstubAllGlobals();}
 let finish!:()=>void;const inflight=new Promise<void>(r=>finish=r);
 const written:{text:string}[]=[],acked:string[]=[];
 const q=new ChatSaveQueue<{text:string},string>(async body=>{written.push(body);if(written.length===1)await inflight;return body.text;},()=>{},row=>acked.push(row));
 q.save({text:"Running"});q.closeAfterNextSave();finish();await tick();
 q.save({text:"Stopped: another file was opened."});await tick();
 out.chatFinalAfterAck={written,acked};
 let finishControl!:()=>void;const controlWait=new Promise<void>(r=>finishControl=r),controlWrites:string[]=[];
 const control=new ChatSaveQueue<{text:string},string>(async body=>{controlWrites.push(body.text);if(controlWrites.length===1)await controlWait;return body.text;},()=>{},()=>{});
 control.save({text:"Running"});control.closeAfterNextSave();control.save({text:"Stopped: another file was opened."});finishControl();await tick();
 out.chatFinalBeforeAck={written:controlWrites};
 writeFileSync('/tmp/mb-lifecycle-probes.json',JSON.stringify({revision:'952ce67',node:process.version,limits:'Real loader/driver method and queue; fake font bytes/fetch/WASM functions, controlled promises; not GPU or production data',results:out},null,2));
});

```

## Unit probe result

```json
{
  "revision": "952ce67",
  "node": "v22.22.3",
  "limits": "Real loader/driver method and queue; fake font bytes/fetch/WASM functions, controlled promises; not GPU or production data",
  "results": {
    "fontJoin": {
      "fetches": 1,
      "first": {
        "wanted": 1,
        "loaded": 1,
        "failed": 0,
        "relaid": 1
      },
      "second": {
        "wanted": 0,
        "loaded": 0,
        "failed": 0,
        "relaid": 0
      },
      "layoutCalls": 1
    },
    "fontDispose": {
      "stored": 1,
      "result": {
        "wanted": 2,
        "loaded": 1,
        "failed": 0,
        "relaid": 1
      },
      "wasmCallsAfterDisposal": 1
    },
    "chatFinalAfterAck": {
      "written": [
        {
          "text": "Running"
        }
      ],
      "acked": [
        "Running"
      ]
    },
    "chatFinalBeforeAck": {
      "written": [
        "Running",
        "Stopped: another file was opened."
      ]
    }
  }
}
```

## Browser probe source

```js
// Temporary built Dashboard race probe. Every API and foreign origin is intercepted.
import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
const app=fileURLToPath(new URL('../app/',import.meta.url));
const require=createRequire(new URL('../app/package.json',import.meta.url));
const {preview}=await import(pathToFileURL(require.resolve('vite')).href);
const server=await preview({root:app,configFile:false,envDir:false,preview:{host:'127.0.0.1',port:0,proxy:{}}});
let browser;
const results=[];
try{
 const address=server.httpServer.address();assert(address&&typeof address!=='string');const url=`http://127.0.0.1:${address.port}`;
 browser=await chromium.launch();
 for(let trial=0;trial<2;trial++){
  const context=await browser.newContext({viewport:{width:1400,height:900},locale:'en-US'});
  const page=await context.newPage(),errors=[],requests=[];page.setDefaultTimeout(10000);page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{localStorage.setItem('mb.lang','en');localStorage.setItem('mb.team','team-a');});
  const teams=[{id:'team-a',name:'Workspace Alpha',role:'owner'},{id:'team-b',name:'Workspace Beta',role:'owner'}];
  const me={user:{id:'user',name:'Research User',email:'research@example.test',emailVerified:true},teams};
  let releaseA;const gateA=new Promise(r=>releaseA=r);let sawA;const askedA=new Promise(r=>sawA=r);
  let posted;const created=new Promise(r=>posted=r);
  const project=(teamId)=>[{id:`project-${teamId}`,teamId,name:`Project ${teamId}`,isDefault:false,files:[]}];
  await page.route('**/*',async route=>{
   const u=new URL(route.request().url());
   if(u.origin!==url)return route.abort();
   if(!u.pathname.startsWith('/api/'))return route.continue();
   requests.push({path:u.pathname,method:route.request().method()});
   if(u.pathname==='/api/me')return route.fulfill({json:me});
   if(u.pathname==='/api/me/prefs')return route.fulfill({json:{lang:'en',theme:'dark'}});
   if(u.pathname==='/api/teams/team-a/projects'){sawA();await gateA;return route.fulfill({json:project('team-a')});}
   if(u.pathname==='/api/teams/team-b/projects')return route.fulfill({json:project('team-b')});
   if(u.pathname==='/api/access-requests')return route.fulfill({json:{incoming:[],answers:[]}});
   if(u.pathname==='/api/recent')return route.fulfill({json:{files:[],fallback:false}});
   if(u.pathname.endsWith('/presence'))return route.fulfill({contentType:'text/event-stream',body:'data: []\n\n'});
   if(u.pathname.startsWith('/api/projects/')&&u.pathname.endsWith('/files')&&route.request().method()==='POST'){
    posted(u.pathname);return route.fulfill({status:403,json:{error:'Synthetic stop after recording target'}});
   }
   return route.fulfill({json:[]});
  });
  try{
   await page.goto(url);await askedA;
   await page.getByTestId('team-switch').click();
   await page.getByText('Workspace Beta',{exact:true}).click();
   await page.getByText('Project team-b',{exact:true}).first().waitFor();
   const create=page.getByRole('button',{name:'New file',exact:true}).and(page.locator('button.btn-light.primary'));
   assert(await create.isEnabled());
   releaseA();
   await page.getByText('Project team-a',{exact:true}).first().waitFor();
   const active=await page.getByTestId('team-switch').innerText();
   assert(active.includes('Workspace Beta'));
   await create.click();const target=await created;
   results.push({trial:trial+1,selectedWorkspace:active,visibleProject:'Project team-a',newFileTarget:target,pageErrorsBeforeSyntheticResponse:[...errors]});
  }finally{releaseA();await context.close();}
 }
 await writeFile('/tmp/mb-lifecycle-dashboard.json',JSON.stringify({revision:'952ce67',node:process.version,limits:'Fresh built UI, real clicks, controlled HTTP responses, no real users or database; POST intercepted and denied after recording target',results},null,2));
 console.log(JSON.stringify(results));
}finally{
 await browser?.close();await new Promise((resolve,reject)=>{server.httpServer.close(e=>e?reject(e):resolve());server.httpServer.closeAllConnections();});
}

```

## Browser probe result

```json
{
  "revision": "952ce67",
  "node": "v22.22.3",
  "limits": "Fresh built UI, real clicks, controlled HTTP responses, no real users or database; POST intercepted and denied after recording target",
  "results": [
    {
      "trial": 1,
      "selectedWorkspace": "Workspace Beta",
      "visibleProject": "Project team-a",
      "newFileTarget": "/api/projects/project-team-a/files",
      "pageErrorsBeforeSyntheticResponse": []
    },
    {
      "trial": 2,
      "selectedWorkspace": "Workspace Beta",
      "visibleProject": "Project team-a",
      "newFileTarget": "/api/projects/project-team-a/files",
      "pageErrorsBeforeSyntheticResponse": []
    }
  ]
}
```

## Перевірки після видалення probes

### lint: PASS

```text

> module.build-next@0.0.0 lint
> eslint . --max-warnings 0

```

### typecheck: PASS

```text

> @module-build/model@0.0.0 typecheck
> tsc -p .


> @module-build/schema@0.0.0 typecheck
> tsc -p .


> @module-build/server@0.0.0 typecheck
> tsc -p .

```

### npm test: PASS

```text

 RUN  v5.0.3 /Users/bogdanmatviiv/module.build-next-audit-fixes


 Test Files  166 passed (166)
      Tests  1075 passed (1075)
   Start at  18:23:49
   Duration  50.69s (tests 85%, import 13%, transform 2%)

    Isolate  166 workers spawned · ~63ms startup each (spawn + environment, per file)
             at least ~5.15s faster with isolate: false — reuses workers across files instead of one per file

```

### arch:check: PASS

```text

> module.build-next@0.0.0 arch:check
> node scripts/architecture.ts check

Architecture OK: 374 modules, 1568 local edges, 0 exact exceptions, 42 feature(s).
```

### arch:docs -- --check: PASS

```text

> module.build-next@0.0.0 arch:docs
> node scripts/architecture.ts docs --check

Generated architecture docs are current.
```

Fresh production build PASS (vendor eval warning); реальні PostgreSQL/AI/GPU та повні persistence/browser suites у цьому documentation-only проході не запускались. Результати попередніх сесій не зараховуються як нові перевірки.

Пошук: qmd update знову зупинився на ddd-wiki (git pull --rebase: unstaged changes).
Чужий checkout не змінюємо; для matviiv-wiki використовується локальне перестворення індексу зі збереженням 16 contexts і embed.
Нових питань/міжпроєктних рішень немає; waiting без змін. Висновки додаються до наявної теми про межі зелених тестів.
