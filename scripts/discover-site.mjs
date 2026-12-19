import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

// Ανακαλύπτει αυτόματα τα selectors ενός eShop (αναζήτηση, προϊόν, προσθήκη στο καλάθι, καλάθι, checkout)
// χωρίς να πατήσει «αγορά» και χωρίς να αλλάξει κάτι στο site. Χρήση: node scripts/discover-site.mjs https://shop.gr [--apply]
const { chromium } = createRequire(import.meta.url)('@playwright/test');
const [, , urlArg, ...flags] = process.argv;
if (!urlArg) { console.error('Χρήση: node scripts/discover-site.mjs https://site.gr [--apply]'); process.exit(2); }
let start;
try { start = new URL(urlArg); } catch { console.error('Μη έγκυρο URL: ' + urlArg); process.exit(2); }
if (!/^https?:$/.test(start.protocol)) { console.error('Επιτρέπονται μόνο http/https'); process.exit(2); }
const origin = start.origin, apply = flags.includes('--apply');

const SEARCH = ['input[type=search]', '[role=search] input', 'input[name=q]', 'input[name=s]', 'input[name=search]', 'input[name=query]',
  "input[placeholder*='search' i]", "input[placeholder*='αναζήτηση' i]"];
const PRODUCT = ["a[href*='/product/']", "a[href*='/products/']", "a[href*='/p/']", "a[href*='/item/']", "a[href*='/dp/']",
  "a[href*='product_id=']", 'li.product a', '.product a', 'a.product'];
const ADD_SELECTORS = ['.single_add_to_cart_button', "button[name='add']", '#add-to-cart', '#add', "[data-action='add-to-cart']", ".add_to_cart_button"];
const ADD_TEXT = /add to (cart|basket|bag)|buy now|προσθήκη (στο|στη)|προσθήκη|αγορά τώρα/i;
const CART_PATHS = ['/cart', '/cart/', '/basket', '/kalathi', '/checkout/cart', '/shopping-cart'];
const CHECKOUT = ["a[href*='checkout']", "button[name='checkout']", "button:has-text('Checkout')", "a:has-text('Checkout')", "a:has-text('Ολοκλήρωση')", "a:has-text('Πληρωμή')"];
const PRESETS = {
  Shopify: { search: 'input[name=q]', product: "a[href*='/products/']", addToCart: "button[name='add']", cartPath: '/cart', checkout: "button[name='checkout'], a[href*='checkout']" },
  WooCommerce: { search: 'input[name=s]', product: 'li.product a', addToCart: '.single_add_to_cart_button', cartPath: '/cart/', checkout: 'a.checkout-button' },
};

