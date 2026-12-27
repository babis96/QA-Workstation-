import {auditLocalization} from '../lib/competitive-localization.mjs';
import {devices,captureVisual,compareVisualPixels} from '../lib/competitive-visual.mjs';
import {measureGuardedLab} from '../lib/competitive-performance.mjs';
import {auditAccessibility} from '../lib/competitive-accessibility.mjs';
import {inspectSelector} from '../lib/competitive-selectors.mjs';
import {buildJourneys} from '../lib/competitive-journeys.mjs';
import {observeCapabilities,browseSelectors} from '../lib/competitive-adapters.mjs';
import {detectPlatform, discoveryGraph, planTests} from '../lib/competitive-discovery.mjs';
import {collectFixtureFindings} from '../lib/qbe-fixture-findings.mjs';
import { assertFixtureTarget, installFixtureBrowserGuard } from '../lib/qbe-execution-gateway.mjs';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

// Ανακαλύπτει τα selectors ενός eShop χωρίς να πατήσει «αγορά» και χωρίς να αλλάξει κάτι στο site (μόνο ανάγνωση).
// Για πραγματικό site χρησιμοποιείται ΜΟΝΟ μέσα σε ανάθεση (ιδιωτικό repo ή τοπικά), με καταγεγραμμένη συναίνεση:
//   node scripts/discover-site.mjs https://staging.shop.gr --engagement clients/shop-01-staging
// Γεμίζει μόνο τα πεδία που είναι ακόμα TODO στο clients/<ανάθεση>/sites.json (search, product, add, cart, checkout).
// Χωρίς --engagement δουλεύει μόνο σε loopback (δοκιμαστικό fixture) και τυπώνει το αποτέλεσμα, χωρίς να γράφει αρχεία.
const { chromium } = createRequire(import.meta.url)('@playwright/test');
const [, , urlArg, ...flags] = process.argv;
const flag = n => { const i = flags.indexOf('--' + n); return i >= 0 ? flags[i + 1] : undefined; };
const die = (m, c = 2) => { console.error(m); process.exit(c); };
if (!urlArg) die('Χρήση: node scripts/discover-site.mjs https://site.gr --engagement clients/<πελάτης>-<περιβάλλον> [--journey <id>]');
let start;
try { start = new URL(urlArg); } catch { die('Μη έγκυρο URL: ' + urlArg); }
if (!/^https?:$/.test(start.protocol) || start.username || start.password) die('Επιτρέπονται μόνο http/https χωρίς στοιχεία σύνδεσης');
assertFixtureTarget(start.href);
const origin = start.origin;
const executeJourney=flag('execute-journey');
if(flags.includes('--execute-journey')&&(executeJourney!=='browse'||!flags.includes('--competitive-json')||flags.includes('--engagement')))throw Error('QBE_JOURNEY_EXECUTION_BLOCKED');
if(executeJourney&&(start.pathname!=='/'||start.search||start.hash))throw Error('QBE_JOURNEY_TARGET_BLOCKED');
const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(start.hostname);

