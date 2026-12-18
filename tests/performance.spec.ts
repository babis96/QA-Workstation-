import { test, expect } from '@playwright/test';
import { loadSites, off } from './helpers';

// Οι κοινόχρηστοι runners του CI είναι αργοί: τα όρια είναι ελαστικά και μπορούν να αλλάξουν ανά site (thresholds).
for (const S of loadSites()) {
  test.describe(`${S.name} · performance`, () => {
    test.skip(off(S, 'performance'), 'απενεργοποιημένο στο sites.json');

    test('αρχική: LCP, CLS, TTFB', async ({ page }) => {
      await page.addInitScript(() => {
        (window as any).__m = { lcp: 0, cls: 0 };
        new PerformanceObserver(l => { for (const e of l.getEntries()) (window as any).__m.lcp = e.startTime; })
          .observe({ type: 'largest-contentful-paint', buffered: true });
        new PerformanceObserver(l => { for (const e of l.getEntries() as any[]) if (!e.hadRecentInput) (window as any).__m.cls += e.value; })
          .observe({ type: 'layout-shift', buffered: true });
      });
      await page.goto(S.baseURL, { waitUntil: 'load' });
      await page.waitForTimeout(3000);
      const m = await page.evaluate(() => {
        const n = performance.getEntriesByType('navigation')[0] as any;
        return { ...(window as any).__m, ttfb: n.responseStart };
      });
      const t = { lcp: 4000, cls: 0.25, ttfb: 1800, ...(S.thresholds || {}) };
      test.info().annotations.push({ type: 'μετρήσεις', description: `LCP ${Math.round(m.lcp)}ms, CLS ${m.cls.toFixed(3)}, TTFB ${Math.round(m.ttfb)}ms` });
      expect.soft(m.lcp, `LCP (όριο ${t.lcp}ms)`).toBeLessThan(t.lcp);
      expect.soft(m.cls, `CLS (όριο ${t.cls})`).toBeLessThan(t.cls);
      expect.soft(m.ttfb, `TTFB (όριο ${t.ttfb}ms)`).toBeLessThan(t.ttfb);
    });
  });
}
