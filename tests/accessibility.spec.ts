import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { loadSites, off } from './helpers';

for (const S of loadSites()) {
  test.describe(`${S.name} · accessibility`, () => {
    test.skip(off(S, 'accessibility'), 'απενεργοποιημένο στο sites.json');

    test('αρχική: χωρίς σοβαρές παραβιάσεις WCAG A/AA', async ({ page }) => {
      await page.goto(S.baseURL);
      await page.waitForLoadState('networkidle').catch(() => {});
      const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
      const serious = res.violations.filter(v => v.impact === 'serious' || v.impact === 'critical');
      const list = serious.map(v => `${v.impact}: ${v.id} (${v.nodes.length} στοιχεία) ${v.helpUrl}`);
      expect(list, 'σοβαρές παραβιάσεις προσβασιμότητας').toEqual([]);
    });
  });
}