// Έλεγχοι ανάθεσης: ιδιωτικός φάκελος, ίδιο origin, καταγεγραμμένη συναίνεση.
let engagement = null;
const engArg = flag('engagement');
if (engArg) {
  const root = path.resolve('clients'), dir = path.resolve(engArg);
  if (!dir.startsWith(root + path.sep)) die('Το --engagement πρέπει να είναι φάκελος μέσα στο clients/ (ιδιωτικός, εκτός git).');
  const read = f => { try { return JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch { return die('Δεν διαβάζεται το ' + path.join(engArg, f)); } };
  const cfg = read('sites.json'), pilot = read('pilot.json');
  if (pilot.consent?.customerConsented !== true || pilot.consent?.privateStaging !== true)
    die('Δεν έχει καταγραφεί συναίνεση πελάτη και ιδιωτικό staging στο pilot.json: δεν γίνεται ανακάλυψη.');
  const site = cfg.sites?.[0];
  if (!site || cfg.sites.length !== 1) die('Το sites.json της ανάθεσης πρέπει να έχει ένα site.');
  if (new URL(site.baseURL).origin !== origin) die('Το URL δεν ταιριάζει με το baseURL της ανάθεσης (' + site.baseURL + ').');
  const journey = site.checkoutScope?.journeys?.find(j => !flag('journey') || j.id === flag('journey'));
  if (!journey?.selectors) die('Δεν βρέθηκε διαδρομή με selectors στο checkoutScope.');
  engagement = { file: path.join(dir, 'sites.json'), cfg, journey };
} else if (!loopback) die('Για πραγματικό site χρησιμοποίησε --engagement clients/<πελάτης>-<περιβάλλον> (απαιτείται συναίνεση στο pilot.json).');

const SEARCH = ['input[type=search]', '[role=search] input', 'input[name=q]', 'input[name=s]', 'input[name=search]', 'input[name=query]',
  "input[placeholder*='search' i]", "input[placeholder*='αναζήτηση' i]"];
const PRODUCT = ["a[href*='/product/']", "a[href*='/products/']", "a[href*='/p/']", "a[href*='/item/']", "a[href*='/dp/']",
  "a[href*='product_id=']", 'li.product a', '.product a', 'a.product'];
const ADD_SELECTORS = ['.single_add_to_cart_button', "button[name='add']", '#add-to-cart', '#add', "[data-action='add-to-cart']", '.add_to_cart_button'];
const ADD_TEXT = /add to (cart|basket|bag)|buy now|προσθήκη (στο|στη)|προσθήκη|αγορά τώρα/i;
const CART_LINK = ["a[href*='/cart']", "a[href*='cart']", "a[href*='basket']", "a[aria-label*='cart' i]", "a:has-text('Καλάθι')", "a:has-text('Cart')"];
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

const {openStore}=createRequire(import.meta.url)('../lib/qbe-store.cjs');
const {runReservedClient}=createRequire(import.meta.url)('../lib/client-scheduler.cjs');
const {randomUUID}=await import('node:crypto');
const policyPath=process.env.QBE_LOCAL_POLICY;
if(!policyPath) throw Error('QBE_RESERVATION_POLICY_REQUIRED');
const policy=JSON.parse(fs.readFileSync(policyPath,'utf8'));
if(!path.isAbsolute(policy.storePath || '')) throw Error('QBE_ABSOLUTE_STORE_REQUIRED');
const store=openStore(policy.storePath);
try {
const outcome=await runReservedClient({store,scope:policy.scope,token:randomUUID(),request:policy.request,limits:policy.limits,execute:async monitor=>{
const browser = await chromium.launch();
try {
  const context = await browser.newContext({ serviceWorkers: 'block' });
  monitor.bindContext(context);
  const guard=await installFixtureBrowserGuard(context,start.href,policy.request,monitor.isStopped);
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  await page.goto(start.href, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
  if (await blocked(page)) throw Error('QBE_BOT_PROTECTION');
  if(flags.includes('--fixture-audit')){
    const {prepareFixtureEvidence}=createRequire(import.meta.url)('../lib/qbe-fixture-evidence.cjs');
    const result=prepareFixtureEvidence(await collectFixtureFindings(page,start.href),policy.scope);
    store.putFixtureEvidence(policy.scope,result.evidence);
    console.log(JSON.stringify({fixtureFindingCount:result.evidence.length,clusterCount:result.clusters.length}));
  }

  if (flags.includes('--competitive-json')) {
    // Observe the already guarded page only; no additional navigation or authorization.
    const rawLimit=flag('competitive-pages');
    const limit=rawLimit===undefined&&!flags.includes('--competitive-pages')?1:Number(rawLimit);
    if(!Number.isInteger(limit)||limit<1||limit>10) throw Error('QBE_INVALID_PAGE_LIMIT');
    const observe = async () => {
      const snapshot=await page.evaluate(() => ({
      url: location.href,
      links: Array.from(document.querySelectorAll('a[href]')).slice(0,200).map(a=>a.href),
      signals: [document.querySelector('meta[name=generator]')?.content || '', document.body.className || '', ...(window.Shopify ? ['shopify-section'] : []), ...Array.from(document.scripts).slice(0,100).map(s=>s.src)],
    }));
      return {...snapshot,...await observeCapabilities(page,detectPlatform(snapshot.signals).platform)};
    };
    const snapshots=[await observe()];
    const attempted=new Set([start.href]);
    const safeCandidate=raw=>{
      try {const u=new URL(raw);assertFixtureTarget(u.href);
        if(u.origin!==origin||u.search||u.username||u.password)return null;
        u.hash='';
        // Only product/catalog paths; never navigate account, checkout, cart or action links.
        if(!/^\/(?:products?|collections?|categor(?:y|ies)|shop)(?:\/[a-zA-Z0-9_-]+)*\/?$/.test(u.pathname))return null;
        return u.href;
      } catch {return null;}
    };
    while(attempted.size<limit){
      const next=snapshots.flatMap(s=>s.links).map(safeCandidate).find(u=>u&&!attempted.has(u));
      if(!next)break;
      attempted.add(next);
      const response=await page.goto(next,{waitUntil:'domcontentloaded',timeout:15000});
      if(!response||!response.ok()||await blocked(page))throw Error('QBE_DISCOVERY_NAVIGATION_BLOCKED');
      snapshots.push(await observe());
    }
    const graph = discoveryGraph(start.href,snapshots);
    const plan=planTests(graph);
    let functionalChecks=null;
    if(executeJourney==='browse'&&policy.browseOracle!==undefined){
      const oracle=policy.browseOracle;
      if(oracle.origin!==origin||!Array.isArray(oracle.checks)||oracle.checks.length!==3||new Set(oracle.checks.map(c=>c.id)).size!==3||oracle.checks.some(c=>!['search','filters','product'].includes(c.id)||typeof c.path!=='string'||!/^\/(?:products?|collections?|categor(?:y|ies)|shop)(?:\/[a-zA-Z0-9_-]+)*\/?$/.test(c.path)||typeof c.expectedText!=='string'||!c.expectedText.trim()))throw Error('QBE_INVALID_BROWSE_ORACLE');
      const detected=detectPlatform(snapshots.flatMap(s=>s.signals)).platform;
      const selectors=browseSelectors(oracle.platform??(detected==='unknown'?'generic':detected),oracle.selectors);
      functionalChecks=[];
      for(const c of oracle.checks){
        const response=await page.goto(origin+c.path,{waitUntil:'domcontentloaded',timeout:15000});
        if(c.localization!==undefined){
          if(!response?.ok()||page.url()!==origin+c.path)throw Error('LOCALIZATION_NAVIGATION_BLOCKED');
          functionalChecks.push({id:c.id,status:'localization-audit',audit:await auditLocalization(page,c.localization)});
        }
        if(c.visual!==undefined){
          if(!response?.ok()||page.url()!==origin+c.path||!Object.hasOwn(devices,c.visual.device))throw Error('INVALID_VISUAL_ORACLE');
          const {assertPrivatePath}=createRequire(import.meta.url)('../lib/qbe-private-path.cjs');
          const manifest=JSON.parse(fs.readFileSync(assertPrivatePath(c.visual.baselineManifestPath),'utf8'));
          if(manifest.approved!==true||manifest.origin!==origin||manifest.path!==c.path||manifest.device!==c.visual.device||manifest.tenantId!==policy.scope.tenantId||manifest.orderId!==policy.scope.orderId)throw Error('VISUAL_BASELINE_SCOPE_MISMATCH');
          const png=fs.readFileSync(assertPrivatePath(manifest.imagePath));
          if(png.length>10000000)throw Error('VISUAL_IMAGE_TOO_LARGE');
          const old=page.viewportSize();
          const decoder=await context.newPage();
          try{
            await page.setViewportSize(devices[c.visual.device]);
            const capture=await captureVisual(page,{device:c.visual.device,masks:manifest.masks,approvedMasks:manifest.masks});
            const result=await compareVisualPixels(decoder,capture,{...manifest,png,url:origin+c.path});
            functionalChecks.push({id:c.id,status:'visual-audit',device:c.visual.device,result});
          }finally{await decoder.close();if(old)await page.setViewportSize(old);}
        }
        if(c.performance!==undefined){
          if(!response?.ok()||page.url()!==origin+c.path)throw Error('LAB_NAVIGATION_BLOCKED');
          const lab=await measureGuardedLab(context,page,origin+c.path,c.performance,guard);
          functionalChecks.push({id:c.id,status:'performance-audit',lab});
        }
        if(c.accessibility!==undefined){
          if(!response?.ok()||page.url()!==origin+c.path||!Array.isArray(c.accessibility.expectedFocus))throw Error('QBE_INVALID_ACCESSIBILITY_ORACLE');
          const audit=await auditAccessibility(page,{expectedFocus:c.accessibility.expectedFocus});
          functionalChecks.push({id:c.id,status:'accessibility-audit',audit});
        }
        if(c.id==='search'||c.id==='filters'){
          if(typeof c.value!=='string'||!c.value.trim())throw Error('QBE_INVALID_BROWSE_ORACLE');
          let selector=selectors[c.id];
          if(c.fingerprint!==undefined){
            const inspection=await inspectSelector(page,{...c.fingerprint,selector});
            const approval=c.selectorApproval;
            const approved=inspection.status==='review-required'&&approval?.origin===origin&&approval?.path===c.path&&approval?.id===c.id&&approval?.previous===selector&&approval?.candidate===inspection.candidate;
            if(inspection.status!=='unchanged'&&!approved){functionalChecks.push({id:c.id,status:'blocked',selectorInspection:inspection});continue;}
            if(approved)selector=inspection.candidate;
            functionalChecks.push({id:c.id,status:'selector-audit',previous:selectors[c.id],selected:selector,approved:!!approved});
          }
          const control=page.locator(selector);
          if(c.id==='search')await control.fill(c.value);else await control.selectOption(c.value);
        }
        const actual=await page.locator(selectors.results).innerText({timeout:3000});
        functionalChecks.push({id:c.id,status:response?.ok()&&actual.trim()===c.expectedText.trim()?'passed':'failed'});
      }
    }
    const journeyExecution=executeJourney==='browse'?{id:'QCA-JOURNEY-BROWSE',mode:'read-only-observation',checks:['search','filters','product'].map(id=>({id,status:snapshots.some(s=>s.capabilities.includes(id))?'observed':'not-observed'})),functionalAssertions:functionalChecks!==null,functionalChecks}:null;
    console.log(JSON.stringify({kind:'competitive-discovery-v1',platform:detectPlatform(snapshots.flatMap(s=>s.signals)),graph,plan,journeys:buildJourneys(plan),journeyExecution,pagesAttempted:attempted.size,adapters:snapshots.map(({url,adapter,selectors})=>({url,adapter,selectors}))}));
    return 0;
  }
  const platform = await page.evaluate(() => {
    if (window.Shopify) return 'Shopify';
    const gen = document.querySelector('meta[name=generator]')?.getAttribute('content') || '';
    return document.body.className.includes('woocommerce') || /woocommerce/i.test(gen) ? 'WooCommerce' : null;
  });
  if (platform) notes.push('Πλατφόρμα: ' + platform);
  const preset = PRESETS[platform] || {};

  const cfg = {};
  cfg.search = (await firstMatch(page, SEARCH)) || (preset.search && (await vis(page, preset.search)) ? preset.search : null);
  cfg.cart = await firstMatch(page, CART_LINK);
  await page.locator(PRODUCT.join(', ')).first().waitFor({ state: 'attached', timeout: 6000 }).catch(() => {});
  cfg.product = await bestProduct(page);
  if (!cfg.product && preset.product) cfg.product = preset.product;
  if (!(await vis(page, cfg.product || 'x-none'))) {
    const links = await page.$$eval('nav a[href], header a[href]', as => [...new Set(as.map(a => a.href))].slice(0, 12));
    for (const l of links.filter(l => l.startsWith(origin)).slice(0, 3)) {
      await page.goto(l, { waitUntil: 'domcontentloaded' }).catch(() => {});
      await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
      const found = await bestProduct(page);
      if (found) { cfg.product = found; break; }
    }
  }
  if (cfg.product) {
    const href = await page.locator(cfg.product).first().getAttribute('href').catch(() => null);
    if (href) {
      await page.goto(new URL(href, page.url()).href, { waitUntil: 'domcontentloaded' }).catch(() => {});
      await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
      if (await blocked(page)) notes.push('Η σελίδα προϊόντος έδειξε έλεγχο ασφαλείας: το κουμπί προσθήκης δεν βρέθηκε.');
      else {
        cfg.add = await firstMatch(page, ADD_SELECTORS);
        if (!cfg.add) {
          const texts = await page.$$eval('button, a, input[type=submit]', els => els.filter(e => e.offsetParent !== null)
            .map(e => ({ tag: e.tagName.toLowerCase(), text: (e.innerText || e.value || '').trim() })).filter(x => x.text && x.text.length < 40));
          const hit = texts.find(x => ADD_TEXT.test(x.text));
          if (hit) cfg.add = hit.tag === 'input' ? 'input[type=submit]' : hit.tag + ":has-text('" + q(hit.text) + "')";
        }
        if (!cfg.add && preset.addToCart) cfg.add = preset.addToCart;
        cfg.cart = cfg.cart || (await firstMatch(page, CART_LINK));
      }
    }
  }
  let cartPath = null;
  for (const p of CART_PATHS) {
    const r = await page.goto(origin + p, { waitUntil: 'domcontentloaded' }).catch(() => null);
    const here = new URL(page.url()).pathname.replace(/\/$/, '');
    if (r && r.status() < 400 && here === p.replace(/\/$/, '') && !/404|not found|δεν βρέθηκε/i.test(await page.title())) { cartPath = p; break; }
  }
  if (!cartPath && preset.cartPath) cartPath = preset.cartPath;
  if (cartPath) {
    await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
    cfg.checkout = await firstMatch(page, CHECKOUT);
  }
  if (!cfg.checkout && preset.checkout) cfg.checkout = preset.checkout;
  for (const k of Object.keys(cfg)) if (!cfg[k]) delete cfg[k];

  const found = Object.keys(cfg);
  if(flags.includes('--qbe-json')){
    console.log(JSON.stringify({kind:'qbe-selector-discovery-v1',selectors:Object.fromEntries(found.map(k=>[k,{selector:cfg[k],source:'discover-site.mjs',verification:'candidate_requires_review'}])),missing:['search','product','add','cart','checkout'].filter(k=>!cfg[k])}));
    return cfg.product ? 0 : 1;
  }
  console.log(JSON.stringify(cfg, null, 2));
  for (const n of notes) console.log('• ' + n);
  for (const k of ['search', 'product', 'add', 'cart', 'checkout']) if (!cfg[k]) console.log('• Δεν βρέθηκε: ' + k + ' (συμπλήρωσέ το χειροκίνητα)');

  if (engagement) {
    const sel = engagement.journey.selectors, filled = [];
    for (const k of found) if (sel[k] === 'TODO') { sel[k] = cfg[k]; filled.push(k); }
    fs.writeFileSync(engagement.file, JSON.stringify(engagement.cfg, null, 2) + '\n', { mode: 0o600 });
    const left = Object.keys(sel).filter(k => sel[k] === 'TODO');
    console.log('✓ Γράφτηκαν στο ' + path.relative(process.cwd(), engagement.file) + ': ' + (filled.join(', ') || 'τίποτα νέο'));
    console.log(left.length ? '• Παραμένουν TODO (θέλουν ανθρώπινη επιβεβαίωση): ' + left.join(', ') : '• Δεν έμεινε TODO στους selectors.');
    console.log('Επόμενο: npm run preflight -- ' + path.relative(process.cwd(), path.dirname(engagement.file)) + ' --online');
  }
  return cfg.product ? 0 : 1;
} finally { await browser.close(); }
}});
if(outcome.status!=='EXECUTED') throw Error('QBE_RESERVATION_DENIED');
process.exitCode=outcome.result;
} finally {store.close();}
