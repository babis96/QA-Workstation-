import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {chromium} from 'playwright';
import {createCommerceFixture} from '../../fixtures/commerce-sandbox.mjs';
import {detectBusiness,benchmark} from '../../lib/phase-eh-business.mjs';
import {compareFinancial} from '../../lib/competitive-finance.mjs';
const scope={tenantId:'tenant_a',orderId:'sandbox_order',runId:'sandbox_run'};

async function withSandbox(check,{taxRounding='line'}={}){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-commerce-'));let now=Date.now(),fault=null,drop=false;
 const options={file:path.join(dir,'sandbox.sqlite'),scope,clock:()=>now,taxRounding,
  dropOrderResponse:()=>{if(!drop)return false;drop=false;return true;},
  observe:(source,q)=>{
   if(fault?.source===source)q[fault.field]=fault.field==='currency'?'USD':q[fault.field]+1;
   return q;
  }};
 let fixture=await createCommerceFixture(options);
 const request=async(route,body)=>{
  const response=await fetch(fixture.origin+'/sandbox/'+route,{method:body?'POST':'GET',
   headers:{'x-fixture-token':fixture.token,...(body?{'content-type':'application/json'}:{})},
   ...(body?{body:JSON.stringify(body)}:{})});
  const value=await response.json();if(!response.ok)throw Error(value.error);return value;
 };
 try{return await check({fixture,request,setFault:f=>{fault=f;},advance:n=>{now+=n;},dropNextOrderResponse:()=>{drop=true;},
  reopen:async()=>{await fixture.close();fixture=await createCommerceFixture(options);}});}
 finally{await fixture.close();fs.rmSync(dir,{recursive:true,force:true});}
}
const line=(request,sku,quantity,revision)=>request('line',{sku,quantity,revision});
const coupons=(request,codes,revision)=>request('coupons',{codes,revision});
const delivery=(request,region,carrier,revision)=>request('delivery',{region,carrier,revision});
const fail=(promise,reason)=>assert.rejects(promise,new RegExp(reason));
function observations(first,second){
 return [first,second].flatMap((pair,i)=>['ui','api'].map(source=>({
  captureId:source+'-'+i,source,scope,scenarioId:'sandbox',values:pair[source]
 })));
}
async function pair(request){return {ui:(await request('display')).quote,api:(await request('state')).quote};}

