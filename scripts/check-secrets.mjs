// ΤΒ-020 · Σάρωση των αρχείων του git για μυστικά (το repo είναι δημόσιο). Μπλοκάρει το CI αν βρεθεί κάτι.
// Σημείωση: γραμμή με το σχόλιο qa-allow-secret παραλείπεται (μόνο για εσκεμμένα δείγματα δοκιμών).
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const j = (...p) => p.join('');
export const PATTERNS = [
  ['Stripe live key', /\b(?:sk|rk)_live_[0-9a-zA-Z]{16,}\b/],
  ['ιδιωτικό κλειδί', new RegExp(j('-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIV', 'ATE KEY-----'))],
  ['GitHub token', new RegExp(j('\\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})\\b'))],
  ['Slack token ή webhook', new RegExp(j('xox[baprs]-[A-Za-z0-9-]{10,}|hooks\\.slack\\.com/serv', 'ices/T[A-Z0-9]+/B[A-Z0-9]+/[A-Za-z0-9]+'))],
  ['Microsoft Teams webhook', /webhook\.office\.com\/webhookb2\/[0-9a-f-]{20,}/i],
  ['AWS access key', /\bAKIA[0-9A-Z]{16}\b/],
  ['Google API key', /\bAIza[0-9A-Za-z_-]{35}\b/],
  ['κωδικός σε URL', /\b[a-z][a-z0-9+.-]*:\/\/[^\s:@/]+:[^\s:@/]{3,}@[^\s/]+/i],
  ['Bearer token', /\bBearer\s+[A-Za-z0-9._~+/=-]{24,}/],
];
export function scanText(name, text) {
  const hits = [];
  text.split('\n').forEach((line, i) => {
    if (line.includes('qa-allow-secret')) return;
    for (const [label, re] of PATTERNS) {
      const safeRe = re.global ? new RegExp(re.source, re.flags.replace('g', '')) : re;
      if (safeRe.test(line)) hits.push(`${name}:${i + 1} · ${label}`);
    }
  });
  return hits;
}
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop())) {
  const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { encoding: 'utf8' }).split('\n').filter(Boolean).filter(f => !/\.(png|jpg|jpeg|gif|webp|pdf|ico|woff2?)$/i.test(f) && !f.startsWith('node_modules/'));
  const hits = files.flatMap(f => { try { return scanText(f, fs.readFileSync(f, 'utf8')); } catch { return []; } });
  if (hits.length) { hits.forEach(h => console.log('ΛΑΘΟΣ · ' + h)); console.log(`Βρέθηκαν ${hits.length} πιθανά μυστικά. Αφαίρεσέ τα και άλλαξε τα διαπιστευτήρια.`); process.exit(1); }
  console.log(`PASS · κανένα μυστικό σε ${files.length} αρχεία`);
}