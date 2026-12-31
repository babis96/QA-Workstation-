// Fixed synthetic catalogue and accessibility observations. No merchant URL is accepted.
import {chromium,firefox,webkit} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {createHash} from 'node:crypto';
import {createEcjaStorefront} from '../fixtures/ecja-storefront.mjs';
import {DEFAULT_VIEWPORT,fixtureViewports} from './fixture-viewports.mjs';

const browsers={chromium,firefox,webkit},engines=Object.keys(browsers);
const numbers=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,20,21,22,23,
 67,68,71,72,73,74,78,79,80,81,82,83,84,85,86,88,89,90,91,92,95];
const id=n=>'ECJA-T'+String(n).padStart(3,'0');
export const localStorefrontCaseIds=()=>numbers.map(id);
const fail=code=>{throw Error(code);};
const check=(condition,code)=>{if(!condition)fail(code);};
const sha=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const fixedPaths=new Set(['/','/catalog','/category/shirts','/product/t42','/product/t17','/product/t99',
 '/assets/t42.svg','/assets/t42-alt.svg','/api/status','/api/probe','/missing']);

async function guardedContext(browser,origin,viewport){
 const context=await browser.newContext({viewport,serviceWorkers:'block'});
 let requests=0,violations=0,tail=Promise.resolve();
 await context.routeWebSocket('**/*',socket=>{violations++;socket.close();});
 await context.route('**/*',route=>{
  const task=tail.then(async()=>{
   const r=route.request(),u=new URL(r.url());
   if(r.method()!=='GET'||u.origin!==origin||!fixedPaths.has(u.pathname)||++requests>80||
    [...u.searchParams.keys()].some(k=>!['q','color','size','sort','paged','page'].includes(k))){
    violations++;return route.abort('blockedbyclient');
   }
   let response;
   try{
    response=await route.fetch({maxRedirects:0,maxRetries:0,timeout:10000});
    if(response.status()>=300&&response.status()<400){violations++;return route.abort('blockedbyclient');}
    return await route.fulfill({response});
   }catch{return route.abort('failed').catch(()=>{});}
   finally{if(response)await response.dispose().catch(()=>{});}
  });
  tail=task.catch(()=>{});return task;
 });
 return {context,stats:()=>({requests,violations}),close:async()=>{
  await context.unrouteAll({behavior:'wait'});await tail;await context.close();
 }};
}

