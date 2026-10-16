import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {writeFile} from 'node:fs/promises';
const root='/private/tmp/module-build-reconnect-verify.zQaMAZ/checkout';
const Y=await import(pathToFileURL(root+'/node_modules/yjs/dist/yjs.mjs'));
const {runSample}=await import(pathToFileURL(root+'/scripts/workload/scenario.ts'));
let active=false, report;
function experiment(live,update){
 const variants=['baseline','one-transaction','small-new-clock'];let expected;
 function prepare(variant){
   const times={},t=performance.now();let last=t;
   const lap=name=>{const now=performance.now();times[name]=now-last;last=now;};
   let knownNew=false;
   if(variant==='small-new-clock'&&update.byteLength<=1024){
     const sv=Y.decodeStateVector(Y.encodeStateVector(live));
     knownNew=[...Y.parseUpdateMeta(update).to].some(([client,end])=>end>(sv.get(client)??0));
   }
   assert(knownNew||!Y.snapshotContainsUpdate(Y.snapshot(live),update));lap('containsMs');
   const before=Y.encodeStateAsUpdateV2(live);lap('encodeBeforeMs');
   const merged=new Y.Doc();
   try{
     if(variant==='one-transaction'){
       merged.transact(()=>{Y.applyUpdateV2(merged,before);Y.applyUpdate(merged,update);});lap('combinedApplyMs');
     }else{
       Y.applyUpdateV2(merged,before);lap('seedApplyMs');Y.applyUpdate(merged,update);lap('updateApplyMs');
     }
     const result=Y.encodeStateAsUpdateV2(merged);lap('encodeMergedMs');
     const totalMs=performance.now()-t;
     if(!expected)expected=result;else assert.deepEqual(result,expected);
     return{variant,totalMs,...times};
   }finally{merged.destroy();}
 }
 for(const variant of variants)prepare(variant);
 const samples=[];
 for(let i=0;i<5;i++)for(const variant of i%2?[...variants].reverse():variants){global.gc();samples.push({round:i+1,...prepare(variant)});}
 return{kind:'exploratory-live-store-microbenchmark-not-adoption-evidence',baseline:'2af579fd56f5903ce9cf1d19211e1d168e564afa',node:process.version,updateBytes:update.length,correctness:'byte-equivalent',samples};
}
const probe={
 startPhase(name){active=name==='reconnect';},endPhase(){active=false;},mark(){},attachClient(){},asyncSpan(_n,fn){return fn();},
 attachServer(server){
   const ext=server.hocuspocus.configuration.extensions.find(e=>e.beforeSync),original=ext.beforeSync;
   ext.beforeSync=async function(p){if(active&&p.type===2&&!report)report=experiment(p.document,p.payload);return original.call(this,p);};
 }
};
await runSample({nodes:10000,clients:2,rounds:10,storageDelayMs:10,timeoutMs:30000},()=>{},probe);
assert(report);await writeFile(new URL('./prepare-live-report.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
for(const variant of ['baseline','one-transaction','small-new-clock']){
 const s=report.samples.filter(s=>s.variant===variant),median=k=>s.map(x=>x[k]).sort((a,b)=>a-b)[2];
 console.log({variant,total:median('totalMs'),contains:median('containsMs'),encodeBefore:median('encodeBeforeMs'),seed:median('seedApplyMs'),combined:median('combinedApplyMs'),encodeMerged:median('encodeMergedMs')});
}
