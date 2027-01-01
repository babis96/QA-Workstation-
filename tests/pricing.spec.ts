import {recordBrowserEvidence} from './browser-evidence';
import { expect, test } from '@playwright/test';
import { loadSites, off } from './helpers';

const amounts = ['subtotal', 'discount', 'net', 'vat', 'shipping', 'total'] as const;
type Amount = typeof amounts[number];
export type PricingContract = {
  rule: string;
  cases: Array<{ id: string; page: string; api: string; sku: string; quantity: number;
    coupon: string; expected: Record<Amount, number> }>;
  selectors: Record<Amount | 'quantity' | 'coupon' | 'apply' | 'ready', string>;
};

// Visible EUR prices with comma or dot decimals, no grouping. Compare as integer cents.
function cents(text: string): number {
  const match = /^(\d+)[,.](\d{2})$/.exec(text.replace(/EUR|€/g, '').trim());
  if (!match) throw Error('Μη έγκυρο ποσό EUR: ' + text);
  return Number(match[1]) * 100 + Number(match[2]);
}

for (const site of loadSites()) {
  const contract = site.pricing;
  if (!contract || process.env.SITE_URL) continue;
  test.describe(site.name + ' · τιμολόγηση', () => {
    test.skip(off(site, 'pricing'), 'εκτός ανάθεσης');
    for (const c of contract.cases) test(c.id, async ({ page, browser }, info) => {
      recordBrowserEvidence(browser,page,info);
      const uiURL = new URL(c.page, site.baseURL), apiURL = new URL(c.api, site.baseURL);
      const origin = new URL(site.baseURL).origin;
      if (uiURL.origin !== origin || apiURL.origin !== origin) throw Error('Pricing URLs must belong to this site');
      if (!Number.isSafeInteger(c.quantity) || c.quantity < 1 || amounts.some(k => !Number.isSafeInteger(c.expected[k])))
        throw Error('Invalid approved pricing case: ' + c.id);
      await page.goto(uiURL.href);
      const sel = contract.selectors;
      await page.locator(sel.quantity).fill(String(c.quantity));
      await page.locator(sel.coupon).fill(c.coupon);
      await page.locator(sel.apply).click();
      await expect(page.locator(sel.ready)).toBeVisible();
      const response = await page.request.get(apiURL.href, { params: { sku:c.sku, quantity:c.quantity, coupon:c.coupon } });
      expect(response.status(), 'Pricing API').toBe(200);
      const quote = await response.json();
      expect(quote.currency).toBe('EUR');
      const rows = [];
      for (const field of amounts) {
        expect(Number.isSafeInteger(quote[field]), field + ' API cents').toBe(true);
        rows.push({ field, expected:c.expected[field], ui:cents(await page.locator(sel[field]).innerText()), api:quote[field], currency:quote.currency, precision:2 });
      }
      info.annotations.push({ type:'pricing', description:JSON.stringify({ id:c.id, sku:c.sku, quantity:c.quantity, coupon:c.coupon, currency:quote.currency, precision:2, rule:contract.rule, rows }) });
      for (const row of rows) {
        expect.soft(row.ui, row.field + ' UI').toBe(row.expected);
        expect.soft(row.api, row.field + ' API').toBe(row.expected);
      }
    });
  });
}
