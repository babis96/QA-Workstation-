import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { loadSites, off, originOf, openFirstProduct, gotoGuarded, botBlocked, warn } from './helpers';

// ΤΒ-011: προσβασιμότητα κρίσιμων διαδρομών. Τα βασικά κουμπιά πατιούνται (δεν καλύπτονται), η φόρμα checkout
// χρησιμοποιείται με πληκτρολόγιο και τα πεδία έχουν όνομα. Δεν υποβάλλεται ποτέ φόρμα.

// Επιστρέφει περιγραφή αν κάτι άλλο καλύπτει το κέντρο του στοιχείου (π.χ. banner, overlay, cookie μήνυμα).
async function coveredBy(page: Page, selector: string): Promise<string | null> {
  const loc = page.locator(selector).first();
  if (await loc.count() === 0) return null;
  await loc.scrollIntoViewIfNeeded().catch(() => {});
  return loc.evaluate((el: Element) => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return null;
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    if (!hit || el.contains(hit) || hit.contains(el)) return null;
    const cls = typeof hit.className === 'string' && hit.className ? '.' + hit.className.split(' ')[0] : '';
    return `καλύπτεται από <${hit.tagName.toLowerCase()}${hit.id ? '#' + hit.id : ''}${cls}>`;
  });
}

async function toCheckout(page: Page, S: any) {
  const title = await openFirstProduct(page, S);
  test.skip(title === null, 'δεν βρέθηκε προϊόν');
  const add = page.locator(S.addToCart).first();
  await add.waitFor({ state: 'visible', timeout: 15000 }).catch(() => {});
  test.skip(await add.count() === 0, 'δεν βρέθηκε κουμπί προσθήκης');
  // Wait for the actual customer action and any resulting cart request.
  await add.click();
  await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
  await gotoGuarded(page, originOf(S) + S.cartPath, 'καλάθι');
  const co = page.locator(S.checkout).first();
  // Client-rendered carts may not have hydrated when navigation completes.
  await co.waitFor({ state: 'visible', timeout: 15000 }).catch(() => {});
  test.skip(await co.count() === 0, 'δεν βρέθηκε σύνδεσμος checkout');
  await co.click({ timeout: 15000 });
  await page.waitForLoadState('domcontentloaded');
  await page.locator('form').first().waitFor({ state: 'visible', timeout: 15000 });
  if (await botBlocked(page)) { warn(test.info(), 'checkout: η σελίδα έδειξε έλεγχο ασφαλείας (bot protection)'); test.skip(true, 'bot protection'); }
}

