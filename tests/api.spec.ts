import { test, expect } from '@playwright/test';
import { loadSites, off, originOf, BLOCKED, warn } from './helpers';

// Ελέγχει endpoints που ορίζονται στο sites.json ("api"). Επιτρέπονται ΜΟΝΟ GET και HEAD.
for (const S of loadSites()) {
  const checks = S.api || [];
  test.describe(`${S.name} · api`, () => {
    test.skip(off(S, 'api') || checks.length === 0, 'δεν ορίστηκαν API endpoints στο sites.json');
    for (const c of checks) {
      const method = (c.method || 'GET').toUpperCase();
      test(`${method} ${c.path}`, async ({ request }, testInfo) => {
        test.skip(testInfo.project.name !== 'desktop', 'μόνο desktop');
        test.skip(!['GET', 'HEAD'].includes(method), 'επιτρέπονται μόνο GET/HEAD');
        const url = c.path.startsWith('http') ? c.path : originOf(S) + c.path;
        const t0 = Date.now();
        const r = await request.fetch(url, { method });
        const ms = Date.now() - t0;
        if (BLOCKED.includes(r.status()) && !(c.status && BLOCKED.includes(c.status))) {
          warn(test.info(), `API ${c.path}: ${r.status()} (πιθανό μπλοκάρισμα)`);
          test.skip(true, 'μπλοκαρίστηκε');
        }
        expect(r.status(), 'status').toBe(c.status ?? 200);
        expect.soft(ms, `χρόνος απόκρισης (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
        if (c.json?.length) {
          const body = await r.json();
          for (const k of c.json) expect.soft(k.split('.').reduce((o: any, p: string) => o?.[p], body), `JSON πεδίο ${k}`).toBeDefined();
        }
      });
    }
  });
}
