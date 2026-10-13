import assert from 'node:assert/strict';
import {execFile,execFileSync} from 'node:child_process';
import {promisify} from 'node:util';
import {writeFile,readFile} from 'node:fs/promises';
import {cpus,platform,release} from 'node:os';
import {createHash} from 'node:crypto';
const roots={baseline:'/private/tmp/module-build-checkpoint-final.dBFIlx/checkout',candidate:'/private/tmp/module-build-materialization.8hxMnM/checkout'};
const git=(root,...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const revisions=Object.fromEntries(Object.entries(roots).map(([side,root])=>{
 assert.equal(git(root,'status','--porcelain'),'');
 return[side,git(root,'rev-parse','HEAD')];
}));
assert.equal(revisions.baseline,'4a01a274049e0a7ad80da42b85eb9a88ceb618e1');assert.equal(revisions.candidate,'e07df25e799268780c29b97fb377acef69af0f0a');
const harnessFiles=['scripts/workload/run.ts','scripts/workload/scenario.ts','scripts/workload/fixture.ts','scripts/workload/metrics.ts','package-lock.json'];
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const hashes={};
for(const file of harnessFiles){
 const a=await readFile(roots.baseline+'/'+file),b=await readFile(roots.candidate+'/'+file);assert.deepEqual(a,b);hashes[file]=sha(a);
}
const report={kind:'alternating-clean-workload-comparison',measurementMethod:'scoped-snapshots-v2',revisions,roots,harnessSha256:hashes,
 environment:{node:process.version,os:platform(),release:release(),cpu:cpus()[0]?.model,logicalCpus:cpus().length},
 startedAt:new Date().toISOString(),warmupRunsPerSample:1,repeatsPerCasePerSide:5,order:'rounds 1/3/5 AB, 2/4 BA; all samples sequential fresh children',
 limits:['Synthetic loopback/memory stores and 10 ms artificial writes; not production or WAN/DB/browser latency.','No forced GC within the measured scenario; runner forces GC after excluded warmup and after cleanup.','1536 MiB old-space/180 s child cap; no profiler, p95, SLO or CI latency gate.','AB/BA controls order partly, not host noise; five pairs are bounded evidence, not universal speedup proof.'],
 status:'running',cases:[]};
const summary=xs=>{const sorted=[...xs].sort((a,b)=>a-b);return{count:xs.length,min:sorted[0],median:sorted[Math.floor(sorted.length/2)],max:sorted.at(-1)};};
try{
 for(const [index,workload] of [[1000,2],[10000,2],[10000,8]].entries()){
   const result={workload,index,samples:[]};report.cases.push(result);
   for(let round=1;round<=5;round++)for(const side of round%2?['baseline','candidate']:['candidate','baseline']){
     console.error(`${workload.join('/')} round ${round}/5 ${side}`);
     const root=roots[side];
     const {stdout}=await promisify(execFile)(process.execPath,['--expose-gc','--max-old-space-size=1536',root+'/scripts/workload/run.ts','--child',String(index),'--profile','full','--repeats','1'],{cwd:root,env:{PATH:process.env.PATH},timeout:180000,maxBuffer:4*1024*1024});
     const s=JSON.parse(stdout);assert.equal(s.sample.correctness,'passed');
     result.samples.push({side,round,startedOrder:result.samples.length+1,...s});
   }
   result.summary=Object.fromEntries(['baseline','candidate'].map(side=>{const samples=result.samples.filter(s=>s.side===side);return[side,{reconnectMs:summary(samples.map(s=>s.sample.timingsMs.reconnect)),noopReconnectMs:summary(samples.map(s=>s.sample.timingsMs.noopReconnect)),totalMs:summary(samples.map(s=>s.sample.totalMs)),maxRssMiB:summary(samples.map(s=>s.sample.processMemory.maxRssKiB/1024))}];}));
   result.pairedReconnectDeltaMs=Array.from({length:5},(_,i)=>{const pair=result.samples.filter(s=>s.round===i+1);return pair.find(s=>s.side==='candidate').sample.timingsMs.reconnect-pair.find(s=>s.side==='baseline').sample.timingsMs.reconnect;});
   console.log(JSON.stringify({workload,summary:result.summary,deltas:result.pairedReconnectDeltaMs}));
 }
 for(const [side,root] of Object.entries(roots)){assert.equal(git(root,'status','--porcelain'),'');assert.equal(git(root,'rev-parse','HEAD'),revisions[side]);}
 report.status='passed';
}catch(error){report.status='failed';report.error=String(error);process.exitCode=1;}
finally{report.finishedAt=new Date().toISOString();await writeFile(new URL('./comparison-report.json',import.meta.url),JSON.stringify(report,null,2)+'\n');console.log(report.status);}