const notes = [];
const vis = (page, sel) => page.locator(sel).filter({ visible: true }).count().catch(() => 0);
async function blocked(page) {
  try {
    const title = await page.title();
    const text = ((await page.locator('body').innerText({ timeout: 3000 })) || '').slice(0, 1500);
    return /just a moment|attention required|access denied/i.test(title) ||
      /performing security verification|protect against malicious bots|checking your browser|verify you are human/i.test(text);
  } catch { return false; }
}
async function firstMatch(page, list) { for (const s of list) if (await vis(page, s)) return s; return null; }
async function bestProduct(page) {
  let best = null, bestN = 0;
  for (const s of PRODUCT) { const n = await vis(page, s); if (n > bestN) { best = s; bestN = n; } }
  return best;
}
const q = t => t.replace(/'/g, "\\'");

const browser = await chromium.launch();
try {
  const page = await (await browser.newContext()).newPage();
  page.setDefaultTimeout(8000);
  await page.goto(start.href, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
  if (await blocked(page)) { console.error('Το site έδειξε έλεγχο ασφαλείας (bot protection): δεν μπορεί να γίνει αυτόματη ανακάλυψη.'); process.exit(3); }

  const platform = await page.evaluate(() => {
    if (window.Shopify) return 'Shopify';
    const gen = (document.querySelector('meta[name=generator]')?.getAttribute('content') || '');
    if (document.body.className.includes('woocommerce') || /woocommerce/i.test(gen)) return 'WooCommerce';
    return null;
  });
  if (platform) notes.push('Πλατφόρμα: ' + platform);
  const preset = PRESETS[platform] || {};

  const cfg = { name: start.host, baseURL: origin, searchTerm: 'a', crawl: { max: 20 } };
  cfg.search = (await firstMatch(page, SEARCH)) || (preset.search && (await vis(page, preset.search)) ? preset.search : null);
  await page.locator(PRODUCT.join(', ')).first().waitFor({ state: 'attached', timeout: 6000 }).catch(() => {});
  cfg.product = await bestProduct(page);
  if (!cfg.product && preset.product) cfg.product = preset.product;

  // Αν η αρχική δεν έχει προϊόντα, δοκιμάζει μέχρι 3 σελίδες κατηγορίας.
  if (!(await vis(page, cfg.product || 'x-none'))) {
    const links = await page.$$eval('nav a[href], header a[href]', as => [...new Set(as.map(a => a.href))].slice(0, 12));
    for (const l of links.filter(l => l.startsWith(origin)).slice(0, 3)) {
      await page.goto(l, { waitUntil: 'domcontentloaded' }).catch(() => {});
      await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
      const found = await bestProduct(page);
      if (found) { cfg.product = found; break; }
    }
  }
  if (!cfg.product) notes.push('ΔΕΝ βρέθηκε σύνδεσμος προϊόντος: ορίστε το χειροκίνητα.');

  // Σελίδα προϊόντος: κουμπί προσθήκης (δεν πατιέται).
  if (cfg.product) {
    const href = await page.locator(cfg.product).first().getAttribute('href').catch(() => null);
    if (href) {
      await page.goto(new URL(href, page.url()).href, { waitUntil: 'domcontentloaded' }).catch(() => {});
      await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
      if (await blocked(page)) notes.push('Η σελίδα προϊόντος έδειξε έλεγχο ασφαλείας: το κουμπί δεν βρέθηκε.');
      else {
        cfg.addToCart = await firstMatch(page, ADD_SELECTORS);
        if (!cfg.addToCart) {
          const texts = await page.$$eval('button, a, input[type=submit]', els => els.filter(e => e.offsetParent !== null)
            .map(e => ({ tag: e.tagName.toLowerCase(), text: (e.innerText || e.value || '').trim() })).filter(x => x.text && x.text.length < 40));
          const hit = texts.find(x => ADD_TEXT.test(x.text));
          if (hit) cfg.addToCart = hit.tag === 'input' ? "input[type=submit]" : hit.tag + ":has-text('" + q(hit.text) + "')";
        }
        if (!cfg.addToCart && preset.addToCart) cfg.addToCart = preset.addToCart;
        if (!cfg.addToCart) notes.push('ΔΕΝ βρέθηκε κουμπί «προσθήκη στο καλάθι»: ορίστε το χειροκίνητα.');
      }
    }
  }

  // Σελίδα καλαθιού και checkout.
  for (const p of CART_PATHS) {
    const r = await page.goto(origin + p, { waitUntil: 'domcontentloaded' }).catch(() => null);
    const here = new URL(page.url()).pathname.replace(/\/$/, '');
    if (r && r.status() < 400 && here === p.replace(/\/$/, '') && !/404|not found|δεν βρέθηκε/i.test(await page.title())) { cfg.cartPath = p; break; }
  }
  if (!cfg.cartPath && preset.cartPath) cfg.cartPath = preset.cartPath;
  if (!cfg.cartPath) notes.push('ΔΕΝ βρέθηκε σελίδα καλαθιού: ορίστε το cartPath.');
  if (cfg.cartPath) {
    await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
    cfg.checkout = await firstMatch(page, CHECKOUT);
  }
  if (!cfg.checkout && preset.checkout) cfg.checkout = preset.checkout;
  if (!cfg.checkout) notes.push('Δεν βρέθηκε σύνδεσμος checkout στο καλάθι (το καλάθι είναι άδειο): ο έλεγχος checkout θα παραλείπεται μέχρι να οριστεί.');
  if (!cfg.search) notes.push('Δεν βρέθηκε πεδίο αναζήτησης: ο έλεγχος αναζήτησης θα παραλείπεται.');
  for (const k of Object.keys(cfg)) if (cfg[k] === null) delete cfg[k];

  const out = JSON.stringify(cfg, null, 2);
  fs.mkdirSync('discovery', { recursive: true });
  fs.writeFileSync(path.join('discovery', start.host.replace(/[^a-z0-9.-]/gi, '_') + '.json'), out + '\n');
  console.log(out);
  for (const n of notes) console.log('• ' + n);
  if (process.env.GITHUB_STEP_SUMMARY)
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, '## Ανακάλυψη ' + start.host + '\n```json\n' + out + '\n```\n' + notes.map(n => '- ' + n).join('\n') + '\n');
  if (apply) {
    let sites = { sites: [] };
    try { sites = JSON.parse(fs.readFileSync('sites.json', 'utf8')); } catch {}
    if (!Array.isArray(sites.sites)) sites.sites = [];
    const i = sites.sites.findIndex(s => s.baseURL === origin);
    if (i >= 0) sites.sites[i] = { ...sites.sites[i], ...cfg }; else sites.sites.push(cfg);
    fs.writeFileSync('sites.json', JSON.stringify(sites, null, 2) + '\n');
    console.log(i >= 0 ? '✓ Ενημερώθηκε το ' + start.host + ' στο sites.json' : '✓ Προστέθηκε το ' + start.host + ' στο sites.json');
  }
  process.exit(cfg.product ? 0 : 1);
} finally { await browser.close(); }
