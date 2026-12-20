import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const { validateContractResult } = require(path.join(repoRoot, 'lib', 'api-contract.cjs'));

const manifestPath = path.join(repoRoot, 'qa.targets.example.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

// Self-test local server for deterministic CI verification
const server = http.createServer((req, res) => {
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
const baseUrl = `http://127.0.0.1:${addr.port}`;

try {
  const results = [];
  for (const check of manifest.checks || []) {
    const start = Date.now();
    const res = await fetch(`${baseUrl}${check.path}`, { method: check.method || 'GET' });
    const latencyMs = Date.now() - start;
    let jsonBody = null;
    try {
      jsonBody = await res.json();
    } catch {
      jsonBody = null;
    }
    const verdict = validateContractResult(
      { ...check, maxLatencyMs: check.maxLatencyMs ?? manifest.maxLatencyMs },
      { status: res.status, latencyMs, jsonBody }
    );
    assert.equal(verdict.ok, true, `Contract failed for ${check.name}: ${verdict.errors.join(', ')}`);
    results.push({ name: check.name, status: res.status, latencyMs, ok: true });
  }

  console.log(JSON.stringify({
    gate: 'TB-040-api-contracts',
    target: manifest.targetName,
    overallStatus: 'PASS',
    checks: results,
  }, null, 2));
} finally {
  server.close();
}
