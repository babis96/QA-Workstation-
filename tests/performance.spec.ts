import { test, expect } from '@playwright/test';
import { loadSites, off, warn, botBlocked } from './helpers';

const median = (a: number[]) => {
  const s = [...a].sort((x, y) => x - y), m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

// Κάθε μέτρηση γίνεται σε νέο, «κρύο» context και συγκρίνεται η ΔΙΑΜΕΣΟΣ (ΤΒ-012): μία αργή φόρτωση
// του runner δεν δίνει πια ψεύτικη αποτυχία. Οι κοινόχρηστοι runners είναι αργοί, γι' αυτό τα όρια είναι ελαστικά.
for (const S of loadSites()) {
  test.describe(`${S.name} · performance`, () => {
    test.skip(off(S, 'performance'), 'απενεργοποιημένο στο sites.json');

    const pages = S.performance?.paths ?? [S.baseURL];
    for (const target of pages) test(`${target}: LCP, CLS, TTFB (διάμεσος)`, async ({ browser }, testInfo) => {
      const n = S.thresholds?.samples ?? 3;
      if (!Number.isInteger(n) || n < 3 || n > 7 || n % 2 === 0) throw Error('samples must be 3, 5 or 7');
      test.setTimeout(n * 20000);
      const targetURL = new URL(target, S.baseURL);
      if (targetURL.origin !== new URL(S.baseURL).origin) throw Error('performance target outside site origin');
      const use = testInfo.project.use as any;
      const opts = { viewport: use.viewport, userAgent: use.userAgent, deviceScaleFactor: use.deviceScaleFactor, isMobile: use.isMobile, hasTouch: use.hasTouch,
        ...(use.storageState ? { storageState: use.storageState } : {}) };
      const runs: { lcp: number; cls: number; ttfb: number }[] = [];
      for (let i = 0; i < n; i++) {
        const ctx = await browser.newContext(opts);
        const page = await ctx.newPage();
        try {
          await page.addInitScript(() => {
            (window as any).__m = { lcp: 0, cls: 0 };
            new PerformanceObserver(l => { for (const e of l.getEntries()) (window as any).__m.lcp = e.startTime; })
              .observe({ type: 'largest-contentful-paint', buffered: true });
            new PerformanceObserver(l => { for (const e of l.getEntries() as any[]) if (!e.hadRecentInput) (window as any).__m.cls += e.value; })
              .observe({ type: 'layout-shift', buffered: true });
          });
          await page.goto(targetURL.href, { waitUntil: 'load' });
          await page.waitForTimeout(2500);
          if (await botBlocked(page)) {
            warn(test.info(), 'performance: η σελίδα έδειξε έλεγχο ασφαλείας, οι μετρήσεις δεν είναι αξιόπιστες');
            test.skip(true, 'bot protection');
          }
          runs.push(await page.evaluate(() => {
            const nav = performance.getEntriesByType('navigation')[0] as any;
            return { ...(window as any).__m, ttfb: nav.responseStart };
          }));
        } finally { await ctx.close(); }
      }
      if (runs.some(r => !Number.isFinite(r.lcp) || r.lcp <= 0 || !Number.isFinite(r.cls) || !Number.isFinite(r.ttfb) || r.ttfb <= 0)) throw Error('Μη έγκυρη μέτρηση απόδοσης');
      const m = { lcp: median(runs.map(r => r.lcp)), cls: median(runs.map(r => r.cls)), ttfb: median(runs.map(r => r.ttfb)) };
      const t = { lcp: 4000, cls: 0.25, ttfb: 1800, ...(S.thresholds || {}) };
      testInfo.annotations.push({ type: 'μετρήσεις', description: `LCP ${Math.round(m.lcp)}ms, CLS ${m.cls.toFixed(3)}, TTFB ${Math.round(m.ttfb)}ms (διάμεσος ${runs.length} μετρήσεων)` });
      testInfo.annotations.push({ type: 'performance-samples', description: JSON.stringify({ target: targetURL.pathname + targetURL.search, origin: targetURL.origin, environment: S.checkoutScope?.environment ?? S.environment ?? null, client: S.checkoutScope?.clientId ?? S.client ?? null, browser: browser.version(), project: testInfo.project.name, config: opts, n, thresholds: {lcp:t.lcp,cls:t.cls,ttfb:t.ttfb}, runs, medians: m }) });
      expect.soft(m.lcp, `LCP διάμεσος (όριο ${t.lcp}ms)`).toBeLessThan(t.lcp);
      expect.soft(m.cls, `CLS διάμεσος (όριο ${t.cls})`).toBeLessThan(t.cls);
      expect.soft(m.ttfb, `TTFB διάμεσος (όριο ${t.ttfb}ms)`).toBeLessThan(t.ttfb);
    });
  });
}
