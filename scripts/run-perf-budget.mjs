import {prepareLegacyGateOutput,publishLegacyGateOutput} from '../lib/legacy-gate-output.mjs';
import {assertClientArtifactValues} from '../lib/client-artifact-privacy.mjs';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const destination = prepareLegacyGateOutput(process.argv.slice(2));

const targetUrl = process.env.QA_TARGET_URL || '';
const totalRequests = Number(process.env.QA_PERF_REQUESTS || 20);
const concurrency = Math.max(1, Number(process.env.QA_PERF_CONCURRENCY || 5));
const maxP95Ms = Number(process.env.QA_PERF_MAX_P95_MS || 500);
const maxErrorRate = Number(process.env.QA_PERF_MAX_ERROR_RATE || 0.05);

if(!Number.isSafeInteger(totalRequests)||totalRequests<1||totalRequests>100||
 !Number.isSafeInteger(concurrency)||concurrency<1||concurrency>10||
 !Number.isFinite(maxP95Ms)||maxP95Ms<=0||!Number.isFinite(maxErrorRate)||maxErrorRate<0||maxErrorRate>1)
 throw Error('PERF_BUDGET_LIMITS_INVALID');

function percentile(sorted, p) {
  if (!sorted.length) return 0;
  const idx = Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1);
  return sorted[idx];
}

let server = null;
let url = targetUrl;

if (!url) {
  server = http.createServer((req, res) => {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ ok: true }));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  url = `http://127.0.0.1:${addr.port}/`;
}

try {
  const run=async ({fetch:request})=>{
  const latencies = [];
  let errors = 0;
  let nextIdx = 0;

  async function worker() {
    while (nextIdx < totalRequests) {
      nextIdx += 1;
      const start = Date.now();
      try {
        const res = await request(url,{redirect:'manual',signal:AbortSignal.timeout(10000)});
        if (!res.ok) errors += 1;
      } catch {
        errors += 1;
      } finally {
        latencies.push(Date.now() - start);
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, totalRequests) }, worker));

  latencies.sort((a, b) => a - b);
  const p50Ms = percentile(latencies, 50);
  const p95Ms = percentile(latencies, 95);
  const p99Ms = percentile(latencies, 99);
  const errorRate = totalRequests > 0 ? errors / totalRequests : 0;

  const passed = p95Ms <= maxP95Ms && errorRate <= maxErrorRate;
  const report = {
    gate: 'TB-043-perf-budget',
    mode: targetUrl ? 'live' : 'self-test',
    totalRequests,
    concurrency,
    errors,
    errorRate: Number(errorRate.toFixed(4)),
    p50Ms,
    p95Ms,
    p99Ms,
    budgets: { maxP95Ms, maxErrorRate },
    status: passed ? 'PASS' : 'FAIL',
  };

publishLegacyGateOutput(destination,report);

  assertClientArtifactValues(report);
  console.log(JSON.stringify(report, null, 2));
  if (!passed) process.exitCode=1;
  };
  if(targetUrl) await withReservedRunner(url,run,{minimumRequests:totalRequests});
  else await run({fetch});
} finally {
  if (server) server.close();
}
