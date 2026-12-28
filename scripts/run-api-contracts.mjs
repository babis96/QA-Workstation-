import {prepareLegacyGateOutput,publishLegacyGateOutput} from '../lib/legacy-gate-output.mjs';
import {assertClientArtifactValues} from '../lib/client-artifact-privacy.mjs';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';
import { assertFixtureTarget } from '../lib/qbe-execution-gateway.mjs';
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
const destination = prepareLegacyGateOutput(process.argv.slice(2));
const timeoutMs = Number(getArg('--timeout') || process.env.QA_API_TIMEOUT_MS || 10000);
const manifestPath = path.resolve(repoRoot, configRel);
const manifest = JSON.parse(String(fs.readFileSync(manifestPath, 'utf8').replace(/^\uFEFF/, '')));

const overrideUrl = process.env.QA_TARGET_URL || '';
const isProdGuardWarning =
  /prod|production/i.test(overrideUrl) && process.env.QA_ALLOW_LIVE_PROD !== '1';

let server = null;
let baseUrl = overrideUrl.replace(/\/+$/, '');

if (baseUrl) assertFixtureTarget(baseUrl);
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
  const run=async ({fetch:request})=>{
  const results = [];
  let failed = 0;

  const bindings = manifest.bindings && typeof manifest.bindings === 'object' ? manifest.bindings : {};
  const pathParams = bindings.pathParams && typeof bindings.pathParams === 'object' ? bindings.pathParams : {};
  const mutationsPolicy = bindings.mutationsPolicy && typeof bindings.mutationsPolicy === 'object' ? bindings.mutationsPolicy : { allowWriteMethods: false };
  for (const check of manifest.checks || []) {
    const isRequired = check.required !== false;
    const method = (check.method || 'GET').toUpperCase();
    const isWriteMethod = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(method);
    if (isWriteMethod && mutationsPolicy.allowWriteMethods !== true) {
      results.push({ name: check.name, method, required: isRequired, status: 'SKIPPED_POLICY_GUARD', latencyMs: 0, ok: true, skipped: true, optionalSkipped: !isRequired, errors: [] });
      continue;
    }
    let resolvedPath = String(check.path || '');
    const paramMatches = [...resolvedPath.matchAll(/\{([^}]+)\}/g)].map((m) => m[1]);
    let missingParam = false;
    for (const key of paramMatches) {
      const b = pathParams[key];
      const envVal = b?.envVar ? process.env[b.envVar] : undefined;
      const val = (check.params && check.params[key]) ?? (typeof b === 'string' ? b : b?.value) ?? envVal;
      if (val === undefined || val === null || String(val).trim() === '') { missingParam = true; break; }
      resolvedPath = resolvedPath.replaceAll(`{${key}}`, encodeURIComponent(String(val)));
    }
    if (check.status === 'SKIPPED_NEEDS_PARAM' || check.requiresParam === true || missingParam) {
      results.push({ name: check.name, method, required: isRequired, status: 'SKIPPED_NEEDS_PARAM', latencyMs: 0, ok: true, skipped: true, optionalSkipped: !isRequired, errors: [] });
      continue;
    } if (check.status==='SKIPPED_NEEDS_PARAM'||check.requiresParam===true||/\{[^}]+\}/.test(String(check.path||''))) { results.push({name:check.name,method:(check.method||'GET').toUpperCase(),status:'SKIPPED_NEEDS_PARAM',latencyMs:0,ok:true,skipped:true,errors:[]}); continue; }
    const start = Date.now();
    const headers = check.headers && typeof check.headers === 'object' ? { ...check.headers } : {};
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), Number(check.timeoutMs ?? timeoutMs));

    let responseData;
    try {
      const requestPath = typeof resolvedPath === 'string' && resolvedPath.length > 0 ? resolvedPath : check.path;
      const target = assertFixtureTarget(`${baseUrl}${requestPath}`);
      if (target.origin !== new URL(baseUrl).origin) throw Error('QBE_ORIGIN_MISMATCH');
      const res = await request(target, { method, headers, signal: controller.signal, redirect: 'manual' });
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

  const skipped = results.filter((r) => r.skipped).length;
 const requiredSkipped = results.filter((r) => r.skipped && r.required !== false).length;
 const optionalSkipped = results.filter((r) => r.skipped && r.required === false).length;
 const executed = results.length - skipped;
 const report = {
    gate: 'TB-040-api-contracts',
    mode: overrideUrl ? 'live' : 'self-test',
    isLoopback,
    target: manifest.targetName,
    prodGuardWarning: isProdGuardWarning,
    overallStatus: failed > 0 ? 'FAIL' : ((executed === 0 || requiredSkipped > 0) ? 'INCOMPLETE' : 'PASS'),
    total: results.length,
    passed: executed - failed, skipped,
    requiredSkipped,
    optionalSkipped,
    failed,
    checks: results,
  };

publishLegacyGateOutput(destination,report);

  assertClientArtifactValues(report);
  console.log(JSON.stringify(report, null, 2));
  if (failed > 0) process.exitCode=1;
  else if (executed === 0 || requiredSkipped > 0) process.exitCode=2;
  };
  if(overrideUrl) await withReservedRunner(baseUrl,run);
  else await run({fetch});
} finally {
  if (server) server.close();
}
