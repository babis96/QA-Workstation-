import {recordBrowserEvidence} from './browser-evidence';
import { test, expect } from '@playwright/test';
import { loadSites, off, originOf, openFirstProduct, gotoGuarded, botBlocked, warn } from './helpers';

// Δεν υποβάλλει ποτέ παραγγελία: φτάνει μέχρι τη φόρμα και ελέγχει μόνο τη δομή της.
import { registerCheckout } from './checkout-contract';

for (const S of loadSites()) {
  if (S.checkoutScope && !process.env.SITE_URL) {
    test.describe(S.name + ' · checkout', () => registerCheckout(S, S.checkoutScope!));
    continue;
  }
  test.describe(`${S.name} · checkout`, () => {
    test.skip(off(S, 'checkout'), 'απενεργοποιημένο στο sites.json');

    test('καλάθι → φόρμα checkout', async ({ page, browser }, info) => {
      recordBrowserEvidence(browser,page,info);
      const title = await openFirstProduct(page, S);
      if (await botBlocked(page)) { warn(test.info(), 'προϊόν: η σελίδα έδειξε έλεγχο ασφαλείας (bot protection)'); test.skip(true, 'bot protection'); }
      test.skip(title === null, 'δεν βρέθηκε προϊόν');
      const add = page.locator(S.addToCart!).first();
      test.skip(await add.count() === 0, 'δεν βρέθηκε κουμπί προσθήκης');
      await add.click();
      await page.waitForTimeout(1500);
      await gotoGuarded(page, originOf(S) + S.cartPath!, 'καλάθι');
      const co = page.locator(S.checkout!).first();
      test.skip(await co.count() === 0, 'δεν βρέθηκε σύνδεσμος checkout');
      await co.click();
      await page.waitForLoadState('domcontentloaded');
      const fields = await page.locator('form input:not([type=hidden]), form select').count();
      expect(fields, 'πεδία φόρμας checkout').toBeGreaterThan(2);
      const required = await page.locator('[required], [aria-required="true"]').count();
      expect.soft(required, 'υποχρεωτικά πεδία στη φόρμα').toBeGreaterThan(0);
    });
  });
}
