import assert from 'node:assert/strict';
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
  const mode = inject ? req.url.slice(1) : 'healthy';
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
      el('currency').textContent = 'EUR';
    }, 350);
    el('cart').onclick = () => { el('line').hidden = false; el('checkout').hidden = fault === 'entry'; };
    el('checkout').onclick = () => el('form').hidden = false;
    </script>`);
});
async function run(args) {
  const env = { ...process.env };
  delete env.SITE_URL;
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
  const ids = ['healthy', 'variant', 'subtotal', 'entry', 'empty', 'blocked', 'excluded'];
  const selectors = Object.fromEntries('search product variant quantity add cart sku cartVariant cartQuantity subtotal currency checkout form'.split(' ').map(k => [k, '#' + k]));
  for (const faults of [false, true]) {
    inject = faults;
    const journeys = ids.map(id => ({ id, required: id !== 'excluded', path: '/' + id, sku: 'T42',
      variant: 'M', quantity: 2, subtotal: '24.00', currency: 'EUR', approvedOn: '2026-12-18', selectors }));
    const scope = { clientId: 'demo-shop', environment: 'fixture', revision: faults ? 'v2' : 'v1', journeys };
    fs.writeFileSync(path.join(dir, 'sites.json'), JSON.stringify({ sites: [{ name: 'Checkout Demo', baseURL, checkoutScope: scope }] }));
    assert.equal(await run([path.join(root, 'node_modules/@playwright/test/cli.js'), 'test', '--workers=2', '--retries=0']), faults ? 1 : 0);
    const { stats } = JSON.parse(fs.readFileSync(path.join(dir, 'results.json')));
    assert.deepEqual([stats.expected, stats.unexpected, stats.skipped], faults ? [2,8,4] : [12,0,2]);
    assert.equal(await run([path.join(root, 'dashboard.mjs')]), 0);
  }
  const history = JSON.parse(fs.readFileSync(path.join(dir, 'docs/history.json')));
  assert.equal(history.at(-1).scopeChanges.filter(c => c.field === 'revision').length, 14);
  assert.equal(new Set(history.at(-1).fails).size, 8);
  assert.equal(await run([path.join(root, 'scripts/client-report.mjs'), 'results.json', 'Checkout Demo', 'delivery']), 0);
  const pdfText = execFileSync('pdftotext', ['-layout',path.join(dir, 'delivery/report.pdf'),'-'], { encoding: 'utf8' });
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    for (const file of ['docs/index.html','delivery/index.html']) {
      await page.goto(pathToFileURL(path.join(dir, file)).href);
      const body = await page.locator('#app').innerText();
      for (const label of ['CART-VARIANT','CART-SUBTOTAL','CHECKOUT-ENTRY','CART-SKU','BLOCKED','OUT-OF-SCOPE','T42','24.00','v2']) {
        assert.ok(body.includes(label), file + ': ' + label);
        assert.ok(pdfText.includes(label), 'PDF: ' + label);
      }
    }
  } finally { await browser.close(); }
  if (process.env.QA_CHECKOUT_EXPORT) fs.cpSync(path.join(dir,'delivery'), process.env.QA_CHECKOUT_EXPORT, { recursive: true });
  console.log('Checkout regression verified in both dashboards and extracted PDF text.');
} finally { server.close(); fs.rmSync(dir, { recursive: true, force: true }); }
