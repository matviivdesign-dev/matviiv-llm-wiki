import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {cpus,platform,release} from 'node:os';
const root='/private/tmp/module-build-checkpoint-final.dBFIlx/checkout';
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
assert.equal(git('rev-parse','HEAD'),'4a01a274049e0a7ad80da42b85eb9a88ceb618e1');assert.equal(git('status','--porcelain'),'');
const Y=await import(pathToFileURL(root+'/node_modules/yjs/dist/yjs.mjs'));
const {runSample}=await import(pathToFileURL(root+'/scripts/workload/scenario.ts'));
const normalized=(before,update)=>{const d=new Y.Doc();try{Y.applyUpdateV2(d,before);Y.applyUpdate(d,update);return Y.encodeStateAsUpdateV2(d);}finally{d.destroy();}};
const contents=bytes=>Y.decodeUpdateV2(bytes).structs.flatMap(s=>s instanceof Y.Item?s.content.getContent():[]);
function deletionExample(){
 const live=new Y.Doc(),remote=new Y.Doc();live.clientID=101;
 try{
  const payload='obsolete payload:'+'x'.repeat(65536);live.getMap('root').set('removed',payload);
  const before=Y.encodeStateAsUpdateV2(live);Y.applyUpdateV2(remote,before);const vector=Y.encodeStateVector(remote);
  remote.getMap('root').delete('removed');const update=Y.encodeStateAsUpdate(remote,vector);
  const binary=Y.mergeUpdatesV2([before,Y.convertUpdateFormatV1ToV2(update)]),expected=normalized(before,update),rawDoc=new Y.Doc(),normalizedDoc=new Y.Doc();
  try{Y.applyUpdateV2(rawDoc,binary);Y.applyUpdateV2(normalizedDoc,expected);assert.deepEqual(rawDoc.getMap('root').toJSON(),normalizedDoc.getMap('root').toJSON());assert(contents(binary).includes(payload));assert(!contents(expected).includes(payload));
   return{inputPayloadBytes:Buffer.byteLength(payload),beforeBytes:before.length,binaryMergedBytes:binary.length,normalizedBytes:expected.length,visibleJsonEqual:true,binaryRetainsDeletedPayload:true,normalizedRetainsDeletedPayload:false};
  }finally{rawDoc.destroy();normalizedDoc.destroy();}
 }finally{live.destroy();remote.destroy();}
}
let active=false,probeResult;
function measure(live,update){
 const variants=['baseline','merge-normalize','binary-only'],expectedBefore=Y.encodeStateAsUpdateV2(live),expected=normalized(expectedBefore,update);
 function trial(variant){
  const t=performance.now(),times={};let last=t;const lap=name=>{const now=performance.now();times[name]=now-last;last=now;};
  assert(!Y.snapshotContainsUpdate(Y.snapshot(live),update));lap('containsMs');
  const before=Y.encodeStateAsUpdateV2(live);lap('encodeBeforeMs');let output;
  if(variant==='binary-only'){output=Y.mergeUpdatesV2([before,Y.convertUpdateFormatV1ToV2(update)]);lap('binaryMergeMs');}
  else{
   const scratch=new Y.Doc();
   try{
    if(variant==='merge-normalize'){const union=Y.mergeUpdatesV2([before,Y.convertUpdateFormatV1ToV2(update)]);lap('binaryMergeMs');Y.applyUpdateV2(scratch,union);lap('normalizeApplyMs');}
    else{Y.applyUpdateV2(scratch,before);lap('seedApplyMs');Y.applyUpdate(scratch,update);lap('updateApplyMs');}
    output=Y.encodeStateAsUpdateV2(scratch);lap('encodeMergedMs');
   }finally{scratch.destroy();}lap('cleanupMs');
  }
  const totalMs=performance.now()-t;
  assert.deepEqual(before,expectedBefore);const byteEquivalent=Buffer.from(output).equals(Buffer.from(expected));
  if(variant!=='binary-only')assert(byteEquivalent);
  return{variant,totalMs,...times,outputBytes:output.length,byteEquivalent};
 }
 for(const v of variants)trial(v);const samples=[];
 for(let round=1;round<=5;round++)for(const v of round%2?variants:[...variants].reverse()){global.gc();samples.push({round,...trial(v)});}
 return{workload:{nodes:10000,clients:2},updateBytes:update.length,normalizedBytes:expected.length,samples};
}
const probe={startPhase(name){active=name==='reconnect';},endPhase(){active=false;},mark(){},attachClient(){},asyncSpan(_name,fn){return fn();},
 attachServer(server){const ext=server.hocuspocus.configuration.extensions.find(e=>e.beforeSync),original=ext.beforeSync;ext.beforeSync=async function(p){if(active&&p.type===2&&!probeResult)probeResult=measure(p.document,p.payload);return original.call(this,p);};}};
const counterexample=deletionExample();
await runSample({nodes:10000,clients:2,rounds:10,storageDelayMs:10,timeoutMs:30000},()=>{},probe);
assert(probeResult);assert.equal(git('status','--porcelain'),'');
const report={kind:'exploratory-live-materialization-probe-not-adoption-evidence',baseline:git('rev-parse','HEAD'),environment:{node:process.version,os:platform(),release:release(),cpu:cpus()[0]?.model},counterexample,...probeResult,
 limits:['Synthetic 10k/2 live beforeSync, one excluded warmup and five trials per variant; forced GC between micro trials.', 'Timings include scratch cleanup, exclude comparison/verification and writer. Medians are not additive or ordinary reconnect latency.', 'Binary-only is semantically unqualified: matching visible JSON does not establish normalized recovery representation.']};
await writeFile(new URL('./materialization-probe-report.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
console.log(counterexample);
for(const v of ['baseline','merge-normalize','binary-only']){const s=report.samples.filter(x=>x.variant===v),median=k=>s.map(x=>x[k]).sort((a,b)=>a-b)[2];console.log({variant:v,total:median('totalMs'),binaryMerge:median('binaryMergeMs'),seed:median('seedApplyMs'),normalization:median('normalizeApplyMs'),outputBytes:s[0].outputBytes,byteEquivalent:s.every(x=>x.byteEquivalent)});}
