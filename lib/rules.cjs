'use strict';
// Καθαροί κανόνες ελέγχου (χωρίς browser και δίκτυο). Κάθε εύρημα έχει σταθερό κωδικό.
// Επιστρέφουν {errors, warnings}: τα errors αποτυγχάνουν, τα warnings καταγράφονται (ή αποτυγχάνουν με strict).
const res = (errors = [], warnings = []) => ({ errors, warnings });
const uniq = a => [...new Set(a)];
const cut = (s, n = 40) => String(s).replace(/\s+/g, ' ').trim().slice(0, n);

const PLACEHOLDERS = [
  [/lorem ipsum|dolor sit amet/i, 'lorem ipsum'],
  [/\[object Object\]/, '[object Object]'],
  [/\b(?:undefined|NaN)\b/, 'undefined/NaN'],
  [/\{\{[^}]*\}\}|\$\{[^}]*\}|%\{[^}]*\}/, 'template placeholder'],
  [/[€$£]\s?(?:null|undefined|NaN)\b|\b(?:null|undefined|NaN)\s?[€$£]/i, 'price placeholder'],
  [/\b(?:TODO|FIXME|TBD)\b/, 'TODO/TBD'],
];
const MOJIBAKE = /Ã[\u0080-\u00BF]|Î[\u0080-\u00BF]|Ï[\u0080-\u00BF]|\uFFFD|â€/;

function textIssues(text) {
  const errors = [];
  for (const [re, label] of PLACEHOLDERS) if (re.test(text)) errors.push('CONTENT-PLACEHOLDER ' + label);
  const m = text.match(MOJIBAKE);
  if (m) errors.push('CONTENT-MOJIBAKE «' + cut(text.slice(Math.max(0, m.index - 12), m.index + 16), 30) + '»');
  return res(errors);
}

function headingIssues(list) {
  const errors = [], warnings = [];
  const h1 = list.filter(h => h.level === 1).length;
  if (h1 === 0) warnings.push('CONTENT-NO-H1');
  if (h1 > 1) warnings.push('CONTENT-MULTI-H1 ' + h1);
  let prev = 0;
  for (const h of list) {
    if (!h.text.trim()) errors.push(`CONTENT-EMPTY-HEADING h${h.level}`);
    else if (prev && h.level > prev + 1) warnings.push(`CONTENT-HEADING-SKIP h${prev}→h${h.level} «${cut(h.text, 25)}»`);
    prev = h.level;
  }
  return res(errors, warnings);
}

function duplicateMeta(pages) {
  const warnings = [];
  for (const [key, label] of [['title', 'TITLE'], ['description', 'DESCRIPTION']]) {
    const map = new Map();
    for (const p of pages) { const v = (p[key] || '').trim(); if (v) map.set(v, [...(map.get(v) || []), p.path]); }
    for (const [v, paths] of map) if (paths.length > 1) warnings.push(`CONTENT-DUP-${label} «${cut(v, 30)}» ${paths.slice(0, 3).join(', ')}`);
  }
  return res([], warnings);
}

function linkIssues(links) {
  const errors = [], warnings = [];
  let empty = 0;
  for (const l of links) {
    const raw = (l.href ?? '').trim();
    if (/^javascript:/i.test(raw)) errors.push('CONTENT-JS-HREF «' + cut(l.text || raw, 25) + '»');
    else if (raw === '' || raw === '#') { if (!/^(button|tab|menuitem)$/.test(l.role || '')) empty++; }
    else if (/^mailto:/i.test(raw)) {
      let addr = ''; try { addr = decodeURIComponent(raw.slice(7).split('?')[0]); } catch {}
      if (!addr.split(',').every(a => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(a.trim()))) errors.push('CONTENT-MAILTO ' + cut(raw, 40));
    } else if (/^tel:/i.test(raw)) {
      const d = raw.slice(4).replace(/[^\d]/g, '');
      if (d.length < 6 || d.length > 15) errors.push('CONTENT-TEL ' + cut(raw, 30));
    }
  }
  if (empty) warnings.push(`CONTENT-EMPTY-HREF ${empty} σύνδεσμοι με href="#" ή κενό`);
  return res(uniq(errors), warnings);
}

