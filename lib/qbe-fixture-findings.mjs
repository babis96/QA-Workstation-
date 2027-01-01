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
 // A query can select a different resource or contain private information.
 // Do not change the requested resource or retain query data in findings.
 if(u.origin!==origin||u.search)continue;
 u.hash='';const key=item.kind+':'+u.href;
 if(seen.has(key)||seen.size>=maxLinks)continue;seen.add(key);
 const status=await page.evaluate(async url=>{try{return (await fetch(url,{method:'HEAD',redirect:'error'})).status;}catch{return null;}},u.href);
 if(status===null||[401,403,429].includes(status))break;
 if(status===404||status===410)findings.push({rule:'broken-'+item.kind,target:u.pathname,status});
 }
 return findings;
}
