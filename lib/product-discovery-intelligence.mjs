import {createHash} from 'node:crypto';
const hash=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
const id=v=>typeof v==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(v);
const digest=v=>typeof v==='string'&&/^[a-f0-9]{64}$/.test(v);
const roles={
 search:['search','αναζήτηση','cerca','recherche','suche','بحث'],
 addToCart:['add to cart','add to basket','προσθήκη στο καλάθι','aggiungi al carrello','ajouter au panier','in den warenkorb','أضف إلى السلة'],
 buyNow:['buy now','αγορά τώρα','acquista ora','acheter maintenant','jetzt kaufen','اشتر الآن'],
 checkout:['checkout','ολοκλήρωση αγοράς','vai al checkout','passer commande','zur kasse','إتمام الطلب'],
 filter:['filter','φίλτρο','filtra','filtrer','filteren','تصفية'],
 product:['product','προϊόν','prodotto','produit','produkt','منتج']
};
const norm=s=>s.normalize('NFKC').toLocaleLowerCase().replace(/\s+/gu,' ').trim();
const lex=Object.entries(roles).flatMap(([role,words])=>words.map(word=>[role,norm(word)]));
export function classifyControl({name='',role='',direction='auto'}={}){
 if(typeof name!=='string'||name.length>256||typeof role!=='string'||role.length>32||
  !['auto','ltr','rtl'].includes(direction))throw Error('DISCOVERY_CONTROL_INVALID');
 if(!['button','link','searchbox','textbox','option','combobox'].includes(role))return {role:null,confidence:'abstain'};
 const label=norm(name);
 const hits=[...new Set(lex.filter(([,word])=>label===word).map(([r])=>r))];
 if(!hits.length&&role==='searchbox')return {role:'search',confidence:'role'};
 return hits.length===1?{role:hits[0],confidence:'label'}:{role:null,confidence:'abstain'};
}
function scopeOf(s){
 if(!id(s?.tenantId)||!id(s?.orderId))throw Error('DISCOVERY_SCOPE_INVALID');
 return {tenantId:s.tenantId,orderId:s.orderId};
}
function urlOf(raw){
 let u;try{u=new URL(raw)}catch{throw Error('DISCOVERY_URL_INVALID')}
 if(!['http:','https:'].includes(u.protocol)||u.username||u.password||u.search||u.hash||u.href.length>2048)
  throw Error('DISCOVERY_URL_INVALID');
 return u;
}
// Input is a caller-provided snapshot. Form values, raw labels and markup never enter the result.
export function observeDiscovery(scope,snapshot){
 const owner=scopeOf(scope);
 if(!snapshot||!digest(snapshot.sourceSha256)||!Array.isArray(snapshot.nodes)||snapshot.nodes.length>500||
  !Array.isArray(snapshot.edges)||snapshot.edges.length>1000)throw Error('DISCOVERY_SNAPSHOT_INVALID');
 const origin=urlOf(snapshot.url).origin, page=urlOf(snapshot.url).href;
 const nodes=new Map();
 for(const n of snapshot.nodes){
  if(!n||!id(n.id)||nodes.has(n.id)||typeof n.role!=='string')throw Error('DISCOVERY_NODE_INVALID');
  const match=classifyControl({name:n.name??'',role:n.role,direction:n.direction??'auto'});
  const productId=n.productId??null,variantId=n.variantId??null;
  if((productId!==null&&!id(productId))||(variantId!==null&&(!id(variantId)||!productId)))
   throw Error('DISCOVERY_PRODUCT_INVALID');
  let target=null;
  if(n.href!==undefined){const u=urlOf(n.href);if(u.origin!==origin)throw Error('DISCOVERY_FOREIGN_ORIGIN');target=u.href;}
  nodes.set(n.id,{id:n.id,kind:match.role,confidence:match.confidence,productId,variantId,target});
 }
 const edges=[];
 for(const e of snapshot.edges){
  if(!e||!nodes.has(e.from)||!nodes.has(e.to)||!['navigates','contains','variant-of','offers'].includes(e.kind))
   throw Error('DISCOVERY_EDGE_INVALID');
  if(e.from===e.to)continue;
  const key=JSON.stringify([e.from,e.to,e.kind]);
  if(!edges.some(x=>x.key===key))edges.push({key,from:e.from,to:e.to,kind:e.kind});
 }
 const body={version:1,scope:owner,page,sourceSha256:snapshot.sourceSha256,
  nodes:[...nodes.values()].sort((a,b)=>a.id.localeCompare(b.id)),
  edges:edges.sort((a,b)=>a.key.localeCompare(b.key)).map(({key,...e})=>e),
  executionAuthorized:false};
 return {...body,digest:hash(body)};
}
// Held-out families must be disjoint from training and each case counted once.
export function calibrateDiscovery(rows,trainingFamilies=[]){
 if(!Array.isArray(rows)||rows.length>100000||!Array.isArray(trainingFamilies)||trainingFamilies.some(x=>!id(x)))
  throw Error('CALIBRATION_INVALID');
 const training=new Set(trainingFamilies),seen=new Set();let predicted=0,correct=0,abstained=0;
 for(const r of rows){
  if(!r||!id(r.caseId)||!id(r.family)||seen.has(r.caseId)||training.has(r.family)||
   (r.predicted!==null&&!Object.hasOwn(roles,r.predicted))||(r.actual!==null&&!Object.hasOwn(roles,r.actual)))
   throw Error('CALIBRATION_LEAK_OR_INVALID');
  seen.add(r.caseId);
  if(r.predicted===null)abstained++;else{predicted++;if(r.predicted===r.actual)correct++;}
 }
 return {cases:rows.length,predicted,correct,abstained,precision:predicted?correct/predicted:null,
  abstentionRate:rows.length?abstained/rows.length:null,certified:false};
}
