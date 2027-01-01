import {exportPrivateFixturePackage} from '../lib/private-fixture-export.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn, execFileSync } from 'node:child_process';
import { chromium } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import os from 'node:os';
import {prepareDashboardFixture} from '../tests/helpers/prepare-dashboard-fixture.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
// Keep customer configuration and generated reports untouched.
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-fixture-'));
fs.symlinkSync(path.join(root,'node_modules'),path.join(dir,'node_modules'),'dir');
let reportEnv={};
// Author-approved fixture contract. Expected amounts are literal cents independent of quote().
const fields = ['subtotal','discount','net','vat','shipping','total'];
const vectors = [
  // id, unit price, quantity, coupon, subtotal, discount, net, VAT, shipping, payable
  ['plain-4999',4999,1,'',4999,0,4999,1200,400,6599],
  ['plain-5000',2500,2,'',5000,0,5000,1200,0,6200],
  ['plain-5001',1667,3,'',5001,0,5001,1200,0,6201],
  ['coupon-4999',5099,1,'SAVE1',5099,100,4999,1200,400,6599],
  ['coupon-5000',2550,2,'SAVE1',5100,100,5000,1200,0,6200],
  ['coupon-5001',5101,1,'SAVE1',5101,100,5001,1200,0,6201],
  ['round-down',418,1,'INVALID',418,0,418,100,400,918],
  ['round-up',419,1,'',419,0,419,101,400,920],
];
const rule = 'EUR · SAVE1: έκπτωση 1,00 €. Δωρεάν αποστολή από 50,00 € μετά την έκπτωση, αλλιώς 4,00 €. ΦΠΑ 24% στην καθαρή αξία προϊόντων, στρογγυλοποίηση στο λεπτό.';
let inject = false;
function quote(sku, qty, coupon, channel) {
  const product = vectors.find(v => v[0] === sku);
  const subtotal = product[1] * qty;
  let discount = coupon === 'SAVE1' ? 100 : 0;
  if (inject && sku === 'coupon-5001') discount -= 1;
  const net = subtotal - discount;
  let vat = Math.floor((net * 24 + 50) / 100);
  let shipping = net >= 5000 ? 0 : 400;
  if (inject && sku === 'coupon-4999' && channel === 'ui') vat++;
  if (inject && sku === 'coupon-5000' && channel === 'api') shipping = 400;
  return { currency:'EUR', subtotal, discount, net, vat, shipping, total:net+vat+shipping };
}
const server = createServer((req,res) => {
  const url = new URL(req.url,'http://localhost'), sku = url.searchParams.get('sku');
  if (!vectors.some(v => v[0] === sku)) { res.writeHead(404); return res.end(); }
  if (url.pathname !== '/cart') {
    res.setHeader('content-type','application/json');
    return res.end(JSON.stringify(quote(sku, Number(url.searchParams.get('quantity')), url.searchParams.get('coupon'), url.pathname === '/quote' ? 'api' : 'ui')));
  }
  res.setHeader('content-type','text/html; charset=utf-8');
  res.end(`<!doctype html><title>Pricing fixture</title><input id="quantity" type="number"><input id="coupon"><button id="apply">Apply</button><div id="ready" hidden></div>
  <script>
    document.querySelector('#apply').onclick = async () => {
      const q = new URLSearchParams(location.search);
      for (const k of ['quantity','coupon']) q.set(k,document.getElementById(k).value);
      const data = await (await fetch('/display?' + q)).json();
      const box = document.querySelector('#ready');
      for (const field of ${JSON.stringify(fields)}) {
        const span = document.createElement('span'); span.id = field;
        span.textContent = (data[field]/100).toFixed(2).replace('.',',') + ' €';
        box.append(span);
      }
      box.hidden = false;
    };
  </script>`);
});
async function run(args) {
  const env = { ...process.env,...reportEnv };
  delete env.SITE_URL;
  const proc = spawn(process.execPath, args, { cwd: dir, env, stdio: 'inherit' });
  return new Promise((resolve, reject) => { proc.on('error', reject); proc.on('exit', resolve); });
}
try {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  fs.mkdirSync(path.join(dir, 'tests'));
  fs.mkdirSync(path.join(dir, 'lib'));
  for (const file of ['tests/pricing.spec.ts','tests/browser-evidence.ts','lib/browser-evidence.cjs','tests/helpers.ts','playwright.config.ts','dashboard.template.html']) {
    fs.copyFileSync(path.join(root,file),path.join(dir,file));
  }
  const cases = vectors.map(([id,unit,quantity,coupon,...values])=>({id,sku:id,page:'/cart?sku='+id,api:'/quote',quantity,coupon,expected:Object.fromEntries(fields.map((f,i)=>[f,values[i]]))}));
  const selectors = Object.fromEntries([...fields,'apply','ready','quantity','coupon'].map(k=>[k,'#'+k]));
  const baseURL='http://127.0.0.1:'+server.address().port;
  fs.writeFileSync(path.join(dir,'sites.json'),JSON.stringify({sites:[{name:'Pricing Demo',baseURL,pricing:{rule,selectors,cases}}]}));
  for (const faulty of [false,true]) {
    inject = faulty;
    const code = await run([path.join(root,'node_modules/@playwright/test/cli.js'),'test','--workers=2','--retries=0']);
    const {stats} = JSON.parse(fs.readFileSync(path.join(dir,'results.json')));
    assert.equal(code,faulty ? 1 : 0);
    assert.deepEqual([stats.expected,stats.unexpected,stats.flaky,stats.skipped],faulty ? [20,12,0,0] : [32,0,0,0]);
    reportEnv=prepareDashboardFixture(dir,'Pricing Demo',baseURL);
    assert.equal(await run([path.join(root,'dashboard.mjs')]),0);
    if (!faulty) {
      assert.equal(await run([path.join(root,'scripts/client-report.mjs'),'results.json','Pricing Demo','baseline']),0);
      const clean = execFileSync('pdftotext',['-layout',path.join(dir,'baseline.pending/report.pdf'),'-'],{encoding:'utf8'}).replace(/\s+/g,' ');
      for (const net of ['EUR 49,99','EUR 50,00','EUR 50,01']) assert.ok(clean.includes(net),net);
      assert.ok(!clean.includes('Αποκλίσεις ανά ποσό'));
    }
  }
  assert.equal(await run([path.join(root,'scripts/client-report.mjs'),'results.json','Pricing Demo','delivery']),0);
  const normalize = s => s.replace(/\s+/g,' ').trim();
  const pdf = normalize(execFileSync('pdftotext',['-layout',path.join(dir,'delivery.pending/report.pdf'),'-'],{encoding:'utf8'}));
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    for (const file of ['docs/index.html','delivery.pending/index.html']) {
      await page.goto(pathToFileURL(path.join(dir,file)).href);
      await page.setViewportSize({width:360,height:800});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),file + ': mobile horizontal overflow');
      const internal=file.startsWith('docs/');
      const text=normalize(await page.locator(internal?'#app':'body').innerText());
      const legacyRows=[
        'coupon-4999 · ΦΠΑ 12,00 € 12,01 € 12,00 €',
        'coupon-5000 · Μεταφορικά 0,00 € 0,00 € 4,00 €',
        'coupon-5001 · Κουπόνι 1,00 € 0,99 € 0,99 €',
        'coupon-4999 · Πληρωτέο 65,99 € 66,00 € 65,99 €',
        'coupon-5000 · Πληρωτέο 62,00 € 62,00 € 66,00 €',
        'coupon-5001 · Πληρωτέο 62,01 € 62,02 € 62,02 €',
      ];
      if(internal){for(const row of legacyRows)assert.ok(text.includes(row),file+' '+row);}
      else{
       const rows=[
        ['coupon-4999 · ΦΠΑ','EUR 12,00','EUR 12,01','EUR 12,00'],
        ['coupon-5000 · Μεταφορικά','EUR 0,00','EUR 0,00','EUR 4,00'],
        ['coupon-5001 · Εκπτώσεις','EUR 1,00','EUR 0,99','EUR 0,99'],
        ['coupon-4999 · Σύνολο παραγγελίας','EUR 65,99','EUR 66,00','EUR 65,99'],
        ['coupon-5000 · Σύνολο παραγγελίας','EUR 62,00','EUR 62,00','EUR 66,00'],
        ['coupon-5001 · Σύνολο παραγγελίας','EUR 62,01','EUR 62,02','EUR 62,02'],
       ];
       const raw=normalize(execFileSync('pdftotext',['-raw',path.join(dir,'delivery.pending/report.pdf'),'-'],{encoding:'utf8'})).replace(/-\s+(?=\d)/g,'-');
       for(const [label,expected,ui,api] of rows){
        const matches=page.locator('#financial tr').filter({has:page.locator('td').filter({hasText:new RegExp('^'+label+'$')})});
        assert.equal(await matches.count(),4,label);
        for(const row of await matches.all()){
         const cells=(await row.locator('td').allTextContents()).map(normalize);
         assert.deepEqual(cells.slice(2,5),[expected,ui,api],label);
         assert.equal(cells[5],'ΑΠΟΤΥΧΙΑ',label);
         assert.ok(raw.includes(label+' '+cells[1]+' '+expected+' '+ui+' '+api),label+' PDF '+cells[1]);
        }
       }
      }
    }
  } finally { await browser.close(); }
  if (process.env.QA_PRICING_EXPORT) {
    for(const name of ['baseline','delivery'])exportPrivateFixturePackage(path.join(dir,name+'.pending'),process.env.QA_PRICING_EXPORT,name);
  }
  console.log('TB-010 verified: clean 32/32, injected 20/32, six exact UI/API PDF rows.');
} finally { server.close(); fs.rmSync(dir,{recursive:true,force:true}); }
