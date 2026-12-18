import { test, expect } from '@playwright/test';
import { loadSites, off, originOf } from './helpers';

// Χωρίς trace/βίντεο/screenshot, για να μη μείνει ο κωδικός σε αρχεία αναφοράς (ισχύει για όλο το αρχείο).
test.use({ trace: 'off', video: 'off', screenshot: 'off' });

const envKey = (n: string) => n.toUpperCase().replace(/[^A-Z0-9]+/g, '_');

// Έλεγχος σύνδεσης χρήστη. Τα στοιχεία ΔΕΝ μπαίνουν ποτέ στον κώδικα: έρχονται από secrets
// (QA_USER_<ΟΝΟΜΑ> / QA_PASS_<ΟΝΟΜΑ>, ή γενικά QA_USER / QA_PASS). Χρησιμοποίησε ειδικό λογαριασμό δοκιμών.
for (const S of loadSites()) {
  const L = S.login;
  const user = process.env['QA_USER_' + envKey(S.name)] || process.env.QA_USER || '';
  const pass = process.env['QA_PASS_' + envKey(S.name)] || process.env.QA_PASS || '';
  test.describe(`${S.name} · login`, () => {
    test.skip(off(S, 'login') || !L, 'δεν ορίστηκε "login" στο sites.json');
    test.skip(!user || !pass, 'δεν βρέθηκαν στοιχεία σύνδεσης (secrets QA_USER, QA_PASS)');

    test('σύνδεση με έγκυρα στοιχεία', async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'μόνο desktop');
      await page.goto(originOf(S) + L!.path);
      await page.locator(L!.user).first().fill(user);
      await page.locator(L!.pass).first().fill(pass);
      await page.locator(L!.submit).first().click();
      await expect(page.locator(L!.success).first(), 'ένδειξη επιτυχούς σύνδεσης').toBeVisible({ timeout: 15000 });
    });

    test('λάθος κωδικός δείχνει μήνυμα σφάλματος', async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'μόνο desktop');
      test.skip(!L!.negative, 'ενεργοποιείται με "negative": true (1 αποτυχημένη προσπάθεια ανά τρέξιμο)');
      await page.goto(originOf(S) + L!.path);
      await page.locator(L!.user).first().fill(user);
      await page.locator(L!.pass).first().fill('λάθος-κωδικός-' + Date.now());
      await page.locator(L!.submit).first().click();
      await expect(page.locator(L!.error || '[role=alert], .error').first(), 'μήνυμα σφάλματος').toBeVisible({ timeout: 10000 });
    });
  });
}
