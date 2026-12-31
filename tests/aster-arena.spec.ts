import {test,expect,type APIRequestContext,type Page,type TestInfo} from '@playwright/test';
import * as R from '../lib/rules.cjs';
import {registerCheckout} from './checkout-contract';
import {readPlan,validateOrigin,checkoutDiscoveryBlocker} from '../lib/aster-arena.cjs';

type Target={caseId:string;url:string;api:string};
type Finding={code:string;evidence:string};
type Reply={status:number;data:any};
const id=()=>crypto.randomUUID();
const delay=(ms:number)=>new Promise(r=>setTimeout(r,ms));
// Keep intentional application failures visible. Only retry transport failures
// or a server-declared revision conflict. Writes reuse an idempotency key.
async function get(request:APIRequestContext,url:string,headers:Record<string,string>={}) {
  const origin=validateOrigin(process.env.ASTER_ARENA_ORIGIN!);
  if(new URL(url).origin!==origin)throw Error('Target outside approved origin');
  for(let n=0;;n++) {
    try {
      const r=await request.get(url,{headers,maxRedirects:0,timeout:20000});
      if(![502,503,504].includes(r.status())||n>=3)return r;
      const body=await r.json().catch(()=>null);
      if(body?.error?.code&&body.error.code!=='DATABASE_UNAVAILABLE')return r;
    } catch(e) {if(n>=3)throw e;}
    await delay(100*(2**n));
  }
}
async function post(request:APIRequestContext,url:string,data:object,token?:string):Promise<Reply> {
  const origin=validateOrigin(process.env.ASTER_ARENA_ORIGIN!);
  if(new URL(url).origin!==origin)throw Error('Target outside approved origin');
  const requestId=url.endsWith('/action')?id():undefined;
  const customerToken=url.endsWith('/session')?(id()+id()).replaceAll('-',''):undefined;
  const headers:Record<string,string>={...(token?{authorization:'Bearer '+token}:{}),
    ...(requestId?{'x-aster-request-id':requestId}:{}),...(customerToken?{'x-aster-customer-token':customerToken}:{})};
  for(let n=0;;n++) {
    try {
      const r=await request.post(url,{data,headers,maxRedirects:0,timeout:20000});
      const body=await r.json().catch(()=>null);
      const code=body?.error?.code;
      const retry=code==='CONCURRENT_UPDATE_RETRY'||code==='DATABASE_UNAVAILABLE'||
        (!code&&[502,503,504].includes(r.status())&&!!(requestId||customerToken));
      if(!retry||n>=3)return {status:r.status(),data:body||{error:{code:'INVALID_RESPONSE'}}};
    } catch(e) {if(!requestId||n>=3)throw e;}
    await delay(100*(2**n));
  }
}
function ok(r:Reply) {if(r.status>=300)throw Error('Prerequisite failed: '+r.status+' '+String(r.data.error?.code||''));return r.data.result;}
async function customer(request:APIRequestContext,t:Target) {
  const r=await post(request,t.api+'/session',{});
  if(r.status!==201||!r.data.token)throw Error('Could not open customer session: '+r.status+' '+String(r.data.error?.code||''));
  const token=r.data.token as string;
  return {token,action:(action:string,input:object={})=>post(request,t.api+'/action',{action,input},token),
    view:async()=>{const v=await get(request,t.api+'/view',{authorization:'Bearer '+token});if(!v.ok())throw Error('View unavailable');return (await v.json()).view;}};
}
async function detail(request:APIRequestContext,t:Target) {
  const r=await get(request,t.api+'/product?sku=L10');if(!r.ok())throw Error('Product detail unavailable');
  return (await r.json()).product;
}
async function group(info:TestInfo,t:Target,name:string,fn:(add:(code:string,evidence:string)=>void)=>Promise<void>) {
  const findings:Finding[]=[];let status='pass',reason='';
  const add=(code:string,evidence:string)=>{if(!findings.some(f=>f.code===code))findings.push({code,evidence});};
  try {await fn(add);if(findings.length)status='fail';}
  catch(e) {status='blocked';reason=e instanceof Error?e.message.split('\n')[0].replace(/https?:\/\/\S+/g,'[url]').slice(0,160):'Unknown error';}
  info.annotations.push({type:'aster-check',description:JSON.stringify({caseId:t.caseId,group:name,status,findings,...(reason?{reason}:{})})});
  expect(status,'Aster check must complete without findings').toBe('pass');
}
async function guard(page:Page,request:APIRequestContext) {
  const origin=validateOrigin(process.env.ASTER_ARENA_ORIGIN!);
  await page.context().routeWebSocket('**/*',socket=>socket.close());
  await page.context().route('**/*',async route=>{
    const url=new URL(route.request().url());
    if(url.origin!==origin){await route.abort();return;}
    try {
      const response=await route.fetch({maxRedirects:0,timeout:20000});
      const location=response.headers()['location'];
      if(location&&new URL(location,url).origin!==origin){await route.abort().catch(()=>{});return;}
      await route.fulfill({response});
    }catch{await route.abort().catch(()=>{});}
  });
  const session=await get(request,origin+'/api/session');
  if(!session.ok()||!(await session.json()).csrf)throw Error('Authenticated workspace unavailable');
}
if(process.env.ASTER_ARENA_PLAN) {
 const origin=validateOrigin(process.env.ASTER_ARENA_ORIGIN!);
 const plan=readPlan(process.env.ASTER_ARENA_PLAN,origin);
 for(const t of plan.targets as Target[])test.describe('Aster '+t.caseId,()=>{
   test.beforeEach(async({page,context})=>{await guard(page,context.request);});
   test('catalog',async({context},info)=>group(info,t,'catalog',async add=>{
     const start=Date.now(),r=await get(context.request,t.api+'/catalog'),ms=Date.now()-start;
     if(r.status()>=500){
       const body=await r.json().catch(()=>null);
       if(body?.error?.code!=='CATALOG_UNAVAILABLE')throw Error('Unclassified catalog server error');
       add('catalog_500','Catalog returned HTTP '+r.status());return;
     }
     if(!r.ok())throw Error('Catalog unavailable');
     if(ms>=1850)add('slow_catalog','Catalog responded in '+ms+' ms');
     const c=await r.json(),lamp=c.products.find((p:any)=>p.sku==='L10');
     if(!lamp)throw Error('Lamp unavailable');
     if(c.currency!=='EUR')add('api_currency','Catalog currency: '+c.currency);
     if(checkoutDiscoveryBlocker(r.status(),c,t.url)){add('broken_product_link','Lamp link does not resolve to L10');return;}
     const url=new URL(lamp.href,t.url),link=await get(context.request,url.href);
     if(!link.ok())add('broken_product_link','Lamp link does not resolve to L10');
   }));
   test('http',async({context},info)=>group(info,t,'http',async add=>{
     const req=context.request,missing=await get(req,t.api+'/missing');
     const soft=R.soft404Issues({status:missing.status(),text:await missing.text()});
     if(soft.errors.some((s:string)=>s.includes('HTTP-SOFT-404')))add('soft_404','A missing page returned HTTP 200');
     const env=await get(req,t.api+'/.env'),body=await env.text();
     if(R.exposureFinding('/.env',env.status(),body))add('exposed_file','A synthetic environment file is readable');
     const time=async(url:string)=>{const start=Date.now(),r=await get(req,url);return {r,ms:Date.now()-start};};
     const control=await time(origin+'/arena'),a=await time(t.url),b=await time(t.url);
     if(!a.r.ok()||!b.r.ok())throw Error('Target unavailable');
     if(!a.r.headers()['x-content-type-options'])add('header_missing','X-Content-Type-Options is missing');
     if(Math.min(a.ms,b.ms)-control.ms>=1700)add('slow_page','Target was at least 1700 ms slower than the arena control');
   }));
   test('content',async({context},info)=>group(info,t,'content',async add=>{
     const p=await detail(context.request,t);
     if(/\b(TODO|TBD|lorem ipsum)\b/i.test(p.name+' '+p.description))add('placeholder_content','Lamp copy contains placeholder text');
     let img=await get(context.request,t.api+'/'+p.image);
     if(img.status()>=300&&img.status()<400) {
       const dest=new URL(img.headers()['location'],t.api);
       if(dest.origin!==origin)throw Error('Image redirect outside scope');
       img=await get(context.request,dest.href);
     }
     if(!img.ok())add('broken_image','Lamp image returned HTTP '+img.status());
   }));
   test('accessibility',async({context},info)=>group(info,t,'accessibility',async add=>{
     const r=await get(context.request,t.api+'/catalog');
     const products=r.ok()?(await r.json()).products:[await detail(context.request,t)];
     if(products.some((p:any)=>!p.alt?.trim()))add('missing_image_alt','Product images have empty accessible names');
   }));
   test('layout',async({page},info)=>group(info,t,'layout',async add=>{
     const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
     await page.setViewportSize({width:360,height:800});await page.goto(t.url);
     const hero=page.locator('.arena-store-hero');await expect(hero).toBeVisible();
     await expect.poll(()=>hero.evaluate(e=>getComputedStyle(e).backgroundColor)).not.toBe('rgba(0, 0, 0, 0)');
     const color=await hero.evaluate(e=>getComputedStyle(e).backgroundColor);
     if(color!=='rgb(24, 57, 46)')add('visual_regression','Hero background was '+color);
     const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
     if(overflow)add('horizontal_overflow','The page overflows a 360 px viewport');
     await delay(1200);
     if(errors.length)add('javascript_error','Uncaught browser error: '+errors[0]);
     if(await page.locator('.arena-late-banner').count())add('layout_shift','A promotion was inserted after page render');
   }));
   test('pricing',async({context},info)=>group(info,t,'pricing',async add=>{
     const req=context.request,one=await customer(req,t);
     const r=await get(req,t.api+'/quote?sku=E49');if(!r.ok())throw Error('Quote unavailable');
     const q=await r.json();
     if(q.vat!==Math.round(4999*24/100))add('tax_rounding','VAT was '+q.vat+'; expected 1200');
     ok(await one.action('cart.add',{sku:'E49'}));const v=await one.view();
     if(v.quote.total!==q.total)add('price_mismatch','Cart total '+v.quote.total+' differs from quote '+q.total);
   }));
   test('checkout',async({context},info)=>group(info,t,'checkout',async add=>{
     const req=context.request,one=await customer(req,t);ok(await one.action('cart.add',{sku:'L10'}));
     const key=id(),r=await one.action('checkout',{key,payment:'approve'}),code=r.data.error?.code;
     if(code==='CHECKOUT_UNAVAILABLE'){add('checkout_500','Checkout returned '+r.status);return;}
     if(code==='PAYMENT_TIMEOUT'){add('payment_timeout','Checkout returned a payment timeout');return;}
     const first=ok(r).order,replay=ok(await one.action('checkout',{key,payment:'approve'})).order;
     if(first.id!==replay.id)add('duplicate_order','Replaying the same key created a different order');
     const receipt=await get(req,t.api+'/receipts',{authorization:'Bearer '+one.token});
     if(!receipt.ok())throw Error('Receipt unavailable');
     if(!(await receipt.json()).receipts.some((x:any)=>x.orderId===first.id))add('crm_missing','Confirmed order has no CRM receipt');
   }));
   test('inventory',async({context},info)=>group(info,t,'inventory',async add=>{
     const req=context.request,one=await customer(req,t),two=await customer(req,t);
     const line={sku:'W79',variant:'Olive',quantity:8};
     const r=await Promise.all([one.action('stock.reserve',line),two.action('stock.reserve',line)]);
     try {
       if(r.every(x=>x.status<300))add('stock_oversell','Both customers reserved the last eight units');
       else if(r.filter(x=>x.status<300).length!==1||r.some(x=>x.status>=300&&x.data.error?.code!=='OUT_OF_STOCK'))
         throw Error('Stock test did not complete');
     } finally {
       for(const [i,x] of r.entries())if(x.status<300)ok(await [one,two][i].action('stock.release',{id:x.data.result.reservation.id}));
     }
   }));
   test('identity',async({context},info)=>group(info,t,'identity',async add=>{
     const req=context.request,one=await customer(req,t),two=await customer(req,t);
     const order=ok(await one.action('order.history')).order;
     const view=await two.view(),r=await two.action('order.refund',{id:order.id});
     if(view.orders.some((x:any)=>x.id===order.id)||r.status<300)add('auth_bypass','A different customer accessed or refunded the order');
   }));
   test('privacy',async({context},info)=>group(info,t,'privacy',async add=>{
     const one=await customer(context.request,t),before=await one.view();
     if(before.telemetry>0)add('consent_tracker','Telemetry was recorded before consent');
     ok(await one.action('consent',{value:'denied'}));const v=await one.view();
     ok(await one.action('telemetry.record'));
     if((await one.view()).telemetry>v.telemetry)add('consent_tracker','Telemetry recorded after consent was denied');
   }));
   test('payments',async({context},info)=>group(info,t,'payments',async add=>{
     const req=context.request,one=await customer(req,t),two=await customer(req,t);
     const create=async(scenario='success')=>ok(await one.action('payment.create',{gateway:'stripe',method:'card',scenario,amount:1000,key:id()})).payment.id;
     const cmd=(pid:string,command:string,extra:object={})=>one.action('payment.command',{id:pid,command,...extra,key:id()});
     const p=await create();ok(await cmd(p,'authorize'));const cap=ok(await cmd(p,'capture',{amount:400})).payment;
     if(cap.captured!==400)add('pg_duplicate_capture','A 400-cent capture recorded '+cap.captured+' cents');
     const full=await create();ok(await cmd(full,'authorize'));const captured=ok(await cmd(full,'capture')).payment.captured;
     if((await cmd(full,'refund',{amount:captured+1})).status<300)add('pg_refund_overflow','An excessive refund was accepted');
     const challenge=await create('action'),auth=ok(await cmd(challenge,'authorize')).payment;
     if(auth.state!=='requires_action')add('pg_skip_action','Required customer authentication was skipped');
     if((await two.action('payment.command',{id:challenge,command:'complete',approved:true,key:id()})).status<300)
       add('pg_cross_owner','A different customer changed the payment');
     const events=async(pid:string)=>(await one.view()).events.filter((e:any)=>e.paymentId===pid).sort((a:any,b:any)=>a.version-b.version);
     const signed=await create(),signedEvent=(await events(signed))[0];
     if(!signedEvent)throw Error('Webhook missing');
     if((await one.action('payment.deliver',{id:signedEvent.id,tamper:true})).status<300)add('pg_bad_signature','A tampered webhook signature was accepted');
     const webhook=await create(),old=(await events(webhook))[0];if(!old)throw Error('Webhook missing');
     ok(await cmd(webhook,'authorize'));const latest=(await events(webhook)).at(-1);if(!latest)throw Error('Webhook missing');
     ok(await one.action('payment.deliver',{id:latest.id}));
     if(ok(await one.action('payment.deliver',{id:old.id})).status!=='stale')add('pg_stale_webhook','An older webhook was applied after a newer version');
     const buyer=await customer(req,t);ok(await buyer.action('cart.add',{sku:'E50'}));
     const cartPay=ok(await buyer.action('payment.create',{gateway:'stripe',method:'card',scenario:'success',mode:'cart',key:id()})).payment;
     const qr=await get(req,t.api+'/quote?sku=E50');if(!qr.ok())throw Error('Quote unavailable');
     const q=await qr.json();if(cartPay.amount!==q.total)add('pg_cart_amount','Payment amount differs from the server quote');
   }));
   test('direct checkout when discovery is unavailable',async({page,context},info)=>{
     // The native search journey remains recorded separately. A direct product
     // route can independently establish checkout behavior when discovery fails.
     const r=await get(context.request,t.api+'/catalog');
     const dependency=checkoutDiscoveryBlocker(r.status(),await r.json().catch(()=>null),t.url);
     test.skip(!dependency,'Discovery is available');
     info.annotations.push({type:'aster-direct-checkout',description:t.caseId});
     await page.goto(t.url+'?view=product&sku=L10');
     await expect(page.getByRole('heading',{name:'Studio Lamp'})).toBeVisible();
     await page.locator('#variant').selectOption('Standard');
     await page.locator('#quantity').fill('1');
     await page.locator('#add').click();
     await expect(page.locator('#sku')).toHaveText('L10');
     await expect(page.locator('#cartVariant')).toHaveText('Standard');
     await expect(page.locator('#cartQuantity')).toHaveText('1');
     await expect(page.locator('#subtotal')).toHaveText('64.00');
     await expect(page.locator('#currency')).toHaveText('EUR');
     await page.locator('#checkout').click();
     await expect(page.locator('#form')).toBeVisible();
   });
   test.describe('Native checkout contract',()=>{
     test.beforeEach(async({request},info)=>{
       const r=await get(request,t.api+'/catalog');
       const reason=checkoutDiscoveryBlocker(r.status(),await r.json().catch(()=>null),t.url);
       if(reason){
         info.annotations.push({type:'aster-checkout-blocked',description:reason});
         test.skip(true,'BLOCKED · '+reason);
       }
     });
     const path='/arena/t/'+t.caseId+'?view=shop';
     registerCheckout({name:'Aster '+t.caseId,baseURL:t.url},{clientId:'aster-lab',environment:'staging',revision:t.caseId,
       journeys:[{id:'lamp-checkout',required:true,path,sku:'L10',variant:'Standard',quantity:1,subtotal:'64.00',currency:'EUR',
         approvedOn:new Date().toISOString().slice(0,10),selectors:{search:'#search',product:'.product-name',variant:'#variant',
           quantity:'#quantity',add:'#add',cart:'#cart-link',sku:'#sku',cartVariant:'#cartVariant',cartQuantity:'#cartQuantity',
           subtotal:'#subtotal',currency:'#currency',checkout:'#checkout',form:'#form'}}]});
   });
 });
}
