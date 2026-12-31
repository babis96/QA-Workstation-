// Αποδεικνύει τα εργαλεία λειτουργίας (ΤΒ-016, 018, 020, 022, 023, 025, 031, 033): ελάττωμα που βρίσκεται και σωστό που μένει ήσυχο.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const S = require('../lib/stability.cjs'), RD = require('../lib/readiness.cjs'), F = require('../lib/findings.cjs'), N = require('../lib/notify.cjs'), E = require('../lib/evidence.cjs'), FD = require('../lib/feed.cjs');
const { scanText } = await import('./check-secrets.mjs');
const root = fileURLToPath(new URL('../', import.meta.url));
let n = 0;
const ok = (c, m) => { n++; assert.ok(c, m); };
const eq = (a, b, m) => { n++; assert.deepEqual(a, b, m); };
const cli = (script, args, opt = {}) => spawnSync(process.execPath, [path.join(root, 'scripts', script), ...args], { encoding: 'utf8', cwd: root, ...opt });

// Όταν ο server τρέχει μέσα σε αυτή τη διεργασία, το CLI πρέπει να ξεκινά ασύγχρονα (το spawnSync θα τον μπλόκαρε).
const cliA = (script, args, options={}) => new Promise(res => { const p = spawn(process.execPath, [path.join(root, 'scripts', script), ...args], { cwd: root, ...options }); let out = ''; p.stdout.on('data', d => out += d); p.stderr.on('data', d => out += d); p.on('close', code => res({ status: code, stdout: out })); });
// Αναφορά τύπου Playwright JSON
const report = list => ({ slug:'fixture',environment:'local',baseUrl:'http://127.0.0.1/',scopeRevision:1,baselineDigest:'a'.repeat(64),buildRevision:'fixture', suites: [...new Set(list.map(x => x.file))].map(f => ({ title: f, file: f, suites: [{ title: 'Site · suite', specs: list.filter(x => x.file === f).map(x => ({ title: x.title, file: f, tests: [{ projectName: x.project || 'desktop', status: x.status, results: x.msg ? [{ errors: [{ message: x.msg }] }] : x.status==='expected' ? [{status:'passed'}] : [] }] })) }] })) });
const t = (file, title, status, project, msg) => ({ file, title, status, project, msg });

// ΤΒ-016 σταθερότητα
{
  const run = (...st) => S.readResults(report(st.map((s, i) => t('a.spec.ts', 'check ' + i, s))));
  const mk = (title, ...sts) => sts.map(s => S.readResults(report([t('a.spec.ts', title, s)])));
  const cls = (runs, o) => S.classify(runs, o);
  eq(cls(mk('x', 'expected', 'expected', 'expected')).counts['stable-pass'], 1, 'σταθερός');
  eq(cls(mk('x', 'unexpected', 'unexpected', 'unexpected')).counts.confirmed, 1, 'επιβεβαιωμένη βλάβη 3/3');
  eq(cls(mk('x', 'unexpected')).counts.unconfirmed, 1, 'μία εκτέλεση δεν επιβεβαιώνει');
  eq(cls(mk('x', 'expected', 'unexpected', 'expected')).counts.unstable, 1, 'ασταθής 1 στις 3');
  eq(cls(mk('x', 'flaky', 'expected')).counts.unstable, 1, 'flaky = ασταθής');
  eq(cls(mk('x', 'skipped', 'skipped')).total, 1, 'παραλείφθηκε'); eq(cls(mk('x', 'skipped', 'skipped')).items, [], 'δεν αναφέρεται');
  const NOW = Date.parse('2026-12-20T00:00:00Z'), key = 'desktop › a.spec.ts › Site · suite › x';
  eq(cls(mk('x', 'expected', 'unexpected', 'expected'), { quarantine: [{ key, expires: '2027-01-20T00:00:00Z' }], now: NOW }).counts.quarantined, 1, 'ενεργή καραντίνα κρύβει ασταθή');
  const exp = cls(mk('x', 'expected', 'unexpected', 'expected'), { quarantine: [{ key, expires: '2026-12-01T00:00:00Z' }], now: NOW });
  ok(exp.counts.unstable === 1 && exp.staleQuarantine.length === 1, 'ληγμένη καραντίνα δεν κρύβει');
  eq(cls(mk('x', 'unexpected', 'unexpected'), { quarantine: [{ key, expires: '2027-01-20T00:00:00Z' }], now: NOW }).counts.confirmed, 1, 'σταθερή βλάβη ΔΕΝ κρύβεται από την καραντίνα');
  eq(cls(mk('x', 'expected', 'expected'), { quarantine: [{ key, expires: '2027-01-20T00:00:00Z' }], now: NOW }).staleQuarantine.length, 1, 'σταθερός έλεγχος: κλείσιμο καραντίνας');
  ok([...S.readResults(report([t('a.spec.ts', 'z', 'expected')])).keys()][0].includes('Site · suite'), 'κλειδί με ένθετο suite');
}

