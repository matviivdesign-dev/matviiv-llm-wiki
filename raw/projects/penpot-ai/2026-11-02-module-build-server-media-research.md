# module.build server media research — 2026-11-02

Запит Богдана дослівно: «досліджуй далі». Чинна умова: «на тій самій гілці».
Checkout: /Users/bogdanmatviiv/module.build-next-audit-fixes; branch `fix/audit-access-and-data`.
База дослідження `e94f46e`, виконуваний код `eacfe7a`; новий documentation commit `26c63f0`.
Runtime, постійні tests і feature acceptance не змінено; push/PR/deployment не виконано.

## Висновки та план

# Server media and read lifecycle review — 2026-11-02

Research at `e94f46e` (runtime `eacfe7a`) on `fix/audit-access-and-data`.
No runtime change is included. Four temporary probes ran against an owned,
disposable PostgreSQL instance, actual HTTP/session/WS code and temporary asset
files. They were removed after capture; no acceptance criteria were weakened.
Full sources and scalar results are in the personal wiki:
`raw/projects/penpot-ai/2026-11-02-module-build-server-media-research.md`.

## Priority 1: file-level media provenance remains a concrete access gap

The earlier review documented team-granular provenance as a limitation. This pass
reproduced it across real HTTP and WebSocket boundaries: a team editor denied a
private file receives 404 for its known image UUID, both unscoped and scoped to the
private file. The editor creates another file in that team, inserts the UUID into
an image fill through a real authenticated WS connection, and obtains a saved
receipt. Requesting the image through that editable file returns 200 with identical
bytes. The probe deliberately supplies the UUID; discovery/enumeration is not shown.

`media-access.ts` intersects editable references with `assetInTeam`, which proves
team ownership, not an authorized relationship to the requested file. The existing
AUDIT-P2 test covers direct/unscoped denial and does not cover this alternate scope.

Introduce explicit trusted file-to-asset relationships, separate from shared team
resources such as fonts/library assets. Upload/import binds the resource to its
file; duplicate/move/copy carries grants only after independent source-file and
resource checks. An editor's arbitrary document reference cannot create a grant.
Migration must preserve known legitimate relations, fail closed for unknown legacy
provenance and provide an explicit adoption/reupload path. Scanning editable JSON
cannot establish trust. Include history/restore, board/shader assets, shared fonts,
thumbnail ownership and authorized cross-file reuse in the migration tests.
Do not tighten reads first without a compatibility/migration plan.

## Priority 2: decoded file media omits board-only images

`preview.ts:fileMedia` decodes a Document and immediately scans `doc.toJSON()`.
`Document.fromUpdate` materializes the nodes map, but not boards/styles/components.
Yjs top-level maps need their concrete type restored before JSON inspection.
The existing `media-transfer.ts` already materializes these maps before scanning.

A real Boards.setImage fixture produced zero image references after a fresh decode,
and one after getMap("boards"). An authorized team member's HTTP image request
returned 404 with only the board reference, then 200 after adding the same image
as a design-node fill. The same outcome appeared in all three isolated probe runs.
BoardPage and board export fetch scoped asset URLs, so this is a reachable server
boundary, although a rendered Excalidraw browser session was not tested here.

Create one typed document resource reader for the known persisted maps and use it
for member media reads and trusted transfer/inventory tooling. Keep selected-page
preview extraction separate: original images, plugin metadata and hidden-page
resources must not become public preview grants. Test encode/decode round trips
with board-only, style-only, component-only and node resources, and unsupported
map shapes. File membership checks and trusted provenance remain independent.

## Priority 2: public-file and selected-preview revocation differ in flight

`http.ts` authorizes `/api/public/files/:fileId/view` with publicFile, awaits fileView,
and returns using the old access result. `previewOf` instead rereads its share link
after state loading. A controlled barrier after the real currentState read allowed
a real HTTP revocation to complete before releasing the pending response:

| Route | Pending response after revocation | Subsequent request |
|---|---:|---:|
| Public file (anyone -> invited) | 200 | 404 |
| Selected-page share link (deleted) | 404 | 404 |

