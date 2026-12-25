import { verifyPremiumPage } from './dashboard/premium-quality-gate.mjs';
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';

const { chromium } = createRequire(import.meta.url)('@playwright/test');

// Φτιάχνει docs/report.pdf από το dashboard, ώστε να το στέλνεις ως αναφορά στον πελάτη.
if (!fs.existsSync('docs/index.html')) { console.log('δεν υπάρχει docs/index.html'); process.exit(1); }
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('file://' + path.resolve('docs/index.html'));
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
await browser.close();
console.log('PDF: docs/report.pdf');

if (process.env.QA_PREMIUM_REPORT === '1') {
  const premiumBrowser = await chromium.launch();
  try {
    for (const lang of ['el','en']) {
      const p = await premiumBrowser.newPage();
      try {
        await p.route('**/*', route => route.request().url().startsWith('file:') ? route.continue() : route.abort());
        await p.goto('file://' + path.resolve('docs/premium-'+lang+'.html'));
        if (await p.locator('.premium-page').count() !== 17) throw Error('Incomplete premium report');
        await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode()));});
        await verifyPremiumPage(p,lang,process.env.QA_SYNTHETIC_DEMO==='1');
        await p.pdf({path:'docs/premium-'+lang+'.pdf',format:'A4',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="font:9px Arial;color:#4A5565;width:100%;text-align:right;padding-right:15mm"><span class="pageNumber"></span> / <span class="totalPages"></span></div>'});
      } finally { await p.close(); }
    }
  } finally { await premiumBrowser.close(); }
}
