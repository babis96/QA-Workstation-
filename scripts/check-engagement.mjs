// Αποδεικνύει ότι η δημιουργία ανάθεσης και ο έλεγχος ετοιμότητας μπλοκάρουν επικίνδυνες ή ελλιπείς αναθέσεις.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { scaffold } from './new-engagement.mjs';
import { preflight, SELECTORS } from './preflight.mjs';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-engagement-'));
const msgs = r => r.errors.join(' | ');
const rd = (d, f) => JSON.parse(fs.readFileSync(path.join(d, f), 'utf8'));
const wr = (d, f, o) => fs.writeFileSync(path.join(d, f), JSON.stringify(o));
const filled = d => {
  const c = rd(d, 'sites.json'), j = c.sites[0].checkoutScope.journeys[0];
  Object.assign(j, { sku: 'T42', variant: 'M', quantity: 2, subtotal: '24.00', approvedOn: '2026-12-19' });
  for (const k of SELECTORS) j.selectors[k] = '#' + k;
  wr(d, 'sites.json', c);
  const p = rd(d, 'pilot.json'); p.consent = { customerConsented: true, privateStaging: true }; wr(d, 'pilot.json', p);
};
const fresh = (n, o = {}) => { const d = scaffold({ client: 'shop-01', url: 'https://staging.shop.example', env: 'staging', dir: path.join(tmp, n), ...o }); return d; };
const mutate = async (name, fn, expect) => {
  const d = fresh(name); filled(d);
  const c = rd(d, 'sites.json'), p = rd(d, 'pilot.json'); fn(c, p); wr(d, 'sites.json', c); wr(d, 'pilot.json', p);
  const r = await preflight(d); assert.ok(r.errors.length && expect.test(msgs(r)), `${name}: ${msgs(r)}`);
};
const server = http.createServer((q, s) => {
  if (q.url === '/redirect') { s.writeHead(302, { location: 'https://other.example/' }); return s.end(); }
  s.writeHead(q.url === '/blocked' ? 403 : q.url === '/missing' ? 404 : 200); s.end();
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const previousPolicy=process.env.QBE_LOCAL_POLICY;
try {
  // 1. Νέα ανάθεση: δεν είναι έτοιμη (TODO, χωρίς συναίνεση), δεν αντικαθίσταται
  const d = fresh('ok');
  let r = await preflight(d);
  assert.ok(/ανολοκλήρωτο/.test(msgs(r)) && /συναίνεση/.test(msgs(r)));
  assert.throws(() => fresh('ok'), /EEXIST/);
  if (process.platform !== 'win32') assert.equal(fs.statSync(path.join(d, 'sites.json')).mode & 0o077, 0, 'ιδιωτικά δικαιώματα αρχείου');
  // 2. Συμπληρωμένη, έγκυρη ανάθεση
  filled(d); r = await preflight(d);
  assert.deepEqual(r.errors, [], msgs(r));
  // 3. Επικίνδυνες ή ασυνεπείς αναθέσεις
  await mutate('prod', c => { c.sites[0].checkoutScope.environment = 'production'; }, /παραγωγής/);
  await mutate('env-mismatch', (c, p) => { p.environment = 'other'; }, /environment διαφέρει/);
  await mutate('agreed', (c, p) => { p.agreedJourneys = ['x']; }, /agreedJourneys/);
  await mutate('dup', c => { const j = c.sites[0].checkoutScope.journeys; j.push(structuredClone(j[0])); }, /διπλότυπο/);
  await mutate('currency', c => { c.sites[0].checkoutScope.journeys[0].currency = 'eur'; }, /νόμισμα/);
  await mutate('selector', c => { delete c.sites[0].checkoutScope.journeys[0].selectors.form; }, /selector form/);
  await mutate('origin', c => { c.sites[0].checkoutScope.journeys[0].path = 'https://evil.example/x'; }, /εκτός origin/);
  await mutate('two-sites', c => { c.sites.push(structuredClone(c.sites[0])); }, /ένα site/);
  await mutate('consent', (c, p) => { p.consent.privateStaging = false; }, /συναίνεση/);
  await mutate('http', c => { c.sites[0].baseURL = 'http://shop.example'; }, /https/);
  await mutate('credentials', c => { c.sites[0].baseURL = 'https://user:pw@shop.example'; }, /στοιχεία σύνδεσης/);
  // secrets: προειδοποίηση, όχι σιωπή
  { const e = fresh('secret'); filled(e); const c = rd(e, 'sites.json'); c.sites[0].note = 'password=hunter2'; wr(e, 'sites.json', c);
    assert.ok((await preflight(e)).warnings.some(w => /μυστικό/.test(w))); }
  // 4. Scaffold: απορρίπτει διαφυγή φακέλου και άκυρες τιμές
  for (const bad of [{ client: '../evil' }, { client: 'A_B' }, { env: '..' }, { url: 'ftp://x.example' }, { url: 'http://shop.example' }, { journey: 'Bad Id' }])
    assert.throws(() => fresh('bad' + Math.random(), bad));
  // 5. Online: 200 περνά, 403 προειδοποίηση, 404 λάθος, ανακατεύθυνση εκτός origin προειδοποίηση, μη προσβάσιμο λάθος
  const policy=path.join(tmp,'reservation.json');
  fs.writeFileSync(policy,JSON.stringify({targetOrigin:'http://127.0.0.1:'+port,storePath:path.join(tmp,'budget.sqlite'),
    scope:{tenantId:'synthetic-demo',orderId:'intake',runId:'preflight'},
    request:{requests:1,bytes:1024,costCents:0,freeVerified:true},
    limits:{requests:10,bytes:10240,active:1}}),{mode:0o600});
  process.env.QBE_LOCAL_POLICY=policy;
  const o = (p, host) => { const e = fresh('on' + Math.random(), { url: `http://127.0.0.1:${port}` }); filled(e); return preflight(e, { online: true }); };
  assert.deepEqual((await o()).errors, []);
  const online = async (urlPath) => { const e = fresh('on' + Math.random(), { url: `http://127.0.0.1:${port}` }); filled(e); const c = rd(e, 'sites.json'); c.sites[0].baseURL = `http://127.0.0.1:${port}${urlPath}`; wr(e, 'sites.json', c); return preflight(e, { online: true }); };
  assert.ok((await online('/blocked')).errors.some(w => /403/.test(w)));
  assert.ok((await online('/missing')).errors.some(x => /404/.test(x)));
  assert.ok((await online('/redirect')).errors.some(w => /QBE_REDIRECT_BLOCKED/.test(w)));
  server.close(); r = await o();
  assert.ok(r.errors.some(x => /προσβάσιμο/.test(x)));
  console.log('PASS · ανάθεση πελάτη: ασφαλής δημιουργία, 11 μπλοκαρισμένες ασυνέπειες, 6 άκυρες τιμές, 4 online σενάρια');
} finally {
  if(previousPolicy===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=previousPolicy;
  server.close(); fs.rmSync(tmp, { recursive: true, force: true });
}
