// Κάθε κανόνας των επιπλέον ελέγχων πρέπει να βρίσκει το ελάττωμα και να αφήνει ήσυχο το σωστό παράδειγμα.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const R = createRequire(import.meta.url)('../lib/rules.cjs');
let n = 0;
const has = (r, code) => [...r.errors, ...r.warnings].some(x => x.startsWith(code));
const bad = (r, code, name) => { n++; assert.ok(has(r, code), `${name}: αναμενόταν ${code}, βρέθηκε ${JSON.stringify(r)}`); };
const clean = (r, name) => { n++; assert.deepEqual([...r.errors, ...r.warnings], [], name); };

// περιεχόμενο
clean(R.textIssues('Καλημέρα! Τιμή 12,00 € · Ελληνικά κανονικά, Île-de-France, null αναφέρεται ως λέξη'), 'σωστό κείμενο');
for (const [t, c] of [['Lorem ipsum dolor', 'lorem'], ['Τιμή undefined €', 'undefined'], ['Hello {{name}}', 'template'], ['Σύνολο: € NaN', 'NaN'], ['[object Object]', 'object'], ['Ελληνικά: Î•Î»Î»Î·Î½Î¹ÎºÎ¬', 'mojibake'], ['Î±', 'mojibake2'], ['it\u2019s â€™ broken', 'mojibake3'], ['TODO: add text', 'todo']])
  bad(R.textIssues(t), 'CONTENT-', 'textIssues ' + c);
clean(R.headingIssues([{ level: 1, text: 'Τίτλος' }, { level: 2, text: 'Α' }, { level: 3, text: 'Β' }, { level: 2, text: 'Γ' }]), 'σωστές επικεφαλίδες');
bad(R.headingIssues([{ level: 1, text: 'Α' }, { level: 3, text: 'Β' }]), 'CONTENT-HEADING-SKIP', 'άλμα επιπέδου');
bad(R.headingIssues([{ level: 1, text: 'Α' }, { level: 2, text: '  ' }]), 'CONTENT-EMPTY-HEADING', 'κενή επικεφαλίδα');
bad(R.headingIssues([{ level: 2, text: 'Α' }]), 'CONTENT-NO-H1', 'χωρίς h1');
bad(R.headingIssues([{ level: 1, text: 'Α' }, { level: 1, text: 'Β' }]), 'CONTENT-MULTI-H1', 'πολλά h1');
clean(R.duplicateMeta([{ path: '/', title: 'Α', description: 'x' }, { path: '/b', title: 'Β', description: 'y' }]), 'μοναδικοί τίτλοι');
bad(R.duplicateMeta([{ path: '/', title: 'Ίδιος', description: '' }, { path: '/b', title: 'Ίδιος', description: '' }]), 'CONTENT-DUP-TITLE', 'διπλός τίτλος');
clean(R.linkIssues([{ href: '/a', text: 'α' }, { href: 'mailto:info@shop.gr?subject=Hi', text: 'm' }, { href: 'tel:+30 210 1234567', text: 't' }, { href: '#', text: 'menu', role: 'button' }]), 'σωστοί σύνδεσμοι');
bad(R.linkIssues([{ href: 'javascript:void(0)', text: 'x' }]), 'CONTENT-JS-HREF', 'javascript href');
bad(R.linkIssues([{ href: 'mailto:info@shop', text: 'm' }]), 'CONTENT-MAILTO', 'άκυρο mailto');
bad(R.linkIssues([{ href: 'tel:12', text: 't' }]), 'CONTENT-TEL', 'άκυρο tel');
bad(R.linkIssues([{ href: '#', text: 'x' }]), 'CONTENT-EMPTY-HREF', 'κενό href');

// δεδομένα SEO
const product = o => JSON.stringify({ '@type': 'Product', name: 'Μπλούζα', offers: { '@type': 'Offer', price: '24.90', priceCurrency: 'EUR', availability: 'https://schema.org/InStock', ...o } });
clean(R.jsonLdIssues([product({}), JSON.stringify({ '@graph': [{ '@type': 'WebSite', name: 'x' }] })]), 'σωστό JSON-LD');
bad(R.jsonLdIssues(['{oops']), 'SEO-JSONLD-PARSE', 'σπασμένο JSON-LD');
bad(R.jsonLdIssues([product({ price: '' })]), 'SEO-PRODUCT-PRICE', 'κενή τιμή');
bad(R.jsonLdIssues([product({ price: 'abc' })]), 'SEO-PRODUCT-PRICE', 'μη αριθμητική τιμή');
bad(R.jsonLdIssues([product({ priceCurrency: 'eur' })]), 'SEO-PRODUCT-CURRENCY', 'νόμισμα');
bad(R.jsonLdIssues([product({ availability: '' })]), 'SEO-PRODUCT-AVAILABILITY', 'διαθεσιμότητα');
bad(R.jsonLdIssues([JSON.stringify({ '@type': 'Product', name: 'x' })]), 'SEO-PRODUCT-OFFER', 'χωρίς προσφορά');
clean(R.socialIssues({ 'og:title': 'a', 'og:description': 'b', 'og:image': 'https://x.gr/a.png', 'twitter:card': 'summary' }), 'σωστά social');
bad(R.socialIssues({ 'og:title': 'a' }), 'SEO-SOCIAL', 'λείπουν social');

