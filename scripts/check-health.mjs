// ΤΒ-017 · Έλεγχος υγείας εργαλείου και σύγκριση πριν από αναβάθμιση Playwright/browsers.
// Χρήση: node scripts/check-health.mjs <baseline.json> <candidate.json> [--gate] [--json]
import fs from 'node:fs';
import { createRequire } from 'node:module';

const { compareUpgrade } = createRequire(import.meta.url)('../lib/health.cjs');
const args = process.argv.slice(2);
const files = args.filter(a => !a.startsWith('--'));

if (files.length < 2) {
  console.error('Χρήση: node scripts/check-health.mjs <baseline.json> <candidate.json> [--gate] [--json]');
  process.exit(2);
}

const baseline = JSON.parse(fs.readFileSync(files[0], 'utf8'));
const candidate = JSON.parse(fs.readFileSync(files[1], 'utf8'));
const res = compareUpgrade(baseline, candidate);

if (args.includes('--json')) {
  console.log(JSON.stringify(res, null, 2));
} else {
  console.log(`Υγεία υποψήφιας έκδοσης: ${res.candidate.healthy ? 'OK' : 'BLOCK'} · Δ ανίχνευσης: ${res.detectionDelta} · Δ ψευδών: ${res.fpDelta}`);
  for (const r of res.candidate.reasons) console.log(`  - ${r}`);
}

process.exit(args.includes('--gate') && res.blockRelease ? 1 : 0);
