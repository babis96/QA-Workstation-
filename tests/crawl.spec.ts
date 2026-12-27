import { test, expect } from '@playwright/test';
import { loadSites, off, originOf, BLOCKED, warn, botBlocked } from './helpers';

const SKIP_EXT = /\.(pdf|zip|jpe?g|png|gif|webp|avif|svg|css|js|xml|mp4|ico)(\?|$)/i;

// Ανιχνεύει το site σελίδα-σελίδα (BFS, μόνο ίδιο domain), ελέγχει κάθε σελίδα και μετρά την ταχύτητά της.
for (const S of loadSites()) {
  test.describe(`${S.name} · crawl`, () => {
    test.skip(off(S, 'crawl'), 'απενεργοποιημένο στο sites.json');

    test('ανίχνευση σελίδων', async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'μόνο desktop');
      test.setTimeout(300000);
      const origin = originOf(S), max = S.crawl?.max ?? 20;
      const queue = [S.baseURL], seen = new Set<string>();
      const problems: string[] = [], blocked: string[] = [], times: { url: string; ms: number }[] = [];
      while (queue.length && seen.size < max) {
        const url = queue.shift()!;
        if (seen.has(url)) continue;
        seen.add(url);
        const errors: string[] = [], server: string[] = [];
        const onErr = (e: Error) => errors.push(e.message);
        const onResp = (r: any) => { if (r.status() >= 500 && r.url().startsWith(origin)) server.push(`${r.status()} ${r.url()}`); };
        page.on('pageerror', onErr);
        page.on('response', onResp);
        const t0 = Date.now();
        let status = 0;
        try { status = (await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 }))?.status() ?? 0; }
        catch { problems.push(`δεν φόρτωσε: ${url}`); page.off('pageerror', onErr); page.off('response', onResp); continue; }
        const loadMs = Date.now() - t0;
        await page.waitForLoadState('networkidle', { timeout: 6000 }).catch(() => {});
        await page.waitForSelector('a[href]', { timeout: 4000 }).catch(() => {});
        times.push({ url, ms: loadMs });
        page.off('pageerror', onErr);
        page.off('response', onResp);
        if (BLOCKED.includes(status)) { blocked.push(`${status} ${url}`); continue; }
        if (await botBlocked(page)) { blocked.push(`bot-protection ${url}`); continue; }
        if (status >= 400) { problems.push(`${status} ${url}`); continue; }
        if (!(await page.title()).trim()) problems.push(`χωρίς τίτλο: ${url}`);
        if (errors.length) problems.push(`JS σφάλμα (${errors[0].slice(0, 80)}): ${url}`);
        if (server.length) problems.push(`σφάλμα διακομιστή (${server[0]}) στη σελίδα ${url}`);
        const links = await page.$$eval('a[href]', as => as.map(a => (a as HTMLAnchorElement).href));
        for (const l of links) {
          const u = l.split('#')[0];
          if (u.startsWith(origin) && !SKIP_EXT.test(u) && !seen.has(u) && !queue.includes(u)) queue.push(u);
        }
      }
      testInfo.annotations.push({ type: 'crawl', description: `${seen.size} σελίδες` });
      const slow = [...times].sort((a, b) => b.ms - a.ms).slice(0, 5);
      testInfo.annotations.push({ type: 'slow', description: JSON.stringify(slow) });
      if (blocked.length) warn(test.info(), `crawl: ${blocked.length} σελίδες με 401/403/429 (π.χ. ${blocked[0]})`);
      if (seen.size < 3) warn(test.info(), `crawl: βρέθηκαν μόλις ${seen.size} σελίδες, ίσως το site φορτώνει τους συνδέσμους με άλλο τρόπο`);
      expect(problems, `προβλήματα στις ${seen.size} σελίδες που ελέγχθηκαν`).toEqual([]);
    });
  });
}
