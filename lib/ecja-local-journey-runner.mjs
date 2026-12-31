import {createHash} from 'node:crypto';
import {chromium,firefox,webkit} from 'playwright';
import {createEcjaJourneyFixture} from '../fixtures/ecja-journey.mjs';
import {DEFAULT_VIEWPORT,fixtureViewports} from './fixture-viewports.mjs';
const browsers={chromium,firefox,webkit},engines=Object.keys(browsers);
const numbers=[17,18,19,31,34,35,37,38,39,40,41,42,43,45,47,48,69,70,75,76,87];
const id=n=>'ECJA-T'+String(n).padStart(3,'0');
const check=(condition,code)=>{if(!condition)throw Error(code);};
const sha=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
export const localJourneyCaseIds=()=>numbers.map(id);

async function observe(browser,n,baseViewport,fault=''){
 const fixture=await createEcjaJourneyFixture({fault});
 const viewport=[75,76].includes(n)?{width:360,height:800}:baseViewport;
 let context,requests=0,violations=0,proof;
 try{
  context=await browser.newContext({viewport,serviceWorkers:'block'});
  context.setDefaultTimeout(7000);
  check(typeof context.routeWebSocket==='function','JOURNEY_GUARD_UNAVAILABLE');
  await context.routeWebSocket('**/*',ws=>ws.close());
  await context.route('**/*',async route=>{
   const r=route.request(),u=new URL(r.url()),method=r.method();
   if(u.origin===fixture.origin&&u.pathname==='/favicon.ico')return route.abort('blockedbyclient');
   if(u.origin!==fixture.origin||u.search||u.hash||++requests>80||
    !(method==='GET'&&['/product','/cart','/checkout','/state'].includes(u.pathname)||
      method==='POST'&&u.pathname==='/action')){
    violations++;return route.abort('blockedbyclient');
   }
   let response;
   try{response=await route.fetch({maxRedirects:0,maxRetries:0,timeout:10000});
    if(response.status()>=300&&response.status()<400){violations++;return await route.abort('blockedbyclient');}
    return await route.fulfill({response});
   }catch{violations++;await route.abort('blockedbyclient').catch(()=>{});}
   finally{if(response)await response.dispose();}
  });
  const page=await context.newPage(),loc=s=>page.locator(s);
  const go=async p=>{const r=await page.goto(fixture.origin+p,{waitUntil:'domcontentloaded'});
   check(r?.status()===200,'JOURNEY_NAVIGATION');await loc('#status').filter({hasText:/Ready|Session expired/}).waitFor();};
  const action=async fn=>{const response=page.waitForResponse(r=>new URL(r.url()).pathname==='/action'&&r.request().method()==='POST');
   await fn();return (await response).status();};
  const waitText=async (sel,text)=>page.waitForFunction(([s,t])=>document.querySelector(s)?.textContent===t,[sel,text],{timeout:10000});
  const dismiss=async()=>{if(await loc('#cookie').isVisible())await loc('#dismiss').click();};
  const add=async()=>{await go('/product');await dismiss();check(await action(()=>loc('#add').click())===200,'JOURNEY_ADD');
   await waitText('#status','Added to cart');};
  const guest=async()=>{await go('/checkout');check(await action(()=>loc('#guest').click())===200,'JOURNEY_GUEST');
   await loc('#details').waitFor({state:'visible'});};
  const hit=async selector=>loc(selector).evaluate(el=>{
   el.scrollIntoView({block:'center'});const r=el.getBoundingClientRect();
   const target=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return target===el||el.contains(target);
  });
  if([17,18,19,31,34,35,69,70,75].includes(n)){await go('/product');if(n!==69)await dismiss();}
  if(n===17){
   check(await loc('#variant option[value="X"]').isDisabled(),'UNAVAILABLE_ENABLED');
  }else if(n===18||n===19){
   await loc('#quantity').fill(n===18?'0':'6');
   check(await action(()=>loc('#add').click())===409,'QUANTITY_NOT_REJECTED');
   await loc('#error').filter({hasText:'INVALID_CART'}).waitFor();
   check(fixture.snapshot().cart===null&&fixture.snapshot().accepted===0,'QUANTITY_MUTATED');
  }else if(n===31){
   await loc('#variant').selectOption('L');check(await action(()=>loc('#add').click())===200,'VARIANT_ADD');
   await waitText('#status','Added to cart');await go('/cart');
   await waitText('#line','Variant L · Quantity 1');check(fixture.snapshot().cart?.variant==='L','VARIANT_MISMATCH');
  }else if(n===34){
   await loc('#add').dblclick();
   await page.waitForFunction(()=>document.querySelector('#status')?.textContent==='Added to cart');
   await new Promise(resolve=>setTimeout(resolve,150));
   const s=fixture.snapshot();check(s.attempts===2&&s.accepted===1&&s.cart?.quantity===1,'DUPLICATE_ADD');
  }else if(n===35){
   // The fault model simulates one transient failure; normal mode can also exercise retry.
   const first=await action(()=>loc('#add').click());
   if(first!==409)throw Error('RETRY_FAILURE_NOT_OBSERVED');
   await loc('#error').filter({hasText:'TEMPORARY_CART_ERROR'}).waitFor();
   check(await action(()=>loc('#add').click())===200,'RETRY_FAILED');
   await waitText('#status','Added to cart');
   check(fixture.snapshot().accepted===1&&fixture.snapshot().cart?.quantity===1,'RETRY_DUPLICATE');
  }else if(n===37){await guest();check(fixture.snapshot().authenticated,'GUEST_NOT_AVAILABLE');
  }else if(n===38){
   await go('/checkout');await loc('#account').click();await loc('#login [name="username"]').fill(fixture.account.name);
   await loc('#login [name="password"]').fill(fixture.account.password);
   check(await action(()=>loc('#login button').click())===200,'ACCOUNT_LOGIN_FAILED');
   await loc('#details').waitFor({state:'visible'});
   check(fixture.snapshot().authenticated&&!(await page.locator('body').innerText()).includes(fixture.account.password),'ACCOUNT_STATE');
  }else if([39,40,41,42,43,45,76,87].includes(n)){
   await guest();
   if(n===39){
    check(await loc('label').filter({has:loc('#shipping-address')}).isVisible()&&
     await loc('#shipping-address').getAttribute('required')!==null&&await loc('#email').isVisible(),'REQUIRED_FIELD');
   }else if(n===40){
    await loc('#email').focus();const seen=new Set();
    for(let i=0;i<12;i++){seen.add(await page.evaluate(()=>document.activeElement?.id||document.activeElement?.getAttribute('name')));await page.keyboard.press('Tab');}
    check(['email','shipping-address','country','method','separate','payment','continue'].every(x=>seen.has(x)),'CHECKOUT_KEYBOARD');
   }else if(n===41||n===42){
    check(await action(()=>loc('#country').selectOption('IT'))===200,'COUNTRY_ACTION');
    await loc('#method option[value="express"]').waitFor({state:'attached'});
    await page.waitForFunction(()=>document.body.dataset.pending==='0');
    check(fixture.snapshot().country==='IT','COUNTRY_STATE');
    if(n===42){
     check(await action(()=>loc('#method').selectOption('express'))===200,'SHIPPING_ACTION');
     await page.waitForFunction(()=>document.body.dataset.pending==='0');
     await waitText('#fee','EUR 9.00');
     check(fixture.snapshot().method==='express'&&await loc('#method').inputValue()==='express','SHIPPING_STATE');
    }
   }else if(n===43){
    await loc('#shipping-address').fill('Shipping fixture address');
    check(await action(()=>loc('#separate').check())===200,'BILLING_ACTION');
    await loc('#billing-address').waitFor({state:'visible'});await loc('#billing-address').fill('Billing fixture address');
    check(await loc('#shipping-address').inputValue()==='Shipping fixture address'&&fixture.snapshot().billingSeparate,'BILLING_STATE');
   }else if(n===45){
    check(await loc('fieldset').isVisible()&&await loc('input[name="payment"][value="card"]').isVisible(),'PAYMENT_METHOD_MISSING');
   }else if(n===76){
    for(const s of ['#email','#shipping-address','#country','#continue']){
     const box=await loc(s).boundingBox();check(box&&box.x>=0&&box.x+box.width<=361,'CHECKOUT_LAYOUT');
    }
    check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'CHECKOUT_OVERFLOW');
   }else{
    await loc('#email').fill('fixture@example.invalid');await loc('#continue').click();
    await loc('#address-error').filter({hasText:'Shipping address is required'}).waitFor();
    check(await loc('#shipping-address').getAttribute('aria-describedby')==='address-error'&&
     await loc('#shipping-address').evaluate(e=>e.validity.valueMissing),'ERROR_ASSOCIATION');
   }
  }else if(n===47||n===48||n===70||n===75){
   if(n===47||n===48)await add();
   else{check(await action(()=>loc('#add').click())===200,'JOURNEY_ADD');await waitText('#status','Added to cart');}
   await go('/cart');await waitText('#line','Variant M · Quantity 1');
   if(n===47){
    await Promise.all([page.waitForURL(fixture.origin+'/checkout'),loc('#cart-checkout').click()]);
    await page.goBack();await loc('#cart').waitFor({state:'visible'});await waitText('#line','Variant M · Quantity 1');
    await page.goForward();await loc('#checkout').waitFor({state:'visible'});
    check(fixture.snapshot().cart?.quantity===1,'HISTORY_LOST_CART');
   }else if(n===48){
    fixture.expire();await go('/checkout');await loc('#expired').waitFor({state:'visible'});
    check(!await loc('#details').isVisible()&&fixture.snapshot().cart===null,'EXPIRED_STATE');
    await Promise.all([page.waitForURL(fixture.origin+'/product'),loc('#restart').click()]);
    await loc('#product').waitFor({state:'visible'});check(!fixture.snapshot().expired,'RESTART_FAILED');
   }else if(n===70){check(await hit('#cart-checkout'),'STICKY_OBSTRUCTION');
   }else{
    const box=await loc('#cart-checkout').boundingBox();
    check(box&&box.x>=0&&box.x+box.width<=361&&await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'CART_LAYOUT');
   }
  }else if(n===69){
   check(await loc('#cookie').isVisible(),'COOKIE_MISSING');await dismiss();
   check(!await loc('#cookie').isVisible()&&await hit('#add'),'COOKIE_OBSTRUCTION');
  }else throw Error('JOURNEY_CASE_INVALID');
  check(violations===0&&requests>0,'JOURNEY_GUARD');
  proof={caseId:id(n),viewport,requests,scope:'owned-synthetic-journey'};
 }finally{try{if(context)await context.close();}finally{await fixture.close();}}
 return {...proof,cleanupVerified:true,sha256:sha(proof)};
}

