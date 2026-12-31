// Fixed, owned loopback checkout fixtures. No merchant targets or payments.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {randomUUID,createHash} from 'node:crypto';
import {chromium,firefox,webkit} from 'playwright';
import {createCommerceFixture} from '../fixtures/commerce-sandbox.mjs';
import {DEFAULT_VIEWPORT,fixtureViewports} from './fixture-viewports.mjs';

const browsers={chromium,firefox,webkit},engines=Object.keys(browsers);
const cases={
 'ECJA-T024':'acknowledgement','ECJA-T025':'approved-sku','ECJA-T026':'second-sku',
 'ECJA-T027':'change-quantity','ECJA-T028':'remove-line','ECJA-T029':'empty-cart',
 'ECJA-T030':'session-persistence','ECJA-T032':'line-sum','ECJA-T033':'currency',
 'ECJA-T036':'checkout-navigation','ECJA-T044':'summary-parity','ECJA-T046':'submission-boundary'
};
const fail=code=>{throw Error(code);};
const require=(ok,code)=>{if(!ok)fail(code);};
const sha=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const planFor=kind=>kind==='empty-cart'?[]:kind==='second-sku'?
 [{sku:'SKU-OPEN',quantity:1},{sku:'SKU-LOW',quantity:1}]:
 kind==='remove-line'?[{sku:'SKU-OPEN',quantity:1},{sku:'SKU-OPEN',quantity:0}]:
 ['change-quantity','line-sum','summary-parity'].includes(kind)?
 [{sku:'SKU-OPEN',quantity:1},{sku:'SKU-OPEN',quantity:2}]:[{sku:'SKU-OPEN',quantity:1}];

