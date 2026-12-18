import { test, expect } from '@playwright/test';
import { loadSites, off, originOf, BLOCKED, warn } from './helpers';

const SKIP_EXT = /\.(pdf|zip|jpe?g|png|gif|webp|avif|svg|css|js|xml|mp4|ico)(\?|$)/i;

// Ανιχνεύει το site σελίδα-σελίδα (BFS, μόνο ίδιο domain) και ελέγχει κάθε σελίδα.
for (const S of loadSites()) {
  test.describe(`${S.name} · crawl`, () => {
    test.skip(off(S, 'crawl'), 'απενεργοποιημένο στο sites.json');

    test('ανίχνευση σελίδων', async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'μόνο desktop');
      test.setTimeout(240000);
      const origin = originOf(S), max = S.crawl?.max ?? 20;
      const queue = [S.baseURL], seen = new Set<string>();
      const problems: string[] = [], blocked: string[] = [];
      while (queue.length && seen.size < max) {
        const url = queue.shift()!;
        if (seen.has(url)) continue;
        seen.add(url);
        const errors: string[] = [];
        const onErr = (e: Error) => errors.push(e.message);
        page.on('pageerror', onErr);
        let status = 0;
        try { status = (await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 }))?.status() ?? 0; }
        catch { problems.push(`δεν φόρτωσε: ${url}`); page.off('pageerror', onErr); continue; }
        await page.waitForLoadState('load').catch(() => {});
        page.off('pageerror', onErr);
        if (BLOCKED.includes(status)) { blocked.push(`${status} ${url}`); continue; }
        if (status >= 400) { problems.push(`${status} ${url}`); continue; }
        if (!(await page.title()).trim()) problems.push(`χωρίς τίτλο: ${url}`);
        if (errors.length) problems.push(`JS σφάλμα (${errors[0].slice(0, 80)}): ${url}`);
        const links = await page.$$eval('a[href]', as => as.map(a => (a as HTMLAnchorElement).href));
        for (const l of links) {
          const u = l.split('#')[0];
          if (u.startsWith(origin) && !SKIP_EXT.test(u) && !seen.has(u) && !queue.includes(u)) queue.push(u);
        }
      }
      testInfo.annotations.push({ type: 'crawl', description: `${seen.size} σελίδες` });
      if (blocked.length) warn(test.info(), `crawl: ${blocked.length} σελίδες με 401/403/429 (π.χ. ${blocked[0]})`);
      expect(problems, `προβλήματα στις ${seen.size} σελίδες που ελέγχθηκαν`).toEqual([]);
    });
  });
}
