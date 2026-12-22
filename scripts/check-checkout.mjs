import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import {createRequire} from 'node:module';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';
const require=createRequire(import.meta.url);
const {openStore}=require('../lib/qbe-store.cjs');
const {inspectPackage}=require('../lib/qbe-delivery.cjs');
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn, execFileSync } from 'node:child_process';
import { chromium } from '@playwright/test';
import { pathToFileURL } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
// Keep customer configuration and generated reports untouched.
const dir = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'qa-fixture-'));
const policyPath=path.join(dir,'policy.json');
const scope={tenantId:'synthetic',orderId:'l02',runId:'checkout'};
const storePath=path.join(dir,'store.sqlite');
const testScopePath=path.join(dir,'scope.json');
fs.writeFileSync(testScopePath,JSON.stringify({fixture:'l02-checkout'}));
fs.writeFileSync(policyPath,JSON.stringify({storePath,scope,testScopePath,request:{requests:10,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:1000,bytes:100000000,active:2}}));
process.env.QBE_LOCAL_POLICY=policyPath;
let inject = false;
const server = createServer((req, res) => {
  let mode = inject ? req.url.slice(1) : 'healthy';
  if (mode === 'fx-currency') mode = /Firefox\//.test(req.headers['user-agent'] || '') ? 'wrong-currency' : 'healthy';
  res.setHeader('content-type', 'text/html; charset=utf-8');
  if (mode === 'blocked') return res.end('<title>Access denied</title><p>Verify you are human</p>');
  res.end(`<!doctype html><title>Fixture</title><main>
    <input id="search"><button id="product" hidden>T42</button>
    <section id="options" hidden><select id="variant"><option>S</option><option>M</option></select>
    <input id="quantity" type="number" value="1"><button id="add">Add</button></section>
    <button id="cart" hidden>Cart</button><section id="line" hidden>
    <b id="sku"></b><b id="cartVariant"></b><b id="cartQuantity"></b><b id="subtotal"></b><b id="currency"></b>
    <button id="checkout">Checkout</button></section><form id="form" hidden>Address</form></main>
    <script>
    const el = id => document.getElementById(id);
    const fault = ${JSON.stringify(mode)};
    el('search').onkeydown = event => {
      if (event.key === 'Enter' && event.target.value === 'T42') el('product').hidden = false;
    };
    el('product').onclick = () => el('options').hidden = false;
    el('add').onclick = () => setTimeout(() => {
      const qty = Number(el('quantity').value);
      el('cart').hidden = false;
      if (fault === 'empty') return;
      el('sku').textContent = 'T42';
      el('cartVariant').textContent = fault === 'variant' ? 'S' : el('variant').value;
      el('cartQuantity').textContent = qty;
      el('subtotal').textContent = ((fault === 'subtotal' ? 1199 : 1200) * qty / 100).toFixed(2);
      el('currency').textContent = fault === 'wrong-currency' ? 'USD' : 'EUR';
    }, 350);
    el('cart').onclick = () => { el('line').hidden = false; el('checkout').hidden = fault === 'entry'; };
    el('checkout').onclick = () => el('form').hidden = false;
    </script>`);
});
async function run(args,extra={}) {
  const env = { ...process.env,...extra };
  delete env.SITE_URL;
  const proc = spawn(process.execPath, args, { cwd: dir, env, stdio: 'inherit' });
  return new Promise((resolve, reject) => { proc.on('error', reject); proc.on('exit', resolve); });
}
try {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  fs.symlinkSync(path.join(root,'node_modules'),path.join(dir,'node_modules'),'dir');
  fs.symlinkSync(path.join(root,'lib'),path.join(dir,'lib'),'dir');
  fs.mkdirSync(path.join(dir, 'tests'));
  for (const file of ['tests/checkout.spec.ts', 'tests/checkout-contract.ts', 'tests/helpers.ts', 'playwright.config.ts', 'dashboard.template.html']) {
    fs.copyFileSync(path.join(root, file), path.join(dir, file));
  }
  const baseURL = 'http://127.0.0.1:' + server.address().port;
  const ids = ['healthy', 'variant', 'subtotal', 'entry', 'empty', 'blocked', 'excluded', 'fx-currency'];
  const selectors = Object.fromEntries('search product variant quantity add cart sku cartVariant cartQuantity subtotal currency checkout form'.split(' ').map(k => [k, '#' + k]));
  for (const faults of [false, true]) {
    inject = faults;
    const journeys = ids.map(id => ({ id, required: id !== 'excluded', path: '/' + id, sku: 'T42',
      variant: 'M', quantity: 2, subtotal: '24.00', currency: 'EUR', approvedOn: '2026-12-18', selectors }));
    const scope = { clientId: 'demo-shop', environment: 'fixture', revision: faults ? 'v2' : 'v1', journeys };
    fs.writeFileSync(path.join(dir, 'sites.json'), JSON.stringify({ sites: [{ name: 'Checkout Demo', baseURL, checkoutScope: scope }] }));
    assert.equal(await run([path.join(root, 'node_modules/@playwright/test/cli.js'), 'test', '--workers=2', '--retries=0']), faults ? 1 : 0);
    const { stats } = JSON.parse(fs.readFileSync(path.join(dir, 'results.json')));
    assert.deepEqual([stats.expected, stats.unexpected, stats.skipped], faults ? [7,17,8] : [28,0,4]);
    assert.equal(await run([path.join(root, 'dashboard.mjs')]), 0);
  }
  async function deliver(args){
    // Each distinct immutable delivery has its own synthetic publication run.
    const deliveryScope={...scope,runId:'checkout-'+args[3]};
    const deliveryPolicyPath=path.join(dir,'policy-'+args[3]+'.json');
    fs.writeFileSync(deliveryPolicyPath,JSON.stringify({...JSON.parse(fs.readFileSync(policyPath,'utf8')),scope:deliveryScope}));
    const deliveryEnv={QBE_LOCAL_POLICY:deliveryPolicyPath};
    assert.equal(await run(args,{...deliveryEnv,QBE_PUBLISH_APPROVED:'0'}),0);
    const dest=path.join(dir,args[3]);
    assert.equal(await run(args,{...deliveryEnv,QBE_PUBLISH_APPROVED:'1'}),1);
    const digest=inspectPackage(dest+'.pending');
    const store=openStore(storePath);try{assert.equal(store.approveDelivery(deliveryScope,digest,'synthetic-l02'),true);}finally{store.close();}
    assert.equal(await run(args,{...deliveryEnv,QBE_PUBLISH_APPROVED:'1'}),0);
    assert.equal(inspectPackage(dest),digest);
  }
  const history = JSON.parse(fs.readFileSync(path.join(dir, 'docs/history.json')));
  assert.equal(history.at(-1).scopeChanges.filter(c => c.field === 'revision').length, 32);
  assert.equal(new Set(history.at(-1).fails).size, 17);
  await deliver([path.join(root, 'scripts/client-report.mjs'), 'results.json', 'Checkout Demo', 'delivery']);
  const pdfText = execFileSync('pdftotext', ['-layout',path.join(dir, 'delivery/report.pdf'),'-'], { encoding: 'utf8' });
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    for (const file of ['docs/index.html','delivery/index.html']) {
      await page.goto(pathToFileURL(path.join(dir, file)).href);
      await page.setViewportSize({width:360,height:800});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),file + ': mobile horizontal overflow');
      await page.setViewportSize({width:1280,height:720});
      const body = await page.locator('#app').innerText();
      if (file.startsWith('docs/')) { assert.match(body, /93%\s*·\s*14 από 15/); assert.ok(body.includes('regression 50445828075')); assert.ok(body.includes('Πιλότος με πραγματικό πελάτη')); }
      else assert.ok(!body.includes('Ολοκλήρωση σχεδίου eShop'));
      for (const [code, engines] of Object.entries({
        'CART-VARIANT':'Chromium desktop, Chromium Pixel 7, Firefox, WebKit',
        'CART-SUBTOTAL':'Chromium desktop, Chromium Pixel 7, Firefox, WebKit',
        'CART-SKU':'Chromium desktop, Chromium Pixel 7, Firefox, WebKit',
        'CHECKOUT-ENTRY':'Chromium desktop, Chromium Pixel 7, Firefox, WebKit',
        'CART-CURRENCY':'Firefox',
      })) {
        assert.equal(await page.locator('[data-fault="'+code+'"] .engines').innerText(), engines);
        const line = pdfText.split('\n').find(line => line.includes(code) && line.includes('Firefox'));
        assert.ok(line, 'missing PDF attribution for ' + code);
        assert.equal(line.slice(line.indexOf(code)).trim().replace(/\s+/g,' '), code + ' ' + engines);
      }
      for (const label of ['CART-VARIANT','CART-SUBTOTAL','CHECKOUT-ENTRY','CART-SKU','BLOCKED','OUT-OF-SCOPE','T42','24.00','v2']) {
        assert.ok(body.includes(label), file + ': ' + label);
        assert.ok(pdfText.includes(label), 'PDF: ' + label);
      }
    }
    // Capture evidence in a real browser, enter the finding and export it through the same UI as a tester.
    const capture = await withReservedRunner(baseURL,async ({guard})=>{
    const context=await browser.newContext({viewport:{width:640,height:320},serviceWorkers:'block'});
    try{await guard(context);
    const evidence=await context.newPage();
    await evidence.goto(baseURL + '/variant');
    await evidence.locator('#search').fill('T42');
    await evidence.locator('#search').press('Enter');
    await evidence.locator('#product').click();
    await evidence.locator('#variant').selectOption('M');
    await evidence.locator('#quantity').fill('2');
    await evidence.locator('#add').click();
    await evidence.locator('#cart').click();
    assert.equal(await evidence.locator('#cartVariant').innerText(), 'S');
    return await evidence.screenshot();
    }finally{await context.close();}
    });

    await page.goto(pathToFileURL(path.join(dir,'docs/index.html')).href);
    await page.locator('#manual-editor summary').click();
    const sourceOption = page.locator('[name="source"] option').filter({hasText:'variant (desktop)'});
    assert.equal(await sourceOption.count(),1);
    const linked = await sourceOption.getAttribute('value');
    await page.locator('[name="source"]').selectOption(linked);
    const fields = { title:'Wrong size in cart', context:'Cart page on Chromium', steps:'Search T42, select M, add to cart', expected:'Cart shows size M', actual:'Cart shows size S', impact:'Buyer receives the wrong size' };
    for (const [k,v] of Object.entries(fields)) await page.locator('[name="'+k+'"]').fill(v);
    await page.locator('[name="shot"]').setInputFiles({ name:'cart.png', mimeType:'image/png', buffer:capture });
    await page.locator('[name="evidenceApproved"]').check();
    await page.locator('#manual-form button').click();
    await page.locator('.finding img').waitFor();
    await page.reload();
    await page.locator('.finding img').evaluate(img => img.decode());
    assert.equal(await page.locator('.finding img').evaluate(img=>img.naturalWidth), 640);
    if (!await page.locator('#notes-download').isVisible()) await page.locator('#manual-editor summary').click();
    const download = page.waitForEvent('download');
    await page.locator('#notes-download').click();
    await (await download).saveAs(path.join(dir,'manual-qa.json'));
    await deliver([path.join(root,'scripts/client-report.mjs'),'results.json','Checkout Demo','combined','manual-qa.json']);
    const combined = path.join(dir,'combined/report.pdf');
    const extracted = execFileSync('pdftotext',['-layout',combined,'-'],{encoding:'utf8'}).replace(/\s+/g,' ');
    for (const v of [...Object.values(fields),'M-001','CART-VARIANT','CHECKOUT-ENTRY','Σχετική αποτυχία αυτοματισμού','variant (desktop)']) assert.ok(extracted.includes(v),v);
    assert.ok(!extracted.includes('Αποθήκευση ευρήματος'));
    assert.match(execFileSync('pdfimages',['-list',combined],{encoding:'utf8'}),/image\s+640\s+320\b/);
    const imported = JSON.parse(fs.readFileSync(path.join(dir,'manual-qa.json')));
    assert.equal(imported.bugs[0].source,linked);
    imported.bugs[0].source = 'unknown-source';
    fs.writeFileSync(path.join(dir,'wrong-source.json'),JSON.stringify(imported));
    assert.equal(await run([path.join(root,'scripts/client-report.mjs'),'results.json','Checkout Demo','invalid-source','wrong-source.json']),1);
    imported.run = 'wrong-run';
    fs.writeFileSync(path.join(dir,'mismatch.json'),JSON.stringify(imported));
    assert.equal(await run([path.join(root,'scripts/client-report.mjs'),'results.json','Checkout Demo','invalid','mismatch.json']),1);
    console.log('Combined PDF verified: manual fields, automatic failures, 640x320 screenshot and run isolation.');
  } finally { await browser.close(); }
  if (process.env.QA_CHECKOUT_EXPORT) fs.cpSync(path.join(dir,'combined'), process.env.QA_CHECKOUT_EXPORT, { recursive: true });
  console.log('Checkout regression verified in both dashboards and extracted PDF text.');
} finally { server.close(); fs.rmSync(dir, { recursive: true, force: true }); }
