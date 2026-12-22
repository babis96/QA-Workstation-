import { assertFixtureTarget } from '../lib/qbe-execution-gateway.mjs';
import tls from 'node:tls';

const target = process.argv[2] || '';
if (!target) {
  console.log(JSON.stringify({ ok: false, error: 'Missing target URL' }));
  process.exit(1);
}

const u = assertFixtureTarget(target);

function checkSsl(hostname, port = 443) {
  return new Promise((resolve) => {
    if (u.protocol !== 'https:') {
      return resolve({ id: 'TLS-SSL', status: 'WARN', level: 'CONDITION', http: '-', ms: 0, details: 'Target is not HTTPS' });
    }
    const start = Date.now();
    const sock = tls.connect({ host: hostname, port, servername: hostname, rejectUnauthorized: false, timeout: 5000 }, () => {
      const cert = sock.getPeerCertificate();
      const ms = Date.now() - start;
      sock.end();
      if (!cert || !cert.valid_to) {
        return resolve({ id: 'TLS-SSL', status: 'WARN', level: 'CONDITION', http: '-', ms, details: 'Could not read TLS certificate' });
      }
      const daysLeft = Math.floor((new Date(cert.valid_to).getTime() - Date.now()) / 86400000);
      const status = daysLeft < 7 ? 'FAIL' : daysLeft < 30 ? 'WARN' : 'PASS';
      const level = daysLeft < 7 ? 'BLOCKER' : daysLeft < 30 ? 'CONDITION' : 'HEALTHY';
      resolve({ id: 'TLS-SSL', status, level, http: '-', ms, details: `Valid for ${daysLeft} days (expires ${new Date(cert.valid_to).toISOString().slice(0, 10)})` });
    });
    sock.on('error', (err) => resolve({ id: 'TLS-SSL', status: 'WARN', level: 'CONDITION', http: '-', ms: Date.now() - start, details: err.message }));
    sock.on('timeout', () => { sock.destroy(); resolve({ id: 'TLS-SSL', status: 'WARN', level: 'CONDITION', http: '-', ms: Date.now() - start, details: 'TLS timeout' }); });
  });
}

async function checkSeo() {
  const start = Date.now();
  try {
    const res = await fetch(u.origin, { redirect: 'manual', signal: AbortSignal.timeout(7000) });
    const html = await res.text();
    const ms = Date.now() - start;
    const hasTitle = /<title[^>]*>[^<]+<\/title>/i.test(html);
    const hasDesc = /<meta[^>]+name=["']description["'][^>]*content=["'][^"']+["']/i.test(html);
    const missing = [];
    if (!hasTitle) missing.push('title');
    if (!hasDesc) missing.push('meta-description');
    const [robots, sitemap] = await Promise.all([
      fetch(`${u.origin}/robots.txt`, { redirect: 'manual', signal: AbortSignal.timeout(4000) }).then(r => r.ok).catch(() => false),
      fetch(`${u.origin}/sitemap.xml`, { redirect: 'manual', signal: AbortSignal.timeout(4000) }).then(r => r.ok).catch(() => false)
    ]);
    if (!robots) missing.push('robots.txt');
    if (!sitemap) missing.push('sitemap.xml');
    return {
      id: 'SEO-META',
      status: missing.length === 0 ? 'PASS' : 'WARN',
      level: 'ADVISORY',
      http: String(res.status),
      ms,
      details: missing.length ? `Missing: ${missing.join(', ')}` : 'title, description, robots.txt & sitemap.xml OK'
    };
  } catch (err) {
    return { id: 'SEO-META', status: 'WARN', level: 'ADVISORY', http: '-', ms: Date.now() - start, details: err.message };
  }
}

const [ssl, seo] = await Promise.all([checkSsl(u.hostname, Number(u.port) || 443), checkSeo()]);
console.log(JSON.stringify({ ok: true, target: u.origin, checkedAt: new Date().toISOString(), checks: [ssl, seo] }));
