// Bounded read-only selector discovery for the private fixture onboarding CLI.
import {chromium} from 'playwright';
import {withReservedRunner} from './qbe-reserved-runner.mjs';
import {assertFixtureTarget} from './qbe-execution-gateway.mjs';
import localPolicy from './qbe-local-policy.cjs';
import {classifyControl} from './product-discovery-intelligence.mjs';
import {detectPlatform} from './competitive-discovery.mjs';
import {observeCapabilities} from './competitive-adapters.mjs';

const roles=['search','product','add','cart','checkout'];
async function snapshot(page){
 return page.evaluate(()=>{
  const visible=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);
   return r.width>0&&r.height>0&&s.visibility==='visible'&&s.display!=='none'&&!e.closest('[hidden],[inert]');};
  const selector=e=>{
   const options=[];
   if(e.id)options.push('#'+CSS.escape(e.id));
   const name=e.getAttribute('name');if(name&&/^[a-zA-Z0-9_-]{1,80}$/.test(name))options.push(e.localName+'[name="'+name+'"]');
   const href=e.getAttribute('href');
   if(href&&/^\/[a-zA-Z0-9/_-]{1,200}$/.test(href))options.push('a[href="'+href+'"]');
   if(e.matches('input[type=search]'))options.push('input[type=search]');
   return options.find(s=>{try{return document.querySelectorAll(s).length===1;}catch{return false;}})||null;
  };
  const rows=[];
  for(const e of [...document.querySelectorAll('a[href],button,input[type=search],input[name=q],input[name=s],input[type=submit]')].slice(0,1000)){
   if(!visible(e)||e.matches(':disabled')||e.closest('[aria-disabled=true]'))continue;
   const s=selector(e);if(!s)continue;
   let href=null;try{if(e.localName==='a')href=new URL(e.href).href;}catch{}
   const name=(e.getAttribute('aria-label')||e.textContent||(['submit','button'].includes(e.type)?e.value:'')||'').trim().replace(/\s+/g,' ').slice(0,256);
   rows.push({selector:s,tag:e.localName,type:e.getAttribute('type'),fieldName:e.getAttribute('name'),name,href});
  }
  const signals=[...document.querySelectorAll('meta[name=generator],script[src],[class]')].slice(0,100)
   .map(e=>String(e.getAttribute('content')||e.getAttribute('src')||e.className).slice(0,2048));
  return {rows,signals,locale:document.documentElement.lang||null};
 });
}
export async function discoverOnboardingCandidates(target,{executablePath}={}){
 const root=assertFixtureTarget(target);
 if(root.pathname!=='/'||root.search||root.hash)throw Error('ONBOARDING_TARGET_INVALID');
 const policy=localPolicy.readPolicySnapshot();
 if(policy.policy.targetOrigin!==root.origin)throw Error('QBE_TARGET_BINDING_REQUIRED');
 return withReservedRunner(root.href,async runner=>{
  const browser=await chromium.launch(executablePath?{executablePath}:{});
  try{
   const context=await browser.newContext({serviceWorkers:'block'}),allowed=new Set([root.href]);
   await runner.guard(context,{authorizeRequest:req=>req.isNavigationRequest()&&req.method()==='GET'&&allowed.has(req.url()),
    pageLimit:2});
   const page=await context.newPage(),found=Object.fromEntries(roles.map(r=>[r,new Map()]));
   let platform='generic',locale=null;const capabilities=new Set();
   const inspect=async()=>{
    const dom=await snapshot(page);locale??=dom.locale;
    const detected=detectPlatform(dom.signals).platform;
    if(detected!=='generic')platform=detected;
    const adapter=await observeCapabilities(page,platform);
    for(const capability of adapter.capabilities)capabilities.add(capability);
    for(const r of dom.rows){
     let role=null,url=null;
     if(r.tag==='input'&&(r.type==='search'||['q','s'].includes(r.fieldName)))role='search';
     if(r.href)try{
      const u=new URL(r.href);
      if(u.origin===root.origin&&!u.search&&!u.hash&&!u.username&&!u.password){
       url=u.href;
       if(/^\/(?:product|products|item)\/[a-zA-Z0-9_-]+\/?$/.test(u.pathname))role='product';
       else if(/^\/(?:cart|basket)\/?$/.test(u.pathname))role='cart';
       else if(/^\/checkout\/?$/.test(u.pathname))role='checkout';
      }
     }catch{}
     if(['button','input'].includes(r.tag)&&classifyControl({role:'button',name:r.name}).role==='addToCart')role='add';
     if(role)found[role].set(role==='product'?url:r.selector,{selector:r.selector,url,page:page.url()});
    }
    return adapter;
   };
   const response=await page.goto(root.href,{waitUntil:'domcontentloaded'});
   if(!response?.ok()||page.url()!==root.href)throw Error('ONBOARDING_NAVIGATION_FAILED');
   await inspect();
   const products=[...found.product.values()];
   if(products.length===1&&products[0].url!==root.href){
    allowed.add(products[0].url);
    const next=await page.goto(products[0].url,{waitUntil:'domcontentloaded'});
    if(!next?.ok()||page.url()!==products[0].url)throw Error('ONBOARDING_NAVIGATION_FAILED');
    await inspect();
   }
   const selectors={},missing=[];
   for(const role of roles){
    const candidates=[...found[role].values()];
    if(candidates.length!==1){missing.push(role);continue;}
    const c=candidates[0];
    selectors[role]={selector:c.selector,source:'observed-dom',verification:'candidate_requires_review'};
   }
   return {kind:'qbe-selector-discovery-v1',platform,locale,capabilities:[...capabilities].sort(),selectors,missing,executionAuthorized:false};
  }finally{await browser.close();}
 },{requireTargetBinding:true,expectedPolicyDigest:policy.digest});
}
