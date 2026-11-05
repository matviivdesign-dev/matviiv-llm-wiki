import assert from 'node:assert/strict';
import * as Y from 'yjs';
import { Document, History, ROOT, toScene, exportPenpotFile, Variables } from '@module-build/model';
import { makePageData, prunePageData } from '/Users/bogdanmatviiv/module.build-next/packages/model/src/pages.ts';
const sync = (a: Document, b: Document) => { Y.applyUpdate(b.doc, Y.encodeStateAsUpdate(a.doc)); Y.applyUpdate(a.doc, Y.encodeStateAsUpdate(b.doc)); };
{
  const a = new Document();
  for (const p of ['page', 'keep']) a.apply([{ op:'create', id:p, parent:ROOT, node:{type:'page',name:p} }]);
  makePageData(a, 'page', 'make');
  const content = new Y.Text('export default function App(){ return "Work"; }');
  (a.doc.getMap('makes').get('page') as Y.Map<unknown>).set('file:App.tsx',content);
  const history = new History(a);
  history.apply([{op:'delete',id:'page'}]);
  const b = new Document(); sync(a,b);
  const pruned = prunePageData(b); sync(b,a);
  assert.equal(history.undo(),true); sync(a,b);
  assert.equal(a.get('page')?.type,'page');
  assert.equal(a.doc.getMap('makes').has('page'),false);
  console.log(JSON.stringify({id:'AUDIT-M1', pruned, undo:true, pageRestored:true, appContentRestored:false}));
}
{
  const a=new Document(), b=new Document();
  a.apply([{op:'create',id:'page',parent:ROOT,node:{type:'page'}}, {op:'create',id:'A',parent:'page',node:{type:'group',name:'A'}}, {op:'create',id:'B',parent:'page',node:{type:'group',name:'B'}}, {op:'create',id:'child',parent:'A',node:{type:'rect',width:100,height:100}}]);
  sync(a,b);
  a.apply([{op:'move',id:'A',parent:'B'}]); b.apply([{op:'move',id:'B',parent:'A'}]); sync(a,b);
  const scene=toScene(a,'page');
  const exported=exportPenpotFile(a,{id:'file',name:'Audit'});
  const keys=[...exported.entries.keys()];
  assert.equal(scene.shapes.some(s=>s.id==='child'),true);
  assert.equal(keys.some(k=>k.endsWith('/child.json')),false);
  a.apply([{op:'delete',id:'page'}]);
  assert.equal(a.has('child'),true);
  console.log(JSON.stringify({id:'AUDIT-M2',visible:scene.shapes.map(s=>s.id),repaired:scene.repaired,exportedShapeFiles:keys.filter(k=>k.includes('/pages/page/')),remainingAfterPageDelete:a.all().map(n=>n.id)}));
}
{
  const a=new Document(), store=new Variables(a);
  const collection=store.createCollection('Theme'); const v=store.addVariable(collection.id,'number','spacing',10)!;
  // Actual pre-2026-10-26 storage: one whole collection entry.
  const old=structuredClone(store.get(collection.id)!);
  a.doc.getMap('variables').clear(); a.doc.getMap('variables').set(collection.id,old);
  const b=new Document(); sync(a,b);
  store.migrateRecords(); const peer=new Variables(b); peer.migrateRecords();
  store.setValue(v.id,collection.defaultMode,24); peer.renameVariable(v.id,'space'); sync(a,b);
  const merged=store.find(v.id)!.variable;
  assert.equal(merged.name==='space' && merged.values[collection.defaultMode]===24,false);
  console.log(JSON.stringify({id:'AUDIT-M3',expected:{name:'space',value:24},actual:{name:merged.name,value:merged.values[collection.defaultMode]}}));
}
{
  const a=new Document(), b=new Document(), one=new Variables(a);
  const c=one.createCollection('Theme');
  one.addVariable(c.id,'number','space',10); sync(a,b);
  const two=new Variables(b);
  one.renameCollection(c.id,'Renamed'); two.addMode(c.id,'Dark'); sync(a,b);
  const merged=one.get(c.id)!;
  assert.equal(merged.name==='Renamed' && merged.modes.some(m=>m.name==='Dark'),false);
  console.log(JSON.stringify({id:'AUDIT-M3-modern',expected:{name:'Renamed',modes:2},actual:{name:merged.name,modes:merged.modes.map(m=>m.name)}}));
}