export async function runLocalJourneyCoverage(input={}){
 if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).some(k=>!['ids','engines','viewport'].includes(k)))
  throw Error('JOURNEY_PLAN_INVALID');
 const selected=input.ids??localJourneyCaseIds(),targets=input.engines??engines;
 if(!Array.isArray(selected)||!selected.length||new Set(selected).size!==selected.length||selected.some(x=>!localJourneyCaseIds().includes(x))||
  !Array.isArray(targets)||!targets.length||new Set(targets).size!==targets.length||targets.some(x=>!engines.includes(x)))
  throw Error('JOURNEY_PLAN_INVALID');
 const viewport=fixtureViewports([input.viewport??DEFAULT_VIEWPORT])[0],rows=selected.map(id=>({id,projects:[]}));
 for(const engine of targets){
  let browser;try{browser=await browsers[engine].launch({headless:true});}catch{
   for(const row of rows)row.projects.push({engine,status:'blocked',reason:'BROWSER_UNAVAILABLE'});continue;
  }
  try{for(const row of rows){
   try{row.projects.push({engine,status:'observed',evidence:await observe(browser,Number(row.id.slice(-3)),viewport,
    row.id==='ECJA-T035'?'retry':'')});}
   catch(error){row.projects.push({engine,status:'failed',reason:/^[A-Z_]+$/.test(error.message)?error.message:'JOURNEY_OBSERVATION_FAILED'});}
  }}finally{await browser.close();}
 }
 return {version:1,scope:'owned-synthetic-journey',complete:targets.length===engines.length&&
  rows.every(r=>r.projects.length===engines.length&&r.projects.every(p=>p.status==='observed')),
  independentlyCertified:false,releaseAuthorized:false,rows};
}

export async function probeJourneyFault(caseId,fault){
 if(!localJourneyCaseIds().includes(caseId))throw Error('JOURNEY_PLAN_INVALID');
 const browser=await chromium.launch({headless:true});
 try{await observe(browser,Number(caseId.slice(-3)),DEFAULT_VIEWPORT,fault);return 'NO_FAULT_DETECTED';}
 catch(error){return /^[A-Z_]+$/.test(error.message)?error.message:'JOURNEY_OBSERVATION_FAILED';}
 finally{await browser.close();}
}