// ΤΒ-018 προέλεγχος
{
  const c = o => RD.classifyReadiness(o);
  eq(c({ error: 'ECONNREFUSED' }).state, 'unreachable'); eq(c({ status: 503 }).state, 'maintenance'); eq(c({ status: 200, headers: { 'retry-after': '120' } }).state, 'maintenance');
  eq(c({ status: 200, body: '<title>Συντήρηση</title><p>Επιστρέφουμε σύντομα</p>' }).state, 'maintenance'); eq(c({ status: 200, body: '<html><title>Shop</title><body>Καλώς ήρθατε</body></html>' }).state, 'ready');
  eq(c({ status: 403 }).state, 'blocked'); eq(c({ status: 429 }).state, 'blocked'); eq(c({ status: 200, headers: { 'cf-mitigated': 'challenge' } }).state, 'blocked');
  eq(c({ status: 200, body: '<title>Just a moment...</title>' }).state, 'blocked'); eq(c({ status: 404 }).state, 'error'); eq(c({ status: 500 }).state, 'error');
  eq(c({ status: 302, origin: 'https://a.gr', location: 'https://evil.gr/x' }).state, 'misconfigured'); eq(c({ status: 302, origin: 'https://a.gr', location: '/home' }).runnable, true);
  eq(c({ status: 200, body: '<html><body><h1>Άρθρο</h1>' + 'κείμενο '.repeat(500) + ' maintenance tips and captcha settings</body></html>' }).state, 'ready', 'κανονική σελίδα που αναφέρει maintenance δεν είναι συντήρηση');
  eq(c({ status: 200, body: '<title>Σύνδεση</title><form>Λύστε το captcha</form>' + 'x '.repeat(2000) }).state, 'ready', 'μεγάλη σελίδα με captcha δεν είναι φραγή');
}

