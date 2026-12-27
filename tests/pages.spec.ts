import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { botBlocked, loadSites, off } from './helpers';

for (const site of loadSites()) {
  // A URL override is a different target and cannot inherit client-specific expectations.
  const pages = process.env.SITE_URL ? [{ path: '/' }] : site.pages ?? [{ path: '/' }];
  for (const spec of pages) {
    const url = new URL(spec.path, site.baseURL);
    if (url.origin !== new URL(site.baseURL).origin) throw Error('Η σελίδα πρέπει να ανήκει στο ίδιο site');
    test.describe(site.name + ' · σελίδα ' + url.pathname + url.search, () => {
      test.skip(off(site, 'pages'), 'εκτός συμφωνημένης κάλυψης');
      test.beforeEach(async ({ page }) => {
        const response = await page.goto(url.href);
        test.skip(await botBlocked(page), 'Η επαλήθευση επισκέπτη εμπόδισε τον έλεγχο');
        expect(response?.status(), 'HTTP για ' + url.pathname).toBe(spec.status ?? 200);
      });
      const check = (title: string, verify: (page: Page) => Promise<void>) =>
        test(title, async ({ page }) => { await verify(page); });

      check('αναμενόμενη απόκριση και ορατό περιεχόμενο', async page => {
        await expect(page.locator('body')).toContainText(/\S/);
        await expect(page.locator('body')).toBeVisible();
      });
      check('τίτλος καρτέλας', page => expect(page).toHaveTitle(spec.title ?? /\S/));
      if (spec.finalPath !== undefined) check('τελικός προορισμός', page =>
        expect(page).toHaveURL(new URL(spec.finalPath!, url).href));
      if (spec.heading !== undefined) check('κύρια επικεφαλίδα', page =>
        expect(page.getByRole('heading', { level: 1, name: spec.heading, exact: true })).toBeVisible());
      if (spec.lang !== undefined) check('γλώσσα εγγράφου', page =>
        expect(page.locator('html')).toHaveAttribute('lang', spec.lang!));
      if (spec.canonical !== undefined) check('canonical URL', page =>
        expect(page.locator('link[rel~=canonical]')).toHaveJSProperty('href', new URL(spec.canonical!, url).href));
      for (const selector of spec.visible ?? []) check('ορατό στοιχείο ' + selector, page =>
        expect(page.locator(selector)).toBeVisible());
      for (const selector of spec.absent ?? []) check('απουσία στοιχείου ' + selector, page =>
        expect(page.locator(selector)).toHaveCount(0));
      for (const selector of spec.enabled ?? []) check('διαθέσιμη ενέργεια ' + selector, async page => {
        await expect(page.locator(selector)).toBeVisible();
        await expect(page.locator(selector)).toBeEnabled();
      });
      for (const selector of spec.required ?? []) check('υποχρεωτικό πεδίο ' + selector, page =>
        expect(page.locator(selector)).toHaveJSProperty('required', true));
      for (const link of spec.links ?? []) check('προορισμός συνδέσμου ' + link.selector, page =>
        expect(page.locator(link.selector)).toHaveJSProperty('href', new URL(link.path, url).href));
    });
  }
}
