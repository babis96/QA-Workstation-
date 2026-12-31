'use strict';
// Isolated synthetic commerce state. This adapter has no payment or external network integration.
const {DatabaseSync}=require('node:sqlite');
const {createHash}=require('node:crypto');
const {assertPrivatePath}=require('./qbe-private-path.cjs');
const fs=require('node:fs');
const path=require('node:path');
const hash=s=>createHash('sha256').update(s).digest('hex');
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const products=Object.freeze({
 'SKU-OPEN':{unit:1200,stock:5,eligible:true},
 'SKU-LOW':{unit:200,stock:3,eligible:true},
 'SKU-EXCL':{unit:2500,stock:3,eligible:false},
 'SKU-BELOW':{unit:4999,stock:1,eligible:false},
 'SKU-AT':{unit:5000,stock:1,eligible:true},
 'SKU-ABOVE':{unit:5001,stock:1,eligible:false},
 'SKU-DEC':{unit:1234,stock:5,eligible:true},
 'SKU-ALLOC-A':{unit:3000,stock:5,eligible:true},
 'SKU-ALLOC-B':{unit:2000,stock:5,eligible:true},
 'SKU-ROUND':{unit:34,stock:5,eligible:true}
});
const regions=Object.freeze({
 IT:{inclusive:false,rates:{'SKU-DEC':2200,'SKU-ALLOC-A':2200,'SKU-ALLOC-B':2200,'SKU-ROUND':2200,'SKU-OPEN':2200,'SKU-LOW':2200,'SKU-EXCL':1000,'SKU-BELOW':2200,'SKU-AT':2200,'SKU-ABOVE':2200},shipping:{standard:499,express:899}},
 GR:{inclusive:true,rates:{'SKU-DEC':2400,'SKU-ALLOC-A':2400,'SKU-ALLOC-B':2400,'SKU-ROUND':2400,'SKU-OPEN':2400,'SKU-LOW':2400,'SKU-EXCL':1300,'SKU-BELOW':2400,'SKU-AT':2400,'SKU-ABOVE':2400},shipping:{standard:599,express:999}}
});
const money=n=>{if(!Number.isSafeInteger(n)||n<0)throw Error('SANDBOX_AMOUNT_INVALID');return n;};
const round=(a,b)=>Number((BigInt(a)*2n+BigInt(b))/(2n*BigInt(b)));
const scopeHash=s=>{
 if(!s||Object.keys(s).sort().join(',')!=='orderId,runId,tenantId'||
  !['tenantId','orderId','runId'].every(k=>id(s[k])))throw Error('SANDBOX_SCOPE_INVALID');
 return hash(JSON.stringify([s.tenantId,s.orderId,s.runId]));
};
function quote(state,now){
 const region=regions[state.region],codes=state.coupons;
 if(!region||!Object.hasOwn(region.shipping,state.carrier)||!Array.isArray(codes))throw Error('SANDBOX_RULE_INVALID');
 const lines=Object.entries(state.cart).sort(([a],[b])=>a.localeCompare(b)).map(([sku,quantity])=>{
  if(!Object.hasOwn(products,sku)||!Number.isSafeInteger(quantity)||quantity<1||quantity>5)throw Error('SANDBOX_QUANTITY_INVALID');
  return {sku,quantity,gross:money(products[sku].unit*quantity),discount:0};
 });
 if(new Set(codes).size!==codes.length||codes.length>2||codes.some(c=>!['SAVE10','FIX500','ONCE','OLD10'].includes(c))||
  codes.includes('OLD10')||(codes.includes('SAVE10')&&now>=state.expiresAt)||
  (codes.includes('ONCE')&&codes.length>1))throw Error('SANDBOX_COUPON_INVALID');
 const eligible=lines.filter(l=>products[l.sku].eligible);
 if(codes.length&&!eligible.length)throw Error('SANDBOX_COUPON_EXCLUDED');
 // Percent is applied first, regardless of the order in which codes were entered.
 if(codes.includes('SAVE10'))for(const line of eligible)line.discount=round(line.gross,10);
 const fixed=codes.includes('FIX500')?500:codes.includes('ONCE')?300:0;
 if(fixed){
  const available=eligible.reduce((n,l)=>n+l.gross-l.discount,0);
  if(fixed>available)throw Error('SANDBOX_COUPON_EXCEEDS');
  let rest=fixed;
  for(const [i,line] of eligible.entries()){
   const part=i===eligible.length-1?rest:Math.floor(fixed*(line.gross-line.discount)/available);
   line.discount+=part;rest-=part;
  }
 }
 const subtotalMinor=money(lines.reduce((n,l)=>n+l.gross,0));
 const discountMinor=money(lines.reduce((n,l)=>n+l.discount,0));
 const net=subtotalMinor-discountMinor;
 const shippingMinor=lines.length===0?0:state.carrier==='standard'&&net>=5000?0:region.shipping[state.carrier];
 const taxFor=(amount,rate)=>round(amount*rate,region.inclusive?10000+rate:10000);
 const taxable=lines.map(l=>[l.gross-l.discount,region.rates[l.sku]]);
 taxable.push([shippingMinor,region.rates['SKU-OPEN']]);
 const byRate=new Map();
 for(const [amount,rate] of taxable)byRate.set(rate,(byRate.get(rate)??0)+amount);
 const taxMinor=money(state.taxRounding==='order'?
  [...byRate].reduce((n,[rate,amount])=>n+taxFor(amount,rate),0):
  taxable.reduce((n,[amount,rate])=>n+taxFor(amount,rate),0));
 const totalMinor=money(net+shippingMinor+(region.inclusive?0:taxMinor));
 return {currency:'EUR',precision:2,subtotalMinor,discountMinor,shippingMinor,taxMinor,totalMinor,
  taxMode:region.inclusive?'inclusive':'exclusive',quantity:lines.reduce((n,l)=>n+l.quantity,0),lines};
}
function openCommerceSandbox(file,scope,{clock=Date.now,taxRounding='line'}={}){
 if(!['line','order'].includes(taxRounding))throw Error('SANDBOX_TAX_POLICY_INVALID');
 const fingerprint=scopeHash(scope),location=assertPrivatePath(file);
 fs.mkdirSync(path.dirname(location),{recursive:true,mode:0o700});
 const db=new DatabaseSync(location);fs.chmodSync(location,0o600);
 db.exec(`PRAGMA busy_timeout=5000;
  CREATE TABLE IF NOT EXISTS sandbox_state(id INTEGER PRIMARY KEY CHECK(id=1),scope TEXT NOT NULL,payload TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS sandbox_orders(id INTEGER PRIMARY KEY AUTOINCREMENT,idem TEXT UNIQUE NOT NULL,revision INTEGER NOT NULL,
   snapshot TEXT NOT NULL,refunded INTEGER NOT NULL DEFAULT 0);
  CREATE TABLE IF NOT EXISTS sandbox_refunds(idem TEXT PRIMARY KEY,order_id INTEGER NOT NULL,amount INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS sandbox_payment_attempts(idem TEXT PRIMARY KEY,request TEXT NOT NULL,result TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS sandbox_crm_receipts(order_id INTEGER PRIMARY KEY,receipt TEXT NOT NULL);
 `);
 const tx=fn=>{db.exec('BEGIN IMMEDIATE');try{const result=fn();db.exec('COMMIT');return result;}catch(e){db.exec('ROLLBACK');throw e;}};
 const load=()=>{
  const row=db.prepare('SELECT scope,payload FROM sandbox_state WHERE id=1').get();
  if(!row||row.scope!==fingerprint)throw Error('SANDBOX_SCOPE_MISMATCH');
  const state=JSON.parse(row.payload);
  if((state.taxRounding??'line')!==taxRounding)throw Error('SANDBOX_TAX_POLICY_MISMATCH');
  return state;
 };
 const save=s=>db.prepare('UPDATE sandbox_state SET payload=? WHERE id=1').run(JSON.stringify(s));
 try{tx(()=>{
  if(!db.prepare('SELECT 1 FROM sandbox_state WHERE id=1').get()){
   const s={revision:0,cart:{},coupons:[],region:'IT',carrier:'standard',taxRounding,expiresAt:clock()+60000,
    stock:Object.fromEntries(Object.entries(products).map(([k,v])=>[k,v.stock]))};
   db.prepare('INSERT INTO sandbox_state VALUES(1,?,?)').run(fingerprint,JSON.stringify(s));
  }
  load();
 });}catch(e){db.close();throw e;}
 const view=s=>({...s,quote:quote(s,clock()),orderCount:Number(db.prepare('SELECT count(*) n FROM sandbox_orders').get().n)});
 const update=(revision,change)=>tx(()=>{
  const s=load();if(!Number.isSafeInteger(revision)||revision!==s.revision)throw Error('SANDBOX_REVISION_CONFLICT');
  change(s);quote(s,clock());s.revision++;save(s);return view(s);
 });
 return {
  read:()=>view(load()),
  line(sku,quantity,revision){return update(revision,s=>{
   if(!Object.hasOwn(products,sku)||!Number.isSafeInteger(quantity)||quantity<0||quantity>5||
    quantity>s.stock[sku])throw Error('SANDBOX_QUANTITY_INVALID');
   if(quantity===0)delete s.cart[sku];else s.cart[sku]=quantity;
  });},
  coupons(codes,revision){return update(revision,s=>{if(!Array.isArray(codes))throw Error('SANDBOX_COUPON_INVALID');s.coupons=[...codes];});},
  delivery(region,carrier,revision){return update(revision,s=>{
   if(!Object.hasOwn(regions,region)||!Object.hasOwn(regions[region].shipping,carrier))throw Error('SANDBOX_DELIVERY_INVALID');
   s.region=region;s.carrier=carrier;
  });},
  // Used by the isolated test harness to model a stock change between observations.
  stock(sku,quantity){return tx(()=>{
   const s=load();if(!Object.hasOwn(products,sku)||!Number.isSafeInteger(quantity)||quantity<0||quantity>1000)
    throw Error('SANDBOX_STOCK_INVALID');
   s.stock[sku]=quantity;s.revision++;save(s);return s.revision;
  });},
  order(key,revision){return tx(()=>{
   if(!id(key)||!Number.isSafeInteger(revision))throw Error('SANDBOX_ORDER_INVALID');
   const s=load(),prior=db.prepare('SELECT * FROM sandbox_orders WHERE idem=?').get(key);
   if(prior){
    if(prior.revision!==revision)throw Error('SANDBOX_IDEMPOTENCY_CONFLICT');
    return {id:Number(prior.id),quote:JSON.parse(prior.snapshot),replayed:true};
   }
   if(s.revision!==revision)throw Error('SANDBOX_REVISION_CONFLICT');
   const q=quote(s,clock());if(!q.lines.length)throw Error('SANDBOX_CART_EMPTY');
   if(q.lines.some(l=>s.stock[l.sku]<l.quantity))throw Error('SANDBOX_STOCK_CHANGED');
   for(const l of q.lines)s.stock[l.sku]-=l.quantity;
   const inserted=db.prepare('INSERT INTO sandbox_orders(idem,revision,snapshot) VALUES(?,?,?)').run(key,revision,JSON.stringify(q));
   s.cart={};s.coupons=[];s.revision++;save(s);
   return {id:Number(inserted.lastInsertRowid),quote:q,replayed:false};
  });},
  // Synthetic outcomes only. No card data, payment provider or external CRM is accepted.
  sandboxPayment(input){return tx(()=>{
   load();
   if(!input||Object.keys(input).sort().join(',')!=='amountMinor,currency,key,outcome,revision'||
    !id(input.key)||input.key.length>55||!Number.isSafeInteger(input.revision)||input.revision<0||
    !Number.isSafeInteger(input.amountMinor)||input.amountMinor<1||input.currency!=='EUR'||
    !['success','decline','cancel'].includes(input.outcome))throw Error('SANDBOX_PAYMENT_INVALID');
   const request=JSON.stringify([input.revision,input.amountMinor,input.currency,input.outcome]);
   const prior=db.prepare('SELECT * FROM sandbox_payment_attempts WHERE idem=?').get(input.key);
   if(prior){
    if(prior.request!==request)throw Error('SANDBOX_IDEMPOTENCY_CONFLICT');
    return {...JSON.parse(prior.result),replayed:true};
   }
   const s=load();
   if(s.revision!==input.revision)throw Error('SANDBOX_REVISION_CONFLICT');
   const q=quote(s,clock());
   if(!q.lines.length)throw Error('SANDBOX_CART_EMPTY');
   if(q.currency!==input.currency||q.totalMinor!==input.amountMinor)throw Error('SANDBOX_PAYMENT_MISMATCH');
   let result={state:input.outcome==='decline'?'declined':input.outcome==='cancel'?'cancelled':'succeeded',
    amountMinor:q.totalMinor,currency:q.currency,orderId:null,crmReceipt:null};
   if(input.outcome==='success'){
    if(q.lines.some(l=>s.stock[l.sku]<l.quantity))throw Error('SANDBOX_STOCK_CHANGED');
    const orderKey='pay_'+input.key;
    if(db.prepare('SELECT 1 FROM sandbox_orders WHERE idem=?').get(orderKey))throw Error('SANDBOX_IDEMPOTENCY_CONFLICT');
    for(const l of q.lines)s.stock[l.sku]-=l.quantity;
    const inserted=db.prepare('INSERT INTO sandbox_orders(idem,revision,snapshot) VALUES(?,?,?)')
     .run(orderKey,s.revision,JSON.stringify(q));
    const orderId=Number(inserted.lastInsertRowid);
    const receipt={orderId,amountMinor:q.totalMinor,currency:q.currency,source:'local-sandbox'};
    db.prepare('INSERT INTO sandbox_crm_receipts(order_id,receipt) VALUES(?,?)').run(orderId,JSON.stringify(receipt));
    result={...result,orderId,crmReceipt:receipt};
    s.cart={};s.coupons=[];s.revision++;save(s);
   }
   db.prepare('INSERT INTO sandbox_payment_attempts(idem,request,result) VALUES(?,?,?)')
    .run(input.key,request,JSON.stringify(result));
   return {...result,replayed:false};
  });},
  sandboxCrmReceipt(orderId){
   load();if(!Number.isSafeInteger(orderId)||orderId<1)throw Error('SANDBOX_RECEIPT_INVALID');
   const row=db.prepare('SELECT receipt FROM sandbox_crm_receipts WHERE order_id=?').get(orderId);
   return row?JSON.parse(row.receipt):null;
  },
  refund(key,orderId,amount){return tx(()=>{
   load();if(!id(key)||!Number.isSafeInteger(orderId)||orderId<1||!Number.isSafeInteger(amount)||amount<1)
    throw Error('SANDBOX_REFUND_INVALID');
   const prior=db.prepare('SELECT * FROM sandbox_refunds WHERE idem=?').get(key);
   if(prior){if(prior.order_id!==orderId||prior.amount!==amount)throw Error('SANDBOX_IDEMPOTENCY_CONFLICT');
    return {refunded:amount,replayed:true};}
   const order=db.prepare('SELECT snapshot,refunded FROM sandbox_orders WHERE id=?').get(orderId);
   if(!order||amount>JSON.parse(order.snapshot).totalMinor-order.refunded)throw Error('SANDBOX_REFUND_EXCEEDS');
   db.prepare('INSERT INTO sandbox_refunds VALUES(?,?,?)').run(key,orderId,amount);
   db.prepare('UPDATE sandbox_orders SET refunded=refunded+? WHERE id=?').run(amount,orderId);
   return {refunded:amount,replayed:false};
  });},
  close:()=>db.close()
 };
}
module.exports={openCommerceSandbox};