// φόρμες
const field = (o = {}) => ({ type: 'text', name: 'q', id: '', autocomplete: '', ...o });
clean(R.formIssues([{ action: 'https://x.gr/s', method: 'post', fields: [field({ type: 'email', name: 'email' }), field({ type: 'password', name: 'p', autocomplete: 'current-password' })], hasSubmit: true }], { https: true }), 'σωστή φόρμα');
bad(R.formIssues([{ action: 'http://x.gr/s', method: 'post', fields: [], hasSubmit: true }], { https: true }), 'FORM-INSECURE-ACTION', 'http action');
bad(R.formIssues([{ action: '', method: 'get', fields: [field({ type: 'password', name: 'p', autocomplete: 'off' })], hasSubmit: true }], { https: false }), 'FORM-PASSWORD-GET', 'password GET');
bad(R.formIssues([{ action: '', method: 'post', fields: [field({ type: 'password', name: 'p' })], hasSubmit: true }], { https: false }), 'FORM-PASSWORD-AUTOCOMPLETE', 'password autocomplete');
bad(R.formIssues([{ action: '', method: 'post', fields: [field({ name: 'user_email' })], hasSubmit: true }], { https: false }), 'FORM-EMAIL-TYPE', 'email ως text');
bad(R.formIssues([{ action: '', method: 'post', fields: [field({ name: '' })], hasSubmit: true }], { https: false }), 'FORM-FIELD-NO-NAME', 'πεδίο χωρίς name');
bad(R.formIssues([{ action: '', method: 'post', fields: [field()], hasSubmit: false }], { https: false }), 'FORM-NO-SUBMIT', 'χωρίς submit');
clean(R.formIssues([{ action: '', method: 'get', fields: [field()], hasSubmit: false, isSearch: true }], { https: false }), 'φόρμα αναζήτησης');