The barrier is a test-only spy; DB/session/router/projection are real. This proves
a weaker in-flight contract, not indefinite access after revocation or recall of
already delivered bytes. Permission checks and delivery are not atomic in either
route. fileScope's public-media branch has the same check-before-read shape in
source, but that route was not independently exercised under revocation here.

Revalidate public-file availability/password/access after document loading, using
the fresh result for response metadata. Share the policy across public view/media
callers while retaining the distinct whole-file and selected-page scopes. Add
password rotation, deletion, team move, permission changes and held-read tests.
Avoid holding a document mutation turn across arbitrary network response delivery.

## Priority 3: custom-font 304 responses still read the entire asset

`fonts/index.ts` reads font bytes through readAsset before checking If-None-Match.
With a synthetic 256 KiB font envelope, five authorized conditional requests all
returned 304 and empty bodies, but made five full reads: 1,310,720 cumulative bytes.
The spy counted real readAsset calls/results; no fake byte response was substituted.
This is filesystem read/allocation work, not physical disk traffic (OS cache may
serve it), network traffic, measured latency or renderer font-decoding evidence.
The normal image route uses stat before its conditional response instead.

Separate asset metadata/validator lookup from body reading. A valid conditional
hit should avoid body allocation while still verifying current session, resource
scope, font mapping and file existence. Keep replacement-sensitive validators;
immutable content identity or a persisted digest is stronger than size alone.
Test authorized hits, revocation, missing disk bytes, replacement and scope changes.
Do not add a cross-user byte cache to solve metadata ordering.

## Existing mechanisms to preserve

Document mutations already acquire a per-file turn and verify connection access
after waiting; queued comment operations have their own fresh checks. No new queue
bug was established. Keep writes ordered and durable drains intact; a shared
resource reader or metadata cache should not replace those mechanisms.
These probes establish specific boundary behavior, not production load/capacity,
complete security coverage or a release approval. Earlier lifecycle/cache/export
findings remain open. The next implementation slice should prioritize trusted
file provenance and resource-reader correctness before caching more results.

## Методика та відтворення

Node v22.22.3, існуючий isolated runner, PostgreSQL17.6. Тимчасові tests додано в кінець
`packages/server/test/access.postgres.test.ts`, без зміни helpers/очікувань постійних тестів.
Команда: `node scripts/persistence-postgres.ts access -t RESEARCH-MEDIA`.
Справжні HTTP, session, PostgreSQL, disk assets, WS; синтетичні користувачі та медіа.
Для revoke-during-read використано test-only spy/barrier після справжнього currentState read.
Для conditional-font-read spy лише підраховує справжні readAsset результати.
Після кожного запуску runner підтвердив видалення власного контейнера й тому даних.

Перший запуск: 2 probes пройшли, третій зупинився через помилкове очікування 200 для DELETE,
який законно повертає 204. Виправлено лише тимчасову пробу. Другий запуск: 3/3.
Після додавання font-read проби: 4/4, 86 постійних access tests відфільтровано, не зараховуються як виконані.
Board/provenance повторилися в усіх трьох owned-DB запусках; selected-link контроль — в останніх двох.
Початковий access test файл відновлено byte-for-byte перед основними checks.
Сирі mail/session tokens у stdout синтетичного стенду не копіюємо; нижче scalar evidence і повний код probes.

## Probe source