// ΤΒ-025 και ΤΒ-033 ευρήματα
{
  const fail = (file, title, project) => t(file, title, 'unexpected', project, 'Error: boom\n  at x');
  const base = [fail('checkout.spec.ts', 'καλάθι', 'desktop'), fail('checkout.spec.ts', 'καλάθι', 'mobile'), fail('api.spec.ts', 'τιμές'), fail('seo.spec.ts', 'τίτλος'), t('seo.spec.ts', 'ασταθές', 'flaky'), t('pricing.spec.ts', 'ok', 'expected')];
  const f = F.extractFindings(report(base));
  eq(f.map(x => x.severity), ['critical', 'high', 'medium'], 'σοβαρότητες'); eq(f[0].projects, ['desktop', 'mobile'], 'ίδιο εύρημα σε δύο συσκευές'); ok(f.length === 3, 'flaky δεν είναι εύρημα'); ok(f[0].message === 'Error: boom', 'μήνυμα');
  const cov = F.coverage(report(base), ['pricing.spec.ts', 'sandbox.spec.ts']);
  eq(cov.map(c => c.state), ['covered', 'missing'], 'κάλυψη');
  eq(F.coverage(report([t('pricing.spec.ts', 'a', 'skipped')]), ['pricing.spec.ts'])[0].state, 'uncovered', 'όλα παραλείφθηκαν');
  eq(F.verdict({ curr: f, cov }).verdict, 'no-go', 'κρίσιμο = no-go');
  eq(F.verdict({ curr: f.filter(x => x.severity === 'high'), cov: [cov[0]] }).verdict, 'no-go');
  eq(F.verdict({ curr: f.filter(x => x.severity === 'medium'), cov: [cov[0]] }).verdict, 'no-go', 'all unexpected failures block release');
  eq(F.verdict({ curr: [], cov: [{ file: 'sandbox.spec.ts', state: 'missing' }] }).verdict, 'incomplete', 'ακάλυπτο υποχρεωτικό = όχι go');
  const cmp = F.compare(f.slice(1), f.slice(0, 2));
  eq([cmp.new.length, cmp.recurring.length, cmp.fixed.length, cmp.pending.length], [1, 1, 0, 1], 'νέο, επανερχόμενο, διορθωμένο');
  const T0 = '2026-12-01T09:00:00Z';
  let r = F.updateState({ findings: {} }, f, T0); eq(r.events.map(e => e.type), ['new', 'new', 'new']);
  r = F.updateState(r.state, f, '2026-12-02T09:00:00Z'); eq(r.events.map(e => e.type), ['recurring', 'recurring', 'recurring']);
  const id = f[0].id; r = F.updateState(r.state, f.slice(1), '2026-12-03T09:00:00Z', F.evidence(report(base.slice(0,2).map(x=>({...x,status:'expected',msg:null}))))); eq(r.state.findings[id].status, 'fixed');
  r = F.updateState(r.state, f, '2026-12-05T09:00:00Z'); eq([r.state.findings[id].status, r.state.findings[id].reopened, r.events.find(e => e.id === id).type], ['reopened', 1, 'reopened'], 'επανάνοιγμα του ίδιου ευρήματος');
  ok(!F.slaStatus(r.state.findings[id], Date.parse('2026-12-06T08:00:00Z')).overdue && F.slaStatus(r.state.findings[id], Date.parse('2026-12-06T10:00:00Z')).overdue, 'SLA 24ω από το επανάνοιγμα');
  ok(F.issueDraft(id, r.state.findings[id]).body.includes('qa-fingerprint:' + id), 'αποτύπωμα στο issue');
  // CLI end-to-end
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-ops-')), w = (name, o) => { const p = path.join(dir, name); fs.writeFileSync(p, JSON.stringify(o),{mode:0o600}); return p; };
  const prev = w('prev.json', report([t('pricing.spec.ts', 'ok', 'expected')])), bad = w('bad.json', report(base)), good = w('good.json', report([t('pricing.spec.ts', 'ok', 'expected')]));
  eq(cli('compare-runs.mjs', [prev, bad, '--gate', '--required', 'pricing.spec.ts']).status, 1, 'CLI: no-go με --gate'); eq(cli('compare-runs.mjs', [prev, good, '--gate', '--required', 'pricing.spec.ts']).status, 0, 'CLI: go');
  const sp = path.join(dir, 'state.json'); cli('compare-runs.mjs', [prev, bad, '--state', sp, '--write-state']); ok(Object.keys(JSON.parse(fs.readFileSync(sp, 'utf8')).findings).length === 3, 'CLI: αποθήκευση κατάστασης');
  eq(cli('compare-runs.mjs', ['-', bad, '--json']).status, 0, 'CLI: χωρίς προηγούμενη');
  fs.rmSync(dir, { recursive: true, force: true });
}

