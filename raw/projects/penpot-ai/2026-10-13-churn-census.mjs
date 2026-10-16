import { queryObjects } from 'node:v8';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
const checkout=process.argv[2],label=process.argv[3];
if(!checkout||!/^count-(before|after)$/.test(label))throw Error('Explicit checkout and label required');
const {runSample}=await import(pathToFileURL(`${checkout}/scripts/workload/scenario.ts`).href);
const Y=await import(pathToFileURL(`${checkout}/node_modules/yjs/dist/yjs.mjs`).href);
const count=()=>{global.gc();return queryObjects(Y.Doc,{format:'count'});};
const initial=count(),phases=[];
const result=await runSample({nodes:24,clients:2,rounds:3,storageDelayMs:2,timeoutMs:3000},phase=>phases.push({phase,documents:count()}));
const afterCleanup=count();
const git=(...args)=>execFileSync('git',args,{cwd:checkout,encoding:'utf8'}).trim();
const output={revision:git('rev-parse','HEAD'),workingTree:git('status','--porcelain')?'dirty':'clean',correctness:result.correctness,initial,phases,afterCleanup,
  limits:['Separate forced-GC object-count diagnostic; timings intentionally omitted. Two clients and 24 simple shapes; not production capacity or natural GC behavior.']};
await writeFile(`/private/tmp/module-build-churn-profile.zFFSKc/${label}.json`,JSON.stringify(output,null,2)+'\n');
console.log(JSON.stringify(output));
