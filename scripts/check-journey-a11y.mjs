import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path'; import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

// Αποδεικτικό για ΤΒ-011 (προσβασιμότητα διαδρομών) και ΤΒ-012 (διάμεσος μετρήσεων απόδοσης):
// τρέχει τα τεστ σε τοπικό κατάστημα με ελεγχόμενες βλάβες και ελέγχει ότι πιάνονται (και μόνο αυτές).
const root = fileURLToPath(new URL('../', import.meta.url));
const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'.qa-fixture-')); fs.symlinkSync(path.join(root,'node_modules'),path.join(dir,'node_modules'),'dir');
const mode = { overlay: false, trap: false, noring: false, unlabeled: false, lostfocus: false, delayFirst: 0, delayAll: 0, delayProduct: 0 };
let homeHits = 0;

const page = (title, body, head = '') => '<!doctype html><html lang="el"><head><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width,initial-scale=1"><title>' + title + '</title>' + head +
  '</head><body><h1>' + title + '</h1>' + body + '</body></html>';

const server = createServer((req, res) => {
  const p = new URL(req.url, 'http://x').pathname;
  const respond = html => {
    const send = () => { res.setHeader('content-type', 'text/html; charset=utf-8'); res.end(html); };
    let wait = p === '/product/1' ? Math.max(mode.delayAll,mode.delayProduct) : mode.delayAll; if (p === '/checkout' && mode.trap) wait = Math.max(wait, 150);
    if (p === '/' && ++homeHits === 1) wait = Math.max(wait, mode.delayFirst);
    wait ? setTimeout(send, wait) : send();
  };
  if (p === '/') return respond(page('Shop', '<button id="menu">Μενού</button><input type="search" aria-label="Αναζήτηση"><a class="product" href="/product/1">Προϊόν 1</a>'));
  if (p === '/product/1') return respond(page('Προϊόν 1',
    ('<p>Τιμή: €12.00</p><span style="position:relative;display:inline-block"><select id="variant" aria-label="Παραλλαγή"><option>M</option><option>S</option></select>' +
      (mode.overlay ? '<div id="ov" style="display:none;position:absolute;inset:0"></div><style>@media(max-width:600px){#ov{display:block!important}}</style>' : '') +
      '</span><button id="add" onclick="sessionStorage.setItem(\'c\',1)">Add to cart</button><a href="/cart">Καλάθι</a>')));
  if (p === '/cart') return respond(page('Καλάθι', '<a href="/checkout">Checkout</a>'));
  if (p === '/checkout') {
    const field = n => mode.unlabeled ? '<input name="' + n + '" required' + (mode.trap && n === 'email' ? ' onkeydown="if(event.key===\'Tab\')event.preventDefault()"' : '') + '>'
      : '<label for="' + n + '">' + n + '</label><input id="' + n + '" name="' + n + '" required' + (mode.trap && n === 'email' ? ' onkeydown="if(event.key===\'Tab\')event.preventDefault()"' : '') + '>';
    return respond(page('Checkout', (mode.noring ? '<style>*:focus{outline:none!important;box-shadow:none!important}</style>' : '') +
      '<form>' + field('email') + field('name') + field('addr') + '<button id="validate" type="button">Επικύρωση</button><p id="error" hidden>Συμπλήρωσε email</p></form><script>document.getElementById("validate").onclick=()=>{document.getElementById("error").hidden=false;' + (mode.lostfocus ? '' : 'document.querySelector("[name=email]").focus();') + '};</script>'));
  }
  res.statusCode = 404; res.end('nope');
});