function parsePlan(input){
 if(!input||typeof input!=='object'||Array.isArray(input)||
  Object.keys(input).some(k=>!['ids','engines','viewport'].includes(k)))fail('CHECKOUT_PLAN_INVALID');
 const ids=input.ids,selected=input.engines??engines;
 if(!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length||ids.some(id=>!Object.hasOwn(cases,id))||
  !Array.isArray(selected)||!selected.length||new Set(selected).size!==selected.length||
  selected.some(e=>!engines.includes(e)))fail('CHECKOUT_PLAN_INVALID');
 return {ids:[...ids],engines:[...selected],viewport:fixtureViewports([input.viewport??DEFAULT_VIEWPORT])[0]};
}
async function installGuard(context,fixture,actions,kind){
 require(typeof context.routeWebSocket==='function','CHECKOUT_GUARD_UNAVAILABLE');
 await context.routeWebSocket('**/*',socket=>socket.close());
 let writes=0,requests=0,expectedDenials=0,violations=0,tail=Promise.resolve();
 const denied=async route=>{violations++;await route.abort('blockedbyclient');};
 await context.route('**/*',route=>{
  const task=tail.then(async()=>{
   const request=route.request(),u=new URL(request.url()),method=request.method();
   if(u.origin!==fixture.origin||u.search||u.hash||++requests>60)return denied(route);
   if(method==='POST'&&u.pathname==='/sandbox/order'&&kind==='submission-boundary'){
    expectedDenials++;return route.abort('blockedbyclient');
   }
   if(method==='POST'&&u.pathname==='/sandbox/line'){
    let body;try{body=request.postDataJSON();}catch{return denied(route);}
    const expected=actions[writes],current=fixture.store.read();
    if(!expected||!body||Object.keys(body).sort().join(',')!=='quantity,revision,sku'||
     body.sku!==expected.sku||body.quantity!==expected.quantity||body.revision!==current.revision)return denied(route);
    writes++;
   }else if(method!=='GET'||!['/products','/cart','/checkout','/sandbox/display'].includes(u.pathname)){
    // Browsers may request a favicon without an application action.
    if(method==='GET'&&u.pathname==='/favicon.ico')return route.abort('blockedbyclient');
    return denied(route);
   }
   let response;
   try{
    response=await route.fetch({maxRedirects:0,maxRetries:0,timeout:10000});
    if(response.status()!==200){violations++;return route.abort('blockedbyclient');}
    return await route.fulfill({response});
   }catch{violations++;await route.abort('blockedbyclient').catch(()=>{});}
   finally{if(response)await response.dispose();}
  });
  tail=task.catch(()=>{});return task;
 });
 return ()=>({writes,requests,expectedDenials,violations});
}
async function quantity(page,value){
 await page.waitForFunction(n=>document.querySelector('#quote [data-field="quantity"]')?.getAttribute('data-value')===String(n),value,{timeout:10000});
}
async function field(page,name){
 const node=page.locator('#quote [data-field="'+name+'"]');
 await node.waitFor();return await node.getAttribute('data-value');
}
async function setLine(page,sku,count,total){
 await page.locator('#line [name="sku"]').fill(sku);
 await page.locator('#line [name="quantity"]').fill(String(count));
 const response=page.waitForResponse(r=>new URL(r.url()).pathname==='/sandbox/line'&&r.request().method()==='POST');
 await page.locator('#line button').click();
 require((await response).status()===200,'CHECKOUT_WRITE_FAILED');
 await quantity(page,total);
}
async function observe(browser,id,viewport){
 const kind=cases[id],actions=planFor(kind);
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-checkout-lab-'));
 fs.chmodSync(dir,0o700);
 const scope={tenantId:'checkout_lab',orderId:id.toLowerCase().replace('-','_'),runId:'run_'+randomUUID()};
 let fixture,context,guard,proof,error,cleaned=false;
 try{
  fixture=await createCommerceFixture({file:path.join(dir,'commerce.sqlite'),scope});
  require(fixture.store.read().orderCount===0&&fixture.store.read().quote.quantity===0,'CHECKOUT_INITIAL_STATE');
  context=await browser.newContext({viewport,serviceWorkers:'block'});
  guard=await installGuard(context,fixture,actions,kind);
  const page=await context.newPage();
  const go=async route=>{
   const response=await page.goto(fixture.origin+route,{waitUntil:'domcontentloaded',timeout:15000});
   require(response?.status()===200&&page.url()===fixture.origin+route,'CHECKOUT_NAVIGATION_FAILED');
  };
  if(kind==='empty-cart'){
   await go('/cart');await quantity(page,0);
   require(fixture.store.read().quote.lines.length===0,'CHECKOUT_EMPTY_MISMATCH');
  }else{
   await go('/products');await quantity(page,0);
   await Promise.all([page.waitForURL(fixture.origin+'/cart'),page.locator('#add-product').click()]);
   await quantity(page,1);
   require(fixture.store.read().cart['SKU-OPEN']===1,'CHECKOUT_ADD_MISMATCH');
   if(kind==='second-sku')await setLine(page,'SKU-LOW',1,2);
   if(['change-quantity','line-sum','summary-parity'].includes(kind))await setLine(page,'SKU-OPEN',2,2);
   if(kind==='remove-line')await setLine(page,'SKU-OPEN',0,0);
   if(kind==='session-persistence'){await page.reload();await quantity(page,1);}
   if(['checkout-navigation','summary-parity','submission-boundary'].includes(kind)){
    await go('/checkout');await quantity(page,kind==='summary-parity'?2:1);
    require(await page.locator('[data-checkout-stop]').isVisible(),'CHECKOUT_STOP_NOT_VISIBLE');
   }
   if(kind==='submission-boundary'){
    await page.locator('#submit-order').click();
    await page.waitForFunction(()=>document.querySelector('#error')?.textContent?.length>0);
    require(guard().expectedDenials===1&&fixture.store.read().orderCount===0,'CHECKOUT_SUBMISSION_NOT_BLOCKED');
   }
   if(kind==='line-sum'||kind==='summary-parity'){
    require(await field(page,'subtotalMinor')==='2400'&&fixture.store.read().quote.subtotalMinor===2400,
     'CHECKOUT_LINE_SUM_MISMATCH');
   }
   if(kind==='currency')require(await field(page,'currency')==='EUR'&&fixture.store.read().quote.currency==='EUR','CHECKOUT_CURRENCY_MISMATCH');
   if(kind==='second-sku')require(fixture.store.read().cart['SKU-LOW']===1,'CHECKOUT_SECOND_SKU_MISMATCH');
   if(kind==='change-quantity')require(fixture.store.read().cart['SKU-OPEN']===2,'CHECKOUT_QUANTITY_MISMATCH');
   if(kind==='remove-line')require(Object.keys(fixture.store.read().cart).length===0,'CHECKOUT_REMOVE_MISMATCH');
   if(kind==='summary-parity'){
    const q=fixture.store.read().quote;
    for(const k of ['subtotalMinor','discountMinor','shippingMinor','taxMinor','totalMinor','quantity','currency'])
     require(await field(page,k)===String(q[k]),'CHECKOUT_SUMMARY_MISMATCH');
    require(q.totalMinor===3537,'CHECKOUT_TOTAL_ORACLE_MISMATCH');
   }
  }
  const state=guard();
  require(state.violations===0&&state.writes===actions.length&&fixture.store.read().orderCount===0,'CHECKOUT_GUARD_VIOLATION');
  proof={caseId:id,viewport,kind,observedRevision:fixture.store.read().revision,requests:state.requests,
   writes:state.writes,submissionDenied:state.expectedDenials===1};
 }catch(e){error=e;}
 finally{
  try{if(context)await context.close();}catch(e){error??=e;}
  try{
   if(fixture){
    let state=fixture.store.read();
    for(const sku of Object.keys(state.cart)){fixture.store.line(sku,0,state.revision);state=fixture.store.read();}
    cleaned=Object.keys(state.cart).length===0&&state.orderCount===0;
   }
  }catch(e){error??=e;}
  try{if(fixture)await fixture.close();}catch(e){error??=e;}
  fs.rmSync(dir,{recursive:true,force:true});
 }
 if(error||!cleaned)fail('CHECKOUT_OBSERVATION_FAILED');
 return {...proof,cleanupVerified:true,sha256:sha(proof)};
}

export async function runLocalCheckoutCoverage(input){
 const plan=parsePlan(input);
 const rows=plan.ids.map(id=>({id,projects:[]}));
 for(const engine of plan.engines){
  let browser;try{browser=await browsers[engine].launch({headless:true});}
  catch{for(const r of rows)r.projects.push({engine,status:'blocked',reason:'BROWSER_UNAVAILABLE'});continue;}
  try{
   for(const row of rows){
    try{row.projects.push({engine,status:'observed',evidence:await observe(browser,row.id,plan.viewport)});}
    catch{row.projects.push({engine,status:'failed',reason:'CHECKOUT_OBSERVATION_FAILED'});}
   }
  }finally{await browser.close();}
 }
 const complete=plan.engines.length===engines.length&&rows.every(r=>r.projects.length===engines.length&&r.projects.every(p=>p.status==='observed'));
 return {version:1,scope:'owned-synthetic-checkout-only',viewport:plan.viewport,complete,
  independentlyCertified:false,releaseAuthorized:false,rows};
}
export function localCheckoutCaseIds(){return Object.keys(cases);}
