import { test, expect } from '@playwright/test';
import { loadSites, off, originOf } from './helpers';

for (const S of loadSites()) {
  test.describe(`${S.name} · seo`, () => {
    test.skip(off(S, 'seo'), 'απενεργοποιημένο στο sites.json');

    test('βασικά στοιχεία SEO στην αρχική', async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'μόνο desktop');
      await page.goto(S.baseURL);
      const title = await page.title();
      expect.soft(title.length, 'μήκος τίτλου (10-70)').toBeGreaterThanOrEqual(10);
      expect.soft(title.length, 'μήκος τίτλου (10-70)').toBeLessThanOrEqual(70);
      const desc = await page.locator('meta[name=description]').getAttribute('content');
      expect.soft((desc || '').length, 'meta description').toBeGreaterThan(30);
      expect.soft(await page.locator('h1').count(), 'ακριβώς ένα h1').toBe(1);
      expect.soft(await page.locator('html').getAttribute('lang'), 'lang στο html').toBeTruthy();
      expect.soft(await page.locator('link[rel=canonical]').count(), 'canonical').toBeGreaterThan(0);
      expect.soft(await page.locator('meta[name=viewport]').count(), 'viewport meta').toBeGreaterThan(0);
      const noAlt = await page.locator('img:not([alt])').count();
      expect.soft(noAlt, 'εικόνες χωρίς alt').toBe(0);
    });

    test('robots.txt και sitemap.xml', async ({ request }, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'μόνο desktop');
      const o = originOf(S);
      const robots = await request.get(o + '/robots.txt');
      expect.soft(robots.status(), 'robots.txt').toBeLessThan(400);
      const sm = await request.get(o + '/sitemap.xml');
      expect.soft(sm.status(), 'sitemap.xml').toBeLessThan(400);
    });
  });
}
