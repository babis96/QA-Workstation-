// ΤΒ-022 · Διαγραφή τεκμηρίων παλαιότερων από Ν ημέρες, με αρχείο απόδειξης.
// node scripts/prune-evidence.mjs <φάκελος-εντός-του-repo> --days 30 [--dry-run] [--log prune-log.json]
import fs from 'node:fs';
import { createRequire } from 'node:module';
const { pruneDir } = createRequire(import.meta.url)('../lib/evidence.cjs');
const args = process.argv.slice(2), opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : null; };
const dir = args.find((a, i) => !a.startsWith('--') && !['--days', '--log'].includes(args[i - 1]));
if (!dir || !opt('days')) { console.error('Χρήση: node scripts/prune-evidence.mjs <φάκελος> --days 30 [--dry-run] [--log prune-log.json]'); process.exit(2); }
try {
  const dry = args.includes('--dry-run'), removed = pruneDir(dir, { days: Number(opt('days')), dryRun: dry });
  console.log(`${dry ? 'Θα διαγραφούν' : 'Διαγράφηκαν'} ${removed.length} αρχεία (${removed.reduce((a, r) => a + r.bytes, 0)} bytes) από ${dir}`);
  if (!dry && opt('log')) {
    const log = fs.existsSync(opt('log')) ? JSON.parse(fs.readFileSync(opt('log'), 'utf8')) : [];
    log.push({ at: new Date().toISOString(), dir, days: Number(opt('days')), removed });
    fs.writeFileSync(opt('log'), JSON.stringify(log, null, 2));
  }
} catch (e) { console.error('ΛΑΘΟΣ · ' + e.message); process.exit(1); }