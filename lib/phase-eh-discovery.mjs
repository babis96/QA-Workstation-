import {chromium,firefox,webkit} from 'playwright';
import {withReservedRunner} from './qbe-reserved-runner.mjs';
import {assertFixtureTarget} from './qbe-execution-gateway.mjs';
import {detectPlatform,discoveryGraph,planTests} from './competitive-discovery.mjs';
import {observeCapabilities,bindAdapterCases} from './competitive-adapters.mjs';
import {inspectSelector} from './competitive-selectors.mjs';
export const engines={chromium,firefox,webkit};
export function normalizeLink(raw,base){
 try{
  const root=assertFixtureTarget(base),u=assertFixtureTarget(new URL(raw,root).href);
  if(u.origin!==root.origin||u.search||u.username||u.password)return null;
  u.hash='';return u.href;
 }catch{return null;}
}
export function discoverPlan(start,pages,signals,oracles={}){
 const graph=discoveryGraph(start,pages,200);
 const platform=detectPlatform(signals);
 return {platform,graph,cases:planTests(graph,oracles),executionAuthorized:false};
}
export function assessPageContext({locale,cookieBanner}){
 let language=null;try{if(locale)language=Intl.getCanonicalLocales(locale)[0];}catch{}
 return {language,cookieConsent:cookieBanner?'operator-review':'not-observed',automaticConsent:false};
}
export function recoveryPlan(pages,failed,limit=10){
 if(!Array.isArray(pages)||!Array.isArray(failed)||!Number.isSafeInteger(limit)||limit<1||limit>30)throw Error('INVALID_RECOVERY');
 const done=new Set(pages.map(p=>p.url));
 return [...new Set(failed.map(f=>f.url).filter(u=>typeof u==='string'&&!done.has(u)))].slice(0,limit);
}
// A fallback can be used for a read only when the visible semantic fingerprint matches.
export async function resolveReadSelector(page,{primary,alternatives=[],fingerprint}){
 if(typeof primary!=='string'||primary.length>300||!Array.isArray(alternatives)||alternatives.length>5||
  alternatives.some(s=>typeof s!=='string'||s.length>300))throw Error('INVALID_SELECTOR_OPTIONS');
 const candidates=[...new Set([primary,...alternatives])];
 if(!fingerprint){
  const count=await page.locator(primary).filter({visible:true}).count().catch(()=>0);
  return {selector:count===1?primary:null,status:count===1?'primary':'blocked',executionAuthorized:false};
 }
 for(const selector of candidates){
  const result=await inspectSelector(page,{...fingerprint,selector});
  if(result.status==='unchanged')return {selector,status:selector===primary?'primary':'fallback',executionAuthorized:false};
 }
 return {selector:null,status:'blocked',executionAuthorized:false};
}
export async function applyCookieDecision(page,target,{selector,decision,approved}){
 const root=assertFixtureTarget(target),current=assertFixtureTarget(page.url());
 if(root.origin!==current.origin||approved!==true||!['accept','reject'].includes(decision)||
  typeof selector!=='string'||selector.length>300)throw Error('COOKIE_DECISION_NOT_APPROVED');
 const button=page.locator(selector);
 if(await button.count()!==1||!await button.isVisible()||await button.evaluate(e=>e.localName)!=='button')throw Error('COOKIE_CONTROL_INVALID');
 await button.click();
 return {decision,recorded:true};
}
// Read-only discovery. Each request is admitted by the existing reservation gateway.
export async function discoverFixture(target,{limit=10,oracles={},engine='chromium',executablePath,authorizeRequest=null,policyDigest}={}){
 const root=assertFixtureTarget(target).href;
 if(!Number.isSafeInteger(limit)||limit<1||limit>30||!Object.hasOwn(engines,engine))throw Error('INVALID_DISCOVERY_LIMIT');
 return withReservedRunner(root,async runner=>{
  const browser=await engines[engine].launch(executablePath?{executablePath}:{});
  try{
   const context=await browser.newContext({serviceWorkers:'block'});
   await runner.guard(context,{authorizeRequest});
   const page=await context.newPage(),queue=[root],seen=new Set(),pages=[],signals=[],errors=[];
   while(queue.length&&seen.size<limit){
    const url=queue.shift();if(seen.has(url))continue;seen.add(url);
    try{
     let response;
     try{response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:10000});}
     catch(e){if(e.name!=='TimeoutError')throw e;response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:10000});}
     if(!response?.ok()||page.url()!==url)throw Error('NAVIGATION_FAILED');
     const dom=await page.evaluate(()=>{
      const caps=[];
      const selectors={search:'input[type=search],input[name=q],input[name=s]',filters:'select[name*=filter],[data-filter]',product:'[itemtype*=Product],.product-card,.product-item,.product-miniature',cart:'[data-cart],a[href*=cart],cart-items',checkout:'[data-checkout],a[href*=checkout],button[name=checkout]',account:'[data-account],a[href*=account]'};
      for(const [k,s] of Object.entries(selectors))if(document.querySelector(s))caps.push(k);
      const structural=[];
      if(document.querySelector('[data-mage-init]'))structural.push('data-mage-init');
      for(const script of [...document.querySelectorAll('script:not([src])')].slice(0,20)){
       const source=(script.textContent||'').slice(0,8192);
       if(/\bShopify\.theme\b/.test(source))structural.push('Shopify.theme');
       if(/\bwc_(?:add_to_cart|cart_fragments)_params\b/.test(source))structural.push('wc_add_to_cart_params');
       if(/\bprestashop\s*(?:[.=]|\[)/i.test(source))structural.push('prestashop');
      }
      return {capabilities:caps,links:[...document.querySelectorAll('a[href]')].slice(0,200).map(a=>a.href),
       signals:[...document.querySelectorAll('script[src],meta[name=generator],[class]')].slice(0,100).map(e=>String(e.getAttribute('src')||e.getAttribute('content')||e.className).slice(0,2048)).concat(structural),
       locale:document.documentElement.lang||null,cookieBanner:!!document.querySelector('[data-cookie-banner],#cookie-banner,[aria-label*=cookie i]')};
     });
     const links=[...new Set(dom.links.map(x=>normalizeLink(x,root)).filter(Boolean))];
     for(const link of links)if(!seen.has(link)&&!queue.includes(link))queue.push(link);
     pages.push({url,capabilities:dom.capabilities,links,locale:dom.locale,cookieBanner:dom.cookieBanner,context:assessPageContext(dom)});
     signals.push(...dom.signals.slice(0,Math.max(0,200-signals.length)));
    }catch{errors.push({url,reason:'NAVIGATION_FAILED'});}
   }
   const plan=discoverPlan(root,pages,signals,oracles);
   return {...plan,pages,errors,truncated:queue.length>0,engine};
  }finally{await browser.close();}
 },{minimumRequests:limit,expectedPolicyDigest:policyDigest});
}
export async function inspectCandidates(page,platform,requirements){
 const observation=await observeCapabilities(page,platform);
 return bindAdapterCases(requirements,observation);
}
export {inspectSelector};
