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
async function run(args, expectedError) {
  const env = { ...process.env,...reportEnv };
  delete env.SITE_URL;
  const proc = spawn(process.execPath, args, { cwd: dir, env, stdio: expectedError ? ['ignore','ignore','pipe'] : 'inherit' });
  let stderr='';
  if (expectedError) proc.stderr.on('data', chunk => { stderr += chunk; });
  return new Promise((resolve, reject) => {
    proc.on('error', reject);
    proc.on('close', code => {
      if (expectedError && (code !== 1 || !stderr.includes(expectedError)))
        return reject(Error('Expected report rejection ' + expectedError + ', got ' + code + ': ' + stderr));
      resolve(code);
    });
  });
}
try {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  fs.mkdirSync(path.join(dir, 'tests'));
  fs.mkdirSync(path.join(dir, 'lib'));
  for (const file of ['tests/checkout.spec.ts', 'tests/checkout-contract.ts', 'tests/browser-evidence.ts',
    'lib/browser-evidence.cjs', 'tests/helpers.ts', 'playwright.config.ts', 'dashboard.template.html']) {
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
    reportEnv=prepareDashboardFixture(dir,'Checkout Demo',baseURL);
    assert.equal(await run([path.join(root, 'dashboard.mjs')]), 0);
  }
  const history = JSON.parse(fs.readFileSync(path.join(dir, 'docs/history.json')));
  assert.equal(history.at(-1).scopeChanges.filter(c => c.field === 'revision').length, 32);
  assert.equal(new Set(history.at(-1).fails).size, 17);
  assert.equal(await run([path.join(root, 'scripts/client-report.mjs'), 'results.json', 'Checkout Demo', 'delivery']), 0);
  const pdfText = execFileSync('pdftotext', ['-layout',path.join(dir, 'delivery.pending/report.pdf'),'-'], { encoding: 'utf8' });
  const currentStats=JSON.parse(fs.readFileSync(path.join(dir,'results.json'),'utf8')).stats;
  // The client PDF uses the locked premium layout. Raw extraction preserves
  // finding order; the internal dashboard retains its own attribution table.
  const pdfRaw = execFileSync('pdftotext',['-raw',path.join(dir,'delivery.pending/report.pdf'),'-'],{encoding:'utf8'}).replace(/\s+/g,' ');
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const expected = {
      'CART-VARIANT':['Chromium desktop, Chromium Pixel 7, Firefox, WebKit','desktop S · Firefox S · WebKit S · mobile S'],
      'CART-SUBTOTAL':['Chromium desktop, Chromium Pixel 7, Firefox, WebKit','desktop 23.98 · Firefox 23.98 · WebKit 23.98 · mobile 23.98'],
      'CART-SKU':['Chromium desktop, Chromium Pixel 7, Firefox, WebKit','desktop · Firefox · WebKit · mobile'],
      'CHECKOUT-ENTRY':['Chromium desktop, Chromium Pixel 7, Firefox, WebKit','desktop μη διαθέσιμο · Firefox μη διαθέσιμο · WebKit μη διαθέσιμο · mobile μη διαθέσιμο'],
      'CART-CURRENCY':['Firefox','Firefox USD'],
    };
    for (const file of ['docs/index.html','delivery.pending/index.html']) {
      await page.goto(pathToFileURL(path.join(dir, file)).href);
      await page.setViewportSize({width:360,height:800});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),file + ': mobile horizontal overflow');
      await page.setViewportSize({width:1280,height:720});
      const internal=file.startsWith('docs/');
      const body=await page.locator(internal?'#app':'body').innerText();
      if(internal){
        const executed=currentStats.expected+currentStats.unexpected+currentStats.flaky;
        const percent=Math.round(100*currentStats.expected/executed);
        assert.ok(body.includes(percent+'%'));
        assert.ok(body.includes('Εκτελέστηκαν '+executed+' από '+(executed+currentStats.skipped)+' περιπτώσεις'));
      }
      assert.ok(!body.includes('Ολοκλήρωση σχεδίου eShop'));
      for(const [code,[engines,profiles]] of Object.entries(expected)){
        if(internal)assert.equal(await page.locator('[data-fault="'+code+'"] .engines').innerText(),engines);
        else{
          const finding=page.locator('article.finding').filter({has:page.locator('.finding-meta span').filter({hasText:new RegExp('^'+code+'(?: ·|$)')})});
          assert.equal(await finding.count(),1,code);
          assert.equal((await finding.locator('.by-profile > span:last-child').innerText()).replace(/\s+/g,' '),profiles,code);
          const head=pdfRaw.indexOf(code+' ΑΥΤΟΜΑΤΟΠΟΙΗΜΕΝΟ');
          assert.ok(head>=0&&pdfRaw.slice(head,head+1200).includes('ΑΝΑ ΠΡΟΦΙΛ '+profiles),'PDF attribution '+code);
        }
      }
      const labels=internal?['CART-VARIANT','CART-SUBTOTAL','CHECKOUT-ENTRY','CART-SKU','BLOCKED','OUT-OF-SCOPE','T42','24.00','v2']:
       ['CART-VARIANT','CART-SUBTOTAL','CHECKOUT-ENTRY','CART-SKU','Φραγή πρόσβασης','Εκτός ανάθεσης','T42','24.00'];
      for(const label of labels){assert.ok(body.includes(label),file+': '+label);if(!internal)assert.ok(pdfText.includes(label),'PDF: '+label);}
    }
    // Capture evidence in a real browser, enter the finding and export it through the same UI as a tester.
    const evidence = await browser.newPage({ viewport: { width: 640, height: 320 } });
    await evidence.goto(baseURL + '/variant');
    await evidence.locator('#search').fill('T42');
    await evidence.locator('#search').press('Enter');
    await evidence.locator('#product').click();
    await evidence.locator('#variant').selectOption('M');
    await evidence.locator('#quantity').fill('2');
    await evidence.locator('#add').click();
    await evidence.locator('#cart').click();
    assert.equal(await evidence.locator('#cartVariant').innerText(), 'S');
    const capture = await evidence.screenshot();
    await evidence.close();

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
    const notesPath=path.join(dir,'manual-qa.json');
    await (await download).saveAs(notesPath);
    fs.chmodSync(notesPath,0o600);
    // The operator binds approved fixture evidence to the private policy.
    const notes=JSON.parse(fs.readFileSync(notesPath,'utf8'));
    for(const bug of notes.bugs)Object.assign(bug,{tenantId:'fixture',orderId:'fixture-order',runId:'fixture-run'});
    fs.writeFileSync(notesPath,JSON.stringify(notes),{mode:0o600});
    assert.equal(await run([path.join(root,'scripts/client-report.mjs'),'results.json','Checkout Demo','combined','manual-qa.json']),0);
    const combined = path.join(dir,'combined.pending/report.pdf');
    const extracted = execFileSync('pdftotext',['-raw',combined,'-'],{encoding:'utf8'}).replace(/\s+/g,' ');
    for (const v of [...Object.values(fields),'M-001','CART-VARIANT','CHECKOUT-ENTRY','Συμφωνεί με M-001']) assert.ok(extracted.includes(v),v);
    assert.ok(!extracted.includes('Αποθήκευση ευρήματος'));
    assert.match(execFileSync('pdfimages',['-list',combined],{encoding:'utf8'}),/image\s+640\s+320\b/);
    const imported = JSON.parse(fs.readFileSync(path.join(dir,'manual-qa.json')));
    assert.equal(imported.bugs[0].source,linked);
    imported.bugs[0].source = 'unknown-source';
    fs.writeFileSync(path.join(dir,'wrong-source.json'),JSON.stringify(imported),{mode:0o600});
    assert.equal(await run([path.join(root,'scripts/client-report.mjs'),'results.json','Checkout Demo','invalid-source','wrong-source.json'],'MANUAL_SOURCE_MISMATCH'),1);
    imported.bugs[0].source=linked;
    imported.run = 'wrong-run';
    fs.writeFileSync(path.join(dir,'mismatch.json'),JSON.stringify(imported),{mode:0o600});
    assert.equal(await run([path.join(root,'scripts/client-report.mjs'),'results.json','Checkout Demo','invalid','mismatch.json'],'MANUAL_SCOPE_MISMATCH'),1);
    console.log('Combined PDF verified: manual fields, automatic failures, 640x320 screenshot and run isolation.');
  } finally { await browser.close(); }
  if(process.env.QA_CHECKOUT_EXPORT)exportPrivateFixturePackage(path.join(dir,'combined.pending'),process.env.QA_CHECKOUT_EXPORT,'checkout');
  console.log('Checkout regression verified in both dashboards and extracted PDF text.');
} finally { server.close(); fs.rmSync(dir, { recursive: true, force: true }); }