// HTTP
clean(R.headerIssues({ server: 'nginx', 'content-security-policy': "default-src 'self'; script-src 'self' 'nonce-abc'" }), 'καθαρές κεφαλίδες');
bad(R.headerIssues({ server: 'Apache/2.4.1' }), 'HTTP-SERVER-VERSION', 'έκδοση server');
bad(R.headerIssues({ 'x-powered-by': 'PHP/5.6' }), 'HTTP-X-POWERED-BY', 'X-Powered-By');
bad(R.headerIssues({ 'access-control-allow-origin': '*', 'access-control-allow-credentials': 'true' }), 'HTTP-CORS-WILDCARD-CREDENTIALS', 'CORS');
bad(R.headerIssues({ 'content-security-policy': "script-src 'self' 'unsafe-inline'" }), 'HTTP-CSP-UNSAFE-INLINE', 'CSP inline');
bad(R.headerIssues({ 'content-security-policy': "default-src 'unsafe-eval'" }), 'HTTP-CSP-UNSAFE-EVAL', 'CSP eval');
bad(R.headerIssues({ 'content-security-policy': 'script-src *' }), 'HTTP-CSP-WILDCARD', 'CSP wildcard');
assert.equal(R.compressionIssue('/a.js', { 'content-type': 'text/javascript', 'content-encoding': 'br' }, 90000), null); n++;
assert.equal(R.compressionIssue('/a.png', { 'content-type': 'image/png' }, 90000), null); n++;
assert.equal(R.compressionIssue('/a.js', { 'content-type': 'text/javascript' }, 500), null); n++;
assert.match(R.compressionIssue('/a.js', { 'content-type': 'text/javascript' }, 90000), /^HTTP-NO-COMPRESSION/); n++;
assert.equal(R.staticCacheIssue('/a.css', { 'cache-control': 'public, max-age=31536000, immutable' }), null); n++;
assert.match(R.staticCacheIssue('/a.css', {}), /^HTTP-NO-CACHE/); n++;
assert.match(R.staticCacheIssue('/a.css', { 'cache-control': 'max-age=60' }), /^HTTP-SHORT-CACHE/); n++;
assert.match(R.htmlCacheIssue({ 'cache-control': 'max-age=31536000' }), /HTML-LONG-CACHE/); n++;
assert.equal(R.htmlCacheIssue({ 'cache-control': 'no-cache' }), null); n++;
clean(R.redirectIssues([{ url: 'http://x.gr/', status: 301 }, { url: 'https://x.gr/', status: 200 }]), 'μία ανακατεύθυνση');
bad(R.redirectIssues([1, 2, 3, 4].map(i => ({ url: 'https://x.gr/' + i, status: 301 })).concat({ url: 'https://x.gr/5', status: 200 })), 'HTTP-REDIRECT-CHAIN', 'μεγάλη αλυσίδα');
bad(R.redirectIssues([{ url: 'https://x.gr/a', status: 301 }, { url: 'http://x.gr/b', status: 200 }]), 'HTTP-REDIRECT-DOWNGRADE', 'υποβάθμιση σε http');
bad(R.redirectIssues([{ url: 'https://x.gr/a', status: 301 }, { url: 'https://x.gr/a', status: 0 }]), 'HTTP-REDIRECT-LOOP', 'κύκλος');
clean(R.soft404Issues({ status: 404, text: 'Η σελίδα που ψάχνετε δεν βρέθηκε. Επιστροφή στην αρχική.' }), 'σωστή 404');
bad(R.soft404Issues({ status: 200, text: 'Αρχική' }), 'HTTP-SOFT-404', 'soft 404');
bad(R.soft404Issues({ status: 500, text: '' }), 'HTTP-404-STATUS', '500 αντί για 404');
bad(R.soft404Issues({ status: 404, text: 'Not found' }), 'HTTP-404-EMPTY', 'κενή 404');
clean(R.robotsIssues('User-agent: *\nDisallow: /admin\nSitemap: https://x.gr/sitemap.xml\n'), 'σωστό robots');
bad(R.robotsIssues('User-agent: *\nDisallow: /\n'), 'HTTP-ROBOTS-DISALLOW-ALL', 'robots disallow all');
bad(R.robotsIssues('User-agent: *\nDisallow: /admin\n'), 'HTTP-ROBOTS-NO-SITEMAP', 'robots χωρίς sitemap');
bad(R.robotsIssues('<!doctype html><html></html>'), 'HTTP-ROBOTS-HTML', 'robots HTML');
clean(R.robotsIssues('User-agent: Googlebot\nDisallow: /\nUser-agent: *\nDisallow: /tmp\nSitemap: https://x.gr/s.xml'), 'disallow σε άλλον bot');
const sm = (xml) => R.sitemapIssues(xml, 'https://x.gr');
clean(sm('<urlset><url><loc>https://x.gr/a</loc></url><url><loc>https://x.gr/b?x=1&amp;y=2</loc></url></urlset>'), 'σωστό sitemap');
assert.deepEqual(sm('<urlset><url><loc>https://x.gr/b?x=1&amp;y=2</loc></url></urlset>').locs, ['https://x.gr/b?x=1&y=2']); n++;
bad(sm('<urlset></urlset>'), 'HTTP-SITEMAP-EMPTY', 'κενό sitemap');
bad(sm('<urlset><loc>https://evil.com/a</loc></urlset>'), 'HTTP-SITEMAP-ORIGIN', 'sitemap εκτός origin');
bad(sm('<urlset><loc>https://x.gr/a</loc><loc>https://x.gr/a</loc></urlset>'), 'HTTP-SITEMAP-DUPLICATES', 'διπλότυπα sitemap');
bad(sm('<!doctype html><html><body>hi</body></html>'), 'HTTP-SITEMAP-HTML', 'sitemap HTML');
const NOW = Date.parse('2026-12-19T00:00:00Z');
clean(R.certIssues({ validTo: 'Mar 1 00:00:00 2027 GMT', protocol: 'TLSv1.3', authorized: true }, NOW), 'σωστό πιστοποιητικό');
bad(R.certIssues({ validTo: 'Dec 1 00:00:00 2026 GMT', protocol: 'TLSv1.3', authorized: true }, NOW), 'TLS-EXPIRED', 'ληγμένο');
bad(R.certIssues({ validTo: 'Dec 25 00:00:00 2026 GMT', protocol: 'TLSv1.3', authorized: true }, NOW), 'TLS-EXPIRES-SOON', 'λήγει σύντομα (σφάλμα)');
assert.equal(R.certIssues({ validTo: 'Jan 10 00:00:00 2027 GMT', protocol: 'TLSv1.3', authorized: true }, NOW).warnings.length, 1); n++;
bad(R.certIssues({ validTo: 'Mar 1 00:00:00 2027 GMT', protocol: 'TLSv1.1', authorized: true }, NOW), 'TLS-PROTOCOL', 'παλιό πρωτόκολλο');
bad(R.certIssues({ validTo: 'Mar 1 00:00:00 2027 GMT', protocol: 'TLSv1.3', authorized: false, authError: 'self signed' }, NOW), 'TLS-UNTRUSTED', 'μη αξιόπιστο');

