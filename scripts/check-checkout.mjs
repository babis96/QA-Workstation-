import assert from 'node:assert/strict';
import { scaffold } from './new-engagement.mjs';
import { preflight } from './preflight.mjs';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn, execFileSync } from 'node:child_process';
import { chromium } from '@playwright/test';
import { pathToFileURL } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
// Keep customer configuration and generated reports untouched.
const dir = fs.mkdtempSync(path.join(root, '.qa-fixture-'));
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
async function run(args) {
  const env = { ...process.env };
  delete env.SITE_URL;
  env.QA_SYNTHETIC_DEMO='1';
  if (!args[0].endsWith('/scripts/client-report.mjs')) delete env.QA_PREMIUM_REPORT;
  const proc = spawn(process.execPath, args, { cwd: dir, env, stdio: 'inherit' });
  return new Promise((resolve, reject) => { proc.on('error', reject); proc.on('exit', resolve); });
}
try {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  fs.mkdirSync(path.join(dir, 'tests'));
  for (const file of ['tests/checkout.spec.ts', 'tests/checkout-contract.ts', 'tests/helpers.ts', 'playwright.config.ts', 'dashboard.template.html']) {
    fs.copyFileSync(path.join(root, file), path.join(dir, file));
  }
  const baseURL = 'http://127.0.0.1:' + server.address().port;
  const ids = ['healthy', 'variant', 'subtotal', 'entry', 'empty', 'blocked', 'excluded', 'fx-currency'];
  const selectors = Object.fromEntries('search product variant quantity add cart sku cartVariant cartQuantity subtotal currency checkout form'.split(' ').map(k => [k, '#' + k]));
  const engagement = scaffold({client:'synthetic-demo',env:'fixture',url:baseURL,dir:path.join(dir,'private')});
  assert.ok((await preflight(engagement)).errors.length);
  const pilotPath=path.join(engagement,'pilot.json');
  const pilot=JSON.parse(fs.readFileSync(pilotPath));
  pilot.consent={customerConsented:true,privateStaging:true};
  pilot.agreedJourneys=ids.filter(id=>id!=='excluded');
  for (const faults of [false, true]) {
    inject = faults;
    const journeys = ids.map(id => ({ id, required: id !== 'excluded', path: '/' + id, sku: 'T42',
      variant: 'M', quantity: 2, subtotal: '24.00', currency: 'EUR', approvedOn: '2026-12-18', selectors }));
    const scope = { clientId: 'synthetic-demo', environment: 'fixture', revision: faults ? 'v2' : 'v1', journeys };
    const config=JSON.stringify({sites:[{name:'Checkout Demo',baseURL,checkoutScope:scope}]});
    pilot.revision=scope.revision;
    fs.writeFileSync(pilotPath,JSON.stringify(pilot));
    fs.writeFileSync(path.join(engagement,'sites.json'),config);
    const readiness=await preflight(engagement,{online:true});
    assert.deepEqual(readiness.errors,[]);
    assert.equal(readiness.warnings.length,1);
    assert.match(readiness.warnings[0],/loopback/);
    fs.copyFileSync(path.join(engagement,'sites.json'),path.join(dir,'sites.json'));
    assert.equal(await run([path.join(root, 'node_modules/@playwright/test/cli.js'), 'test', '--workers=2', '--retries=0']), faults ? 1 : 0);
    const { stats } = JSON.parse(fs.readFileSync(path.join(dir, 'results.json')));
    assert.deepEqual([stats.expected, stats.unexpected, stats.skipped], faults ? [7,17,8] : [28,0,4]);
    assert.equal(await run([path.join(root, 'dashboard.mjs')]), 0);
  }
  const history = JSON.parse(fs.readFileSync(path.join(dir, 'docs/history.json')));
  assert.equal(history.at(-1).scopeChanges.filter(c => c.field === 'revision').length, 32);
  assert.equal(new Set(history.at(-1).fails).size, 17);
  assert.equal(await run([path.join(root, 'scripts/client-report.mjs'), 'results.json', 'Checkout Demo', 'delivery']), 0);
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
    await (await download).saveAs(path.join(dir,'manual-qa.json'));
    assert.equal(await run([path.join(root,'scripts/client-report.mjs'),'results.json','Checkout Demo','combined','manual-qa.json']),0);
    const combined = path.join(dir,'combined/report.pdf');
    const extracted = execFileSync('pdftotext',['-layout',combined,'-'],{encoding:'utf8'}).replace(/\s+/g,' ');
    for (const v of [...Object.values(fields),'M-001','CART-VARIANT','CHECKOUT-ENTRY','Σχετική αποτυχία αυτοματισμού','variant (desktop)']) assert.ok(extracted.includes(v),v);
    assert.ok(!extracted.includes('Αποθήκευση ευρήματος'));
    assert.match(execFileSync('pdfimages',['-list',combined],{encoding:'utf8'}),/image\s+640\s+320\b/);
    assert.equal(await run([path.join(root,'scripts/client-report.mjs'),'results.json','Checkout Demo','combined-en','manual-qa.json','--lang=en']),0);
    const english = path.join(dir,'combined-en/report.pdf');
    const enText = execFileSync('pdftotext',['-layout',english,'-'],{encoding:'utf8'}).replace(/\s+/g,' ');
    for(const v of [...Object.values(fields),'Executive summary','Fix priorities','SYNTHETIC DEMO','Related automated failure','CART-VARIANT','CHECKOUT-ENTRY','Coverage by scenario and device']) assert.ok(enText.includes(v),v);
    assert.match(execFileSync('pdfimages',['-list',english],{encoding:'utf8'}),/image\s+640\s+320\b/);
    assert.equal(JSON.parse(fs.readFileSync(path.join(dir,'combined-en/receipt.json'))).language,'en');
    assert.equal(await run([path.join(root,'scripts/client-report.mjs'),'results.json','Checkout Demo','invalid-lang','--lang=xx']),1);
    if(process.env.QA_PREMIUM_REPORT==='1'){
      for(const [folder,lang] of [['combined','el'],['combined-en','en']]){
        const base=path.join(dir,folder), name='premium-'+lang;
        const receipt=JSON.parse(fs.readFileSync(path.join(base,'receipt.json')));
        for(const ext of ['html','pdf']){
          const file=name+'.'+ext;
          assert.equal(receipt.files[file],createHash('sha256').update(fs.readFileSync(path.join(base,file))).digest('hex'));
        }
        await page.goto(pathToFileURL(path.join(base,name+'.html')).href);
        assert.equal(await page.locator('.premium-page').count(),17);
        assert.equal(await page.locator('html').getAttribute('lang'),lang);
        assert.equal(await page.locator('.evidence img').count(),1);
        await page.locator('.evidence img').evaluate(img=>img.decode());
        await page.setViewportSize({width:900,height:1200});
        assert.ok(await page.evaluate(()=>[...document.querySelectorAll('.premium-page')].every(e=>e.scrollWidth<=e.clientWidth+1)));
        await page.locator('.premium-page').first().screenshot({path:path.join(base,'premium-cover.png')});
        const text=execFileSync('pdftotext',[path.join(base,name+'.pdf'),'-'],{encoding:'utf8'});
        const pdf=path.join(base,name+'.pdf');
        const info=execFileSync('pdfinfo',[pdf],{encoding:'utf8'});
        const pages=Number(/^Pages:\s+(\d+)/m.exec(info)?.[1]);
        assert.ok(pages>=8&&pages<=12,'Clean edition page count: '+pages);
        const fonts=execFileSync('pdffonts',[pdf],{encoding:'utf8'});
        assert.match(fonts,/NotoSans/);
        assert.ok(fonts.split('\n').slice(2).filter(l=>l.trim()&&l.includes('NotoSans')).every(l=>/\byes\s+(?:yes|no)\s+(?:yes|no)\s+\d+\s+\d+\s*$/.test(l)),fonts);
        const physical=text.split('\f').filter(p=>p.trim());
        assert.equal(physical.length,pages);
        assert.ok(physical.slice(1,-1).every(p=>p.trim().length>=100),'Sparse interior page');
        console.log('PREMIUM-V3 '+lang+' pages='+pages+'; Noto Sans embedded; no sparse interior text pages');
        assert.match(text,/29%/);
        assert.match(text,/Wrong size in cart/);
        assert.match(text,/SYNTHETIC DEMO/);
        assert.doesNotMatch(text,/expect\(locator\)|Call log:/);
        if(lang==='en') { const greek=text.split('\n').filter(line=>/\p{Script=Greek}/u.test(line)); assert.equal(greek.length,0,JSON.stringify(greek)); }
      }
    }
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
  if (process.env.QA_CHECKOUT_EXPORT) {
    const delivery=path.join(dir,'combined');
    const receipt={synthetic:true,customerDelivery:false,operatorMinutes:null,files:{}};
    for(const name of ['report.pdf','index.html']) receipt.files[name]=createHash('sha256').update(fs.readFileSync(path.join(delivery,name))).digest('hex');
    fs.writeFileSync(path.join(delivery,'synthetic-receipt.json'),JSON.stringify(receipt,null,2));
    fs.cpSync(delivery,process.env.QA_CHECKOUT_EXPORT,{recursive:true});
    fs.cpSync(path.join(dir,'combined-en'),path.join(process.env.QA_CHECKOUT_EXPORT,'english'),{recursive:true});
  }
  console.log('Checkout regression verified in both dashboards and extracted PDF text.');
} finally { server.close(); fs.rmSync(dir, { recursive: true, force: true }); }
