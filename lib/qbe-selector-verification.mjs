import {chromium} from 'playwright';
import {withReservedRunner} from './qbe-reserved-runner.mjs';
export async function verifyFixtureSelectors(target,candidates){
 if(!candidates||typeof candidates!=='object'||Object.keys(candidates).length>5)throw Error('invalid_candidates');
 for(const [field,c] of Object.entries(candidates))if(!['search','product','add','cart','checkout'].includes(field)||typeof c.selector!=='string'||c.selector.length>512)throw Error('invalid_candidate');
 return withReservedRunner(target,async({guard})=>{
 const browser=await chromium.launch();
 try{
 const context=await browser.newContext({serviceWorkers:'block'});await guard(context);
 const page=await context.newPage();const response=await page.goto(target,{waitUntil:'domcontentloaded'});
 if(!response?.ok())throw Error('fixture_navigation_failed');
 const results={};
 for(const [field,c] of Object.entries(candidates)){
 const count=await page.locator(c.selector).filter({visible:true}).count().catch(()=>0);
 results[field]={selector:c.selector,visibleCount:count,status:count===1?'unique_visible':count>1?'ambiguous':'missing',source:'chromium_fixture_dom',functionalVerified:false};
 }
 return results;
 }finally{await browser.close();}
 });
}
