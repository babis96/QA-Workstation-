import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const port = Number(process.env.QA_UI_PORT || 4173);
const host = '127.0.0.1';

const PRESETS = {
  pipeline: {
    script: 'scripts/run-ops-pipeline.mjs',
    args: ['--out-dir', 'artifacts/pipeline-latest'],
  },
  staging: {
    script: 'scripts/run-staging-check.mjs',
    args: ['--config', 'config/qa.targets.staging.example.json', '--out-dir', 'artifacts/staging-latest'],
  },
  handoff: {
    script: 'scripts/build-client-handoff.mjs',
    args: ['--out-dir', 'artifacts/handoff-latest'],
  },
};

function readJsonSafe(relPath) {
  const full = path.join(repoRoot, relPath);
  if (!fs.existsSync(full)) return null;
  try {
    return JSON.parse(fs.readFileSync(full, 'utf8'));
  } catch {
    return null;
  }
}

function readTextSafe(relPath) {
  const full = path.join(repoRoot, relPath);
  if (!fs.existsSync(full)) return '';
  try {
    return fs.readFileSync(full, 'utf8');
  } catch {
    return '';
  }
}

function getState() {
  let commit = 'unknown';
  try {
    commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: repoRoot, encoding: 'utf8' }).trim();
  } catch {}
  return {
    commit,
    timestamp: new Date().toISOString(),
    pipeline: readJsonSafe('artifacts/pipeline-latest/summary.json'),
    staging: readJsonSafe('artifacts/staging-latest/staging-summary.json'),
    handoff: readJsonSafe('artifacts/handoff-latest/handoff.json'),
    handoffMd: readTextSafe('artifacts/handoff-latest/HANDOFF.md'),
  };
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload, null, 2));
}

const server = http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];

  if (req.method === 'GET' && url === '/') {
    const htmlPath = path.join(repoRoot, 'ui', 'index.html');
    if (!fs.existsSync(htmlPath)) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('ui/index.html not found');
      return;
    }
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(fs.readFileSync(htmlPath, 'utf8'));
    return;
  }

  if (req.method === 'GET' && url === '/api/state') {
    sendJson(res, 200, getState());
    return;
  }

  if (req.method === 'POST' && url.startsWith('/api/run/')) {
    const presetName = url.slice('/api/run/'.length);
    const preset = PRESETS[presetName];
    if (!preset) {
      sendJson(res, 400, { ok: false, error: 'unknown_preset' });
      return;
    }
    const scriptPath = path.join(repoRoot, preset.script);
    if (!fs.existsSync(scriptPath)) {
      sendJson(res, 404, { ok: false, error: 'script_missing', script: preset.script });
      return;
    }
    try {
      const stdout = execFileSync(process.execPath, [scriptPath, ...preset.args], {
        cwd: repoRoot,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe'],
      });
      sendJson(res, 200, { ok: true, preset: presetName, output: stdout.slice(-2000), state: getState() });
    } catch (err) {
      sendJson(res, 500, {
        ok: false,
        preset: presetName,
        exitCode: err.status ?? 1,
        output: String((err.stdout || '') + (err.stderr || '')).slice(-2000),
        state: getState(),
      });
    }
    return;
  }

  res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
  res.end('Not found');
});

server.listen(port, host, () => {
  console.log(`QA Workstation Control Panel running at http://${host}:${port}`);
});