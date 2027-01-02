import {createHash} from 'node:crypto';
import {assertFixtureTarget} from './qbe-execution-gateway.mjs';
export async function collectFixtureFindings(page,target,{maxLinks=20}={}){
 const origin=assertFixtureTarget(target).origin;
 if(new URL(page.url()).origin!==origin||!Number.isSafeInteger(maxLinks)||maxLinks<0||maxLinks>30)throw Error('QBE_INVALID_FIXTURE_SCOPE');
 const dom=await page.evaluate(()=>({
 links:[...document.querySelectorAll('a[href],img[src]')].slice(0,200).map(e=>({url:e.tagName==='IMG'?e.src:e.href,kind:e.tagName==='IMG'?'image':'link'})),
 overflow:document.documentElement.scrollWidth>window.innerWidth,
 missingAlt:[...document.images].filter(e=>!e.hasAttribute('alt')).length
 }));
 const findings=[];
 if(dom.overflow)findings.push({rule:'horizontal-overflow',target:'viewport'});
 if(dom.missingAlt)findings.push({rule:'missing-alt',target:'document',count:dom.missingAlt});
 const seen=new Set();
 for(const item of dom.links){
 let u;try{u=assertFixtureTarget(item.url);}catch{continue;}
 if(u.origin!==origin)continue;
 // Fragments do not identify HTTP resources. Queries do, and must remain
 // bound to the exact same-origin fixture request. Never expose their values.
 u.hash='';const key=item.kind+':'+u.href;
 if(seen.has(key)||seen.size>=maxLinks)continue;seen.add(key);
 const status=await page.evaluate(async url=>{try{return (await fetch(url,{method:'HEAD',redirect:'error'})).status;}catch{return null;}},u.href);
 if(status===null||[401,403,429].includes(status))break;
 if(status===404||status===410){
 const queryId=u.search?createHash('sha256').update(u.search).digest('hex'):null;
 const target=queryId?u.pathname+' [query-sha256:'+queryId+']':u.pathname;
 findings.push({rule:'broken-'+item.kind,target,status});
 }
 }
 return findings;
}

