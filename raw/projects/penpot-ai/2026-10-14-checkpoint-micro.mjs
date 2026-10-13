import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { writeFile } from 'node:fs/promises';
const root='/private/tmp/module-build-reconnect-verify.zQaMAZ/checkout';
const Y=await import(pathToFileURL(root+'/node_modules/yjs/dist/yjs.mjs'));
const {runSample}=await import(pathToFileURL(root+'/scripts/workload/scenario.ts'));
const {checkpointMerge}=await import(pathToFileURL(root+'/packages/server/src/recovery-checkpoints.ts'));
let active=false, input;
const probe={
 startPhase(name){active=name==='reconnect';},endPhase(){active=false;},mark(){},attachClient(){},asyncSpan(_n,fn){return fn();},
 attachServer(server){
   const ext=server.hocuspocus.configuration.extensions.find(e=>e.beforeSync);
   const original=ext.beforeSync;
   ext.beforeSync=async function(p){
     if(active&&p.type===2&&!input)input={before:Y.encodeStateAsUpdateV2(p.document),update:p.payload.slice()};
     return original.call(this,p);
   };
 }
};
await runSample({nodes:10000,clients:2,rounds:10,storageDelayMs:10,timeoutMs:15000},()=>{},probe);
assert(input);global.gc();
const live=new Y.Doc();Y.applyUpdateV2(live,input.before);
let expected;
await checkpointMerge(live,input.update,async(before,merged)=>{assert.deepEqual(before,input.before);expected=merged;});
const prepare=(variant)=>{
 const t=performance.now(), times={};let last=t;
 const lap=name=>{const now=performance.now();times[name]=now-last;last=now;};
 let knownNew=false;
 if(variant==='small-new-clock'&&input.update.byteLength<=1024){
   const sv=Y.decodeStateVector(Y.encodeStateVector(live));
   knownNew=[...Y.parseUpdateMeta(input.update).to].some(([client,end])=>end>(sv.get(client)??0));
 }
 assert(knownNew||!Y.snapshotContainsUpdate(Y.snapshot(live),input.update));lap('containsMs');
 const before=Y.encodeStateAsUpdateV2(live);lap('encodeBeforeMs');
 const merged=new Y.Doc();
 try{
   if(variant==='one-transaction'){
     merged.transact(()=>{Y.applyUpdateV2(merged,before);Y.applyUpdate(merged,input.update);});lap('combinedApplyMs');
   }else{
     Y.applyUpdateV2(merged,before);lap('seedApplyMs');Y.applyUpdate(merged,input.update);lap('updateApplyMs');
   }
   const result=Y.encodeStateAsUpdateV2(merged);lap('encodeMergedMs');
   const totalMs=performance.now()-t;
   assert.deepEqual(result,expected);
   return{variant,totalMs,...times};
 }finally{merged.destroy();}
};
const variants=['baseline','one-transaction','small-new-clock'];
for(const variant of variants)prepare(variant);
const samples=[];
for(let i=0;i<5;i++)for(const variant of i%2?[...variants].reverse():variants){global.gc();samples.push({round:i+1,...prepare(variant)});}
live.destroy();
const report={kind:'exploratory-microbenchmark-not-adoption-evidence',baseline:'2af579fd56f5903ce9cf1d19211e1d168e564afa',node:process.version,workload:{nodes:10000,clients:2},updateBytes:input.update.length,normalizedBytes:expected.length,correctness:'byte-equivalent',samples};
await writeFile(new URL('./prepare-report.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
for(const variant of variants){const s=samples.filter(s=>s.variant===variant);const median=key=>s.map(x=>x[key]).sort((a,b)=>a-b)[2];console.log({variant,total:median('totalMs'),contains:median('containsMs'),encodeBefore:median('encodeBeforeMs'),seed:median('seedApplyMs'),update:median('updateApplyMs'),combined:median('combinedApplyMs'),encodeMerged:median('encodeMergedMs')});}
