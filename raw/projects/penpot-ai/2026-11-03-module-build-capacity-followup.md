# module.build capacity follow-up — 2026-11-03

User: «скільки нинішній сервер витримає людей? і скільки в середньому користувач має використуовувати ресурсів».

## Scope and live evidence

Production commit06b5cecb97398301cb29377f37cfaac04925c678, 2vCPU/nominal4GB/80GB VPS.
21:58UTC: app cgroup563339264bytes; available RAM2654MiB, free503MiB; no restarts.
After probe: ready{"ok":true}, NRestarts0, app cgroup567799808bytes, available2635MiB.
These replace only instantaneous memory figures, not earlier daily aggregates. Five accounts and peak3 tracked active people/minute
are earlier same-day evidence in2026-11-03-module-build-server-economics.md, not a concurrent-socket census.

Separate low-priority Node process under deploy on production hardware, max-old-space-size256, timeout20seconds.
Only synthetic fixture/Yjs imported; no app composition, environment, database, authentication, real documents, or production listener.
First attempt retained five docs/profile and exceeded its own256MB JS heap, exit134; the production process did not restart.
That failure is not a server capacity result. Repeated with two docs/profile and core dumps disabled: exit0.
No recent core files in repo root or /var/crash. Two samples per size, sequential within one process, explicit GC.
Memory values are retained Yjs heap deltas; not total RSS/user or all server overhead. RSS deltas affected by allocator reuse.
The synthetic documents contain1000/10000 simple rectangles; no realistic media/long edit history. No full-stack user load test.

## Successful exact probe

```json
{
  "time": "2026-11-03T21:59:16.551Z",
  "node": "v22.23.3",
  "platform": "linux",
  "arch": "x64",
  "results": [
    {
      "nodes": 1000,
      "documents": 2,
      "snapshotBytes": 249518,
      "heapPerDocument": 5828284,
      "rssDelta": 22151168,
      "decodeMs": [
        42.788624,
        23.217197
      ],
      "encodeMs": [
        28.63035400000001,
        14.315106000000014
      ],
      "peakRssKiB": 113540
    },
    {
      "nodes": 10000,
      "documents": 2,
      "snapshotBytes": 2514258,
      "heapPerDocument": 56867012,
      "rssDelta": 101990400,
      "decodeMs": [
        189.132117,
        181.426914
      ],
      "encodeMs": [
        66.25869100000011,
        34.859852000000046
      ],
      "peakRssKiB": 279140
    }
  ]
}
```

## Reproducible source

```js
import * as Y from "yjs";
import { fixtureSnapshot } from "./scripts/workload/fixture.ts";
const result=[];
for(const nodes of [1000,10000]) {
 let snapshot=fixtureSnapshot(nodes); global.gc();
 const base=process.memoryUsage(), docs=[], decodes=[], encodes=[];
 for(let i=0;i<2;i++) {const doc=new Y.Doc(); const t=performance.now();Y.applyUpdateV2(doc,snapshot.state);decodes.push(performance.now()-t);docs.push(doc);}
 global.gc();const loaded=process.memoryUsage();
 for(const doc of docs){const t=performance.now();Y.encodeStateAsUpdateV2(doc);encodes.push(performance.now()-t);}
 result.push({nodes,documents:2,snapshotBytes:snapshot.state.byteLength,heapPerDocument:(loaded.heapUsed-base.heapUsed)/2,rssDelta:loaded.rss-base.rss,decodeMs:decodes,encodeMs:encodes,peakRssKiB:process.resourceUsage().maxRSS});
 for(const doc of docs)doc.destroy();docs.length=0;snapshot=null;global.gc();
}
console.log(JSON.stringify({time:new Date().toISOString(),node:process.version,platform:process.platform,arch:process.arch,results:result},null,2));
```

## Planning assumptions, not capacity guarantees or enabled quotas

Start a monitored pilot with at most10 simultaneously active editors; still validate realistic workflows.
If peak concurrent share is10–20%,10 simultaneous corresponds arithmetically to50–100 registered/paid seats.
Concurrency share is not measured; a studio may have nearly100% overlap. Do not sell100-user capacity from this assumption.
For financial/resource scenarios:30–50MB incremental server memory for one active user in one small independent file;
100–200MB for one large independent file. These allowances add room above measured retained Yjs heap and are not measured averages/bounds.
Shared-file Yjs state is shared among people; multiple open files, history and burst copies change costs.
Keep1GB available RAM reserve: snapshot~2.76GB available leaves~1.76GB incremental budget.
This budget implies8–17 large100–200MB file allowances, not user capacity. CPU/I/O can bind before RAM.
One10000-node synthetic snapshot decode took181–189ms and encode35–66ms; no sustained-rate inference.
No measured normal monthly per-user storage/traffic: uploaded_by is null and active sample is tiny.
Example100 images at2MB =200MB originals;50 renders at10MB =500MB. Downloads multiply outbound traffic.
At30 complete local backups,1GB durable new media approaches31GB including live copy after backup turnover,
and transient creation adds another copy before pruning. This is not1GB/month at a fixed date.
Do not promise1GB storage to every user under current retention. External recovery/efficient copies first.
GPU/canvas and local Blender work use customer hardware; server stores/synchronizes data. No server RAM divided by5accounts.
No code, prod configuration, tariff, or payment changes. No new user decision; existing waiting items remain.
