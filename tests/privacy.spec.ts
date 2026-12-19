import { test } from '@playwright/test';
import { loadSites, off, originOf } from './helpers';
import { X, report, visit } from './extra-helpers';
import * as R from '../lib/rules.cjs';

// Ενδείξεις (όχι νομική γνωμάτευση): trackers και cookies πριν από οποιαδήποτε συναίνεση, ρυθμίσεις cookies, σελίδες πολιτικής.
for (const S of loadSites()) {
  const origin = originOf(S), https = origin.startsWith('https:');
  test.describe(`${S.name} · privacy`, () => {
    test.skip(off(S, 'privacy'), 'απενεργοποιημένο στο sites.json');
    test.beforeEach(({}, testInfo) => { test.skip(testInfo.project.name !== 'desktop', 'μόνο desktop'); });

    test('trackers και cookies πριν τη συναίνεση', async ({ browser }) => {
      const ctx = await browser.newContext();
      try {
        const page = await ctx.newPage(), urls: string[] = [];
        page.on('request', q => urls.push(q.url()));
        const v = await visit(page, S.baseURL);
        test.skip(!v.ok, 'η αρχική δεν ήταν προσβάσιμη ή μπλόκαρε');
        await page.waitForTimeout(2000);
        const cookies = await ctx.cookies();
        const hits = R.trackerHits(urls, X(S).privacy?.trackerHosts), tc = R.trackingCookies(cookies);
        const banner = await page.locator('[id*="cookie" i],[class*="cookie" i],[id*="consent" i],[class*="consent" i],[id*="gdpr" i]').first().isVisible().catch(() => false);
        const w: string[] = [];
        if (hits.length) w.push('PRIVACY-TRACKER-BEFORE-CONSENT ' + hits.join(', '));
        if (tc.length) w.push('PRIVACY-TRACKING-COOKIE-BEFORE-CONSENT ' + tc.join(', '));
        if ((hits.length || tc.length) && !banner) w.push('PRIVACY-NO-CONSENT-BANNER δεν βρέθηκε μηχανισμός συναίνεσης');
        w.push(...R.cookieIssues(cookies, { https }).warnings);
        report(S, 'privacy', 'απόρρητο και cookies', R.res([], w));
      } finally { await ctx.close(); }
    });

    test('σύνδεσμοι πολιτικής απορρήτου και όρων', async ({ page }) => {
      const v = await visit(page, S.baseURL);
      test.skip(!v.ok, 'η αρχική δεν ήταν προσβάσιμη ή μπλόκαρε');
      const links: string[] = await page.$$eval('a[href]', as => as.map(a => `${a.textContent || ''} ${a.getAttribute('href') || ''}`.toLowerCase()));
      const w: string[] = [];
      if (!links.some(l => /privacy|απόρρητ|προσωπικ|gdpr|cookie/.test(l))) w.push('PRIVACY-NO-POLICY-LINK δεν βρέθηκε σύνδεσμος πολιτικής απορρήτου');
      if (S.product && !links.some(l => /terms|όροι|conditions/.test(l))) w.push('PRIVACY-NO-TERMS-LINK δεν βρέθηκε σύνδεσμος όρων χρήσης');
      report(S, 'privacy', 'σελίδες πολιτικής', R.res([], w));
    });
  });
}