for (const S of loadSites()) {
  test.describe(`${S.name} · προσβασιμότητα διαδρομών`, () => {
    test.skip(off(S, 'journey-a11y'), 'απενεργοποιημένο στο sites.json');

    test('τα βασικά κουμπιά δεν καλύπτονται από άλλο στοιχείο', async ({ page }) => {
      await page.goto(S.baseURL);
      if (await botBlocked(page)) { warn(test.info(), 'η αρχική έδειξε έλεγχο ασφαλείας (bot protection)'); test.skip(true, 'bot protection'); }
      await page.locator(S.product!).first().waitFor({ state: 'attached', timeout: 6000 }).catch(() => {});
      const issues: string[] = [];
      for (const [label, sel] of [['αναζήτηση', S.search], ['προϊόν', S.product]] as [string, string][]) {
        const c = await coveredBy(page, sel); if (c) issues.push(`${label}: ${c}`);
      }
      if(S.journeyA11y?.menu) {
        await expect(page.locator(S.journeyA11y.menu).first(),'A11Y-MENU').toBeVisible();
        const c=await coveredBy(page,S.journeyA11y.menu);if(c)issues.push('μενού: '+c);
      }
      const title = await openFirstProduct(page, S);
      test.skip(title===null, 'δεν βρέθηκε προϊόν');
      const add=page.locator(S.addToCart!).first();
      await add.waitFor({state:'visible',timeout:15000}).catch(()=>{});
      test.skip(await add.count()===0, 'δεν βρέθηκε κουμπί προσθήκης');
      if (title !== null) {
        const c = await coveredBy(page, S.addToCart!); if (c) issues.push(`κουμπί προσθήκης: ${c}`);
        if(S.journeyA11y?.variant) {
          await expect(page.locator(S.journeyA11y.variant).first(),'A11Y-VARIANT').toBeVisible();
          const c=await coveredBy(page,S.journeyA11y.variant);if(c)issues.push('παραλλαγή: '+c);
        }
      }
      expect(issues, 'στοιχεία που δεν μπορούν να πατηθούν').toEqual([]);
    });

    test('πληκτρολόγιο στη φόρμα checkout: χωρίς παγίδα και με ορατό focus', async ({ page }, testInfo) => {
      test.skip(testInfo.project.name === 'mobile', 'ο έλεγχος πληκτρολογίου γίνεται σε desktop');
      await toCheckout(page, S);
      await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
      const seen = new Set<string>(), noRing = new Set<string>();
      let last = '', same = 0, trapped = '';
      for (let i = 0; i < 40 && !trapped; i++) {
        await page.keyboard.press('Tab');
        // Observe focus after handlers and asynchronous focus restoration have settled.
        await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
        const info = await page.evaluate(() => {
          const el = document.activeElement as HTMLElement | null;
          if (!el || el === document.body) return null;
          const cs = getComputedStyle(el);
          const ring = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || cs.boxShadow !== 'none';
          const name = el.getAttribute('name');
          return { desc: el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (name ? '[name=' + name + ']' : ''), index: Array.from(document.querySelectorAll('*')).indexOf(el), ring };
        });
        if (!info) continue;
        same = String(info.index) === last ? same + 1 : 0;
        last = String(info.index);
        if (same >= 3) trapped = info.desc;
        seen.add(String(info.index));
        if (!info.ring) noRing.add(info.desc);
      }
      expect(trapped, 'παγίδα πληκτρολογίου (το Tab δεν προχωρά)').toBe('');
      expect(seen.size, 'στοιχεία που φτάνει το Tab').toBeGreaterThan(2);
      expect([...noRing], 'στοιχεία χωρίς ορατό περίγραμμα focus').toEqual([]);
    });

    if(S.journeyA11y?.validation) test('focus μετά από σφάλμα επικύρωσης',async({page})=>{
      const v=S.journeyA11y!.validation!;
      const origin=new URL(S.baseURL);
      if(v.approved!==true || origin.protocol!=='http:' || origin.hostname!=='127.0.0.1') throw Error('A11Y validation only on approved loopback fixtures');
      await page.route('**/*',r=>new URL(r.request().url()).origin===origin.origin && ['GET','HEAD'].includes(r.request().method())?r.continue():r.abort());
      await toCheckout(page,S);
      const trigger=page.locator(v.trigger);
      expect(await trigger.evaluate(e=>e instanceof HTMLButtonElement && e.type==='button'),'A11Y-SAFE-VALIDATION').toBe(true);
      await trigger.click();
      await expect(page.locator(v.error),'A11Y-ERROR-VISIBLE').toBeVisible();
      await expect(page.locator(v.field),'A11Y-FOCUS-ERROR').toBeFocused();
    });
    test('τα πεδία της φόρμας checkout έχουν όνομα (ετικέτα)', async ({ page }) => {
      await toCheckout(page, S);
      const unnamed = await page.evaluate(() => {
        const q = 'form input:not([type=hidden]):not([type=submit]):not([type=button]), form select, form textarea';
        return [...document.querySelectorAll(q)].filter(el => {
          const e = el as HTMLInputElement;
          if (e.getAttribute('aria-label')?.trim() || e.getAttribute('title')?.trim()) return false;
          const lb = e.getAttribute('aria-labelledby');
          if (lb && lb.split(' ').some(id => document.getElementById(id)?.textContent?.trim())) return false;
          return !(e.labels && [...e.labels].some(l => l.textContent?.trim()));
        }).map(e => e.tagName.toLowerCase() + (e.getAttribute('name') ? '[name=' + e.getAttribute('name') + ']' : ''));
      });
      expect(unnamed, 'πεδία χωρίς όνομα').toEqual([]);
    });
  });
}