export async function checkCommerceSandbox(kind){
 return withSandbox(async({fixture,request,setFault,advance,dropNextOrderResponse,reopen})=>{
  if(kind==='quantity'){
   let s=await line(request,'SKU-OPEN',2,0);
   assert.equal(s.quote.subtotalMinor,2400);assert.equal(s.quote.quantity,2);
   await fail(line(request,'SKU-OPEN',6,s.revision),'QUANTITY_INVALID');
   await fail(line(request,'MISSING',1,s.revision),'QUANTITY_INVALID');
   await fail(line(request,'SKU-OPEN',1,0),'REVISION_CONFLICT');
   s=await line(request,'SKU-OPEN',5,s.revision);assert.equal(s.quote.quantity,5);
   s=await line(request,'SKU-OPEN',0,s.revision);assert.equal(s.quote.quantity,0);
   s=await line(request,'SKU-EXCL',3,s.revision);assert.equal(s.quote.subtotalMinor,7500);
   assert.equal(s.quote.lines[0].sku,'SKU-EXCL');return;
  }
  if(kind==='coupons'){
   let s=await line(request,'SKU-OPEN',2,0);
   s=await coupons(request,['SAVE10'],s.revision);assert.equal(s.quote.discountMinor,240);
   s=await coupons(request,['FIX500','SAVE10'],s.revision);assert.equal(s.quote.discountMinor,740);
   s=await coupons(request,['SAVE10','FIX500'],s.revision);assert.equal(s.quote.discountMinor,740);
   await fail(coupons(request,['ONCE','SAVE10'],s.revision),'COUPON_INVALID');
   await fail(coupons(request,['OLD10'],s.revision),'COUPON_INVALID');
   await fail(coupons(request,['SAVE10','SAVE10'],s.revision),'COUPON_INVALID');
   advance(60001);await fail(request('state'),'COUPON_INVALID');
   s=await coupons(request,[],s.revision);assert.equal(s.quote.discountMinor,0);
   s=await line(request,'SKU-OPEN',0,s.revision);s=await line(request,'SKU-EXCL',1,s.revision);
   await fail(coupons(request,['FIX500'],s.revision),'COUPON_EXCLUDED');
   s=await line(request,'SKU-EXCL',0,s.revision);s=await line(request,'SKU-LOW',1,s.revision);
   await fail(coupons(request,['FIX500'],s.revision),'COUPON_EXCEEDS');return;
  }
  if(kind==='tax'){
   let s=await line(request,'SKU-OPEN',1,0);s=await line(request,'SKU-EXCL',1,s.revision);
   assert.deepEqual([s.quote.subtotalMinor,s.quote.shippingMinor,s.quote.taxMinor,s.quote.totalMinor],[3700,499,624,4823]);
   s=await delivery(request,'GR','standard',s.revision);
   assert.deepEqual([s.quote.taxMode,s.quote.shippingMinor,s.quote.taxMinor,s.quote.totalMinor],['inclusive',599,636,4299]);
   s=await line(request,'SKU-OPEN',0,s.revision);s=await line(request,'SKU-EXCL',0,s.revision);
   s=await line(request,'SKU-BELOW',1,s.revision);s=await line(request,'SKU-ABOVE',1,s.revision);
   assert.equal(s.quote.taxMinor,1936);
   await withSandbox(async({request:other})=>{
    let order=await line(other,'SKU-BELOW',1,0);order=await line(other,'SKU-ABOVE',1,order.revision);
    order=await delivery(other,'GR','standard',order.revision);
    assert.equal(order.quote.taxMinor,1935);assert.equal(order.quote.totalMinor,10000);
   },{taxRounding:'order'});
   return;
  }
  if(kind==='shipping'){
   let rev=0;
   for(const [sku,subtotal,shipping] of [['SKU-BELOW',4999,499],['SKU-AT',5000,0],['SKU-ABOVE',5001,0]]){
    let s=await line(request,sku,1,rev);assert.equal(s.quote.subtotalMinor,subtotal);
    assert.equal(s.quote.shippingMinor,shipping);s=await line(request,sku,0,s.revision);rev=s.revision;
   }
   let s=await line(request,'SKU-AT',1,rev);s=await coupons(request,['SAVE10'],s.revision);
   assert.equal(s.quote.shippingMinor,499);s=await delivery(request,'IT','express',s.revision);
   assert.equal(s.quote.shippingMinor,899);return;
  }
  if(kind==='sources'){
   await line(request,'SKU-OPEN',1,0);
   const expected={currency:'EUR',precision:2,subtotalMinor:1200,discountMinor:0,shippingMinor:499,taxMinor:374,totalMinor:2073};
   const clean=await pair(request);assert.deepEqual(compareFinancial(expected,clean.ui,clean.api),[]);
   setFault({source:'ui',field:'totalMinor'});
   const ui=await pair(request);assert.deepEqual(compareFinancial(expected,ui.ui,ui.api).map(x=>[x.field,x.source]),[['totalMinor','ui']]);
   setFault({source:'api',field:'taxMinor'});
   const api=await pair(request);assert.deepEqual(compareFinancial(expected,api.ui,api.api).map(x=>[x.field,x.source]),[['taxMinor','api']]);return;
  }
  if(kind==='stock'){
   const s=await line(request,'SKU-OPEN',2,0),rev=fixture.store.stock('SKU-OPEN',0);
   await fail(request('order',{key:'stock_order',revision:rev}),'STOCK_CHANGED');
   await fail(line(request,'SKU-OPEN',1,rev),'QUANTITY_INVALID');
   assert.equal((await request('state')).quote.stock,0);
   fixture.store.stock('SKU-OPEN',5);
   assert.equal((await request('state')).quote.stock,5);
   let state=await request('state');state=await line(request,'SKU-OPEN',0,state.revision);
   state=await line(request,'SKU-EXCL',3,state.revision);
   const changed=fixture.store.stock('SKU-EXCL',1);
   await fail(request('order',{key:'variant_order',revision:changed}),'STOCK_CHANGED');
   await fail(line(request,'SKU-EXCL',2,changed),'QUANTITY_INVALID');
   fixture.store.stock('SKU-EXCL',3);
   assert.equal((await request('state')).stock['SKU-EXCL'],3);
   assert.equal((await request('state')).orderCount,0);assert.equal(s.quote.quantity,2);return;
  }
  if(kind==='orders'){
   const s=await line(request,'SKU-OPEN',2,0),body={key:'same_order',revision:s.revision};
   const results=await Promise.allSettled([request('order',body),request('order',body),
    request('order',{...body,key:'other_order'})]);
   assert.equal(results.filter(r=>r.status==='fulfilled').length,2);
   const values=results.filter(r=>r.status==='fulfilled').map(r=>r.value);
   assert.equal(values[0].id,values[1].id);assert.equal(values.filter(v=>v.replayed).length,1);
   const state=await request('state');assert.equal(state.orderCount,1);assert.equal(state.quote.stock,3);
   const amount=values[0].quote.totalMinor;
   await request('refund',{key:'refund_a',orderId:values[0].id,amount:amount-1});
   assert.equal((await request('refund',{key:'refund_a',orderId:values[0].id,amount:amount-1})).replayed,true);
   await fail(request('refund',{key:'refund_b',orderId:values[0].id,amount:2}),'REFUND_EXCEEDS');
   await fail(request('refund',{key:'refund_a',orderId:values[0].id,amount:1}),'IDEMPOTENCY_CONFLICT');
   await request('refund',{key:'refund_c',orderId:values[0].id,amount:1});
   let next=await line(request,'SKU-EXCL',1,state.revision);
   const uncertain={key:'uncertain_order',revision:next.revision};dropNextOrderResponse();
   await assert.rejects(request('order',uncertain),/fetch failed/);
   const replay=await request('order',uncertain);assert.equal(replay.replayed,true);
   assert.equal((await request('state')).orderCount,2);return;
  }
  if(kind==='replay'){
   await line(request,'SKU-OPEN',1,0);
   const expected={totalMinor:2073},first=await pair(request);
   setFault({source:'ui',field:'totalMinor'});const second=await pair(request);
   await reopen();const third=await pair(request);assert.deepEqual(second,third);
   const input={scope,scenarioId:'sandbox',expected,observations:observations(second,third)};
   assert.equal(detectBusiness(input).length,1);assert.equal(detectBusiness(input)[0].confirmed,true);
   assert.equal(detectBusiness({...input,observations:observations(first,second)})[0].confirmed,false);
   return;
  }
  if(kind==='benchmark'){
   const fields=['currency','precision','subtotalMinor','discountMinor','shippingMinor','taxMinor','totalMinor','stock','orderCount','quantity'];
   const groups=new Map();
   for(const source of ['ui','api'])for(const field of fields)for(let quantity=1;quantity<=5;quantity++)for(const region of ['IT','GR']){
    setFault(null);let state=await request('state');
    state=await line(request,'SKU-OPEN',quantity,state.revision);
    state=await delivery(request,region,'standard',state.revision);
    const subtotal=1200*quantity,shipping=subtotal>=5000?0:region==='IT'?499:599;
    const tax=region==='IT'?Math.round(subtotal*22/100)+Math.round(shipping*22/100):
     Math.round(subtotal*2400/12400)+Math.round(shipping*2400/12400);
    const oracle={currency:'EUR',precision:2,subtotalMinor:subtotal,discountMinor:0,shippingMinor:shipping,
     taxMinor:tax,totalMinor:subtotal+shipping+(region==='IT'?tax:0),stock:5,orderCount:0,quantity};
    const clean1=await pair(request),clean2=await pair(request),expected={[field]:oracle[field]};
    for(const result of [clean1,clean2])for(const side of ['ui','api'])
     assert.equal(result[side][field],oracle[field],region+' '+quantity+' '+field+' '+side);
    setFault({source,field});const bad1=await pair(request),bad2=await pair(request);
    const base={scope,scenarioId:'sandbox',expected};
    const bad={input:{...base,observations:observations(bad1,bad2)},truth:[field]};
    const clean={input:{...base,observations:observations(clean1,clean2)},truth:[]};
    const found=detectBusiness(bad.input);assert.equal(found.length,1);assert.equal(found[0].source,source);
    const key=source+'/'+field;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(bad,clean);
   }
   let tp=0,tn=0;
   for(const cases of groups.values()){
    const result=benchmark(cases);assert.equal(result.tp,10);assert.equal(result.tn,10);
    assert.equal(result.precision,1);assert.equal(result.recall,1);tp+=result.tp;tn+=result.tn;
   }
   assert.equal(tp,200);assert.equal(tn,200);return;
  }
  throw Error('UNKNOWN_SANDBOX_CHECK');
 });
}