```ts

// Temporary research probes; characterize current gaps, not accepted behavior.
test("RESEARCH-MEDIA board-only references disappear at decoded media boundary", async () => {
  const { Boards, documentMedia } = await import("@module-build/model");
  const file = await createFile(alice, projectA);
  const up = await fetch(`${base}/api/assets?file=${file}`, { method:"POST", headers:{cookie:alice.cookie,origin:ORIGIN,"content-type":"image/png"},body:syntheticPng });
  expect(up.status).toBe(201); const {id}=await up.json();
  const source=Document.fromUpdate((await sql`select state from documents where file_id=${file}`)[0]!.state);
  const page=source.pages()[0]!.id;
  new Boards(source).setImage(page,"picture",{assetId:id,mimeType:"image/png"});
  const encoded=source.encode();
  await sql`update documents set state=${Buffer.from(encoded)} where file_id=${file}`;
  const decoded=Document.fromUpdate(encoded);
  const before=[...documentMedia(decoded.doc.toJSON()).images];decoded.doc.getMap("boards");
  const after=[...documentMedia(decoded.doc.toJSON()).images];
  const scoped=await request(`/assets/${id}?file=${file}`,colleague);
  expect(before).not.toContain(id);expect(after).toContain(id);expect(scoped.status).toBe(404);
  source.apply([{op:"create",id:randomUUID(),parent:page,node:{type:"rect",fills:[{kind:"image",id,width:1,height:1}]}}]);
  await sql`update documents set state=${Buffer.from(source.encode())} where file_id=${file}`;
  const control=await request(`/assets/${id}?file=${file}`,colleague);expect(control.status).toBe(200);
  console.log("RESEARCH_RESULT",JSON.stringify({case:"board-media",before:before.length,after:after.length,boardOnlyStatus:scoped.status,nodeReferenceControl:control.status}));
  source.doc.destroy();decoded.doc.destroy();
});

test("RESEARCH-MEDIA known same-team private asset can be referenced through an editable file", async () => {
  const {editor,file:privateFile}=await auditPrivateProject();
  const up=await fetch(`${base}/api/assets?file=${privateFile}`,{method:"POST",headers:{cookie:alice.cookie,origin:ORIGIN,"content-type":"image/png"},body:syntheticPng});
  expect(up.status).toBe(201);const {id}=await up.json();
  const plain=(await request(`/assets/${id}`,editor)).status;
  const privateScope=(await request(`/assets/${id}?file=${privateFile}`,editor)).status;
  const target=await createFile(editor,projectA),peer=connect(target,{who:editor});
  await eventually(()=>expect(peer.provider.isSynced).toBe(true));
  const model=new Document(peer.doc);
  model.apply([{op:"create",id:randomUUID(),parent:model.pages()[0]!.id,node:{type:"rect",fills:[{kind:"image",id,width:1,height:1}]}}]);
  peer.provider.sendStateless(JSON.stringify({type:"save-document",protocol:1,requestId:"research-forged-ref"}));
  await eventually(()=>expect(peer.replies.some(r=>r.status==="saved")).toBe(true));
  const granted=await request(`/assets/${id}?file=${target}`,editor);
  expect(plain).toBe(404);expect(privateScope).toBe(404);expect(granted.status).toBe(200);
  expect(Buffer.from(await granted.arrayBuffer())).toEqual(syntheticPng);
  console.log("RESEARCH_RESULT",JSON.stringify({case:"same-team-provenance",unscoped:plain,privateFile:privateScope,editableFile:granted.status,bytesMatch:true,knownUuidRequired:true}));
});

test("RESEARCH-MEDIA public view admits an in-flight response after revocation unlike selected preview", async () => {
  const versions=await import("../src/versions.ts");
  for(const mode of ["public","selected"] as const){
    const f=await previewFixture();
    if(mode==="public")expect((await request(`/files/${f.file}/share`,alice,"PATCH",{access:"anyone"})).status).toBe(200);
    let release!:()=>void;const gate=new Promise<void>(r=>release=r);let reached=false;
    const original=versions.currentState;
    const spy=vi.spyOn(versions,"currentState").mockImplementation(async fileId=>{const bytes=await original(fileId);if(fileId===f.file){reached=true;await gate;}return bytes;});
    const path=mode==="public"?`/public/files/${f.file}/view`:`/share/${f.id}/preview?file=${f.file}`;
    const pending=request(path);
    try{
      await eventually(()=>expect(reached).toBe(true));
      if(mode==="public")expect((await request(`/files/${f.file}/share`,alice,"PATCH",{access:"invited"})).status).toBe(200);
      else expect((await request(`/files/${f.file}/share-links/${f.id}`,alice,"DELETE")).status).toBe(204);
      release();const response=await pending;spy.mockRestore();
      const subsequent=await request(path);
      expect(response.status).toBe(mode==="public"?200:404);expect(subsequent.status).toBe(404);
      console.log("RESEARCH_RESULT",JSON.stringify({case:"revoke-during-read",mode,inFlightStatus:response.status,subsequentStatus:subsequent.status}));
    }finally{release();spy.mockRestore();await pending;}
  }
});

test("RESEARCH-MEDIA conditional custom font requests still read complete file bytes", async () => {
  const bytes=new Uint8Array(256*1024);bytes.set([0,1,0,0]);
  const up=await fetch(`${base}/api/teams/${teamA}/fonts?family=ResearchRead&weight=400`,{method:"POST",headers:{cookie:alice.cookie,origin:ORIGIN,"content-type":"font/ttf"},body:bytes});
  expect(up.status).toBe(201);const {familyId}=await up.json();
  const path=`/fonts/custom-${familyId}/regular`,first=await request(path,alice);
  expect(first.status).toBe(200);await first.arrayBuffer();
  const assetModule=await import("../src/assets.ts"),read=assetModule.readAsset;
  let reads=0,total=0;
  const spy=vi.spyOn(assetModule,"readAsset").mockImplementation(async id=>{const asset=await read(id);reads++;total+=asset?.bytes.byteLength??0;return asset;});
  try{
    const statuses:number[]=[],responseSizes:number[]=[];
    for(let i=0;i<5;i++){const r=await again(path,first.headers.get("etag"),alice);statuses.push(r.status);responseSizes.push((await r.arrayBuffer()).byteLength);}
    expect(statuses).toEqual([304,304,304,304,304]);expect(reads).toBe(5);expect(total).toBe(5*bytes.byteLength);
    console.log("RESEARCH_RESULT",JSON.stringify({case:"conditional-font-read",fontBytes:bytes.byteLength,statuses,responseSizes,assetReads:reads,bytesRead:total}));
  }finally{spy.mockRestore();}
});

```

