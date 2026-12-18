import { test, expect } from '@playwright/test';
import { loadSites, off, BLOCKED, warn } from './helpers';

// Μόνο παθητικοί έλεγχοι (κεφαλίδες, ανακατευθύνσεις): δεν γίνονται επιθέσεις ή δοκιμές διείσδυσης.
for (const S of loadSites()) {
  test.describe(`${S.name} · security`, () => {
    test.skip(off(S, 'security'), 'απενεργοποιημένο στο sites.json');

    test('κεφαλίδες ασφαλείας', async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'μόνο desktop');
      const r = (await page.goto(S.baseURL))!;
      if (BLOCKED.includes(r.status())) {
        warn(test.info(), `κεφαλίδες: η σελίδα απάντησε ${r.status()}, ο έλεγχος δεν είναι αξιόπιστος`);
        test.skip(true, 'μπλοκαρίστηκε');
      }
      const h = r.headers();
      expect.soft(S.baseURL.startsWith('https://'), 'το site χρησιμοποιεί HTTPS').toBeTruthy();
      expect.soft(h['strict-transport-security'], 'HSTS').toBeTruthy();
      expect.soft(h['x-content-type-options'], 'X-Content-Type-Options').toBe('nosniff');
      expect.soft(!!h['x-frame-options'] || /frame-ancestors/.test(h['content-security-policy'] || ''), 'προστασία από clickjacking').toBeTruthy();
      expect.soft(h['referrer-policy'], 'Referrer-Policy').toBeTruthy();
    });

    test('http → https και mixed content', async ({ page, request }, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'μόνο desktop');
      test.skip(!S.baseURL.startsWith('https://'), 'το site δεν είναι https');
      const r = await request.get(S.baseURL.replace('https://', 'http://'), { maxRedirects: 0, failOnStatusCode: false }).catch(() => null);
      if (r && BLOCKED.includes(r.status())) {
        warn(test.info(), `http: απάντηση ${r.status()}, δεν επιβεβαιώθηκε η ανακατεύθυνση σε https`);
      } else if (r) {
        expect.soft([301, 302, 307, 308], 'ανακατεύθυνση http→https').toContain(r.status());
        expect.soft(r.headers()['location'] || '', 'προορισμός ανακατεύθυνσης').toMatch(/^https:/);
      }
      const insecure: string[] = [];
      page.on('request', q => { if (q.url().startsWith('http://')) insecure.push(q.url()); });
      await page.goto(S.baseURL);
      await page.waitForLoadState('networkidle').catch(() => {});
      expect.soft(insecure, 'αιτήματα http σε σελίδα https').toEqual([]);
    });
  });
}