async function observe(browser,n,viewport,fault=null){
 const fixture=await createEcjaStorefront({fault});
 let guarded,page,proof;
 try{
  guarded=await guardedContext(browser,fixture.origin,viewport);
  page=await guarded.context.newPage();
  const errors=[],failed=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('requestfailed',r=>failed.push(new URL(r.url()).pathname));
  const go=async p=>{
   const response=await page.goto(fixture.origin+p,{waitUntil:'load',timeout:15000});
   check(response?.status()===200,'STOREFRONT_NAVIGATION');
  };
  const locator=s=>page.locator(s);
  const text=async s=>(await locator(s).innerText()).trim();
  const visible=async s=>await locator(s).isVisible();
  const click=async s=>locator(s).click();
  const ids=async()=>await locator('.card').evaluateAll(nodes=>nodes.map(e=>e.dataset.id));
  const attrs=async key=>await locator('.card').evaluateAll((nodes,k)=>nodes.map(e=>e.dataset[k]),key);
  const catalog=async()=>go('/catalog');
  const product=async()=>go('/product/t42');
  const apply=async({q='',color='',size='',sort=''}={})=>{
   await locator('[name="q"]').fill(q);
   for(const [k,v] of Object.entries({color,size,sort}))await locator('[name="'+k+'"]').selectOption(v);
   await Promise.all([page.waitForURL(u=>u.pathname==='/catalog'),click('#apply')]);
   await page.waitForLoadState('load');
  };
  switch(n){
   case 1:
    await go('/');check(await visible('#primary-nav')&&await locator('#primary-nav a').count()===2,'HOME_NAV');break;
   case 2:{
    await go('/');const responsePromise=page.waitForResponse(r=>new URL(r.url()).pathname==='/category/shirts');
    await click('#category-link');check((await responsePromise).status()===200&&await text('h1')==='Shirts','CATEGORY_IDENTITY');break;
   }
   case 3:
    await go('/category/shirts');await click('.product-link[href="/product/t42"]');
    check(await text('nav[aria-label="Breadcrumb"]')==='Shirts\n/ Πουκάμισο'||
     (await text('nav[aria-label="Breadcrumb"]')).replace(/\s+/g,' ')==='Shirts / Πουκάμισο','BREADCRUMB');break;
   case 4:
    await catalog();await apply({q:'T42'});check(JSON.stringify(await ids())==='["t42"]','SEARCH_IDENTITY');break;
   case 5:
    await catalog();await apply({q:'no-such-product'});check(await visible('#empty')&&!(await ids()).length,'SEARCH_EMPTY');break;
   case 6:
    await catalog();await apply({q:'  Πουκάμισο  '.normalize('NFD')});
    check(JSON.stringify(await ids())==='["t42"]','UNICODE_SEARCH');break;
   case 7:
    await catalog();await apply({color:'red'});
    check(JSON.stringify(await ids())==='["t42","t17"]'&&(await attrs('color')).every(v=>v==='red'),'COLOR_FILTER');break;
   case 8:
    await catalog();await apply({color:'red',size:'M'});
    check(JSON.stringify(await ids())==='["t42"]'&&(await attrs('color')).every(v=>v==='red')&&
     (await attrs('size')).every(v=>v==='M'),'COMBINED_FILTER');break;
   case 9:
    await catalog();await apply({color:'red'});check((await ids()).length===2,'FILTER_BEFORE_CLEAR');
    await click('#clear');await page.waitForLoadState('load');
    check(JSON.stringify(await ids())==='["t42","t17","t99"]'&&await locator('[name="color"]').inputValue()==='','FILTER_CLEAR');break;
   case 10:
    await catalog();await apply({sort:'asc'});
    check(JSON.stringify(await attrs('price'))==='["1000","2400","3000"]','SORT_ASC');
    await apply({sort:'desc'});
    check(JSON.stringify(await attrs('price'))==='["3000","2400","1000"]','SORT_DESC');break;
   case 11:
    await go('/catalog?paged=1&page=1');{
     const first=await ids();await click('#next');await page.waitForLoadState('load');
     const second=await ids();
     check(JSON.stringify([...first,...second])==='["t42","t17","t99"]'&&new Set([...first,...second]).size===3,'PAGINATION');
    }break;
   case 12:{
    await catalog();await apply({color:'red'});await locator('.product-link').first().scrollIntoViewIfNeeded();
    const before=await page.evaluate(()=>scrollY),url=page.url();
    await locator('.product-link').first().click();await page.goBack({waitUntil:'load'});
    const after=await page.evaluate(()=>scrollY);
    check(page.url()===url&&await locator('[name="color"]').inputValue()==='red'&&
     JSON.stringify(await ids())==='["t42","t17"]'&&Math.abs(after-before)<=20,'BACK_CONTEXT');break;
   }
   case 13:
    await product();check(await text('h1')==='Πουκάμισο'&&await text('#price')==='EUR 24.00','PRODUCT_PRICE');break;
   case 14: case 89:{
    await product();const image=locator('#primary');
    await image.evaluate(e=>e.decode().catch(()=>{}));
    check(await image.evaluate(e=>e.complete&&e.naturalWidth===160&&e.naturalHeight===120),'IMAGE_LOAD');break;
   }
   case 15:
    await product();await click('#gallery-next');
    check(await locator('#primary').evaluate(async e=>{await e.decode();return e.src.endsWith('/assets/t42-alt.svg')&&e.alt==='Shirt back';}),'GALLERY_ACTIVE');break;
   case 16:
    await product();await locator('#variant').selectOption('M');await locator('#variant').selectOption('L');
    check(await text('#sku')==='T42-L','VARIANT_SKU');break;
   case 20: case 21: case 22:{
    // These are separate contracts and have distinct observations.
    await product();
    if(n===20){await catalog();const price=await locator('[data-id="t42"]').getAttribute('data-price');
     await click('.product-link[href="/product/t42"]');check(price==='2400'&&await text('#price')==='EUR 24.00','PRICE_CURRENCY');}
    if(n===21){
     await go('/product/t17');
     check(await text('#original-price del')==='EUR 35.00'&&await text('#price')==='EUR 30.00',
      'SALE_PRICE_SEMANTICS');
    }
    if(n===22){
     await locator('#variant').selectOption('XL');check(await text('#availability')==='Unavailable','AVAILABILITY');
     await locator('#variant').selectOption('M');check(await text('#availability')==='In stock','AVAILABILITY_RESTORED');
    }
    break;
   }
   case 23:
    await go('/');await click('a[href="/product/t42"]');
    check(await locator('link[rel="canonical"]').getAttribute('href')===fixture.origin+'/product/t42'&&
     new URL(page.url()).pathname==='/product/t42','CANONICAL_LINK');break;
   case 67:
    await product();await page.setViewportSize({width:360,height:800});
    check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'HORIZONTAL_OVERFLOW');break;
   case 68:
    await product();check(await visible('#primary-action')&&await locator('#primary-action').isEnabled(),'PRIMARY_CTA');break;
   case 71:{
    await product();const box=await locator('#gallery-next').boundingBox();
    check(box&&box.width>=44&&box.height>=44,'TOUCH_TARGET');break;
   }
   case 72:
    await page.setViewportSize({width:360,height:800});await go('/');
    check(await visible('#menu-toggle')&&!await visible('#primary-nav'),'MOBILE_MENU_CLOSED');
    await click('#menu-toggle');check(await visible('#primary-nav')&&
     await locator('#menu-toggle').getAttribute('aria-expanded')==='true','MOBILE_MENU_OPEN');
    await click('#menu-toggle');check(!await visible('#primary-nav'),'MOBILE_MENU_RECLOSE');break;
   case 73: case 85:
    await product();await click('#open-dialog');
    check(await locator('#guide').evaluate(e=>e.open)&&await locator('#close-dialog').isVisible(),'DIALOG_OPEN');
    if(n===73)await click('#close-dialog');else{
     check(await locator('#close-dialog').evaluate(e=>e===document.activeElement),'DIALOG_INITIAL_FOCUS');
     await page.keyboard.press('Escape');
    }
    check(!await locator('#guide').evaluate(e=>e.open)&&
     await locator('#open-dialog').evaluate(e=>e===document.activeElement),'DIALOG_FOCUS_RESTORE');break;
   case 74:
    await page.setViewportSize({width:360,height:800});await product();await click('#gallery-next');
    check(await locator('#primary').evaluate(async e=>{await e.decode();const r=e.getBoundingClientRect();
     return r.width>0&&r.right<=innerWidth&&e.src.endsWith('-alt.svg');}),'GALLERY_VIEWPORT');break;
   case 78:case 79:case 80:case 81:case 82:{
    await product();const rules={78:['button-name'],79:['label'],80:['image-alt'],
     81:['heading-order','page-has-heading-one'],82:['color-contrast']}[n];
    const audit=await new AxeBuilder({page}).withRules(rules).analyze();
    check(audit.violations.length===0&&audit.incomplete.length===0&&
     rules.every(r=>audit.passes.some(p=>p.id===r)),'AXE_RULE');break;
   }
   case 83:{
    await product();let seen=false;
    for(let i=0;i<15;i++){await page.keyboard.press('Tab');
     if(await locator('#gallery-next').evaluate(e=>e===document.activeElement)){
      seen=await locator('#gallery-next').evaluate(e=>{const s=getComputedStyle(e);return e.matches(':focus-visible')&&s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>=2;});break;
     }}
    check(seen,'VISIBLE_KEYBOARD_FOCUS');break;
   }
   case 84:{
    await product();const seen=new Set();
    for(let i=0;i<14;i++){await page.keyboard.press('Tab');seen.add(await page.evaluate(()=>document.activeElement?.id||document.activeElement?.tagName));}
    check(seen.has('gallery-next')&&seen.has('open-dialog')&&seen.has('after-dialog')&&seen.size>=5,'KEYBOARD_TRAVERSAL');break;
   }
   case 86:
    await product();check(await locator('html').getAttribute('lang')==='el','DOCUMENT_LANGUAGE');break;
   case 88:{
    await go('/');const links=await locator('a[href]').evaluateAll(nodes=>[...new Set(nodes.map(a=>a.href))]);
    check(links.length>=2&&links.length<=5,'LINK_SAMPLE');
    const statuses=await page.evaluate(async urls=>Promise.all(urls.map(async u=>(await fetch(u)).status)),links);
    check(statuses.every(s=>s===200),'BROKEN_LINK');break;
   }
   case 90:
    await go('/');check(await page.evaluate(async()=>{const r=await fetch('/api/status');return r.status===200&&(await r.json()).ok===true;}),'HTTP_STATUS');break;
   case 91:
    await product();await click('#gallery-next');check(errors.length===0,'UNCAUGHT_ERROR');break;
   case 92:{
    await product();const ok=await page.evaluate(async()=>{try{return (await fetch('/api/probe')).ok;}catch{return false;}});
    check(ok&&failed.length===0,'NETWORK_FAILURE');break;
   }
   case 95:
    await product();check(await page.title()==='Πουκάμισο'&&
     await locator('meta[name="description"]').getAttribute('content')==='Synthetic catalogue'&&
     await locator('link[rel="canonical"]').getAttribute('href')===fixture.origin+'/product/t42','METADATA');break;
   default:fail('STOREFRONT_CASE_INVALID');
  }
  const stats=guarded.stats();check(stats.violations===0&&stats.requests>0,'STOREFRONT_GUARD');
  proof={caseId:id(n),viewport,requests:stats.requests,scope:'owned-synthetic-catalogue'};
 }finally{
  try{if(guarded)await guarded.close();}finally{await fixture.close();}
 }
 return {...proof,cleanupVerified:true,sha256:sha(proof)};
}