## Scalar results

```json
{
  "revision": "e94f46e",
  "node": "v22.22.3",
  "scope": "Owned disposable PostgreSQL, real HTTP/session/disk and WS; controlled currentState barrier and readAsset observation; synthetic users/media, no production",
  "results": [
    {
      "case": "board-media",
      "before": 0,
      "after": 1,
      "boardOnlyStatus": 404,
      "nodeReferenceControl": 200
    },
    {
      "case": "same-team-provenance",
      "unscoped": 404,
      "privateFile": 404,
      "editableFile": 200,
      "bytesMatch": true,
      "knownUuidRequired": true
    },
    {
      "case": "revoke-during-read",
      "mode": "public",
      "inFlightStatus": 200,
      "subsequentStatus": 404
    },
    {
      "case": "revoke-during-read",
      "mode": "selected",
      "inFlightStatus": 404,
      "subsequentStatus": 404
    },
    {
      "case": "conditional-font-read",
      "fontBytes": 262144,
      "statuses": [
        304,
        304,
        304,
        304,
        304
      ],
      "responseSizes": [
        0,
        0,
        0,
        0,
        0
      ],
      "assetReads": 5,
      "bytesRead": 1310720
    }
  ]
}
```

## Verification

### lint: PASS

```text

> module.build-next@0.0.0 lint
> eslint . --max-warnings 0

```

### typecheck: PASS

```text
> tsc -p .


> @module-build/schema@0.0.0 typecheck
> tsc -p .


> @module-build/server@0.0.0 typecheck
> tsc -p .

```

### npm test: PASS

```text


 Test Files  166 passed (166)
      Tests  1075 passed (1075)
   Start at  18:34:19
   Duration  46.62s (tests 84%, import 13%, transform 2%)

    Isolate  166 workers spawned · ~62ms startup each (spawn + environment, per file)
             at least ~5.07s faster with isolate: false — reuses workers across files instead of one per file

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

Documentation-only зміни: production build/browser/fullstack не повторювались у цьому проході. Rendered board, GPU, production latency та capacity не перевірено. Реальна приватна інформація не використовувалась.

qmd update зупинився на ddd-wiki: git pull --rebase відхилив unstaged changes. Переіндексація лише matviiv-wiki зі збереженням поточних 16 contexts; чужий checkout без змін. Нових питань до Богдана або прийнятого міжпроєктного рішення немає.
