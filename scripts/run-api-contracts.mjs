import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const { validateContractResult } = require(path.join(repoRoot, 'lib', 'api-contract.cjs'));

function getArg(flag) {
  const i = process.argv.indexOf(flag);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : null;
}

const configRel = getArg('--config') || 'qa.targets.example.json';
const outRel = getArg('--out') || null;
const manifestPath = path.resolve(repoRoot, configRel);
const manifest = JSON.parse(String(fs.readFileSync(manifestPath, 'utf8').replace(/^\uFEFF/, "")));

const overrideUrl = process.env.QA_TARGET_URL || '';
const isProdGuardWarning =
  /prod|production/i.test(overrideUrl) && process.env.QA_ALLOW_LIVE_PROD !== '1';

let server = null;
let baseUrl = overrideUrl.replace(/\/+$/, '');

if (!baseUrl) {
  server = http.createServer((req, res) => {
    if (req.url === '/health') {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ status: 'ok' }));
      return;
    }
    res.writeHead(404, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ error: 'not_found' }));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${addr.port}`;
}

try {
  const results = [];
  for (const check of manifest.checks || []) {
    const start = Date.now();
    const method = (check.method || 'GET').toUpperCase();
    const headers = check.headers && typeof check.headers === 'object' ? { ...check.headers } : {};
    const res = await fetch(`${baseUrl}${check.path}`, { method, headers });
    const latencyMs = Date.now() - start;

    const respHeaders = {};
    res.headers.forEach((v, k) => { respHeaders[k] = v; });

    let jsonBody = null;
    try {
      jsonBody = await res.json();
    } catch {
      jsonBody = null;
    }

    const verdict = validateContractResult(
      { ...check, maxLatencyMs: check.maxLatencyMs ?? manifest.maxLatencyMs },
      { status: res.status, latencyMs, jsonBody, headers: respHeaders }
    );
    assert.equal(verdict.ok, true, `Contract failed for ${check.name}: ${verdict.errors.join(', ')}`);
    results.push({ name: check.name, method, status: res.status, latencyMs, ok: true });
  }

  const report = {
    gate: 'TB-040-api-contracts',
    mode: overrideUrl ? 'live' : 'self-test',
    target: manifest.targetName,
    prodGuardWarning: isProdGuardWarning,
    overallStatus: 'PASS',
    checks: results,
  };

  if (outRel) {
    const outFull = path.resolve(repoRoot, outRel);
    fs.mkdirSync(path.dirname(outFull), { recursive: true });
    fs.writeFileSync(outFull, JSON.stringify(report, null, 2) + '\n', 'utf8');
  }

  console.log(JSON.stringify(report, null, 2));
} finally {
  if (server) server.close();
}
