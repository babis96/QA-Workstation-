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
  margin: { top: '14mm', bottom: '14mm', left: '12mm', right: '12mm' } });
await browser.close();
console.log('PDF: docs/report.pdf');
