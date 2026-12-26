import {verifyPremiumPage} from './dashboard/premium-quality-gate.mjs';
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import {pathToFileURL} from 'node:url';
import {requireClientRenderInput} from './lib/private-render-stage.mjs';
import {assertClientArtifactText,assertClientPdfPrivacy} from './lib/client-artifact-privacy.mjs';

const { chromium } = createRequire(import.meta.url)('@playwright/test');

// Φτιάχνει docs/report.pdf από το dashboard, ώστε να το στέλνεις ως αναφορά στον πελάτη.
const client=process.env.QA_REPORT_SITE;
if(client)requireClientRenderInput({cwd:process.cwd(),site:client});
function savePdf(file,bytes){
 if(client)assertClientPdfPrivacy(bytes);
 fs.writeFileSync(file,bytes,client?{mode:0o600}:undefined);
}
if (!fs.existsSync('docs/index.html')) { console.log('δεν υπάρχει docs/index.html'); process.exit(1); }
const browser = await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
try {
const context=await browser.newContext({serviceWorkers:'block',offline:true});
// Playwright's WebSocket routing uses URL.parse in the page. Older Chromium
// builds need the standard null-on-error form before the routing shim runs.
await context.addInitScript(()=>{
  if(typeof URL.parse!=='function')Object.defineProperty(URL,'parse',{
    configurable:true,writable:true,value:(input,base)=>{
      try{return base===undefined?new URL(input):new URL(input,base);}catch{return null;}
    }
  });
});
const documentUrl=pathToFileURL(path.resolve('docs/index.html')).href;
await context.route('**/*',route=>route.request().url()===documentUrl?route.continue():route.abort());
await context.routeWebSocket('**/*',socket=>socket.close());
const page=await context.newPage();
await page.goto(documentUrl);
await page.locator('#app[data-ready="true"]').waitFor();
await page.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all([...document.images].map(img => img.decode()));
});
if(client)assertClientArtifactText(await page.locator('body').innerText());
const reportPdf=await page.pdf({ format: 'A4', printBackground: true,
  margin: { top: '14mm', bottom: '14mm', left: '12mm', right: '12mm' } });
savePdf('docs/report.pdf',reportPdf);
} finally { await browser.close(); }
console.log('PDF: docs/report.pdf');

if (process.env.QA_PREMIUM_REPORT === '1') {
  const premiumBrowser = await chromium.launch();
  try {
    for (const lang of ['el','en']) {
      const p = await premiumBrowser.newPage({offline:true,serviceWorkers:'block'});
      try {
        await p.routeWebSocket('**/*',socket=>socket.close());
        await p.route('**/*', route => route.request().url()===pathToFileURL(path.resolve('docs/premium-'+lang+'.html')).href ? route.continue() : route.abort());
        await p.goto(pathToFileURL(path.resolve('docs/premium-'+lang+'.html')).href);
        if (await p.locator('.premium-page').count() !== 17) throw Error('Incomplete premium report');
        await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode()));});
        await verifyPremiumPage(p,lang,process.env.QA_SYNTHETIC_DEMO==='1');
        if(client)assertClientArtifactText(await p.locator('body').innerText());
        const bytes=await p.pdf({format:'A4',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:false});
        savePdf('docs/premium-'+lang+'.pdf',bytes);
      } finally { await p.close(); }
    }
  } finally { await premiumBrowser.close(); }
}

