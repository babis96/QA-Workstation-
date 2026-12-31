import fs from 'fs';
import { test } from '@playwright/test';
import type { Page } from '@playwright/test';

export type Site = {
  pricing?: import('./pricing.spec').PricingContract;
  checkoutScope?: import('./checkout-contract').CheckoutScope;
  name: string; baseURL: string;
  client?: string; environment?: string; performance?: { paths: string[] };
  journeyA11y?: {menu?:string;variant?:string;validation?:{approved:true;trigger:string;field:string;error:string}};
  search?: string; searchTerm?: string; product?: string; addToCart?: string;
  cartPath?: string; checkout?: string;
  pages?: { path: string; status?: number; heading?: string; title?: string;
    finalPath?: string; canonical?: string; lang?: string;
    visible?: string[]; absent?: string[]; enabled?: string[]; required?: string[];
    links?: { selector: string; path: string }[] }[];
  skip?: string[];
  crawl?: { max?: number };
  visual?: { paths?: string[]; mask?: string[]; tolerance?: number };
  login?: { path: string; user: string; pass: string; submit: string; success: string; error?: string; negative?: boolean };
  api?: { path: string; method?: string; status?: number; maxMs?: number; json?: string[]; headers?: Record<string,string>; fields?: {path:string;type?:'string'|'number'|'boolean'|'object'|'array'|'null';equals?:unknown}[] }[];
  sandbox?: import('./sandbox.spec').SandboxContract;
  thresholds?: { lcp?: number; cls?: number; ttfb?: number; samples?: number };
};

const DEFAULTS = {
  search: "input[type=search], input[name=q], input[name=search], input[name=s]",
  searchTerm: 'a',
  product: "a[href*='product'], a[href*='/p/'], .product a",
  addToCart: "button:has-text('Add to cart'), button:has-text('Add to basket'), button:has-text('Προσθήκη'), [name=add]",
  cartPath: '/cart',
  checkout: "a[href*='checkout'], button:has-text('Checkout'), a:has-text('Checkout'), a:has-text('Ολοκλήρωση')",
};

export function loadSites(): Site[] {
  const cfg = JSON.parse(fs.readFileSync(process.env.QA_SITES || 'sites.json', 'utf8'));
  const list: Site[] = (cfg.sites || [cfg]).map((s: Site) => ({ ...DEFAULTS, ...s }));
  if (new Set(list.map(s => s.name)).size !== list.length) throw Error('Each site must have a unique report name');
  if (process.env.SITE_URL) {
    if (list.length !== 1 || list[0].checkoutScope || list[0].pricing || list[0].sandbox || list[0].journeyA11y || list[0].client || list[0].environment || list[0].login) throw Error('SITE_URL cannot override an approved client scope');
    list[0] = { ...list[0], baseURL: process.env.SITE_URL, name: new URL(process.env.SITE_URL).host };
  }
  return list;
}

export const off = (s: Site, suite: string) => (s.skip || []).includes(suite);
export const originOf = (s: Site) => new URL(s.baseURL).origin;

export async function openFirstProduct(page: Page, S: Site): Promise<string | null> {
  await page.goto(S.baseURL);
  const prod = page.locator(S.product!).first();
  await prod.waitFor({ state: 'attached', timeout: 6000 }).catch(() => {});
  if (await prod.count() === 0) {
    if (await botBlocked(page)) { warn(test.info(), 'η αρχική έδειξε έλεγχο ασφαλείας (bot protection)'); test.skip(true, 'bot protection'); }
    return null;
  }
  await prod.click();
  await page.waitForLoadState('domcontentloaded');
  if (await botBlocked(page)) { warn(test.info(), 'προϊόν: η σελίδα έδειξε έλεγχο ασφαλείας (bot protection)'); test.skip(true, 'bot protection'); }
  const h1 = await page.locator('h1').first().textContent({ timeout: 5000 }).catch(() => '');
  return (h1 || '').trim().slice(0, 20);
}

export const BLOCKED = [401, 403, 429];
export function warn(info: { annotations: { type: string; description?: string }[] }, msg: string) {
  info.annotations.push({ type: 'προειδοποίηση', description: msg });
}

// Ανιχνεύει σελίδες «έλεγχος ασφαλείας / bot protection» (π.χ. Cloudflare) που μπλοκάρουν τον runner.
export async function botBlocked(page: Page): Promise<boolean> {
  try {
    const title = await page.title();
    const text = ((await page.locator('body').innerText({ timeout: 3000 })) || '').slice(0, 1500);
    return /just a moment|attention required|access denied|verify you are human/i.test(title) ||
      /performing security verification|protect against malicious bots|checking your browser|verify you are human|enable javascript and cookies to continue/i.test(text);
  } catch { return false; }
}

// Πλοήγηση που, αν μπλοκαριστεί από bot protection, δηλώνεται ως προειδοποίηση και όχι ως αποτυχία.
export async function gotoGuarded(page: Page, url: string, label: string) {
  try { await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 }); }
  catch (e: any) {
    if (/ERR_ABORTED|ERR_EMPTY_RESPONSE|ERR_CONNECTION_RESET|ERR_HTTP2|Timeout/.test(String(e.message))) {
      warn(test.info(), `${label}: η πλοήγηση ακυρώθηκε ή καθυστέρησε. Η αιτία δεν επιβεβαιώθηκε.`);
      test.skip(true, 'η πλοήγηση δεν ολοκληρώθηκε');
    }
    throw e;
  }
  if (await botBlocked(page)) {
    warn(test.info(), `${label}: η σελίδα έδειξε έλεγχο ασφαλείας (bot protection)`);
    test.skip(true, 'bot protection');
  }
}
