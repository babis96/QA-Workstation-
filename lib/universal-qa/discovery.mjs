import { exactPath, originOf } from './contracts.mjs';

// Only explicitly scoped paths are candidates. Query strings may contain secrets or actions.
export function discoverLinks({ base, hrefs, allowedPaths, limit = 100 }) {
  const origin = originOf(base);
  if (!Array.isArray(hrefs) || hrefs.length > 2000 ||
      !Number.isSafeInteger(limit) || limit < 1 || limit > 500) throw Error('UQA_DISCOVERY_LIMIT');
  const allowed = new Set(allowedPaths.map(exactPath)), accepted = new Set();
  const rejected = { invalid: 0, external: 0, query: 0, scope: 0, limit: 0 };
  for (const href of hrefs) {
    let url;
    try { if (typeof href !== 'string' || href.length > 2048) throw Error(); url = new URL(href, base); }
    catch { rejected.invalid++; continue; }
    if (!['http:','https:'].includes(url.protocol) || url.username || url.password) { rejected.invalid++; continue; }
    if (url.origin !== origin) { rejected.external++; continue; }
    if (url.search) { rejected.query++; continue; }
    try { exactPath(url.pathname); } catch { rejected.invalid++; continue; }
    if (!allowed.has(url.pathname)) { rejected.scope++; continue; }
    if (accepted.has(url.pathname)) continue;
    if (accepted.size >= limit) { rejected.limit++; continue; }
    accepted.add(url.pathname);
  }
  return { paths: [...accepted], rejected };
}
// No field values or page body are recorded.
export function inspectDocument() {
  return {
    links: Array.from(document.querySelectorAll('a[href]')).slice(0, 1000).map(a => a.getAttribute('href')),
    images: Array.from(document.images).slice(0, 1000).map(i => {
      let path=null;
      try {
        const u=new URL(i.currentSrc||i.src,location.href);
        if(u.origin===location.origin&&!u.search&&!u.hash)path=u.pathname;
      } catch {}
      return { path, complete:i.complete, loaded:i.complete && i.naturalWidth > 0, hasAlt:i.hasAttribute('alt') };
    }),
    forms: Array.from(document.forms).slice(0, 100).map(form => ({
      method: form.method.toUpperCase(),
      fields: Array.from(form.elements).slice(0, 100).map(el => ({
        tag: el.tagName.toLowerCase(), type: el.type || '', required: !!el.required,
        minLength: el.minLength ?? -1, maxLength: el.maxLength ?? -1,
        hasLabel: !!(el.labels?.length || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby'))
      }))
    }))
  };
}
