import { test } from '@playwright/test';
import { loadSites, off, originOf, BLOCKED, warn } from './helpers';
import { X, report } from './extra-helpers';
import * as R from '../lib/rules.cjs';
import { request, follow, tlsInfo, privateEmptySitemap } from '../lib/http-checks.cjs';

// Μόνο GET/HEAD προς το ίδιο origin (και TLS handshake). Δεν γίνεται καμία αλλαγή στο site.
for (const S of loadSites()) {
  const origin = originOf(S);
  test.describe(`${S.name} · http`, () => {
    test.skip(off(S, 'http'), 'απενεργοποιημένο στο sites.json');
    test.beforeEach(({}, testInfo) => { test.skip(testInfo.project.name !== 'desktop', 'μόνο desktop'); });

    async function home() {
      const { chain, final } = await follow(S.baseURL);
      if (BLOCKED.includes(final.status)) { warn(test.info(), `http: η αρχική απάντησε ${final.status}, οι έλεγχοι δεν είναι αξιόπιστοι`); test.skip(true, 'μπλοκαρίστηκε'); }
      return { chain, final };
    }

    test('κεφαλίδες διακομιστή, CORS και συμπίεση HTML', async () => {
      const { final } = await home();
      const r = R.headerIssues(final.headers);
      const c = R.compressionIssue(final.url, final.headers, final.bytes);
      if (c) r.warnings.push(c);
      const hc = R.htmlCacheIssue(final.headers);
      if (hc) r.warnings.push(hc);
      report(S, 'http', 'κεφαλίδες διακομιστή', r);
    });

    test('συμπίεση και caching στατικών αρχείων', async () => {
      const { final } = await home();
      const urls = new Set<string>();
      for (const m of final.body.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)) urls.add(m[1]);
      for (const m of final.body.matchAll(/<link\b[^>]*>/gi)) if (/rel=["']?stylesheet/i.test(m[0])) { const h = m[0].match(/href=["']([^"']+)["']/i); if (h) urls.add(h[1]); }
      const warnings: string[] = [];
      let n = 0;
      for (const u of urls) {
        const abs = new URL(u, final.url);
        if (abs.origin !== origin || n++ >= 6) continue;
        const a = await request(abs.href);
        if (a.status !== 200) continue;
        const c = R.compressionIssue(abs.href, a.headers, a.bytes), k = R.staticCacheIssue(abs.href, a.headers);
        if (c) warnings.push(c);
        if (k) warnings.push(k);
      }
      if (!n) test.skip(true, 'δεν βρέθηκαν στατικά αρχεία στην αρχική');
      report(S, 'http', 'στατικά αρχεία', R.res([], warnings));
    });

    test('σελίδα 404: σωστό status και χρήσιμο περιεχόμενο', async () => {
      await home();
      const a = await request(`${origin}/qa-missing-${Date.now()}-page`);
      if (BLOCKED.includes(a.status)) { warn(test.info(), `404: απάντηση ${a.status}`); test.skip(true, 'μπλοκαρίστηκε'); }
      report(S, 'http', 'σελίδα 404', R.soft404Issues({ status: a.status, text: a.body.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ') }));
    });

    test('ανακατευθύνσεις', async () => {
      const { chain } = await home();
      const r = R.redirectIssues(chain);
      for (const p of X(S).http?.redirects ?? []) {
        const u = new URL(p, origin);
        if (u.origin !== origin) throw Error('redirect probe outside site origin');
        const f = await follow(u.href);
        const x = R.redirectIssues(f.chain);
        r.errors.push(...x.errors.map(e => `${p}: ${e}`));
        if (f.final.status >= 400) r.errors.push(`HTTP-REDIRECT-TARGET ${p} καταλήγει σε ${f.final.status}`);
      }
      report(S, 'http', 'ανακατευθύνσεις', r);
    });

    test('robots.txt και sitemap.xml: περιεχόμενο', async () => {
      await home();
      const robots = await request(origin + '/robots.txt');
      const sm = await request(origin + '/sitemap.xml');
      const r = R.res();
      if (robots.status === 200) { const x = R.robotsIssues(robots.body); r.errors.push(...x.errors); r.warnings.push(...x.warnings); }
      else if (!BLOCKED.includes(robots.status)) r.warnings.push(`HTTP-ROBOTS-MISSING ${robots.status}`);
      if (sm.status === 200) {
        let x = R.sitemapIssues(sm.body, origin);
        let locs = x.locs;
        if (x.isIndex && locs[0] && new URL(locs[0]).origin === origin) { const child = await request(locs[0]); x = R.sitemapIssues(child.body, origin); locs = x.locs; }
        const intentionalEmpty = X(S).http?.privateStaging === true && robots.status === 200 &&
          privateEmptySitemap(robots.body, sm.body) && x.errors.every((e: string) => e === 'HTTP-SITEMAP-EMPTY');
        if (intentionalEmpty) r.warnings.push('HTTP-SITEMAP-PRIVATE-EMPTY intentionally has no indexable URLs');
        else r.errors.push(...x.errors);
        r.warnings.push(...x.warnings);
        for (const u of locs.filter(u => { try { return new URL(u).origin === origin; } catch { return false; } }).slice(0, 5)) {
          const p = await request(u);
          if (p.status >= 400 && !BLOCKED.includes(p.status)) r.errors.push(`HTTP-SITEMAP-URL ${p.status} ${u}`);
          else if (p.status >= 300 && p.status < 400) r.warnings.push(`HTTP-SITEMAP-REDIRECT ${u}`);
        }
      } else if (!BLOCKED.includes(sm.status)) r.warnings.push(`HTTP-SITEMAP-MISSING ${sm.status}`);
      report(S, 'http', 'robots.txt και sitemap.xml', r);
    });

    test('πιστοποιητικό TLS', async () => {
      const u = new URL(S.baseURL);
      test.skip(u.protocol !== 'https:', 'το site δεν είναι https');
      report(S, 'http', 'πιστοποιητικό TLS', R.certIssues(await tlsInfo(u.hostname, Number(u.port) || 443)));
    });

    test('favicon, manifest και security.txt', async () => {
      const { final } = await home();
      const warnings: string[] = [];
      if (!/<link\b[^>]*rel=["'][^"']*icon/i.test(final.body) && (await request(origin + '/favicon.ico')).status !== 200) warnings.push('HTTP-NO-FAVICON');
      const man = final.body.match(/<link\b[^>]*rel=["']manifest["'][^>]*href=["']([^"']+)["']/i);
      if (man) { const m = await request(new URL(man[1], final.url).href); if (m.status !== 200) warnings.push('HTTP-MANIFEST-STATUS ' + m.status); else { try { JSON.parse(m.body); } catch { warnings.push('HTTP-MANIFEST-JSON'); } } }
      const st = await request(origin + '/.well-known/security.txt');
      if (st.status !== 200 || !/^contact:/im.test(st.body)) warnings.push('HTTP-NO-SECURITY-TXT');
      report(S, 'http', 'favicon, manifest, security.txt', R.res([], warnings));
    });
  });
}