// απόρρητο
clean(R.cookieIssues([{ name: 'theme', secure: true, httpOnly: false, sameSite: 'Lax' }, { name: 'session', secure: true, httpOnly: true, sameSite: 'Lax' }], { https: true }), 'σωστά cookies');
bad(R.cookieIssues([{ name: 'x', secure: false, httpOnly: false, sameSite: 'Lax' }], { https: true }), 'PRIVACY-COOKIE-NOT-SECURE', 'cookie χωρίς Secure');
bad(R.cookieIssues([{ name: 'sessionid', secure: true, httpOnly: false, sameSite: 'Lax' }], { https: true }), 'PRIVACY-COOKIE-NOT-HTTPONLY', 'session χωρίς HttpOnly');
bad(R.cookieIssues([{ name: 'a', secure: false, httpOnly: false, sameSite: 'None' }], { https: false }), 'PRIVACY-COOKIE-SAMESITE', 'SameSite=None χωρίς Secure');
clean(R.cookieIssues([{ name: 'a', secure: false, httpOnly: false, sameSite: 'Lax' }], { https: false }), 'http: Secure δεν απαιτείται');
assert.deepEqual(R.trackerHits(['https://www.googletagmanager.com/gtag/js', 'https://shop.gr/app.js', 'https://www.facebook.com/tr?id=1', 'https://www.facebook.com/shop', 'https://x.hotjar.com/a', 'https://evil-googletagmanager.com/a']), ['www.googletagmanager.com', 'www.facebook.com', 'x.hotjar.com']); n++;
assert.deepEqual(R.trackerHits(['http://tracker.invalid/t.js'], ['tracker.invalid']), ['tracker.invalid']); n++;
assert.deepEqual(R.trackingCookies([{ name: '_ga' }, { name: '_ga_ABC' }, { name: 'cart' }, { name: 'fr' }, { name: 'friend' }]), ['_ga', '_ga_ABC', 'fr']); n++;

// βάρος
clean(R.weightIssues({ total: 1e6, requests: 40, images: [{ url: '/a.jpg', bytes: 1e5 }], textUncompressed: [] }), 'εντός ορίων');
bad(R.weightIssues({ total: 5e6, requests: 40, images: [], textUncompressed: [] }), 'WEIGHT-TOTAL', 'βάρος σελίδας');
bad(R.weightIssues({ total: 1, requests: 500, images: [], textUncompressed: [] }), 'WEIGHT-REQUESTS', 'αιτήματα');
bad(R.weightIssues({ total: 1, requests: 1, images: [{ url: '/big.jpg', bytes: 9e5 }], textUncompressed: [] }), 'WEIGHT-IMAGE', 'βαριά εικόνα');
bad(R.weightIssues({ total: 1, requests: 1, images: [], textUncompressed: [{ url: '/a.js', bytes: 90000 }] }), 'WEIGHT-UNCOMPRESSED', 'ασυμπίεστο');
assert.equal(R.weightIssues({ total: 5e6, requests: 1, images: [], textUncompressed: [] }, { totalBytes: 9e6 }).warnings.length, 0); n++;

// έκθεση αρχείων
assert.equal(R.exposureFinding('/.git/HEAD', 200, 'ref: refs/heads/main\n'), 'EXPOSURE-FILE /.git/HEAD'); n++;
assert.equal(R.exposureFinding('/.git/HEAD', 200, '<!doctype html><html>SPA</html>'), null); n++;
assert.equal(R.exposureFinding('/.git/HEAD', 404, 'ref: refs/heads/main'), null); n++;
assert.equal(R.exposureFinding('/.env', 200, 'DB_PASSWORD=secret\nAPP_KEY=x\n'), 'EXPOSURE-FILE /.env'); n++;
assert.equal(R.exposureFinding('/.env', 200, '<html>APP_KEY=x</html>'), null); n++;
assert.equal(R.exposureFinding('/uploads/', 200, '<html><head><title>Index of /uploads</title>'), 'EXPOSURE-FILE /uploads/'); n++;
assert.equal(R.exposureFinding('/phpinfo.php', 200, '<title>phpinfo()</title>'), 'EXPOSURE-FILE /phpinfo.php'); n++;
assert.equal(R.exposureFinding('/nothing', 200, 'x'), null); n++;
console.log(`PASS · κανόνες επιπλέον ελέγχων: ${n} περιπτώσεις (ελάττωμα που βρίσκεται και σωστό που μένει ήσυχο)`);