import { execFileSync } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const root = path.resolve(__dirname, '..');
const engDir = path.join(root, 'engagements');
const PORT = Number(process.env.QA_DASH_PORT || 4173);

function json(res, code, data) {
  res.writeHead(code, { 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function listClients() {
  if (!fs.existsSync(engDir)) return [];
  return fs.readdirSync(engDir, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => {
      const slug = d.name;
      const base = path.join(engDir, slug);
      const cfgPath = path.join(base, 'client-config.json');
      const sumPath = path.join(base, 'reports', 'client-summary.json');
      const mdPath = path.join(base, 'reports', 'CLIENT_REPORT.md');
      const imgPath = path.join(base, 'visual-baseline', 'desktop-home.png');
      let cfg = null, summary = null, md = '';
      try { if (fs.existsSync(cfgPath)) cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8')); } catch {}
      try { if (fs.existsSync(sumPath)) summary = JSON.parse(fs.readFileSync(sumPath, 'utf8')); } catch {}
      try { if (fs.existsSync(mdPath)) md = fs.readFileSync(mdPath, 'utf8'); } catch {}
      return {
        slug,
        name: cfg?.name || slug,
        baseUrl: cfg?.baseUrl || '',
        decision: summary?.decision || 'NOT RUN',
        blockers: summary?.blockers ?? null,
        conditions: summary?.conditions ?? null,
        timestamp: summary?.timestamp || null,
        hasBaseline: fs.existsSync(imgPath),
        baselineUrl: fs.existsSync(imgPath) ? `/api/clients/${encodeURIComponent(slug)}/baseline` : null,
        rows: summary?.rows || [],
        reportMd: md
      };
    });
}

function runCommandStream(res, cmd, args) {
  res.writeHead(200, {
    'content-type': 'text/event-stream; charset=utf-8',
    'cache-control': 'no-cache',
    'connection': 'keep-alive'
  });
  const send = (type, data) => res.write(`event: ${type}\ndata: ${JSON.stringify(data)}\n\n`);
  send('log', `$ ${cmd} ${args.join(' ')}`);
  const child = spawn(cmd, args, { cwd: root, shell: false });
  child.stdout.on('data', d => send('log', String(d)));
  child.stderr.on('data', d => send('log', String(d)));
  child.on('close', code => {
    send('done', { exitCode: code });
    res.end();
  });
  child.on('error', err => {
    send('log', `ERROR: ${err.message}`);
    send('done', { exitCode: 1 });
    res.end();
  });
}

const server = http.createServer((req, res) => {
    const reqUrlObj = new URL(req.url || '/', 'http://127.0.0.1');
    if (reqUrlObj.pathname.startsWith('/engagements/') || reqUrlObj.pathname.startsWith('/artifacts/')) {
      const relPath = reqUrlObj.pathname.replace(/^\/+/, '');
      const fullPath = path.resolve(repoRoot, relPath);
      if (fullPath.startsWith(repoRoot + path.sep) && fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
        const ext = path.extname(fullPath).toLowerCase();
        const mime = ext === '.png' ? 'image/png' : ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : ext === '.json' ? 'application/json' : 'application/octet-stream';
        res.writeHead(200, { 'Content-Type': mime, 'Cache-Control': 'no-store' });
        fs.createReadStream(fullPath).pipe(res);
        return;
      }
    }
  const url = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
  if (url.pathname === '/' || url.pathname === '/index.html') {
    const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(html);
    return;
  }
  if (url.pathname === '/report') {
    const html = fs.readFileSync(path.join(__dirname, 'report.html'), 'utf8');
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(html);
    return;
  }
  if (url.pathname === '/api/brand') {
    const bp = path.join(path.resolve(__dirname, '..'), 'brand.json');
    const brand = fs.existsSync(bp) ? JSON.parse(fs.readFileSync(bp, 'utf8')) : { name: 'QA Workstation', tagline: 'Independent Verification Suite', email: '', website: '', accent: '#2563eb', validityDays: 14 };
    res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(brand));
    return;
  }
  if (url.pathname.startsWith('/api/hygiene/')) {
    const slug = decodeURIComponent(url.pathname.replace('/api/hygiene/', ''));
    const cfgPath = path.join(path.resolve(__dirname, '..'), 'engagements', slug, 'client-config.json');
    if (!fs.existsSync(cfgPath)) {
      res.writeHead(404, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: 'client_not_found' }));
      return;
    }
    const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
    try {
      const out = execFileSync(process.execPath, [path.join(path.resolve(__dirname, '..'), 'scripts', 'run-hygiene-check.mjs'), cfg.baseUrl], { encoding: 'utf8', timeout: 15000 });
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
      res.end(out);
    } catch (e) {
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: false, checks: [] }));
    }
    return;
  }
  if (url.pathname.startsWith('/api/history/')) {
    const slug = decodeURIComponent(url.pathname.replace('/api/history/', ''));
    const hp = path.join(path.resolve(__dirname, '..'), 'engagements', slug, 'history.json');
    const hist = fs.existsSync(hp) ? JSON.parse(fs.readFileSync(hp, 'utf8')) : [];
    res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ history: hist }));
    return;
  }
  if (url.pathname === '/api/clients') {
    return json(res, 200, { clients: listClients() });
  }
  const imgMatch = url.pathname.match(/^\/api\/clients\/([^/]+)\/baseline$/);
  if (imgMatch) {
    const slug = decodeURIComponent(imgMatch[1]);
    const p = path.join(engDir, slug, 'visual-baseline', 'desktop-home.png');
    if (!fs.existsSync(p)) return json(res, 404, { error: 'not_found' });
    res.writeHead(200, { 'content-type': 'image/png' });
    fs.createReadStream(p).pipe(res);
    return;
  }
  if (url.pathname === '/api/run/verify') {
    return runCommandStream(res, process.execPath, [path.join(root, 'scripts', 'run-ops-pipeline.mjs')]);
  }
  const auditMatch = url.pathname.match(/^\/api\/run\/audit\/([^/]+)$/);
  if (auditMatch) {
    const slug = decodeURIComponent(auditMatch[1]);
    const cfg = path.join(engDir, slug, 'client-config.json');
    if (!fs.existsSync(cfg)) return json(res, 404, { error: 'missing_config' });
    return runCommandStream(res, process.execPath, [path.join(root, 'scripts', 'run-client-audit.mjs'), cfg]);
  }
  const baseMatch = url.pathname.match(/^\/api\/run\/baseline\/([^/]+)$/);
  if (baseMatch) {
    const slug = decodeURIComponent(baseMatch[1]);
    const cfg = path.join(engDir, slug, 'client-config.json');
    if (!fs.existsSync(cfg)) return json(res, 404, { error: 'missing_config' });
    return runCommandStream(res, process.execPath, [path.join(root, 'scripts', 'init-visual-baseline.mjs'), cfg]);
  }
  if (url.pathname === '/api/run/intake' && req.method === 'POST') {
    let body = '';
    req.on('data', c => body += c);
    req.on('end', () => {
      try {
        const { slug, name, baseUrl } = JSON.parse(body || '{}');
        if (!slug || !baseUrl) return json(res, 400, { error: 'slug and baseUrl required' });
        const target = path.join(engDir, slug);
        fs.mkdirSync(target, { recursive: true });
        const cfg = { slug, name: name || slug, baseUrl: baseUrl.replace(/\/+$/, '') };
        fs.writeFileSync(path.join(target, 'client-config.json'), JSON.stringify(cfg, null, 2) + '\n', 'utf8');
        return json(res, 200, { ok: true, client: cfg });
      } catch (e) {
        return json(res, 500, { error: e.message });
      }
    });
    return;
  }
  return json(res, 404, { error: 'not_found' });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`QA Workstation Dashboard running at http://127.0.0.1:${PORT}`);
});
// TB-060..068 server contract & manifest wiring
import { evaluateReportContract } from './report-contract.mjs';
import { inspectExportPrivacy } from './privacy-guard.mjs';
import { buildReleaseManifest } from './release-bundle.mjs';
export function buildServerReleaseCheck(input = {}) {
  const contract = evaluateReportContract(input);
  const privacy = inspectExportPrivacy(input);
  const manifest = buildReleaseManifest({ reportId: contract.reportId, revision: contract.revision, buildId: input.buildId || 'HEAD', measuredAt: contract.measuredAt, exportedAt: contract.exportedAt, clientName: input.clientName, foreignRun: !contract.exportAllowed || !privacy.safe, blockers: [...contract.blockers, ...privacy.findings] });
  return { contract, privacy, manifest };
}
