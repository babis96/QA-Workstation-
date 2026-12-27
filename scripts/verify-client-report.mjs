import assert from 'node:assert/strict';
import fs from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {prepareDashboardFixture} from '../tests/helpers/prepare-dashboard-fixture.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dir = fs.mkdtempSync(path.join(tmpdir(), 'qa-report-'));
try {
  fs.copyFileSync(path.join(root, 'dashboard.template.html'), path.join(dir, 'dashboard.template.html'));
  const cases = [
    { status: 'expected', results: [{ status: 'passed' }] },
    { status: 'unexpected', results: [{ status: 'failed', error: { message: 'Wrong cart URL' } }] },
    { status: 'skipped', results: [], annotations: [{ type: 'skip', description: '<blocked>' }] },
    { status: 'flaky', results: [{ status: 'failed', error: { message: 'Retry evidence' } }, { status: 'passed' }] },
  ];
  const report = { stats: { startTime:'2026-12-27T00:00:00Z', expected: 1, unexpected: 1, skipped: 1, flaky: 1 }, suites: [{
    title: 'shop', specs: cases.map((c, i) => ({ title: 'case ' + i, tests: [{ ...c, projectName: 'desktop' }] })),
  }] };
  fs.writeFileSync(path.join(dir, 'results.json'), JSON.stringify(report));
  const env=prepareDashboardFixture(dir,'shop');
  execFileSync(process.execPath,[path.join(root,'dashboard.mjs')],{cwd:dir,env:{...process.env,...env}});
  const html = fs.readFileSync(path.join(dir, 'docs/index.html'), 'utf8');
  const app={dataset:{},prepend(){}},badge={};
  const document={getElementById:id=>id==='app'?app:badge,
    createElement:()=>({appendChild(){}})};
  for (const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    vm.runInNewContext(match[1], { document, window: {} });
  }
  assert.equal(app.dataset.ready, 'true', app.textContent);
  for (const text of ['3 από 4', '33%', 'Wrong cart URL', 'Retry evidence', '&#60;blocked&#62;', 'case 3']) {
    assert.ok(app.innerHTML.includes(text), text);
  }
  console.log('PASS · dashboard summary, attempt evidence, escaped skip reason, coverage and PDF readiness');
} finally { fs.rmSync(dir, { recursive: true, force: true }); }
