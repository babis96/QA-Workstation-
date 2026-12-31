import { test } from '@playwright/test';
import { loadSites, off, originOf, warn } from './helpers';
import { X, report, samplePaths } from './extra-helpers';
import * as R from '../lib/rules.cjs';

// Βάρος σελίδας: συνολικά bytes, αριθμός αιτημάτων, βαριές εικόνες και ασυμπίεστα κείμενα (όρια ελαστικά, προειδοποίηση).
const TEXT = /^(text\/|application\/(javascript|json|xml)|image\/svg\+xml)/i;
for (const S of loadSites()) {
  const origin = originOf(S);
  test.describe(`${S.name} · weight`, () => {
    test.skip(off(S, 'weight'), 'απενεργοποιημένο στο sites.json');
    test('βάρος και αριθμός αιτημάτων', async ({ browser }, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'μόνο desktop');
      test.setTimeout(120000);
      const c = X(S).weight;
      const storageState = testInfo.project.use.storageState;
      const ctx0 = await browser.newContext({ storageState }); const p0 = await ctx0.newPage();
      const paths = (await samplePaths(p0, S, c?.paths, 3)); await ctx0.close();
      const w: string[] = [];
      for (const p of paths) {
        const ctx = await browser.newContext({ storageState }); const page = await ctx.newPage();
        const rows: { url: string; bytes: number; type: string; enc: string }[] = [], pending: Promise<void>[] = [];
        page.on('response', r => pending.push((async () => {
          try { const s = await Promise.race([r.request().sizes(), new Promise<never>((_, rej) => setTimeout(() => rej(new Error('sizes timeout')), 5000))]); const h = r.headers(); rows.push({ url: r.url(), bytes: s.responseBodySize + s.responseHeadersSize, type: (h['content-type'] || '').split(';')[0], enc: h['content-encoding'] || '' }); } catch {}
        })()));
        try {
          const resp = await page.goto(origin + p, { waitUntil: 'domcontentloaded', timeout: 25000 }).catch(() => null);
          if (!resp || resp.status() >= 400) throw Error(`Δεν ολοκληρώθηκε η μέτρηση βάρους για ${p}`);
          await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {}); // τρίτα scripts που κρεμούν δεν αποτυγχάνουν τον έλεγχο
          for (let seen = -1; seen !== pending.length;) { seen = pending.length; await Promise.all(pending); await page.waitForTimeout(400); } // περιμένει να ολοκληρωθούν και οι τελευταίες απαντήσεις
          const x = R.weightIssues({
            total: rows.reduce((a, r) => a + r.bytes, 0), requests: rows.length,
            images: rows.filter(r => r.type.startsWith('image/')),
            textUncompressed: rows.filter(r => TEXT.test(r.type) && !r.enc && r.bytes > 10240),
          }, c?.budgets);
          w.push(...x.warnings.map((e: string) => `${p}: ${e}`));
          testInfo.annotations.push({ type: 'weight', description: `${p}: ${rows.length} αιτήματα, ${(rows.reduce((a, r) => a + r.bytes, 0) / 1024).toFixed(0)}KB` });
        } finally { await ctx.close(); }
      }
      report(S, 'weight', 'βάρος σελίδας', R.res([], w));
    });
  });
}
