import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { loadSites, off, warn, botBlocked } from './helpers';

// Οπτικός έλεγχος: συγκρίνει στιγμιότυπα με τη «βάση» που είναι αποθηκευμένη στο repo.
// Την πρώτη φορά η βάση δημιουργείται. Μια σκόπιμη αλλαγή εγκρίνεται ξεκινώντας το workflow με update_baselines.
for (const S of loadSites()) {
  const paths = S.visual?.paths || ['/'];
  test.describe(`${S.name} · visual`, () => {
    test.skip(off(S, 'visual'), 'απενεργοποιημένο στο sites.json');
    for (const p of paths) {
      test(`στιγμιότυπο ${p}`, async ({ page }) => {
        if (S.baseURL !== 'https://practicesoftwaretesting.com' || S.name !== 'practicesoftwaretesting.com') throw Error('QBE_PRIVATE_VISUAL_BASELINE_BLOCKED');
        await page.goto(new URL(p, S.baseURL).toString());
        await page.waitForLoadState('networkidle').catch(() => {});
        await page.waitForTimeout(800);
        if (await botBlocked(page)) { warn(test.info(), `visual: η σελίδα ${p} έδειξε έλεγχο ασφαλείας, δεν έγινε σύγκριση`); return; }
        const name = (S.name + p).replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') + '.png';
        const mask = (S.visual?.mask || []).map(m => page.locator(m));
        const file = test.info().snapshotPath(name);
        if (!fs.existsSync(file)) {
          fs.mkdirSync(path.dirname(file), { recursive: true });
          await page.screenshot({ path: file, animations: 'disabled', scale: 'css', mask });
          warn(test.info(), `visual: δημιουργήθηκε νέα βάση για ${p} (${test.info().project.name})`);
          return;
        }
        await expect(page, `οπτική αλλαγή στο ${p}`).toHaveScreenshot(name, {
          maxDiffPixelRatio: S.visual?.tolerance ?? 0.02,
          animations: 'disabled',
          mask,
        });
      });
    }
  });
}
