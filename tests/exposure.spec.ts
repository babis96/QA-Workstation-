import { test } from '@playwright/test';
import { loadSites, off, originOf, BLOCKED, warn } from './helpers';
import { X, report, sleep } from './extra-helpers';
import * as R from '../lib/rules.cjs';
import { request } from '../lib/http-checks.cjs';

// OPT-IN: παθητικός έλεγχος εκτεθειμένων αρχείων με λίγα GET σε γνωστές διαδρομές. Τρέχει ΜΟΝΟ όταν το sites.json
// έχει "exposure": true, δηλαδή μετά από γραπτή έγκριση του πελάτη. Δεν γίνεται εισβολή, brute force ή έλεγχος εγγραφής.
for (const S of loadSites()) {
  const origin = originOf(S);
  test.describe(`${S.name} · exposure`, () => {
    test.skip(off(S, 'exposure') || X(S).exposure !== true, 'opt-in: ορίστε "exposure": true στο sites.json μετά από έγκριση');
    test('εκτεθειμένα αρχεία και source maps', async ({}, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'μόνο desktop');
      test.setTimeout(120000);
      const errors: string[] = [], warnings: string[] = [];
      let blocked = 0;
      for (const p of R.EXPOSURE_PATHS) {
        const a = await request(origin + p);
        if (BLOCKED.includes(a.status)) { blocked++; }
        const f = R.exposureFinding(p, a.status, a.body.slice(0, 20000));
        if (f) errors.push(f);
        await sleep(150);
      }
      if (blocked) warn(test.info(), `exposure: ${blocked} διαδρομές απάντησαν 401/403/429`);
      const home = await request(S.baseURL);
      let n = 0;
      for (const m of home.body.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)) {
        const u = new URL(m[1], S.baseURL);
        if (u.origin !== origin || n++ >= 5) continue;
        const map = await request(u.href + '.map');
        if (map.status === 200 && /^\s*\{[\s\S]*"version"/.test(map.body.slice(0, 500))) warnings.push('EXPOSURE-SOURCEMAP ' + u.pathname);
      }
      testInfo.annotations.push({ type: 'exposure', description: `${R.EXPOSURE_PATHS.length} διαδρομές ελέγχθηκαν` });
      report(S, 'exposure', 'εκτεθειμένα αρχεία', R.res(errors, warnings));
    });
  });
}