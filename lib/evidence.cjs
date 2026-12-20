'use strict';
// ΤΒ-022 · Τεκμήρια: απόκρυψη προσωπικών στοιχείων σε κείμενο και διαγραφή παλιών αρχείων με καταγεγραμμένη απόδειξη.
// Δεν αποκρύπτει εικόνες (screenshots): αυτό δεν έχει υλοποιηθεί.
const fs = require('node:fs');
const path = require('node:path');

function luhn(d) { let s = 0, alt = false; for (let i = d.length - 1; i >= 0; i--) { let n = +d[i]; if (alt) { n *= 2; if (n > 9) n -= 9; } s += n; alt = !alt; } return s % 10 === 0; }

function redactText(input) {
  const found = {};
  const hit = k => { found[k] = (found[k] || 0) + 1; };
  let t = String(input);
  t = t.replace(/\b(?:\d[ -]?){13,19}\b/g, m => { const d = m.replace(/\D/g, ''); if (d.length >= 13 && d.length <= 19 && luhn(d)) { hit('card'); return '[κάρτα]'; } return m; });
  t = t.replace(/\b[A-Z]{2}\d{2}(?:\s?[A-Z0-9]{4}){3,7}(?:\s?[A-Z0-9]{1,3})?\b/g, m => { if (m.replace(/\s/g, '').length < 15) return m; hit('iban'); return '[IBAN]'; });
  t = t.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, () => { hit('email'); return '[email]'; });
  t = t.replace(/(?<![\w])(?:\+|00)\d{1,3}[\s-]?\d{2,4}[\s-]?\d{3,4}[\s-]?\d{3,4}\b|\b69\d{8}\b|\b2\d{9}\b/g, () => { hit('phone'); return '[τηλέφωνο]'; });
  t = t.replace(/\bBearer\s+[A-Za-z0-9._~+/=-]{16,}/g, () => { hit('token'); return 'Bearer [token]'; });
  t = t.replace(/\b(api[_-]?key|token|secret|password|passwd|κωδικός)(\s*[:=]\s*)(?!\[)[^\s,;"']+/gi, (m, k, sep) => { hit('secret'); return `${k}${sep}[κρυφό]`; });
  return { text: t, found };
}

function pruneDir(dir, { days, dryRun = false, now = Date.now(), root = process.cwd() }) {
  const abs = path.resolve(dir), base = path.resolve(root);
  if (!abs.startsWith(base + path.sep) || abs === base || abs.split(path.sep).includes('.git')) throw new Error('Μη επιτρεπτός φάκελος διαγραφής: ' + dir);
  if (!(days > 0)) throw new Error('Το --days πρέπει να είναι θετικός αριθμός');
  const removed = [], cutoff = now - days * 864e5;
  const walk = d => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { walk(p); if (!dryRun && !fs.readdirSync(p).length) fs.rmdirSync(p); }
      else if (e.isFile()) { const st = fs.statSync(p); if (st.mtimeMs < cutoff) { removed.push({ file: path.relative(base, p).split(path.sep).join('/'), bytes: st.size, ageDays: Math.floor((now - st.mtimeMs) / 864e5) }); if (!dryRun) fs.unlinkSync(p); } }
    }
  };
  if (fs.existsSync(abs)) walk(abs);
  return removed;
}

module.exports = { redactText, pruneDir };