import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { botBlocked } from './helpers';
import { withReservedRunner } from '../lib/qbe-reserved-runner.mjs';

export type CheckoutScope = {
  clientId: string; environment: string; revision: string;
  journeys: {
    id: string; required: boolean; path: string; sku: string; variant: string;
    quantity: number; subtotal: string; currency: string; approvedOn: string;
    selectors: Record<'search' | 'product' | 'variant' | 'quantity' | 'add' | 'cart' |
      'sku' | 'cartVariant' | 'cartQuantity' | 'subtotal' | 'currency' | 'checkout' | 'form', string>;
  }[];
};

export function registerCheckout(site: { name: string; baseURL: string }, scope: CheckoutScope) {
  if (![scope.clientId, scope.environment, scope.revision].every(Boolean) || !scope.journeys.length)
    throw Error('Checkout scope needs client, environment, revision and journeys');
  for (const j of scope.journeys) {
    const url = new URL(j.path, site.baseURL);
    const selectors = ['search','product','variant','quantity','add','cart','sku','cartVariant','cartQuantity','subtotal','currency','checkout','form'] as const;
    if (typeof j.required !== 'boolean' || !j.sku?.trim() || !j.variant?.trim() || !j.subtotal?.trim() ||
        !/^[A-Z]{3}$/.test(j.currency) || !/^\d{4}-\d{2}-\d{2}$/.test(j.approvedOn) ||
        selectors.some(k => !j.selectors?.[k]?.trim())) throw Error('Incomplete checkout scope: ' + j.id);
    if (url.origin !== new URL(site.baseURL).origin || !j.id || !Number.isInteger(j.quantity) || j.quantity < 1)
      throw Error('Invalid checkout journey ' + j.id);
    const metadata = { client: scope.clientId, environment: scope.environment, revision: scope.revision,
      id: j.id, required: j.required, origin: url.origin, path: j.path, sku: j.sku, variant: j.variant,
      quantity: j.quantity, subtotal: j.subtotal, currency: j.currency, approvedOn: j.approvedOn };
    test(j.id, { annotation: { type: 'checkout-scope', description: JSON.stringify(metadata) } }, async ({ browser, contextOptions }) => {
      test.skip(!j.required, 'OUT-OF-SCOPE · εκτός ανάθεσης');
      await withReservedRunner(url.href, async ({guard: installGuard}) => {
      const context = await browser.newContext({...contextOptions,serviceWorkers:'block'});
      try {
      await installGuard(context);
      const page = await context.newPage();
      const s = j.selectors;
      async function guard(page: Page) {
        if (await botBlocked(page)) test.skip(true, 'BLOCKED · φραγή πρόσβασης');
      }
      await test.step('Αναζήτηση προϊόντος', async () => {
        await page.goto(url.href);
        await guard(page);
        await page.locator(s.search).fill(j.sku);
        await page.locator(s.search).press('Enter');
        await page.locator(s.product).click();
      });
      await test.step('Επιλογή και προσθήκη', async () => {
        await guard(page);
        await page.locator(s.variant).selectOption(j.variant);
        await page.locator(s.quantity).fill(String(j.quantity));
        await page.locator(s.add).click();
        await page.locator(s.cart).click();
        await guard(page);
      });
      await test.step('Έλεγχος γραμμής καλαθιού', async () => {
        await expect(page.locator(s.sku), 'CART-SKU · SKU ' + j.sku).toHaveText(j.sku);
        await expect(page.locator(s.cartVariant), 'CART-VARIANT · παραλλαγή ' + j.variant).toHaveText(j.variant);
        await expect(page.locator(s.cartQuantity), 'CART-QUANTITY · ποσότητα ' + j.quantity).toHaveText(String(j.quantity));
        await expect(page.locator(s.currency), 'CART-CURRENCY · νόμισμα ' + j.currency).toHaveText(j.currency);
        await expect(page.locator(s.subtotal), 'CART-SUBTOTAL · υποσύνολο ' + j.subtotal).toHaveText(j.subtotal);
      });
      await test.step('Πρόσβαση στη φόρμα checkout', async () => {
        await expect(page.locator(s.checkout), 'CHECKOUT-ENTRY · λείπει η είσοδος checkout').toBeVisible();
        await page.locator(s.checkout).click();
        await guard(page);
        await expect(page.locator(s.form), 'CHECKOUT-FORM · φόρμα checkout').toBeVisible();
      });
      } finally { await context.close(); }
      });
    });
  }
}
