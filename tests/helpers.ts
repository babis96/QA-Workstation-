import fs from 'fs';
import type { Page } from '@playwright/test';

export type Site = {
  name: string; baseURL: string;
  search?: string; searchTerm?: string; product?: string; addToCart?: string;
  cartPath?: string; checkout?: string;
  skip?: string[];
  crawl?: { max?: number };
  visual?: { paths?: string[]; mask?: string[]; tolerance?: number };
  login?: { path: string; user: string; pass: string; submit: string; success: string; error?: string; negative?: boolean };
  api?: { path: string; method?: string; status?: number; maxMs?: number; json?: string[] }[];
  thresholds?: { lcp?: number; cls?: number; ttfb?: number };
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
  const cfg = JSON.parse(fs.readFileSync('sites.json', 'utf8'));
  const list: Site[] = (cfg.sites || [cfg]).map((s: Site) => ({ ...DEFAULTS, ...s }));
  if (process.env.SITE_URL) {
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
  if (await prod.count() === 0) return null;
  await prod.click();
  await page.waitForLoadState('domcontentloaded');
  return ((await page.locator('h1').first().textContent()) || '').trim().slice(0, 20);
}

export const BLOCKED = [401, 403, 429];
export function warn(info: { annotations: { type: string; description?: string }[] }, msg: string) {
  info.annotations.push({ type: 'προειδοποίηση', description: msg });
}
