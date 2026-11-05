import { Document,ROOT,generateHtml } from '@module-build/model';
import * as Y from 'yjs';
const a=new Document(),b=new Document();
a.apply([{op:'create',id:'page',parent:ROOT,node:{type:'page'}},{op:'create',id:'A',parent:'page',node:{type:'frame'}},{op:'create',id:'B',parent:'page',node:{type:'frame'}}]);
Y.applyUpdate(b.doc,Y.encodeStateAsUpdate(a.doc));
a.apply([{op:'move',id:'A',parent:'B'}]);b.apply([{op:'move',id:'B',parent:'A'}]);Y.applyUpdate(a.doc,Y.encodeStateAsUpdate(b.doc));
try {generateHtml(a,a.get('A')!,()=>'<svg/>'); console.log('generated');} catch(e) {console.log(e.constructor.name+': '+e.message);}
