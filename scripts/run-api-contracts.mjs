import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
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
const timeoutMs = Number(getArg('--timeout') || process.env.QA_API_TIMEOUT_MS || 10000);
const manifestPath = path.resolve(repoRoot, configRel);
const manifest = JSON.parse(String(fs.readFileSync(manifestPath, 'utf8').replace(/^\uFEFF/, '')));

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
    if (req.url === '/protected') {
      res.writeHead(401, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ error: 'unauthorized' }));
      return;
    }
    res.writeHead(404, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ error: 'not_found' }));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${addr.port}`;
}

const isLoopback = /^https?:\/\/(127\.0\.0\.1|localhost)(:|\/|$)/i.test(baseUrl);

try {
  const results = [];
  let failed = 0;

  for (const check of manifest.checks || []) { if (check.status==='SKIPPED_NEEDS_PARAM'||check.requiresParam===true||/\{[^}]+\}/.test(String(check.path||''))) { results.push({name:check.name,method:(check.method||'GET').toUpperCase(),status:'SKIPPED_NEEDS_PARAM',latencyMs:0,ok:true,skipped:true,errors:[]}); continue; }
    const start = Date.now();
    const method = (check.method || 'GET').toUpperCase();
    const headers = check.headers && typeof check.headers === 'object' ? { ...check.headers } : {};
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), Number(check.timeoutMs ?? timeoutMs));

    let responseData;
    try {
      const res = await fetch(`${baseUrl}${check.path}`, { method, headers, signal: controller.signal });
      const latencyMs = Date.now() - start;
      const respHeaders = {};
      res.headers.forEach((v, k) => { respHeaders[k] = v; });
      const rawText = await res.text();
      let jsonBody = null;
      try { jsonBody = JSON.parse(rawText); } catch { jsonBody = null; }
      responseData = { status: res.status, latencyMs, jsonBody, rawText, headers: respHeaders };
    } catch (err) {
      const latencyMs = Date.now() - start;
      responseData = err && err.name === 'AbortError'
        ? { timedOut: true, latencyMs }
        : { networkError: String(err?.message || err), latencyMs };
    } finally {
      clearTimeout(timer);
    }

    const verdict = validateContractResult(
      { ...check, maxLatencyMs: check.maxLatencyMs ?? manifest.maxLatencyMs },
      responseData
    );
    if (!verdict.ok) failed += 1;
    results.push({
      name: check.name,
      method,
      status: responseData.status ?? null,
      latencyMs: responseData.latencyMs,
      ok: verdict.ok,
      errors: verdict.errors,
    });
  }

  const skipped=results.filter(r=>r.skipped).length; const executed=results.length-skipped; const report = {
    gate: 'TB-040-api-contracts',
    mode: overrideUrl ? 'live' : 'self-test',
    isLoopback,
    target: manifest.targetName,
    prodGuardWarning: isProdGuardWarning,
    overallStatus: failed > 0 ? 'FAIL' : ((executed === 0 || skipped > 0) ? 'INCOMPLETE' : 'PASS'),
    total: results.length,
    passed: executed - failed, skipped,
    failed,
    checks: results,
  };

  if (outRel) {
    const outFull = path.resolve(repoRoot, outRel);
    fs.mkdirSync(path.dirname(outFull), { recursive: true });
    fs.writeFileSync(outFull, JSON.stringify(report, null, 2) + '\n', 'utf8');
  }

  console.log(JSON.stringify(report, null, 2));
  if (failed > 0) process.exit(1);
  if (executed === 0 || skipped > 0) process.exit(2);
} finally {
  if (server) server.close();
}
