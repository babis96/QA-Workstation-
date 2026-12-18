import { test, expect } from '@playwright/test';
import { loadSites, off, originOf, openFirstProduct, gotoGuarded, botBlocked, BLOCKED, warn } from './helpers';

for (const S of loadSites()) {
  const origin = originOf(S);
  test.describe(`${S.name} · smoke`, () => {
    test.skip(off(S, 'smoke'), 'απενεργοποιημένο στο sites.json');

    test('αρχική: φορτώνει χωρίς σφάλματα', async ({ page }) => {
      const errors: string[] = [], bad: string[] = [];
      page.on('pageerror', e => errors.push(e.message));
      const blocked: string[] = [];
      page.on('response', r => { if (r.status() >= 400 && r.url().startsWith(origin)) (BLOCKED.includes(r.status()) ? blocked : bad).push(r.status() + ' ' + r.url()); });
      const resp = await page.goto(S.baseURL);
      expect(resp?.status()).toBeLessThan(400);
      await page.waitForLoadState('networkidle').catch(() => {});
      const broken = await page.$$eval('img', imgs => imgs
        .filter(i => i.loading !== 'lazy' && i.complete && i.naturalWidth === 0 && i.src).map(i => i.src));
      expect.soft(errors, 'JS σφάλματα').toEqual([]);
      expect.soft(bad, 'αιτήματα με σφάλμα').toEqual([]);
      const realBroken = broken.filter(u => !blocked.some(b => b.endsWith(' ' + u)));
      expect.soft(realBroken, 'σπασμένες εικόνες').toEqual([]);
      if (blocked.length) warn(test.info(), `${blocked.length} αιτήματα με 401/403/429 (π.χ. ${blocked[0]})`);
      expect(await page.title(), 'τίτλος σελίδας').not.toBe('');
    });

    test('εσωτερικοί σύνδεσμοι', async ({ page, request }) => {
      await page.goto(S.baseURL);
      const links = await page.$$eval('a[href]', as => as.map(a => (a as HTMLAnchorElement).href));
      const uniq = [...new Set(links.filter(l => l.startsWith(origin) && !l.includes('#')))].slice(0, 30);
      const bad: string[] = [];
      const blocked: string[] = [];
      for (const l of uniq) {
        let r = await request.get(l);
        if (r.status() >= 400) { await page.waitForTimeout(700); r = await request.get(l); }
        if (r.status() >= 400) (BLOCKED.includes(r.status()) ? blocked : bad).push(r.status() + ' ' + l);
      }
      if (blocked.length) warn(test.info(), `${blocked.length} σύνδεσμοι με 401/403/429 (π.χ. ${blocked[0]})`);
      expect(bad, 'σπασμένοι σύνδεσμοι').toEqual([]);
    });

    test('αναζήτηση', async ({ page }) => {
      await page.goto(S.baseURL);
      const box = page.locator(S.search!).first();
      test.skip(await box.count() === 0, 'δεν βρέθηκε πεδίο αναζήτησης');
      await box.fill(S.searchTerm || 'a');
      await box.press('Enter');
      await page.waitForLoadState('domcontentloaded');
      await expect(page.locator(S.product!).first(), 'αποτελέσματα αναζήτησης').toBeVisible();
    });

    test('προϊόν → καλάθι', async ({ page }) => {
      const title = await openFirstProduct(page, S);
      if (await botBlocked(page)) { warn(test.info(), 'προϊόν: η σελίδα έδειξε έλεγχο ασφαλείας (bot protection)'); test.skip(true, 'bot protection'); }
      test.skip(title === null, 'δεν βρέθηκε προϊόν');
      await expect(page.locator('body'), 'τιμή στη σελίδα προϊόντος').toContainText(/[€$£]\s?\d|\d\s?[€$£]/);
      const add = page.locator(S.addToCart!).first();
      await expect(add, 'κουμπί προσθήκης').toBeVisible();
      await add.click();
      await page.waitForTimeout(1500);
      await gotoGuarded(page, origin + S.cartPath!, 'καλάθι');
      if (title) await expect(page.locator('body'), 'το προϊόν στο καλάθι').toContainText(title);
    });
  });
}
