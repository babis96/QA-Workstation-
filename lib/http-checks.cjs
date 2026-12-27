'use strict';
// Ελαφριές κλήσεις HTTP/TLS (Node, χωρίς browser). Μόνο GET/HEAD, χωρίς αυτόματη ακολούθηση ανακατευθύνσεων.
const tls = require('node:tls');
const UA = 'Mozilla/5.0 (compatible; QA-Workstation/1.0)';
const lower = h => Object.fromEntries([...h.entries()].map(([k, v]) => [k.toLowerCase(), v]));

async function request(url, { method = 'GET', timeout = 10000, text = true } = {}) {
  const r = await fetch(url, { method, redirect: 'manual', signal: AbortSignal.timeout(timeout),
    headers: { 'user-agent': UA, 'accept-encoding': 'gzip, deflate, br', accept: '*/*' } });
  const headers = lower(r.headers);
  const body = method === 'HEAD' || !text ? '' : await r.text();
  return { url, status: r.status, headers, body, bytes: Buffer.byteLength(body) };
}

async function follow(url, { max = 8, ...opt } = {}) {
  const chain = [];
  let cur = url, last;
  for (let i = 0; i <= max; i++) {
    last = await request(cur, opt);
    chain.push({ url: cur, status: last.status });
    const loc = last.headers['location'];
    if (last.status >= 300 && last.status < 400 && loc) { cur = new URL(loc, cur).href; if (chain.some(c => c.url === cur)) { chain.push({ url: cur, status: 0 }); break; } }
    else break;
  }
  return { chain, final: last };
}

function tlsInfo(host, port = 443, timeout = 10000) {
  return new Promise((resolve, reject) => {
    const s = tls.connect({ host, port, servername: host, rejectUnauthorized: false, timeout }, () => {
      const c = s.getPeerCertificate();
      resolve({ validTo: c.valid_to, protocol: s.getProtocol(), authorized: s.authorized, authError: s.authorizationError ? String(s.authorizationError) : '' });
      s.end();
    });
    s.on('timeout', () => { s.destroy(); reject(new Error('TLS timeout')); });
    s.on('error', reject);
  });
}

module.exports = { request, follow, tlsInfo, UA };