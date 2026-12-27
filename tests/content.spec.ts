import { test } from '@playwright/test';
import { loadSites, off, originOf, warn } from './helpers';
import { X, report, visit, samplePaths } from './extra-helpers';
import * as R from '../lib/rules.cjs';
import { follow } from '../lib/http-checks.cjs';

for (const S of loadSites()) {
  const origin = originOf(S), https = origin.startsWith('https:');
  test.describe(`${S.name} · content`, () => {
    test.skip(off(S, 'content'), 'απενεργοποιημένο στο sites.json');
    test.beforeEach(({}, testInfo) => { test.skip(testInfo.project.name !== 'desktop', 'μόνο desktop'); });

    const grab = (page: any) => page.evaluate(() => {
      const meta = (n: string) => document.querySelector(`meta[name="${n}"],meta[property="${n}"]`)?.getAttribute('content') || '';
      return {
        text: document.body?.innerText || '', title: document.title, description: meta('description'),
        headings: [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => ({ level: Number(h.tagName[1]), text: (h as HTMLElement).innerText || h.textContent || '' })),
        links: [...document.querySelectorAll('a[href]')].map(a => ({ href: a.getAttribute('href') || '', text: (a.textContent || '').trim().slice(0, 40), role: a.getAttribute('role') || '' })),
        jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent || ''),
        social: Object.fromEntries(['og:title', 'og:description', 'og:image', 'twitter:card'].map(k => [k, meta(k)])),
        forms: [...document.forms].map(f => ({
          id: f.id, action: f.getAttribute('action') ? f.action : '', method: f.method,
          isSearch: f.getAttribute('role') === 'search' || !!f.querySelector('input[type=search]'),
          hasSubmit: !!f.querySelector('button:not([type=button]):not([type=reset]), input[type=submit], input[type=image]'),
          fields: [...f.querySelectorAll('input,select,textarea')].map(i => ({ type: (i as HTMLInputElement).type || i.tagName.toLowerCase(), name: i.getAttribute('name') || '', id: i.id, autocomplete: i.getAttribute('autocomplete') || '' })).filter(x => x.type !== 'hidden'),
        })),
      };
    });

    test('περιεχόμενο σελίδων: placeholders, κωδικοποίηση, επικεφαλίδες, σύνδεσμοι, δεδομένα προϊόντος', async ({ page }) => {
      const c = X(S).content;
      const paths = await samplePaths(page, S, c?.paths, c?.max ?? 8);
      const r = R.res(), pages: { path: string; title: string; description: string }[] = [], blocked: string[] = [];
      let first: any = null;
      for (const p of paths) {
        const v = await visit(page, origin + p);
        if (v.blocked) { blocked.push(p); continue; }
        if (!v.ok) continue;
        const d = await grab(page);
        if (!first) first = d;
        pages.push({ path: p, title: d.title, description: d.description });
        for (const x of [R.textIssues(d.text), R.headingIssues(d.headings), R.linkIssues(d.links), R.jsonLdIssues(d.jsonld)]) {
          r.errors.push(...x.errors.map((e: string) => `${p}: ${e}`)); r.warnings.push(...x.warnings.map((e: string) => `${p}: ${e}`));
        }
      }
      if (blocked.length) warn(test.info(), `content: ${blocked.length} σελίδες με 401/403/429 ή bot protection`);
      test.skip(pages.length === 0, 'καμία σελίδα δεν ήταν προσβάσιμη');
      const dup = R.duplicateMeta(pages); r.warnings.push(...dup.warnings);
      if (first) r.warnings.push(...R.socialIssues(first.social).warnings);
      test.info().annotations.push({ type: 'content', description: `${pages.length} σελίδες` });
      report(S, 'content', `περιεχόμενο (${pages.length} σελίδες)`, r);
    });

    test('φόρμες: ασφάλεια και σωστά πεδία (χωρίς υποβολή)', async ({ page }) => {
      test.skip(off(S, 'forms'), 'απενεργοποιημένο στο sites.json');
      const paths = await samplePaths(page, S, X(S).content?.paths, 5);
      const r = R.res();
      for (const p of paths) {
        const v = await visit(page, origin + p);
        if (!v.ok) continue;
        const x = R.formIssues((await grab(page)).forms, { https });
        r.errors.push(...x.errors.map((e: string) => `${p}: ${e}`)); r.warnings.push(...x.warnings.map((e: string) => `${p}: ${e}`));
      }
      report(S, 'forms', 'φόρμες', r);
    });

    test('χωρίς JavaScript: η σελίδα δεν είναι κενή', async ({ browser }) => {
      test.skip(off(S, 'nojs'), 'απενεργοποιημένο στο sites.json');
      const ctx = await browser.newContext({ javaScriptEnabled: false });
      try {
        const page = await ctx.newPage();
        const v = await visit(page, S.baseURL);
        test.skip(!v.ok, 'η αρχική δεν ήταν προσβάσιμη');
        const text = ((await page.locator('body').innerText().catch(() => '')) || '').trim();
        const warnings = text.length < 200 ? [`NOJS-EMPTY ${text.length} χαρακτήρες χωρίς JavaScript (χωρίς noscript μήνυμα;)`] : [];
        report(S, 'nojs', 'χωρίς JavaScript', R.res([], warnings));
      } finally { await ctx.close(); }
    });

    test('εξωτερικοί σύνδεσμοι (opt-in)', async ({ page }) => {
      const cfg = X(S).externalLinks;
      test.skip(!cfg, 'opt-in: ορίστε "externalLinks": true στο sites.json');
      const max = typeof cfg === 'object' ? cfg.max ?? 15 : 15;
      const v = await visit(page, S.baseURL);
      test.skip(!v.ok, 'η αρχική δεν ήταν προσβάσιμη');
      const hrefs: string[] = await page.$$eval('a[href]', as => as.map(a => (a as HTMLAnchorElement).href));
      const ext = [...new Set(hrefs.filter(h => /^https?:/i.test(h) && new URL(h).origin !== origin).map(h => h.split('#')[0]))].slice(0, max);
      const warnings: string[] = [];
      for (const u of ext) {
        try { const f = await follow(u, { max: 4, timeout: 10000 }); if (f.final.status >= 400 && ![401, 403, 429, 999].includes(f.final.status)) warnings.push(`EXTERNAL-LINK ${f.final.status} ${u}`); }
        catch (e: any) { warnings.push(`EXTERNAL-LINK-UNREACHABLE ${u}`); }
      }
      test.info().annotations.push({ type: 'external', description: `${ext.length} εξωτερικοί σύνδεσμοι` });
      report(S, 'external', 'εξωτερικοί σύνδεσμοι', R.res([], warnings));
    });
  });
}