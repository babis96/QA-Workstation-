import { test, expect } from '@playwright/test';
import { loadSites, off, originOf, BLOCKED, warn } from './helpers';

function field(body: unknown, key: string): unknown {
  return key.split('.').reduce((value: any, part) => value != null && typeof value === 'object' && Object.hasOwn(value, part) ? value[part] : undefined, body);
}
for (const S of loadSites()) {
  const checks = S.api || [];
  test.describe(`${S.name} · api`, () => {
    test.skip(off(S, 'api') || checks.length === 0, 'δεν ορίστηκαν API endpoints στο sites.json');
    for (const c of checks) {
      const method = (c.method || 'GET').toUpperCase();
      test(`${method} ${c.path}`, async ({ request }, testInfo) => {
        test.skip(testInfo.project.name !== 'desktop', 'μόνο desktop');
        test.skip(!['GET', 'HEAD'].includes(method), 'επιτρέπονται μόνο GET/HEAD');
        const url = new URL(c.path, originOf(S));
        if (url.origin !== originOf(S) || url.username || url.password) throw Error('API target outside approved origin');
        const t0 = Date.now();
        const r = await request.fetch(url.href, { method, maxRedirects:0, timeout:Math.min(30000,Math.max(5000,(c.maxMs ?? 2000)*3)) });
        const ms = Date.now() - t0;
        if (BLOCKED.includes(r.status()) && c.status === undefined) {
          warn(test.info(), `API ${c.path}: ${r.status()} (πιθανό μπλοκάρισμα)`);
          test.skip(true, 'μπλοκαρίστηκε');
        }
        expect(r.status(), 'API-STATUS').toBe(c.status ?? 200);
        expect.soft(ms, `API-LATENCY (όριο ${c.maxMs ?? 2000}ms)`).toBeLessThan(c.maxMs ?? 2000);
        const headers = r.headers();
        for (const [k,v] of Object.entries(c.headers ?? {})) {
          expect.soft(headers[k.toLowerCase()], 'API-HEADER ' + k).toContain(v);
        }
        if (method === 'HEAD') expect.soft((await r.body()).length, 'API-HEAD-BODY').toBe(0);
        if (c.json?.length || c.fields?.length) {
          const mediaType = (headers['content-type'] ?? '').split(';')[0].trim();
          expect(mediaType, 'API-CONTENT-TYPE').toMatch(/^application\/(?:[\w.+-]+\+)?json$/i);
          const body = await r.json().catch(() => { throw Error('API-JSON-PARSE'); });
          for (const k of c.json ?? []) expect.soft(field(body,k), 'API-JSON ' + k).toBeDefined();
          for (const check of c.fields ?? []) {
            const value=field(body,check.path);
            if (check.type) expect.soft(value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value, 'API-TYPE ' + check.path).toBe(check.type);
            if (Object.hasOwn(check,'equals')) expect.soft(value,'API-VALUE ' + check.path).toEqual(check.equals);
          }
        }
        testInfo.annotations.push({type:'api-evidence',description:JSON.stringify({method,path:url.pathname,status:r.status(),ms,checks:(c.fields?.length ?? 0)+(c.json?.length ?? 0)})});
      });
    }
  });
}
