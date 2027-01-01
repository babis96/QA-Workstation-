// Τρέχει τους επιπλέον ελέγχους (http, content, forms, privacy, a11y-pages, weight, exposure, εξωτερικοί σύνδεσμοι)
// πάνω σε fixture site: ένα καθαρό (πρέπει να περάσει χωρίς προειδοποιήσεις) κι ένα με ελαττώματα (πρέπει να τα βρει όλα).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path'; import os from 'node:os';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { findingEvidence } from './report-findings.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'.qa-extra-')); fs.symlinkSync(path.join(root,'node_modules'),path.join(dir,'node_modules'),'dir');
let faulty = false, extPort = 0, mainPort = 0;
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
// Έγκυρο PNG 700KB (μεγάλο tEXt chunk): ένα άκυρο αρχείο εικόνας διακόπτεται από τον browser και μετριέται λάθος.
const CRC = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc32 = b => { let c = 0xffffffff; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const chunk = (type, data) => { const t = Buffer.from(type), len = Buffer.alloc(4), crc = Buffer.alloc(4); len.writeUInt32BE(data.length); crc.writeUInt32BE(crc32(Buffer.concat([t, data]))); return Buffer.concat([len, t, data, crc]); };
const BIG = Buffer.concat([PNG.subarray(0, 33), chunk('tEXt', Buffer.concat([Buffer.from('Comment\0'), Buffer.alloc(700 * 1024, 65)])), PNG.subarray(33)]);

function doc(title, inner, { head = '', js = false } = {}) {
  const ld = faulty
    ? '{"@type":"Product","name":"Μπλούζα","offers":{"@type":"Offer","price":"","priceCurrency":"EUR","availability":"https://schema.org/InStock"}}'
    : '{"@type":"Product","name":"Μπλούζα","offers":{"@type":"Offer","price":"24.90","priceCurrency":"EUR","availability":"https://schema.org/InStock"}}';
  const body = js ? `<div id="app"></div><script>document.getElementById('app').innerHTML=${JSON.stringify(inner).replace(/</g, '\\u003c')}</script>` : inner;
  return `<!doctype html><html lang="el"><head><meta charset="utf-8"><title>${title}</title>
<meta name="description" content="Περιγραφή της σελίδας ${title} με αρκετό μήκος για τον έλεγχο SEO.">
<meta property="og:title" content="${title}"><meta property="og:description" content="Περιγραφή"><meta property="og:image" content="http://127.0.0.1:${mainPort}/small.png"><meta name="twitter:card" content="summary">
<link rel="icon" href="data:,"><link rel="stylesheet" href="/app.css"><script type="application/ld+json">${ld}</script>${head}
</head><body>${body}<script src="/app.js" defer></script></body></html>${faulty ? '<!--' + 'x'.repeat(2000) + '-->' : ''}`;
}
const nav = () => `<nav aria-label="Κύριο"><a href="/about">Σχετικά</a> <a href="/contact">Επικοινωνία</a> ${faulty ? '' : '<a href="/privacy-policy">Πολιτική απορρήτου</a> <a href="/terms">Όροι χρήσης</a>'}
<a href="${faulty ? 'mailto:info@shop' : 'mailto:info@shop.gr'}">Email</a> <a href="tel:+302101234567">Τηλέφωνο</a>
<a href="http://127.0.0.1:${extPort}/ok">Εταίρος</a> ${faulty ? `<a href="http://127.0.0.1:${extPort}/gone">Παλιός</a> ` : ''}${faulty ? ' <a href="javascript:void(0)">Άνοιγμα</a> <a href="#">Περισσότερα</a>' : ''}</nav>`;
const text = () => faulty
  ? 'Lorem ipsum dolor sit amet. Τιμή: undefined €. Ελληνικά: Î•Î»Î»Î·Î½Î¹ÎºÎ¬. Επικοινωνήστε μαζί μας για περισσότερες πληροφορίες σχετικά με τις προσφορές της εβδομάδας.'
  : 'Καλώς ήρθατε στο κατάστημά μας. Προσφορές της εβδομάδας με δωρεάν αποστολή σε όλη την Ελλάδα και εύκολες επιστροφές μέσα σε τριάντα ημέρες για κάθε παραγγελία.';
const home = () => `<header>${nav()}</header><main><h1>Κατάστημα</h1><p>${text()}</p>${faulty ? '<h3>Μπλούζα</h3>' : '<h2>Προϊόντα</h2><h3>Μπλούζα</h3>'}
<img src="/small.png" alt="Μπλούζα" width="10" height="10">${faulty ? '<img src="/big.png" alt="Banner" width="10" height="10">' : ''}
<form role="search" action="/search" method="get"><label for="q">Αναζήτηση</label><input id="q" name="q" type="search"><button type="submit">Αναζήτηση</button></form>
${faulty ? '<form method="get" action="/login"><label for="u">Email</label><input id="u" name="user_email" type="text"><label for="p">Κωδικός</label><input id="p" name="p" type="password"><button type="submit">Σύνδεση</button></form>' : ''}</main>`;
const about = () => `<main><h1>Σχετικά</h1><p>Είμαστε μια μικρή ομάδα με πάθος για την ποιότητα και την εξυπηρέτηση των πελατών μας εδώ και πολλά χρόνια.</p><img src="/small.png"${faulty ? '' : ' alt="Η ομάδα μας"'} width="10" height="10"></main>`;
const notFound = '<main><h1>404</h1><p>Η σελίδα που ψάχνετε δεν βρέθηκε. Επιστρέψτε στην αρχική σελίδα.</p></main>';

const server = createServer((req, res) => {
  const u = new URL(req.url, 'http://fixture'), p = u.pathname;
  const origin = `http://127.0.0.1:${mainPort}`;
  const send = (status, body, type = 'text/html; charset=utf-8', extra = {}) => {
    let buf = Buffer.isBuffer(body) ? body : Buffer.from(body);
    const h = { 'content-type': type, server: faulty ? 'Apache/2.4.1' : 'nginx', ...(faulty ? { 'x-powered-by': 'PHP/5.6', 'access-control-allow-origin': '*', 'access-control-allow-credentials': 'true' } : {}), ...extra };
    if (!faulty && /^(text|application\/(javascript|json))/.test(type)) { buf = zlib.gzipSync(buf); h['content-encoding'] = 'gzip'; }
    res.writeHead(status, h); res.end(buf);
  };
  if (p === '/') return send(200, doc('Κατάστημα', home(), { js: faulty, head: faulty ? '<script src="http://tracker.invalid/t.js" async></script>' : '' }), undefined, faulty ? { 'set-cookie': '_ga=GA1.2.1.1; Path=/' } : {});
  if (p === '/about') return send(200, doc(faulty ? 'Κατάστημα' : 'Σχετικά', about()));
  if (p === '/contact') return send(200, doc('Επικοινωνία', '<main><h1>Επικοινωνία</h1><p>Στείλτε μας μήνυμα και θα απαντήσουμε το συντομότερο δυνατό σε κάθε ερώτηση.</p></main>'));
  if (p === '/privacy-policy' || p === '/terms') return send(200, doc(p === '/terms' ? 'Όροι χρήσης' : 'Απόρρητο', '<main><h1>Κείμενο</h1><p>Το κείμενο της σελίδας περιγράφει με λεπτομέρεια τους όρους και την πολιτική του καταστήματος.</p></main>'));
  if (p === '/search') return send(200, doc('Αναζήτηση', '<main><h1>Αποτελέσματα</h1><p>Δεν βρέθηκαν αποτελέσματα για την αναζήτησή σας, δοκιμάστε διαφορετικούς όρους.</p></main>'));
  if (p === '/app.css') return send(200, 'body{font-family:sans-serif;color:#111;background:#fff}', 'text/css', faulty ? {} : { 'cache-control': 'public, max-age=31536000, immutable' });
  if (p === '/app.js') return send(200, faulty ? '//' + 'a'.repeat(30000) : 'window.qa=1;', 'text/javascript', faulty ? {} : { 'cache-control': 'public, max-age=31536000, immutable' });
  if (p === '/app.js.map') return faulty ? send(200, '{"version":3,"sources":[],"mappings":""}', 'application/json') : send(404, notFound);
  if (p === '/small.png') return send(200, PNG, 'image/png');
  if (p === '/big.png') return send(200, BIG, 'image/png');
  if (p === '/robots.txt') return send(200, faulty ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nDisallow: /admin\nSitemap: ${origin}/sitemap.xml\n`, 'text/plain');
  if (p === '/sitemap.xml') return send(200, faulty ? `<urlset><url><loc>https://evil.example/x</loc></url><url><loc>${origin}/</loc></url><url><loc>${origin}/</loc></url></urlset>` : `<urlset><url><loc>${origin}/</loc></url><url><loc>${origin}/about</loc></url></urlset>`, 'application/xml');
  if (p === '/.well-known/security.txt' && !faulty) return send(200, 'Contact: mailto:security@shop.gr\n', 'text/plain');
  if (p === '/legacy') return res.writeHead(301, { location: faulty ? '/l1' : '/about' }).end();
  if (/^\/l[1-4]$/.test(p)) return res.writeHead(301, { location: p === '/l4' ? '/about' : `/l${Number(p[2]) + 1}` }).end();
  if (faulty && p === '/.git/HEAD') return send(200, 'ref: refs/heads/main\n', 'text/plain');
  if (faulty && p === '/.env') return send(200, 'DB_PASSWORD=secret\nAPP_KEY=base64:abc\n', 'text/plain');
  // Αν είναι faulty, κάθε άλλο άγνωστο path επιστρέφει 200 με την αρχική (soft 404 τύπου SPA): δεν πρέπει να δώσει ψεύτικα ευρήματα εκθεσης.
  return faulty ? send(200, doc('Κατάστημα', home(), { js: true })) : send(404, doc('Δεν βρέθηκε', notFound));
});
const ext = createServer((req, res) => { res.statusCode = req.url === '/ok' ? 200 : 404; res.end('x'); });

const run = () => new Promise((resolve, reject) => {
  const env = { ...process.env }; delete env.SITE_URL;
  const p = spawn(process.execPath, [path.join(root, 'node_modules/@playwright/test/cli.js'), 'test', '--project=desktop', '--workers=2', '--retries=0'], { cwd: dir, env, stdio: process.env.QA_VERBOSE ? 'inherit' : 'ignore' });
  p.on('exit', resolve); p.on('error', reject);
});
const codes = s => new Set(s.match(/\b(?:HTTP|CONTENT|SEO|FORM|PRIVACY|A11Y|WEIGHT|EXPOSURE|NOJS|EXTERNAL|TLS)(?:-[A-Za-z0-9]+)+\b/g) || []);

const sample = { config: { metadata: { snippet: 'CONTENT-METADATA προειδοποίηση' } },
  suites: [{ suites: [{ specs: [{ tests: [{ annotations: [
    { type: 'note', description: 'CONTENT-NOTE' },
    { type: 'προειδοποίηση', description: 'CONTENT-DUP-TITLE' },
  ], results: [{ errors: [{ message: 'CONTENT-HEADING-SKIP', stack: 'CONTENT-STACK' }] }] }] }] }] }],
};
assert.deepEqual([...codes(findingEvidence(sample).text)], ['CONTENT-HEADING-SKIP', 'CONTENT-DUP-TITLE']);
assert.deepEqual(findingEvidence({ config: sample.config, suites: [] }), { text: '', warned: false });

try {
  await new Promise(r => ext.listen(0, '127.0.0.1', r)); extPort = ext.address().port;
  await new Promise(r => server.listen(0, '127.0.0.1', r)); mainPort = server.address().port;
  fs.mkdirSync(path.join(dir, 'tests')); fs.mkdirSync(path.join(dir, 'lib'));
  for (const f of ['helpers.ts', 'extra-helpers.ts', 'http.spec.ts', 'content.spec.ts', 'privacy.spec.ts', 'a11y-pages.spec.ts', 'weight.spec.ts', 'exposure.spec.ts', 'pricing.spec.ts', 'checkout-contract.ts', 'browser-evidence.ts', 'sandbox.spec.ts'])
    if (fs.existsSync(path.join(root, 'tests', f))) fs.copyFileSync(path.join(root, 'tests', f), path.join(dir, 'tests', f));
  for (const f of ['rules.cjs', 'http-checks.cjs', 'aster-origin-http.cjs', 'aster-arena.cjs', 'browser-evidence.cjs']) fs.copyFileSync(path.join(root, 'lib', f), path.join(dir, 'lib', f));
  fs.copyFileSync(path.join(root, 'playwright.config.ts'), path.join(dir, 'playwright.config.ts'));
  fs.writeFileSync(path.join(dir, 'sites.json'), JSON.stringify({ sites: [{ name: 'Extra Fixture', baseURL: `http://127.0.0.1:${mainPort}`,
    content: { paths: ['/', '/about'] }, a11yPages: { paths: ['/', '/about'] }, weight: { paths: ['/'] }, http: { redirects: ['/legacy'] },
    exposure: true, externalLinks: true, privacy: { trackerHosts: ['tracker.invalid'] } }] }));
  const found = {};
  for (const fault of [false, true]) {
    faulty = fault;
    const exit = await run();
    const r = JSON.parse(fs.readFileSync(path.join(dir, 'results.json'), 'utf8'));
    const { text, warned } = findingEvidence(r);
    found[fault ? 'faulty' : 'clean'] = { exit, text, stats: r.stats, codes: [...codes(text)].sort(), warned };
  }
  const c = found.clean, f = found.faulty;
  assert.equal(c.exit, 0, 'καθαρό site: αναμενόταν επιτυχία'); assert.equal(c.stats.unexpected, 0);
  assert.equal(c.stats.expected, 15, 'καθαρό site: όλοι οι έλεγχοι τρέχουν'); assert.equal(c.stats.skipped, 1, 'μόνο το TLS παραλείπεται (http)');
  assert.deepEqual(c.codes, [], 'καθαρό site: κανένα εύρημα'); assert.equal(c.warned, false, 'καθαρό site: καμία προειδοποίηση');
  assert.equal(f.exit, 1, 'ελαττωματικό site: αναμενόταν αποτυχία');
  const REQUIRED = ['A11Y-image-alt', 'CONTENT-DUP-TITLE', 'CONTENT-EMPTY-HREF', 'CONTENT-HEADING-SKIP', 'CONTENT-JS-HREF', 'CONTENT-MAILTO', 'CONTENT-MOJIBAKE', 'CONTENT-PLACEHOLDER',
    'EXPOSURE-FILE', 'EXPOSURE-SOURCEMAP', 'EXTERNAL-LINK', 'FORM-EMAIL-TYPE', 'FORM-PASSWORD-AUTOCOMPLETE', 'FORM-PASSWORD-GET',
    'HTTP-CORS-WILDCARD-CREDENTIALS', 'HTTP-NO-CACHE', 'HTTP-NO-COMPRESSION', 'HTTP-NO-SECURITY-TXT', 'HTTP-REDIRECT-CHAIN', 'HTTP-ROBOTS-DISALLOW-ALL', 'HTTP-ROBOTS-NO-SITEMAP',
    'HTTP-SERVER-VERSION', 'HTTP-SITEMAP-DUPLICATES', 'HTTP-SITEMAP-ORIGIN', 'HTTP-SOFT-404', 'HTTP-X-POWERED-BY', 'NOJS-EMPTY', 'PRIVACY-NO-CONSENT-BANNER', 'PRIVACY-NO-POLICY-LINK',
    'PRIVACY-NO-TERMS-LINK', 'PRIVACY-TRACKER-BEFORE-CONSENT', 'PRIVACY-TRACKING-COOKIE-BEFORE-CONSENT', 'SEO-PRODUCT-PRICE', 'WEIGHT-IMAGE', 'WEIGHT-UNCOMPRESSED'];
  for (const code of REQUIRED) assert.ok(f.codes.includes(code), 'ελαττωματικό site: δεν βρέθηκε ' + code);
  for (const code of ['EXPOSURE-FILE /.git/HEAD', 'EXPOSURE-FILE /.env']) assert.ok(f.text.includes(code), 'δεν βρέθηκε ' + code);
  for (const code of ['EXPOSURE-FILE /phpinfo.php', 'EXPOSURE-FILE /server-status', 'EXPOSURE-FILE /uploads/']) assert.ok(!f.text.includes(code), 'ψεύτικο εύρημα (soft-404 SPA): ' + code);
  console.log(`PASS · επιπλέον έλεγχοι: καθαρό site χωρίς ευρήματα (${c.stats.expected} έλεγχοι), ελαττωματικό με ${REQUIRED.length} κωδικούς και χωρίς ψεύτικα ευρήματα έκθεσης`);
} finally { server.close(); ext.close(); fs.rmSync(dir, { recursive: true, force: true }); }