function run(specs) {
  const env = { ...process.env }; delete env.SITE_URL;
  const args = [path.join(root, 'node_modules/@playwright/test/cli.js'), 'test', ...specs, '--workers=2', '--retries=0'];
  const proc = spawn(process.execPath, args, { cwd: dir, env, stdio: 'inherit' });
  return new Promise((resolve, reject) => { proc.on('error', reject); proc.on('exit', resolve); });
}
function results() {
  const out = [];
  const walk = s => {
    for (const sp of s.specs || []) for (const t of sp.tests) {
      const last = t.results.at(-1) || {};
      out.push({ project: t.projectName, title: sp.title, status: t.status, annotations: t.annotations || [],
        error: (last.errors || []).map(e => e.message || '').join('\n').replace(/\u001b\[[0-9;]*m/g, '') });
    }
    for (const c of s.suites || []) walk(c);
  };
  for (const s of JSON.parse(fs.readFileSync(path.join(dir, 'results.json'), 'utf8')).suites || []) walk(s);
  return out;
}
const failing = r => r.filter(x => x.status === 'unexpected');

try {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  fs.mkdirSync(path.join(dir, 'tests'));
  for (const file of ['tests/journey-a11y.spec.ts', 'tests/performance.spec.ts', 'tests/helpers.ts', 'playwright.config.ts'])
    fs.copyFileSync(path.join(root, file), path.join(dir, file));
  const baseURL = 'http://127.0.0.1:' + server.address().port;
  fs.writeFileSync(path.join(dir, 'sites.json'), JSON.stringify({ sites: [{ name: 'Fixture', baseURL,
    search: 'input[type=search]', product: 'a.product', addToCart: '#add', cartPath: '/cart',
    checkout: "a[href='/checkout']", journeyA11y:{menu:'#menu',variant:'#variant',validation:{approved:true,trigger:'#validate',field:'input[name=email]',error:'#error'}}, thresholds: { ttfb: 500 } }] }));
  const both = ['tests/journey-a11y.spec.ts', 'tests/performance.spec.ts'];
  const perf = ['tests/performance.spec.ts'];

  // 1. Υγιές κατάστημα: τίποτα δεν αποτυγχάνει, το keyboard test παραλείπεται μόνο στο κινητό, η απόδοση δείχνει διάμεσο.
  assert.equal(await run(both), 0);
  let r = results();
  assert.equal(failing(r).length, 0);
  const skipped = r.filter(x => x.status === 'skipped');
  assert.deepEqual(skipped.map(x => x.project), ['mobile']);
  assert.ok(skipped[0].title.includes('πληκτρολόγιο'));
  const metrics = r.filter(x => x.annotations.some(a => a.type === 'μετρήσεις'));
  assert.equal(metrics.length, 2);
  assert.ok(metrics.every(x => x.annotations.find(a => a.type === 'μετρήσεις').description.includes('διάμεσος 3 μετρήσεων')));

  // 2. Κάθε βλάβη πιάνεται μία φορά, στο σωστό προφίλ και με αιτία που διαβάζεται.
  const faults = [
    ['overlay', both, [['mobile', 'δεν καλύπτονται', 'div#ov']]],
    ['trap', both, [['desktop', 'πληκτρολόγιο', 'παγίδα πληκτρολογίου']]],
    ['noring', both, [['desktop', 'πληκτρολόγιο', 'περίγραμμα focus']]],
    ['unlabeled', both, [['desktop', 'έχουν όνομα', 'input[name=email]'], ['mobile', 'έχουν όνομα', 'input[name=email]']]],
    ['lostfocus', both, [['desktop','focus μετά','A11Y-FOCUS-ERROR'],['mobile','focus μετά','A11Y-FOCUS-ERROR']]],
  ];
  for (const [name, specs, expected] of faults) {
    Object.assign(mode, { overlay: false, trap: false, noring: false, unlabeled: false, lostfocus:false, [name]: true });
    assert.equal(await run(specs), 1, name);
    r = results();
    const bad = failing(r);
    assert.equal(bad.length, expected.length, name + ': ' + bad.map(x => x.project + ' ' + x.title).join(' | '));
    for (const [project, titlePart, errorPart] of expected)
      assert.ok(bad.some(x => x.project === project && x.title.includes(titlePart) && x.error.includes(errorPart)), name + ' ' + project);
  }
  Object.assign(mode, { overlay: false, trap: false, noring: false, unlabeled: false, lostfocus:false });

  // 3. ΤΒ-012: μία αργή πρώτη φόρτωση δεν αποτυγχάνει (διάμεσος), μόνιμη καθυστέρηση αποτυγχάνει.
  mode.delayFirst = 1500; homeHits = 0;
  assert.equal(await run(perf), 0);
  assert.equal(failing(results()).length, 0);
  Object.assign(mode, { delayFirst: 0, delayAll: 1500 });
  assert.equal(await run(perf), 1);
  r = results();
  assert.deepEqual(failing(r).map(x => x.project).sort(), ['desktop', 'mobile']);
  assert.ok(failing(r).every(x => x.error.includes('TTFB')));
  // Page-specific latency must be attributed only to the slow page, never the healthy home page.
  Object.assign(mode, { delayAll: 0, delayProduct: 1500 });
  const configPath=path.join(dir,'sites.json');
  const config=JSON.parse(fs.readFileSync(configPath,'utf8'));
  config.sites[0].performance={paths:['/','/product/1']};
  fs.writeFileSync(configPath,JSON.stringify(config));
  assert.equal(await run(perf),1);
  r=results();
  assert.equal(r.length,4);
  const measured=r.map(x=>({ ...x, sample:JSON.parse(x.annotations.find(a=>a.type==='performance-samples').description) }));
  assert.ok(measured.every(x=>x.sample.n===3 && x.sample.runs.length===3));
  assert.deepEqual(measured.filter(x=>x.status==='unexpected').map(x=>[x.project,x.sample.target]).sort(),[['desktop','/product/1'],['mobile','/product/1']]);
  assert.ok(measured.filter(x=>x.sample.target==='/').every(x=>x.status==='expected'));
  console.log('check-journey-a11y: OK; page-specific performance and samples verified');
} finally {
  server.close();
  fs.rmSync(dir, { recursive: true, force: true });
}
