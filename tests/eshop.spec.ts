import { test, expect } from '@playwright/test';
import fs from 'fs';
const cfg = JSON.parse(fs.readFileSync('sites.json', 'utf8'));
const S = { ...cfg, baseURL: process.env.SITE_URL || cfg.baseURL };
const origin = new URL(S.baseURL).origin;

test.describe(S.name, () => {
  test('αρχική: φορτώνει χωρίς σφάλματα', async ({ page }) => {
    const errors: string[] = [], bad: string[] = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('response', r => { if (r.status() >= 400 && r.url().startsWith(origin)) bad.push(r.status() + ' ' + r.url()); });
    const resp = await page.goto(S.baseURL);
    expect(resp?.status()).toBeLessThan(400);
    await page.waitForLoadState('networkidle').catch(() => {});
    const broken = await page.$$eval('img', imgs => imgs
      .filter(i => i.loading !== 'lazy' && i.complete && i.naturalWidth === 0 && i.src).map(i => i.src));
    expect.soft(errors, 'JS σφάλματα').toEqual([]);
    expect.soft(bad, 'αιτήματα με σφάλμα').toEqual([]);
    expect.soft(broken, 'σπασμένες εικόνες').toEqual([]);
    expect(await page.title(), 'τίτλος σελίδας').not.toBe('');
  });

  test('εσωτερικοί σύνδεσμοι', async ({ page, request }) => {
    await page.goto(S.baseURL);
    const links = await page.$$eval('a[href]', as => as.map(a => (a as HTMLAnchorElement).href));
    const uniq = [...new Set(links.filter(l => l.startsWith(origin) && !l.includes('#')))].slice(0, 30);
    const bad: string[] = [];
    for (const l of uniq) { const r = await request.get(l); if (r.status() >= 400) bad.push(r.status() + ' ' + l); }
    expect(bad, 'σπασμένοι σύνδεσμοι').toEqual([]);
  });

  test('αναζήτηση', async ({ page }) => {
    await page.goto(S.baseURL);
    const box = page.locator(S.search).first();
    test.skip(await box.count() === 0, 'δεν βρέθηκε πεδίο αναζήτησης');
    await box.fill(S.searchTerm || 'a');
    await box.press('Enter');
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator(S.product).first(), 'αποτελέσματα αναζήτησης').toBeVisible();
  });

  test('προϊόν → καλάθι', async ({ page }) => {
    await page.goto(S.baseURL);
    const prod = page.locator(S.product).first();
    test.skip(await prod.count() === 0, 'δεν βρέθηκε προϊόν');
    await prod.click();
    await page.waitForLoadState('domcontentloaded');
    const title = ((await page.locator('h1').first().textContent()) || '').trim().slice(0, 20);
    await expect(page.locator('body'), 'τιμή στη σελίδα προϊόντος').toContainText(/[€$£]\s?\d|\d\s?[€$£]/);
    const add = page.locator(S.addToCart).first();
    await expect(add, 'κουμπί προσθήκης').toBeVisible();
    await add.click();
    await page.waitForTimeout(1500);
    await page.goto(origin + (S.cartPath || '/cart'));
    if (title) await expect(page.locator('body'), 'το προϊόν στο καλάθι').toContainText(title);
  });
});
