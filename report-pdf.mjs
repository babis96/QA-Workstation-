import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import {pathToFileURL} from 'node:url';

const { chromium } = createRequire(import.meta.url)('@playwright/test');

// Φτιάχνει docs/report.pdf από το dashboard, ώστε να το στέλνεις ως αναφορά στον πελάτη.
if (!fs.existsSync('docs/index.html')) { console.log('δεν υπάρχει docs/index.html'); process.exit(1); }
const browser = await chromium.launch();
try {
const context=await browser.newContext({serviceWorkers:'block',offline:true});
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
await page.pdf({ path: 'docs/report.pdf', format: 'A4', printBackground: true,
  displayHeaderFooter: true,
  headerTemplate: '<span></span>',
  footerTemplate: '<div style="font:9px Arial;color:#49646c;width:100%;margin:0 12mm;display:flex;justify-content:space-between;border-top:1px solid #becdce;padding-top:4px"><span>QA Workstation</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
  margin: { top: '12mm', bottom: '17mm', left: '12mm', right: '12mm' } });
} finally { await browser.close(); }
console.log('PDF: docs/report.pdf');