function flatten(node, out = []) {
  if (Array.isArray(node)) node.forEach(n => flatten(n, out));
  else if (node && typeof node === 'object') { out.push(node); if (node['@graph']) flatten(node['@graph'], out); }
  return out;
}
function jsonLdIssues(blocks) {
  const errors = [];
  blocks.forEach((b, i) => {
    let data; try { data = JSON.parse(b); } catch { errors.push(`SEO-JSONLD-PARSE block ${i + 1}`); return; }
    for (const o of flatten(data)) {
      const types = [].concat(o['@type'] || []);
      if (!types.includes('Product')) continue;
      if (!String(o.name || '').trim()) errors.push('SEO-PRODUCT-NAME');
      const offers = flatten([].concat(o.offers || [])).flatMap(x => x.offers ? flatten([].concat(x.offers)) : [x]);
      if (!offers.length) errors.push('SEO-PRODUCT-OFFER λείπουν οι προσφορές');
      for (const f of offers) {
        const price = f.price ?? f.lowPrice;
        if (price === undefined || price === '' || !Number.isFinite(Number(price)) || Number(price) < 0) errors.push('SEO-PRODUCT-PRICE «' + cut(price ?? '', 15) + '»');
        if (!/^[A-Z]{3}$/.test(f.priceCurrency || '')) errors.push('SEO-PRODUCT-CURRENCY');
        if (!String(f.availability || '').trim()) errors.push('SEO-PRODUCT-AVAILABILITY');
      }
    }
  });
  return res(uniq(errors));
}