// ΤΒ-023 ειδοποιήσεις
{
  const day = new Date('2026-12-20T12:00:00Z'), night = new Date('2026-12-21T02:00:00Z'), morning = new Date('2026-12-21T08:00:00Z');
  const ev = (id, severity, type = 'new') => ({ id, severity, type, title: 'εύρημα ' + id });
  const pol = { quiet: { from: 22, to: 7, tz: 'UTC' } };
  let r = N.plan({ events: [ev('a', 'critical'), ev('b', 'high')], state: {}, policy: pol, now: day });
  eq(r.messages.map(m => [m.kind, m.to]), [['immediate', 'default'], ['digest', 'default']], 'κρίσιμο αμέσως, υψηλό σε σύνοψη');
  let st = {}, sent = 0;
  for (let i = 0; i < 5; i++) { const x = N.plan({ events: [ev('a', 'critical', i ? 'recurring' : 'new')], state: st, policy: pol, now: new Date(day.getTime() + i * 36e5) }); sent += x.messages.filter(m => m.kind === 'immediate').length; st = x.state; }
  eq(sent, 1, 'το ίδιο εύρημα σε 5 εκτελέσεις στέλνει μία ειδοποίηση');
  r = N.plan({ events: [ev('c', 'critical'), ev('d', 'medium')], state: {}, policy: pol, now: night });
  eq(r.messages.map(m => [m.kind, m.to]), [['immediate', 'onCall']], 'τη νύχτα: κρίσιμο μόνο στον onCall, χωρίς σύνοψη');
  r = N.plan({ events: [], state: r.state, policy: pol, now: morning }); eq(r.messages.map(m => m.kind), ['digest'], 'το πρωί φεύγει η σύνοψη');
  st = N.plan({ events: [ev('e', 'medium')], state: {}, policy: { ...pol, immediate: ['critical'] }, now: day }).state;
  r = N.plan({ events: [ev('e', 'critical', 'recurring')], state: st, policy: pol, now: day }); eq(r.messages[0]?.kind, 'immediate', 'κλιμάκωση σοβαρότητας στέλνει');
  st = N.plan({ events: [ev('f', 'critical')], state: {}, policy: pol, now: day }).state;
  eq(N.plan({ events: [ev('f', 'critical', 'recurring')], state: st, policy: pol, now: new Date(day.getTime() + 8 * 864e5) }).messages.length, 1, 'μετά το όριο διπλοτύπων ξαναστέλνεται');
  eq(N.plan({ events: [ev('g', 'critical', 'fixed')], state: {}, policy: pol, now: day }).messages.length, 0, 'τα διορθωμένα δεν ειδοποιούν');
  ok(N.slackPayload(r.messages[0]).text.includes('εύρημα e') && N.teamsPayload(r.messages[0])['@type'] === 'MessageCard', 'μορφές Slack και Teams');
  const got = []; const srv = http.createServer((q, s) => { let b = ''; q.on('data', d => b += d); q.on('end', () => { got.push(JSON.parse(b)); s.statusCode = q.url === '/bad' ? 500 : 200; s.end(); }); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const port = srv.address().port;
  eq(await N.post(`http://127.0.0.1:${port}/ok`, N.slackPayload(r.messages[0]),srv), 200); eq(await N.post(`http://127.0.0.1:${port}/bad`, { text: 'x' },srv), 500); ok(got.length === 2 && got[0].text, 'webhook παραλήφθηκε');
  srv.close();
}

// ΤΒ-022 τεκμήρια
{
  const red = s => E.redactText(s);
  const x = red('Επικοινωνία: nick@shop.gr, κινητό 6912345678, +30 693 123 4567, κάρτα 4111 1111 1111 1111, IBAN GR16 0110 1250 0000 0001 2300 695. Bearer abcdefghijklmnopqrstuvwxyz123456'); // qa-allow-secret
  ok(!/nick@|6912345678|4111|GR16|abcdefghijkl/.test(x.text), 'προσωπικά στοιχεία κρύφτηκαν'); eq(Object.keys(x.found).sort(), ['card', 'email', 'iban', 'phone', 'token'], 'είδη που βρέθηκαν');
  eq(red('Παραγγελία ORD-123456789012, SKU T-42, τιμή 49,99 €, κωδικός προϊόντος 1234 5678 9012 3456').text, 'Παραγγελία ORD-123456789012, SKU T-42, τιμή 49,99 €, κωδικός προϊόντος 1234 5678 9012 3456', 'δεν αγγίζει παραγγελίες, SKU, τιμές και αριθμούς που δεν είναι κάρτα');
  ok(red('password=hunter2 token: abc123').text === 'password=[κρυφό] token: [κρυφό]', 'κρυφά πεδία'); // qa-allow-secret
  const fixtureRoot=fs.mkdtempSync(path.join(os.tmpdir(),'qa-ops-')),dir=path.join(fixtureRoot,'evidence');
  fs.mkdirSync(dir,{mode:0o700});
  const mk=(f,age)=>{const p=path.join(dir,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,'abc');const tm=(Date.now()-age*864e5)/1000;fs.utimesSync(p,tm,tm);};
  mk('old/a.png', 40); mk('old/b.png', 31); mk('new/c.png', 2); mk('d.json', 100);
  const dry=E.pruneDir(dir,{days:30,root:fixtureRoot});eq(dry.length,3,'dry-run βρίσκει 3');ok(fs.existsSync(path.join(dir,'old/a.png')),'dry-run δεν διαγράφει');
  const plan=E.planPrune(dir,{days:30,root:fixtureRoot});
  const gone=E.pruneDir(dir,{days:30,root:fixtureRoot,dryRun:false,expectedPlanSha256:plan.sha256});eq(gone.map(g=>g.file.split('/').pop()).sort(),['a.png','b.png','d.json']);
  ok(!fs.existsSync(path.join(dir, 'old')) && fs.existsSync(path.join(dir, 'new/c.png')), 'διαγράφηκαν μόνο τα παλιά και τα κενά φάκελοι');
  for(const bad of [fixtureRoot,os.tmpdir(),path.join(root,'.git'),root])assert.throws(()=>E.pruneDir(bad,{days:30,root:fixtureRoot}),/Μη επιτρεπτός/);n+=4;
  assert.throws(()=>E.pruneDir(dir,{days:0,root:fixtureRoot}),/θετικός/);n++;
  const log=path.join(fixtureRoot,'receipt.json');mk('x/old.txt',50);
  const env={...process.env,QA_PRIVATE_EVIDENCE_ROOT:fixtureRoot};
  const preview=cli('prune-evidence.mjs',[dir,'--days','30'],{env});
  const sha=JSON.parse(preview.stdout).planSha256;
  ok(preview.status===0&&fs.existsSync(path.join(dir,'x/old.txt')),'CLI προεπισκόπηση χωρίς διαγραφή');
  const execution=cli('prune-evidence.mjs',[dir,'--days','30','--execute','--plan-sha256',sha,'--log',log],{env});
  ok(execution.status===0&&JSON.parse(fs.readFileSync(log,'utf8')).removed.length===1,'CLI γράφει απόδειξη διαγραφής');
  fs.rmSync(fixtureRoot,{recursive:true,force:true});
}

// ΤΒ-020 μυστικά
{
  const j = (...p) => p.join('');
  const bad = [j('-----BEGIN RSA PRIV', 'ATE KEY-----'), j('ghp_', 'a'.repeat(36)), j('https://hooks.slack.com/serv', 'ices/T01ABC/B02DEF/xyz123abc'), j('AKIA', 'ABCDEFGHIJKLMNOP'), j('AIza', 'a'.repeat(35)), 'https://admin:secret99@db.example.gr/x', j('Bearer ', 'a'.repeat(30))]; // qa-allow-secret
  for (const b of bad) ok(scanText('f.txt', 'x ' + b).length === 1, 'βρέθηκε: ' + b.slice(0, 12));
  for (const g of ['https://user:pw@shop.example', 'Bearer', 'AKIA-short', 'const key = process.env.KEY', 'password=hunter2'].concat([j('ghp_', 'a'.repeat(36)) + ' // qa-allow-secret'])) ok(scanText('f.txt', g).length === 0, 'δεν είναι μυστικό: ' + g.slice(0, 14));
}

// ΤΒ-031 feed
{
  const xml = '<rss xmlns:g="x"><channel><item><g:id>A1</g:id><link>LINK/a</link><g:price>24.90 EUR</g:price><g:availability>in stock</g:availability></item><item><g:id>B2</g:id><link><![CDATA[LINK/b]]></link><g:price>30,00 EUR</g:price><g:sale_price>25,00 EUR</g:sale_price><g:availability>in_stock</g:availability></item></channel></rss>';
  const it = FD.parseFeed(xml); eq(it.length, 2); eq(it[0].price, { cents: 2490, currency: 'EUR' }); eq(it[1].sale, { cents: 2500, currency: 'EUR' }); eq(it[1].link, 'LINK/b', 'CDATA');
  const html = (price, avail = 'https://schema.org/InStock', cur = 'EUR') => `<script type="application/ld+json">{"@type":"Product","name":"x","offers":{"@type":"Offer","price":"${price}","priceCurrency":"${cur}","availability":"${avail}"}}</script>`;
  const cmp = (item, page, st) => FD.compareItem(item, page && FD.pageOffer(page), st);
  eq(cmp(it[0], html('24.90')).errors, [], 'συμφωνία'); ok(cmp(it[0], html('24.91')).errors[0].startsWith('FEED-PRICE-MISMATCH'), 'διαφορά ενός λεπτού');
  eq(cmp(it[1], html('25.00')).errors, [], 'προτεραιότητα sale_price'); ok(cmp(it[0], html('24.90', 'https://schema.org/OutOfStock')).errors[0].startsWith('FEED-AVAILABILITY-MISMATCH'), 'εκτός αποθέματος');
  ok(cmp(it[0], html('24.90', 'https://schema.org/InStock', 'USD')).errors[0].startsWith('FEED-CURRENCY-MISMATCH')); ok(cmp(it[0], null, 404).errors[0].startsWith('FEED-LINK-404')); ok(cmp(it[0], '<p>x</p>').warnings[0].startsWith('FEED-NO-STRUCTURED-DATA'));
  let faulty = false; const srv = http.createServer((q, s) => {
    const o = `http://127.0.0.1:${srv.address().port}`;
    if (q.url === '/feed.xml') return s.end(`<rss xmlns:g="x"><channel><item><g:id>A1</g:id><link>${o}/a</link><g:price>24.90 EUR</g:price><g:availability>in stock</g:availability></item><item><g:id>OFF</g:id><link>http://evil.example/x</link><g:price>1 EUR</g:price></item></channel></rss>`);
    if (q.url === '/a') return s.end(html(faulty ? '19.90' : '24.90')); s.statusCode = 404; s.end();
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const u = `http://127.0.0.1:${srv.address().port}/feed.xml`;
  eq((await cliA('check-feed.mjs', [u])).status, 0, 'CLI καθαρό feed'); faulty = true; const bad = await cliA('check-feed.mjs', [u]); ok(bad.status === 1 && bad.stdout.includes('FEED-PRICE-MISMATCH A1') && bad.stdout.includes('FEED-LINK-OFF-ORIGIN'), 'CLI ασυμφωνία και εκτός origin');
  // προέλεγχος CLI
  let mode = 'ok'; const site = http.createServer((q, s) => { if (mode === 'maint') { s.statusCode = 503; return s.end('down'); } if (mode === 'block') { s.statusCode = 403; return s.end('no'); } s.end('<title>Shop</title><body>Καλώς ήρθατε στο κατάστημα</body>'); });
  await new Promise(r => site.listen(0, '127.0.0.1', r)); const su = `http://127.0.0.1:${site.address().port}`;
  const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-readiness-'));
  const policy=path.join(dir,'policy.json');
  fs.writeFileSync(policy,JSON.stringify({scope:{tenantId:'tenant',orderId:'order',runId:'run'},
   targetOrigin:su,storePath:path.join(dir,'state.sqlite'),request:{requests:1,bytes:1000,costCents:0,freeVerified:true},
   limits:{requests:10,bytes:10000,active:1}}),{mode:0o600});
  const options={env:{...process.env,QBE_LOCAL_POLICY:policy}};
  try{
   eq((await cliA('run-readiness.mjs', [su],options)).status, 0, 'CLI έτοιμο'); mode = 'maint'; eq((await cliA('run-readiness.mjs', [su],options)).status, 3, 'CLI συντήρηση'); mode = 'block'; eq((await cliA('run-readiness.mjs', [su],options)).status, 3, 'CLI φραγή');
   site.close(); eq((await cliA('run-readiness.mjs', [su],options)).status, 3, 'CLI μη προσβάσιμο');
  }finally{site.close();srv.close();fs.rmSync(dir,{recursive:true,force:true});}
}
// ΤΒ-016 CLI
{
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-ops-')), w = (name, st) => { const p = path.join(dir, name); fs.writeFileSync(p, JSON.stringify(report([t('a.spec.ts', 'x', st)]))); return p; };
  eq(cli('stability.mjs', [w('1.json', 'expected'), w('2.json', 'expected'), '--strict']).status, 0, 'CLI σταθερός'); eq(cli('stability.mjs', [w('3.json', 'expected'), w('4.json', 'unexpected'), '--strict']).status, 1, 'CLI ασταθής με --strict');
  eq(cli('stability.mjs', [w('5.json', 'unexpected'), w('6.json', 'unexpected'), '--strict']).status, 1, 'CLI επιβεβαιωμένη βλάβη'); fs.rmSync(dir, { recursive: true, force: true });
}
console.log(`PASS · εργαλεία λειτουργίας: ${n} έλεγχοι (σταθερότητα, προέλεγχος, ευρήματα και go/no-go, ειδοποιήσεις, τεκμήρια, μυστικά, feed)`);
