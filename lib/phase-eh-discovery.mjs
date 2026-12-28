import {chromium,firefox,webkit} from 'playwright';
import {withReservedRunner} from './qbe-reserved-runner.mjs';
import {assertFixtureTarget} from './qbe-execution-gateway.mjs';
import {detectPlatform,discoveryGraph,planTests} from './competitive-discovery.mjs';
import {observeCapabilities,bindAdapterCases} from './competitive-adapters.mjs';
import {inspectSelector,inspectLocator,checkHealingProposal,promoteHealingProposal} from './competitive-selectors.mjs';
import {canonicalDiscoveryUrl,readDiscoveryFacts,discoveryInventory} from './fixture-discovery-facts.mjs';
import {resolveMonetaryContext} from '../dashboard/monetary-value.mjs';
import localPolicy from './qbe-local-policy.cjs';
import {createHash} from 'node:crypto';
export const engines={chromium,firefox,webkit};
export function normalizeLink(raw,base){
 try{assertFixtureTarget(base);const value=canonicalDiscoveryUrl(raw,base);return value&&assertFixtureTarget(value)?value:null;}
 catch{return null;}
}
export function discoverPlan(start,pages,signals,oracles={}){
 const graph=discoveryGraph(start,pages,200);
 const platform=detectPlatform(signals);
 return {platform,graph,inventory:discoveryInventory(pages),cases:planTests(graph,oracles),executionAuthorized:false};
}
export function assessPageContext({locale,cookieBanner,currency,precision}){
 let language=null;try{if(locale)language=Intl.getCanonicalLocales(locale)[0];}catch{}
 const monetary=resolveMonetaryContext({currency,precision});
 return {language,cookieConsent:cookieBanner?'operator-review':'not-observed',automaticConsent:false,monetary};
}
export function recoveryPlan(pages,failed,limit=10){
 if(!Array.isArray(pages)||!Array.isArray(failed)||!Number.isSafeInteger(limit)||limit<1||limit>30)throw Error('INVALID_RECOVERY');
 const done=new Set(pages.map(p=>p.url));
 return [...new Set(failed.map(f=>f.url).filter(u=>typeof u==='string'&&!done.has(u)))].slice(0,limit);
}
// A fallback can be used for a read only when the visible semantic fingerprint matches.
export async function resolveReadSelector(page,{primary,alternatives=[],fingerprint,approvedHealing}){
 if(typeof primary!=='string'||!primary.trim()||primary.length>300||!Array.isArray(alternatives)||alternatives.length>5||
  alternatives.some(s=>typeof s!=='string'||!s.trim()||s.length>300))throw Error('INVALID_SELECTOR_OPTIONS');
 const count=async selector=>{try{return await page.locator(selector).count();}catch{return -1;}};
 const blocked={selector:null,status:'blocked',executionAuthorized:false};
 // A reviewed revision can be used for a read only after checking the current
 // document again. No action or assertion is replayed by this resolver.
 if(approvedHealing!==undefined){
  try{
   const {proposal,validation,approval,trust}=approvedHealing,body=checkHealingProposal(proposal);
   const actual=createHash('sha256').update(page.url()).digest('hex');
   if(!fingerprint||primary!==body.fingerprint.selector||
    ['tag','type','contextSelector','actionKey'].some(k=>fingerprint[k]!==body.fingerprint[k])||
    typeof fingerprint.name!=='string'||fingerprint.name.trim().replace(/\s+/g,' ')!==body.fingerprint.name)return blocked;
   const revision=promoteHealingProposal(proposal,validation,approval,{...trust,targetDigest:actual});
   const inspection=await inspectSelector(page,{...body.fingerprint,selector:revision.selector});
   return inspection.status==='unchanged'?{selector:revision.selector,status:'approved-read',executionAuthorized:false}:blocked;
  }catch{return blocked;}
 }
 if(!fingerprint){
  const probe=await inspectLocator(page,primary);
  return probe.actionable?{selector:primary,status:'primary',executionAuthorized:false}:blocked;
 }
 const primaryCount=await count(primary);
 if(primaryCount<0||primaryCount>1)return blocked;
 const first=await inspectSelector(page,{...fingerprint,selector:primary});
 if(first.status==='unchanged')return {selector:primary,status:'primary',executionAuthorized:false};
 // A stale primary that now points to a different element requires review.
 if(primaryCount!==0)return blocked;
 let chosen=null;
 for(const selector of [...new Set(alternatives)].filter(s=>s!==primary)){
  const n=await count(selector);if(n<0||n>1)return blocked;if(!n)continue;
  const result=await inspectSelector(page,{...fingerprint,selector});
  if(result.status!=='unchanged')return blocked;
  chosen??=selector;
 }
 return chosen?{selector:chosen,status:'fallback',executionAuthorized:false}:blocked;
}
async function cookieControl(page,target,{selector,decision}){
 const root=assertFixtureTarget(target),current=assertFixtureTarget(page.url());
 if(root.origin!==current.origin||!['accept','reject'].includes(decision)||
  typeof selector!=='string'||!selector.trim()||selector.length>300)throw Error('COOKIE_DECISION_NOT_APPROVED');
 const button=page.locator(selector);
 if(await button.count()!==1||!await button.isVisible()||!await button.isEnabled()||
  await button.evaluate(e=>e.localName)!=='button')throw Error('COOKIE_CONTROL_INVALID');
 const label=await button.evaluate(e=>[e.getAttribute('aria-label'),e.textContent].filter(Boolean).join(' ').trim());
 const accepts=/\b(accept|allow|agree)\b|αποδοχ|αποδέχ/i.test(label);
 const rejects=/\b(reject|decline|deny|refuse)\b|απόρριψ|απορρίψ/i.test(label);
 if((decision==='accept'&&(!accepts||rejects))||(decision==='reject'&&(!rejects||accepts)))throw Error('COOKIE_DECISION_MISMATCH');
 return button;
}
export async function inspectCookieDecision(page,target,choice){
 await cookieControl(page,target,choice);return {valid:true,executionAuthorized:false};
}
export async function applyCookieDecision(page,target,{selector,decision,approved}){
 if(approved!==true)throw Error('COOKIE_DECISION_NOT_APPROVED');
 const button=await cookieControl(page,target,{selector,decision});
 await button.click();
 try{await button.waitFor({state:'hidden',timeout:3000});}catch{throw Error('COOKIE_DECISION_UNCERTAIN');}
 return {decision,recorded:true};
}
// Read-only discovery. Each request is admitted by the existing reservation gateway.
export async function discoverFixture(target,{limit=10,oracles={},engine='chromium',executablePath,
 authorizeRequest=null,policyDigest,journal=null,adapterRegistry=null}={}){
 const root=assertFixtureTarget(target).href;
 if(!Number.isSafeInteger(limit)||limit<1||limit>30||!Object.hasOwn(engines,engine))throw Error('INVALID_DISCOVERY_LIMIT');
 let requestDigest=null,adapterSnapshot=null;
 const snapshotAdapters=()=>Object.fromEntries(['generic','Shopify','WooCommerce','Magento','PrestaShop']
  .map(platform=>[platform,adapterRegistry.resolve(journal.scope.tenantId,platform)]));
 if(adapterRegistry){
  if(!journal?.scope?.tenantId)throw Error('ADAPTER_DISCOVERY_SCOPE_REQUIRED');
  adapterSnapshot=snapshotAdapters();
 }
 if(journal){
  if(!/^[a-f0-9]{64}$/.test(policyDigest||'')||!/^[a-f0-9]{64}$/.test(journal.bindingDigest||'')||!journal.store||!journal.scope)throw Error('DISCOVERY_JOURNAL_INVALID');
  localPolicy.bindFixturePolicy(journal.scope,journal.store);
  localPolicy.readPolicySnapshot(policyDigest);
  const binding=[1,root,limit,oracles,engine,policyDigest,journal.bindingDigest];
  if(adapterSnapshot)binding.push(adapterSnapshot);
  requestDigest=createHash('sha256').update(JSON.stringify(binding)).digest('hex');
 }
 return withReservedRunner(root,async runner=>{
  const browser=await engines[engine].launch(executablePath?{executablePath}:{});
  try{
   const context=await browser.newContext({serviceWorkers:'block'});
   await runner.guard(context,{authorizeRequest});
   const page=await context.newPage(),queue=[root],seen=new Set(),pages=[],signals=[],errors=[];
   const append=record=>{
    const row=record.page;
    for(const link of row.links)if(!seen.has(link)&&!queue.includes(link))queue.push(link);
    pages.push(row);signals.push(...record.signals.slice(0,Math.max(0,200-signals.length)));
   };
   while(queue.length&&seen.size<limit){
    const url=queue.shift();if(seen.has(url))continue;seen.add(url);
    const lease=journal?journal.store.claimDiscoveryPage(journal.scope,requestDigest,url,{resume:journal.resume===true}):null;
    if(lease?.state==='complete'){append(lease.record);continue;}
    try{
     let response;
     try{response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:10000});}
     catch(e){if(e.name!=='TimeoutError'||journal)throw e;response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:10000});}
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
      const currencies=[...new Set([...document.querySelectorAll('meta[itemprop=priceCurrency],[data-currency]')].slice(0,20)
       .map(e=>e.getAttribute('content')||e.getAttribute('data-currency')).filter(v=>/^[A-Z]{3}$/.test(v||'')))];
      const precisions=[...new Set([...document.querySelectorAll('[data-currency-precision]')].slice(0,20)
       .map(e=>e.getAttribute('data-currency-precision')).filter(v=>/^[0-6]$/.test(v||'')))];
      return {capabilities:caps,links:[...document.querySelectorAll('a[href]')].slice(0,200).map(a=>a.href),
       signals:[...document.querySelectorAll('script[src],meta[name=generator],[class]')].slice(0,100)
        .map(e=>String(e.getAttribute('src')||e.getAttribute('content')||e.className).slice(0,2048)).concat(structural),
       locale:document.documentElement.lang||null,cookieBanner:!!document.querySelector('[data-cookie-banner],#cookie-banner,[aria-label*=cookie i]'),
       currency:currencies.length===1?currencies[0]:null,precision:precisions.length===1?Number(precisions[0]):null};
     });
     const facts=await readDiscoveryFacts(page,root);
     let selectedAdapter=null;
     if(adapterSnapshot){
      const detected=detectPlatform(dom.signals).platform,platform=Object.hasOwn(adapterSnapshot,detected)?detected:'generic';
      const selected=adapterSnapshot[platform];
      const observed=await observeCapabilities(page,platform,{tenantId:journal.scope.tenantId,registry:{resolve:()=>selected}});
      dom.capabilities=[...new Set([...dom.capabilities,...observed.capabilities])];
      selectedAdapter={platform,version:selected.version,digest:selected.digest};
     }
     const links=[...new Set([...dom.links,...facts.categories.map(x=>x.url),...facts.products.map(x=>x.url),...facts.pagination]
      .map(x=>normalizeLink(x,root)).filter(Boolean))].slice(0,200);
     const record={page:{url,capabilities:dom.capabilities,links,locale:dom.locale,cookieBanner:dom.cookieBanner,
      context:assessPageContext(dom),facts,...(selectedAdapter?{adapter:selectedAdapter}:{})},signals:dom.signals.slice(0,200)};
     if(lease)journal.store.finishDiscoveryPage(journal.scope,requestDigest,url,lease.token,record);
     append(record);
    }catch(error){
     if(String(error?.message||'').startsWith('DISCOVERY_JOURNAL_'))throw error;
     if(lease)journal.store.failDiscoveryPage(journal.scope,requestDigest,url,lease.token);
     errors.push({url,reason:'NAVIGATION_FAILED'});
    }
   }
   if(adapterSnapshot&&JSON.stringify(snapshotAdapters())!==JSON.stringify(adapterSnapshot))throw Error('ADAPTER_DISCOVERY_VERSION_CHANGED');
   const plan=discoverPlan(root,pages,signals,oracles);
   return {...plan,pages,errors,truncated:queue.length>0,engine};
  }finally{await browser.close();}
 },{minimumRequests:limit,expectedPolicyDigest:policyDigest});
}
export async function inspectCandidates(page,platform,requirements,adapterOptions={}){
 const observation=await observeCapabilities(page,platform,adapterOptions);
 return bindAdapterCases(requirements,observation);
}
export {inspectSelector};
