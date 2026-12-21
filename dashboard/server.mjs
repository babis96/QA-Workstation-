import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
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