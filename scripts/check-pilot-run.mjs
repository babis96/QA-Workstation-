import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { scaffold } from './new-engagement.mjs';
import { SELECTORS } from './preflight.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const tmp = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'qa-regression-'));
const read = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const write = (f, v) => fs.writeFileSync(f, JSON.stringify(v));
try {
  const engagement = scaffold({ client: 'test-shop', url: 'https://staging.example.invalid', env: 'staging', dir: tmp });
  const sites = path.join(engagement, 'sites.json'), pilot = path.join(engagement, 'pilot.json');
  const cfg = read(sites), p = read(pilot), j = cfg.sites[0].checkoutScope.journeys[0];
  Object.assign(j, { sku: 'T42', variant: 'M', quantity: 1, subtotal: '24.00', approvedOn: '2026-12-19' });
  for (const k of SELECTORS) j.selectors[k] = '#' + k;
  p.consent = { customerConsented: true, privateStaging: true };
  write(sites, cfg); write(pilot, p);

  // The actual operator entry point, but only discovery: no storefront requests.
  // Deliberately pass a generic site override to prove the approved site still wins.
  const cliEnv = { ...process.env, QA_ENG_DIR:tmp, SITE_URL: 'https://wrong.example.invalid' };
  const entry = path.join(root, 'scripts', 'pilot-run.mjs');
  assert.throws(() => execFileSync(process.execPath, [entry, engagement, '--list'], {
    cwd: root, env: { ...cliEnv, CI: 'true' }, stdio: 'pipe',
  }), /μόνο τοπικά/);
  delete cliEnv.CI;
  delete cliEnv.GITHUB_ACTIONS;
  // The operator directory must be directly under the selected private root.
  const direct = engagement;
  try {
    for (let i = 0; i < 2; i++) {
      const listing = execFileSync(process.execPath, [entry, direct, '--list'], { cwd: root, env: cliEnv, encoding: 'utf8' });
      assert.match(listing, /\[desktop\]/); assert.match(listing, /\[mobile\]/);
      assert.ok(listing.includes(j.id));
      assert.doesNotMatch(listing, /\[Firefox\]|\[WebKit\]|wrong\.example\.invalid/);
    }
    assert.equal(fs.readdirSync(direct).filter(n => n.startsWith('list-')).length, 2);
  } finally { fs.rmSync(direct, { recursive: true, force: true }); }

  // Real Playwright reporter/artifact smoke tests without browser or network.
  fs.copyFileSync(path.join(root, 'playwright.config.ts'), path.join(tmp, 'playwright.config.ts'));
  fs.symlinkSync(fs.realpathSync(path.join(root,'node_modules')),path.join(tmp,'node_modules'),'dir');
  fs.mkdirSync(path.join(tmp, 'tests'));
  fs.writeFileSync(path.join(tmp, 'tests', 'smoke.spec.ts'), `
    import fs from 'node:fs';
    import { test } from '@playwright/test';
    test('private artifact', async ({}, info) => {
      const f = info.outputPath('marker.txt');
      fs.writeFileSync(f, process.env.RUN_MARKER!);
      await info.attach('marker', { path: f, contentType: 'text/plain' });
    });
  `);
  const cli = createRequire(import.meta.url).resolve('@playwright/test/cli');
  const sentinel = path.join(tmp, 'results.json');
  fs.writeFileSync(sentinel, 'untouched');
  for (const tag of ['a', 'b']) {
    const run = path.join(tmp, tag);
    execFileSync(process.execPath, [cli, 'test', '--project=desktop'], {
      cwd: tmp, env: { ...process.env, QA_PILOT_RUN_DIR: run, RUN_MARKER: tag }, stdio: 'pipe',
    });
    const result = read(path.join(run, 'results.json'));
    assert.equal(result.stats.expected, 1);
    const artifact = fs.readdirSync(path.join(run, 'test-results')).find(n => n.startsWith('smoke'));
    assert.equal(fs.readFileSync(path.join(run, 'test-results', artifact, 'marker.txt'), 'utf8'), tag);
    assert.ok(fs.existsSync(path.join(run, 'playwright-report', 'index.html')));
  }
  assert.equal(fs.readFileSync(sentinel, 'utf8'), 'untouched');
  console.log('PASS · δύο λίστες checkout και δύο πραγματικές εκτελέσεις με ξεχωριστά JSON, HTML και αρχεία');
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }
