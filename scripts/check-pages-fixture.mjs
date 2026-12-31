import {exportPrivateFixturePackage} from '../lib/private-fixture-export.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync, spawn } from 'node:child_process';
import os from 'node:os';
import {prepareDashboardFixture,fixtureFailureIdentities} from '../tests/helpers/prepare-dashboard-fixture.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
execFileSync(process.execPath, [path.join(root, 'scripts/check-pilot-run.mjs')], { cwd: root, stdio: 'inherit' });
// Keep customer configuration and generated reports untouched.
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-fixture-'));
fs.symlinkSync(path.join(root,'node_modules'),path.join(dir,'node_modules'),'dir');
let reportEnv={};
let destination = '/cart';
const server = createServer((req, res) => {
  res.setHeader('content-type', 'text/html; charset=utf-8');
  res.end('<html lang="el"><title>Shop</title><link rel="canonical" href="/"><h1>Shop</h1><input required><button>Buy</button><a href="' + destination + '">Cart</a></html>');
});
async function run(args,{unscoped=false}={}) {
  const env = { ...process.env,...reportEnv };
  delete env.SITE_URL;
  if(unscoped)for(const key of ['QA_REPORT_SITE','QA_SYNTHETIC_DEMO','QA_PRIVATE_RENDER_ROOT',
    'QA_PRIVATE_RENDER_SCOPE_DIGEST','QA_EXPLORATORY_REPORT_ROOT','QA_PREMIUM_REPORT'])delete env[key];
  const proc = spawn(process.execPath, args, { cwd: dir, env, stdio: 'inherit' });
  return new Promise((resolve, reject) => { proc.on('error', reject); proc.on('exit', resolve); });
}
try {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  fs.mkdirSync(path.join(dir, 'tests'));
  for (const file of ['tests/pages.spec.ts', 'tests/helpers.ts', 'playwright.config.ts', 'dashboard.template.html']) {
    fs.copyFileSync(path.join(root, file), path.join(dir, file));
  }
  const pages = [{ path: '/', finalPath: '/', title: 'Shop', heading: 'Shop', lang: 'el', canonical: '/',
    visible: ['h1'], absent: ['.error'], enabled: ['button'], required: ['input'], links: [{ selector: 'a', path: '/cart' }] }];
  const baseURL = 'http://127.0.0.1:' + server.address().port;
  fs.writeFileSync(path.join(dir, 'sites.json'), JSON.stringify({ sites: [{ name: 'Fixture', baseURL, pages }] }));
  for (const faulty of [false, true]) {
    destination = faulty ? '/wrong' : '/cart';
    const code = await run([path.join(root, 'node_modules/@playwright/test/cli.js'), 'test', '--workers=2', '--retries=0']);
    const report = JSON.parse(fs.readFileSync(path.join(dir, 'results.json')));
    assert.equal(code, faulty ? 1 : 0);
    assert.equal(report.stats.expected, faulty ? 20 : 22);
    assert.equal(report.stats.unexpected, faulty ? 2 : 0);
    reportEnv=prepareDashboardFixture(dir,'Fixture',baseURL);
    assert.equal(await run([path.join(root, 'dashboard.mjs')]), 0);
    const latest = JSON.parse(fs.readFileSync(path.join(dir, 'docs/history.json'))).at(-1);
    assert.equal(latest.fails.length, faulty ? 2 : 0);
    const expected=fixtureFailureIdentities(dir,'προορισμός συνδέσμου a');
    assert.equal(expected.length,faulty?2:0);
    assert.deepEqual([...latest.fails].sort(),expected);
  }
  const exporter = path.join(root, 'scripts/client-report.mjs');
  assert.equal(await run([exporter, 'results.json', 'Other client', 'rejected']), 1);
  assert.ok(!fs.existsSync(path.join(dir, 'rejected')));
  assert.equal(await run([exporter, 'results.json', 'Fixture', 'delivery']), 0);
  assert.ok(!fs.existsSync(path.join(dir,'delivery')));
  assert.equal(fs.readFileSync(path.join(dir, 'delivery.pending/report.pdf')).subarray(0, 5).toString(), '%PDF-');
  assert.deepEqual(fs.readdirSync(path.join(dir, 'delivery.pending')).sort(), ['index.html', 'premium-el.html', 'premium-el.pdf', 'receipt.json', 'report.pdf']);
  if(process.env.QA_DEMO_EXPORT)exportPrivateFixturePackage(path.join(dir,'delivery.pending'),process.env.QA_DEMO_EXPORT,'delivery');
  // The unscoped legacy entrypoint must refuse to create a PDF.
  assert.notEqual(await run([path.join(root, 'report-pdf.mjs')],{unscoped:true}), 0);
  assert.equal(fs.existsSync(path.join(dir, 'docs/report.pdf')), false);
} finally {
  server.close();
  fs.rmSync(dir, { recursive: true, force: true });
}

await import("./check-report-excellence.mjs");