function socialIssues(meta) {
  const warnings = [];
  for (const k of ['og:title', 'og:description', 'og:image', 'twitter:card']) if (!String(meta[k] || '').trim()) warnings.push('SEO-SOCIAL λείπει ' + k);
  if (meta['og:image'] && !/^https?:\/\//i.test(meta['og:image'])) warnings.push('SEO-SOCIAL το og:image δεν είναι απόλυτο URL');
  return res([], warnings);
}

function formIssues(forms, { https }) {
  const errors = [], warnings = [];
  forms.forEach((f, i) => {
    const id = `form ${i + 1}${f.id ? ' #' + f.id : ''}`;
    const method = (f.method || 'get').toLowerCase();
    const hasPassword = f.fields.some(x => x.type === 'password');
    if (https && /^http:\/\//i.test(f.action || '')) errors.push(`FORM-INSECURE-ACTION ${id}`);
    if (hasPassword && method === 'get') errors.push(`FORM-PASSWORD-GET ${id}`);
    for (const x of f.fields) {
      if (x.type === 'password' && !/^(current-password|new-password|off)$/.test(x.autocomplete || '')) warnings.push(`FORM-PASSWORD-AUTOCOMPLETE ${id}`);
      if (/e-?mail/i.test(`${x.name} ${x.id}`) && x.type === 'text') warnings.push(`FORM-EMAIL-TYPE ${id} ${x.name || x.id}`);
      if (!x.name && !['submit', 'button', 'reset', 'image'].includes(x.type)) warnings.push(`FORM-FIELD-NO-NAME ${id}`);
    }
    if (!f.hasSubmit && !f.isSearch) warnings.push(`FORM-NO-SUBMIT ${id}`);
  });
  return res(uniq(errors), uniq(warnings));
}

function headerIssues(h) {
  const errors = [], warnings = [];
  if (/\/\d/.test(h['server'] || '')) warnings.push('HTTP-SERVER-VERSION ' + cut(h['server'], 30));
  if (h['x-powered-by']) warnings.push('HTTP-X-POWERED-BY ' + cut(h['x-powered-by'], 30));
  if ((h['access-control-allow-origin'] || '') === '*' && /true/i.test(h['access-control-allow-credentials'] || '')) errors.push('HTTP-CORS-WILDCARD-CREDENTIALS');
  const csp = h['content-security-policy'] || '';
  const script = (csp.match(/(?:^|;)\s*script-src\s+([^;]*)/i) || csp.match(/(?:^|;)\s*default-src\s+([^;]*)/i) || [])[1] || '';
  if (/'unsafe-eval'/.test(script)) warnings.push('HTTP-CSP-UNSAFE-EVAL');
  if (/'unsafe-inline'/.test(script) && !/'nonce-|'sha(256|384|512)-|'strict-dynamic'/.test(script)) warnings.push('HTTP-CSP-UNSAFE-INLINE');
  if (/(^|\s)\*(\s|$)/.test(script)) warnings.push('HTTP-CSP-WILDCARD');
  return res(errors, warnings);
}

const COMPRESSIBLE = /^(text\/|application\/(javascript|json|xml|xhtml\+xml|manifest\+json)|image\/svg\+xml)/i;
function compressionIssue(url, headers, bytes) {
  const type = (headers['content-type'] || '').split(';')[0].trim();
  if (COMPRESSIBLE.test(type) && bytes > 1400 && !headers['content-encoding']) return `HTTP-NO-COMPRESSION ${cut(url, 60)} (${bytes} bytes)`;
  return null;
}
function staticCacheIssue(url, headers) {
  const cc = headers['cache-control'] || '';
  if (/no-store|no-cache/i.test(cc)) return `HTTP-NO-CACHE ${cut(url, 60)}`;
  const m = cc.match(/max-age=(\d+)/i);
  if (!m && !headers['expires']) return `HTTP-NO-CACHE ${cut(url, 60)}`;
  if (m && Number(m[1]) < 86400) return `HTTP-SHORT-CACHE ${cut(url, 60)} (${m[1]}s)`;
  return null;
}
function htmlCacheIssue(headers) {
  const m = (headers['cache-control'] || '').match(/max-age=(\d+)/i);
  return m && Number(m[1]) > 86400 ? `HTTP-HTML-LONG-CACHE max-age=${m[1]}` : null;
}

function redirectIssues(chain) {
  const errors = [];
  const hops = chain.filter(c => c.status >= 300 && c.status < 400);
  if (hops.length > 3) errors.push(`HTTP-REDIRECT-CHAIN ${hops.length} βήματα από ${cut(chain[0].url, 50)}`);
  const seen = new Set();
  for (const c of chain) { if (seen.has(c.url)) { errors.push('HTTP-REDIRECT-LOOP ' + cut(c.url, 50)); break; } seen.add(c.url); }
  for (let i = 1; i < chain.length; i++) if (chain[i - 1].url.startsWith('https:') && chain[i].url.startsWith('http:')) errors.push('HTTP-REDIRECT-DOWNGRADE');
  return res(errors);
}

function soft404Issues({ status, text }) {
  const errors = [], warnings = [];
  if (status === 200) errors.push('HTTP-SOFT-404 μη υπαρκτή σελίδα απαντά 200');
  else if (status !== 404 && status !== 410) errors.push('HTTP-404-STATUS απάντηση ' + status);
  else if (text.replace(/\s+/g, ' ').trim().length < 40) warnings.push('HTTP-404-EMPTY η σελίδα 404 δεν έχει περιεχόμενο για τον χρήστη');
  return res(errors, warnings);
}

function robotsIssues(text) {
  const errors = [], warnings = [];
  if (/<html|<!doctype/i.test(text)) return res(['HTTP-ROBOTS-HTML το robots.txt επιστρέφει HTML']);
  if (!text.trim()) warnings.push('HTTP-ROBOTS-EMPTY');
  let all = false, star = false;
  for (const line of text.split(/\r?\n/)) {
    const m = line.replace(/#.*/, '').match(/^\s*([A-Za-z-]+)\s*:\s*(.*?)\s*$/);
    if (!m) continue;
    const k = m[1].toLowerCase();
    if (k === 'user-agent') star = m[2] === '*';
    else if (k === 'disallow' && star && m[2] === '/') all = true;
  }
  if (all) warnings.push('HTTP-ROBOTS-DISALLOW-ALL μπλοκάρει όλους τους crawlers (αναμενόμενο μόνο σε staging)');
  if (text.trim() && !/^\s*sitemap\s*:/im.test(text)) warnings.push('HTTP-ROBOTS-NO-SITEMAP');
  return res(errors, warnings);
}

function sitemapIssues(xml, origin) {
  const errors = [], warnings = [];
  if (/<html|<!doctype html/i.test(xml)) return { ...res(['HTTP-SITEMAP-HTML το sitemap.xml επιστρέφει HTML']), locs: [], isIndex: false };
  const isIndex = /<sitemapindex/i.test(xml);
  const locs = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map(m => m[1].replace(/&amp;/g, '&'));
  if (!locs.length) errors.push('HTTP-SITEMAP-EMPTY');
  if (locs.length > 50000) errors.push('HTTP-SITEMAP-TOO-LARGE ' + locs.length);
  const off = locs.filter(u => { try { return new URL(u).origin !== origin; } catch { return true; } });
  if (off.length) errors.push(`HTTP-SITEMAP-ORIGIN ${off.length} URL εκτός origin (π.χ. ${cut(off[0], 50)})`);
  if (new Set(locs).size !== locs.length) warnings.push('HTTP-SITEMAP-DUPLICATES');
  return { ...res(errors, warnings), locs, isIndex };
}

function certIssues({ validTo, protocol, authorized, authError }, now = Date.now()) {
  const errors = [], warnings = [];
  const days = Math.floor((Date.parse(validTo) - now) / 864e5);
  if (!Number.isFinite(days)) errors.push('TLS-NO-EXPIRY');
  else if (days < 0) errors.push('TLS-EXPIRED');
  else if (days < 14) errors.push(`TLS-EXPIRES-SOON σε ${days} ημέρες`);
  else if (days < 30) warnings.push(`TLS-EXPIRES-SOON σε ${days} ημέρες`);
  if (/^TLSv1(\.1)?$/.test(protocol || '')) errors.push('TLS-PROTOCOL ' + protocol);
  if (authorized === false) errors.push('TLS-UNTRUSTED ' + cut(authError || '', 40));
  return res(errors, warnings);
}

const SESSION_RE = /sess|auth|token|jwt|sid|login/i;
const TRACKING_COOKIE_RE = /^(_ga|_gid|_gat|_gcl_|_fbp|_fbc|_hj|_clck|_clsk|_uet|__utm|IDE$|fr$|_ttp|li_fat_id|_pin_unauth)/;
function cookieIssues(cookies, { https }) {
  const warnings = [];
  for (const c of cookies) {
    if (https && !c.secure) warnings.push('PRIVACY-COOKIE-NOT-SECURE ' + c.name);
    if (SESSION_RE.test(c.name) && !c.httpOnly) warnings.push('PRIVACY-COOKIE-NOT-HTTPONLY ' + c.name);
    if (c.sameSite === 'None' && !c.secure) warnings.push('PRIVACY-COOKIE-SAMESITE-NONE-INSECURE ' + c.name);
  }
  return res([], uniq(warnings));
}
const TRACKER_HOSTS = ['google-analytics.com', 'googletagmanager.com', 'doubleclick.net', 'googleadservices.com', 'connect.facebook.net', 'hotjar.com', 'clarity.ms', 'analytics.tiktok.com', 'snap.licdn.com', 'px.ads.linkedin.com', 'static.ads-twitter.com', 'bat.bing.com', 'criteo.com', 'js.hs-scripts.com', 'api.mixpanel.com', 'cdn.segment.com', 'cdn.amplitude.com'];
function trackerHits(urls, extra = []) {
  const hosts = [...TRACKER_HOSTS, ...extra], hits = [];
  for (const u of urls) {
    let x; try { x = new URL(u); } catch { continue; }
    if (hosts.some(h => x.hostname === h || x.hostname.endsWith('.' + h)) || (x.hostname === 'www.facebook.com' && x.pathname.startsWith('/tr'))) hits.push(x.hostname);
  }
  return uniq(hits);
}
const trackingCookies = cookies => uniq(cookies.filter(c => TRACKING_COOKIE_RE.test(c.name)).map(c => c.name));

function weightIssues({ total, requests, images, textUncompressed }, budgets = {}) {
  const b = { totalBytes: 3.5e6, requests: 120, imageBytes: 5e5, ...budgets }, warnings = [];
  if (total > b.totalBytes) warnings.push(`WEIGHT-TOTAL ${(total / 1e6).toFixed(2)}MB (όριο ${(b.totalBytes / 1e6).toFixed(1)}MB)`);
  if (requests > b.requests) warnings.push(`WEIGHT-REQUESTS ${requests} (όριο ${b.requests})`);
  for (const i of images.filter(i => i.bytes > b.imageBytes).slice(0, 5)) warnings.push(`WEIGHT-IMAGE ${cut(i.url, 50)} ${Math.round(i.bytes / 1024)}KB`);
  for (const t of textUncompressed.slice(0, 5)) warnings.push(`WEIGHT-UNCOMPRESSED ${cut(t.url, 50)} ${Math.round(t.bytes / 1024)}KB`);
  return res([], warnings);
}

const EXPOSURE = {
  '/.git/HEAD': b => /^ref:\s*refs\//m.test(b),
  '/.git/config': b => /\[core\]/.test(b),
  '/.env': b => /^[A-Z][A-Z0-9_]{2,}=.+/m.test(b) && !/<html/i.test(b),
  '/phpinfo.php': b => /phpinfo\(\)|PHP Version/i.test(b),
  '/server-status': b => /Apache Server Status/i.test(b),
  '/backup.sql': b => /CREATE TABLE|INSERT INTO/i.test(b),
  '/dump.sql': b => /CREATE TABLE|INSERT INTO/i.test(b),
  '/.DS_Store': b => b.includes('Bud1'),
  '/id_rsa': b => /BEGIN (RSA |OPENSSH )?PRIVATE KEY/.test(b),
  '/uploads/': b => /<title>Index of \//i.test(b),
  '/backup/': b => /<title>Index of \//i.test(b),
};
const EXPOSURE_PATHS = Object.keys(EXPOSURE);
const exposureFinding = (path, status, body) => status === 200 && EXPOSURE[path] && EXPOSURE[path](body) ? 'EXPOSURE-FILE ' + path : null;

module.exports = { textIssues, headingIssues, duplicateMeta, linkIssues, jsonLdIssues, socialIssues, formIssues, headerIssues,
  compressionIssue, staticCacheIssue, htmlCacheIssue, redirectIssues, soft404Issues, robotsIssues, sitemapIssues, certIssues,
  cookieIssues, trackerHits, trackingCookies, weightIssues, exposureFinding, EXPOSURE_PATHS, res };