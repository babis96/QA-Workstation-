import { test, expect } from '@playwright/test';
import { loadSites, off, openFirstProduct } from './helpers';

const VIEWPORTS = [{ w: 375, h: 800 }, { w: 768, h: 1024 }, { w: 1280, h: 800 }];

for (const S of loadSites()) {
  test.describe(`${S.name} · responsive`, () => {
    test.skip(off(S, 'responsive'), 'απενεργοποιημένο στο sites.json');

    test('χωρίς οριζόντιο scroll σε 375 / 768 / 1280px', async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'μόνο desktop');
      const bad: string[] = [];
      for (const v of VIEWPORTS) {
        await page.setViewportSize({ width: v.w, height: v.h });
        await page.goto(S.baseURL);
        await page.waitForLoadState('domcontentloaded');
        const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        if (over > 1) bad.push(`αρχική @${v.w}px: +${over}px`);
        await testInfo.attach(`αρχική-${v.w}`, { body: await page.screenshot(), contentType: 'image/png' });
      }
      const title = await openFirstProduct(page, S);
      if (title !== null) {
        for (const v of VIEWPORTS) {
          await page.setViewportSize({ width: v.w, height: v.h });
          await page.reload();
          const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
          if (over > 1) bad.push(`προϊόν @${v.w}px: +${over}px`);
        }
      }
      expect(bad, 'οριζόντια υπερχείλιση').toEqual([]);
    });
  });
}
