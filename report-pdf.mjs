import {verifyPremiumPage} from './dashboard/premium-quality-gate.mjs';
import {createRequire} from 'node:module';
import {preparePrivatePdfRender,publishPrivatePdfRender} from './lib/private-render-stage.mjs';
import {assertClientArtifactText} from './lib/client-artifact-privacy.mjs';

const {chromium}=createRequire(import.meta.url)('@playwright/test');
const premium=process.env.QA_PREMIUM_REPORT==='1';
// Admission happens before a browser is launched or any output is written.
const plan=preparePrivatePdfRender({cwd:process.cwd(),site:process.env.QA_REPORT_SITE,premium});
const browser=await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
const outputs={};
try{
 const context=await browser.newContext({serviceWorkers:'block',offline:true});
 await context.route('**/*',route=>route.abort());
 await context.routeWebSocket('**/*',socket=>socket.close());
 await context.addInitScript(()=>{
  if(typeof URL.parse!=='function')Object.defineProperty(URL,'parse',{
   configurable:true,writable:true,value:(input,base)=>{
    try{return base===undefined?new URL(input):new URL(input,base);}catch{return null;}
   }
  });
 });
 for(const [name,html] of Object.entries(plan.inputs)){
  const page=await context.newPage();
  try{
   // Use the admitted bytes without giving the page access to local files.
   await page.setContent(html,{waitUntil:'load'});
   if(name==='index')await page.locator('#app[data-ready="true"]').waitFor();
   else{
    if(await page.locator('.premium-page').count()!==17)throw Error('INCOMPLETE_PREMIUM_REPORT');
    await verifyPremiumPage(page,name.slice(-2),process.env.QA_SYNTHETIC_DEMO==='1');
   }
   await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode()));});
   assertClientArtifactText(await page.locator('body').innerText());
   outputs[name]=await page.pdf(name==='index'?
    {format:'A4',printBackground:true,margin:{top:'14mm',bottom:'14mm',left:'12mm',right:'12mm'}}:
    {format:'A4',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:false});
  }finally{await page.close();}
 }
}finally{await browser.close();}
publishPrivatePdfRender(plan,outputs);
console.log('Private PDF report generated');
