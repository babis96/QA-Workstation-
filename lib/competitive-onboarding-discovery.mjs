import fs from 'node:fs';
import {draftOnboarding} from './competitive-onboarding.mjs';
import {withReservedRunner} from './qbe-reserved-runner.mjs';
export async function discoverOnboarding(input,scope,{limit=5,onObserved}={}){
 const {chromium}=await import('playwright');
 const draft=draftOnboarding(input,scope);
 if(!Number.isInteger(limit)||limit<1||limit>20)throw Error('INVALID_LIMIT');
 if(!process.env.QBE_LOCAL_POLICY)throw Error('QBE_RESERVATION_POLICY_REQUIRED');
 const policy=JSON.parse(fs.readFileSync(process.env.QBE_LOCAL_POLICY,'utf8'));
 if(policy.scope?.tenantId!==scope.tenantId||policy.scope?.orderId!==scope.orderId)throw Error('FOREIGN_RESERVATION_SCOPE');
 const root=new URL(draft.url);
 return withReservedRunner(root.href,async runner=>{
 const browser=await chromium.launch();
 try{
 const context=await browser.newContext({serviceWorkers:'block'});await runner.guard(context);
 const page=await context.newPage(),queue=[root.href],seen=new Set(),pages=[],signals=[];
 while(queue.length&&seen.size<limit){
 const url=queue.shift();if(seen.has(url))continue;seen.add(url);
 const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:10000});
 if(!response?.ok()||page.url()!==url)throw Error('DISCOVERY_NAVIGATION_BLOCKED');
 const observed=await page.evaluate(()=>{
 const capabilities=[];
 for(const [id,selector] of Object.entries({search:'input[type=search]',filters:'[data-filter]',product:'[itemtype*="Product"]',cart:'[data-cart]',checkout:'[data-checkout]',account:'[data-account]'}))if(document.querySelector(selector))capabilities.push(id);
 return {capabilities,links:Array.from(document.querySelectorAll('a[href]')).slice(0,200).map(a=>a.href),signals:Array.from(document.querySelectorAll('script[src],meta[name=generator],[class]')).slice(0,100).map(e=>(e.getAttribute('src')||e.getAttribute('content')||e.className||'').toString().slice(0,2048))};
 });
 const links=[];for(const raw of observed.links){try{const u=new URL(raw);if(u.origin!==root.origin||u.username||u.password||u.search)continue;u.hash='';links.push(u.href);if(!seen.has(u.href)&&!queue.includes(u.href))queue.push(u.href);}catch{}}
 pages.push({url,capabilities:observed.capabilities,links});signals.push(...observed.signals.slice(0,Math.max(0,200-signals.length)));
 }
 const validated=draftOnboarding(input,scope,{pages,signals});
 if(onObserved)await onObserved({pages,signals});
 return {...validated,discoveryLimit:limit,discoveryTruncated:queue.length>0};
 }finally{await browser.close();}
 },{minimumRequests:limit});
}