export async function checkCommerceBrowser(executablePath){
 return withSandbox(async({fixture,request,setFault})=>{
  const browser=await chromium.launch(executablePath?{executablePath}:{});
  try{
   const context=await browser.newContext({serviceWorkers:'block'});
   await context.route('**/*',route=>{
    const url=new URL(route.request().url()),method=route.request().method();
    return url.origin===fixture.origin&&((method==='GET'&&['/','/products','/cart','/checkout','/sandbox/display'].includes(url.pathname))||
     (method==='POST'&&['/sandbox/line','/sandbox/coupons','/sandbox/delivery','/sandbox/order'].includes(url.pathname)))?
     route.continue():route.abort();
   });
   const page=await context.newPage();await page.goto(fixture.origin+'/products');
   await page.waitForFunction(()=>document.querySelector('[data-field=quantity]')?.dataset.value==='0');
   await page.locator('#product-quantity').fill('2');await page.locator('#add-product').click();
   await page.waitForURL(fixture.origin+'/cart');
   await page.waitForFunction(()=>document.querySelector('[data-field=quantity]')?.dataset.value==='2');
   assert.equal(await page.locator('[data-field=subtotalMinor]').getAttribute('data-value'),'2400');
   await page.getByRole('link',{name:'Checkout'}).click();await page.waitForURL(fixture.origin+'/checkout');
   await page.locator('[data-checkout-stop]').waitFor();assert.equal((await request('state')).quote.orderCount,0);
   await page.getByRole('link',{name:'Cart'}).click();await page.waitForURL(fixture.origin+'/cart');
   await page.waitForFunction(()=>document.querySelector('[data-field=quantity]')?.dataset.value==='2');
   await page.locator('#coupons [name=codes]').fill('SAVE10');await page.locator('#coupons button').click();
   await page.waitForFunction(()=>document.querySelector('[data-field=discountMinor]')?.dataset.value==='240');
   setFault({source:'ui',field:'totalMinor'});
   const captures=[];
   for(let i=0;i<2;i++){
    await page.reload();await page.locator('[data-field=totalMinor]').waitFor();
    const ui=Number(await page.locator('[data-field=totalMinor]').getAttribute('data-value'));
    captures.push({ui:{totalMinor:ui},api:{totalMinor:(await request('state')).quote.totalMinor}});
   }
   const found=detectBusiness({scope,scenarioId:'sandbox',expected:{totalMinor:3244},observations:observations(...captures)});
   assert.equal(found.length,1);assert.equal(found[0].source,'ui');assert.equal(found[0].confirmed,true);
   setFault(null);
   await page.getByRole('link',{name:'Checkout'}).click();await page.waitForURL(fixture.origin+'/checkout');
   await page.waitForFunction(()=>document.querySelector('[data-field=quantity]')?.dataset.value==='2');
   await page.locator('#submit-order').dblclick();
   await page.locator('[data-order-result]:not(:empty)').waitFor();
   assert.equal((await request('state')).orderCount,1);
  }finally{await browser.close();}
 });
}