function parse(input){
 if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).some(k=>!['ids','engines','viewport'].includes(k)))fail('STOREFRONT_PLAN_INVALID');
 const ids=input.ids??localStorefrontCaseIds(),selected=input.engines??engines;
 if(!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length||ids.some(x=>!localStorefrontCaseIds().includes(x))||
  !Array.isArray(selected)||!selected.length||new Set(selected).size!==selected.length||selected.some(x=>!engines.includes(x)))fail('STOREFRONT_PLAN_INVALID');
 return {ids:[...ids],engines:[...selected],viewport:fixtureViewports([input.viewport??DEFAULT_VIEWPORT])[0]};
}
export async function runLocalStorefrontCoverage(input={}){
 const plan=parse(input),rows=plan.ids.map(caseId=>({id:caseId,projects:[]}));
 for(const engine of plan.engines){
  let browser;try{browser=await browsers[engine].launch({headless:true});}
  catch{for(const r of rows)r.projects.push({engine,status:'blocked',reason:'BROWSER_UNAVAILABLE'});continue;}
  try{for(const row of rows){
   try{row.projects.push({engine,status:'observed',evidence:await observe(browser,Number(row.id.slice(-3)),plan.viewport)});}
   catch(error){row.projects.push({engine,status:'failed',reason:/^[A-Z_]+$/.test(error.message)?error.message:'STOREFRONT_OBSERVATION_FAILED'});}
  }}finally{await browser.close();}
 }
 return {version:1,scope:'owned-synthetic-catalogue-only',viewport:plan.viewport,
  complete:plan.engines.length===engines.length&&rows.every(r=>r.projects.length===engines.length&&r.projects.every(p=>p.status==='observed')),
  independentlyCertified:false,releaseAuthorized:false,rows};
}
// Explicit fault probes are for regression tests only and never produce success receipts.
export async function probeStorefrontFault(caseId){
 const n=Number(String(caseId).slice(-3));
 if(!localStorefrontCaseIds().includes(caseId))fail('STOREFRONT_PLAN_INVALID');
 const browser=await chromium.launch({headless:true});
 try{await observe(browser,n,DEFAULT_VIEWPORT,caseId);return 'NO_FAULT_DETECTED';}
 catch(error){return /^[A-Z_]+$/.test(error.message)?error.message:'STOREFRONT_OBSERVATION_FAILED';}
 finally{await browser.close();}
}
