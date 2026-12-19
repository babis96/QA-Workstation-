import { test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { loadSites, off, originOf, warn } from './helpers';
import { X, report, visit, samplePaths } from './extra-helpers';
import * as R from '../lib/rules.cjs';

// Επέκταση του ελέγχου προσβασιμότητας από την αρχική σε δείγμα σελίδων του site.
for (const S of loadSites()) {
  const origin = originOf(S);
  test.describe(`${S.name} · a11y-pages`, () => {
    test.skip(off(S, 'a11y-pages'), 'απενεργοποιημένο στο sites.json');
    test('σοβαρές παραβιάσεις WCAG A/AA σε δείγμα σελίδων', async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'μόνο desktop');
      test.setTimeout(180000);
      const c = X(S).a11yPages;
      const paths = await samplePaths(page, S, c?.paths, c?.max ?? 6);
      const errors: string[] = [], warnings: string[] = [];
      let done = 0, blocked = 0;
      for (const p of paths) {
        const v = await visit(page, origin + p);
        if (v.blocked) { blocked++; continue; }
        if (!v.ok) continue;
        const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
        done++;
        for (const x of res.violations) {
          const line = `${p}: A11Y-${x.id} (${x.nodes.length} στοιχεία) ${x.helpUrl}`;
          (x.impact === 'serious' || x.impact === 'critical' ? errors : warnings).push(line);
        }
      }
      if (blocked) warn(test.info(), `a11y-pages: ${blocked} σελίδες με 401/403/429 ή bot protection`);
      test.skip(done === 0, 'καμία σελίδα δεν ήταν προσβάσιμη');
      testInfo.annotations.push({ type: 'a11y-pages', description: `${done} σελίδες` });
      // Οι μέτριες/ήπιες παραβιάσεις καταγράφονται ως προειδοποίηση, οι σοβαρές αποτυγχάνουν.
      report(S, 'a11y-pages', `προσβασιμότητα (${done} σελίδες)`, R.res(errors, warnings));
    });
  });
}