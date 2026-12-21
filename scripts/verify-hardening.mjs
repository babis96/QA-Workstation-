import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const IGNORE_DIRS = new Set(['.git', 'node_modules', 'dist', 'build', 'coverage']);
const TEXT_EXT = new Set(['.js', '.mjs', '.cjs', '.ts', '.html', '.css', '.json', '.md', '.yml', '.yaml']);
const CONFLICT_RE = /^(<{7}|={7}|>{7})(\s|$)/m;

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (TEXT_EXT.has(path.extname(entry.name))) out.push(full);
  }
  return out;
}

// 1) Zero leftover merge conflict markers
const files = walk(ROOT);
const conflicted = [];
for (const f of files) {
  const txt = fs.readFileSync(f, 'utf8');
  if (CONFLICT_RE.test(txt)) conflicted.push(path.relative(ROOT, f));
}
assert.equal(conflicted.length, 0, `Conflict markers found in: ${conflicted.join(', ')}`);

// 2) Lock UI <-> Report contract in dashboard/index.html
const indexPath = path.join(ROOT, 'dashboard', 'index.html');
assert.ok(fs.existsSync(indexPath), 'Missing dashboard/index.html');
const indexHtml = fs.readFileSync(indexPath, 'utf8');
assert.ok(indexHtml.includes('/report?slug='), 'dashboard/index.html must open /report?slug= for Print Report');
assert.ok(indexHtml.includes('encodeURIComponent(selected)'), 'dashboard/index.html must bind actions to selected');
assert.ok(!indexHtml.includes('onclick="window.print()"'), 'dashboard/index.html must not revert Print Report to window.print()');

// 3) Negative fail-closed smoke test on contract & privacy wiring
function resolveModule(candidates) {
  for (const rel of candidates) {
    const full = path.join(ROOT, rel);
    if (fs.existsSync(full)) return full;
  }
  throw new Error(`Missing module. Tried: ${candidates.join(', ')}`);
}

const contractMod = await import(pathToFileURL(resolveModule([
  'dashboard/report-contract.mjs',
  'scripts/report-contract.mjs',
  'report-contract.mjs'
])).href);
const privacyMod = await import(pathToFileURL(resolveModule([
  'dashboard/privacy-guard.mjs',
  'scripts/privacy-guard.mjs',
  'privacy-guard.mjs'
])).href);
const bundleMod = await import(pathToFileURL(resolveModule([
  'dashboard/release-bundle.mjs',
  'scripts/release-bundle.mjs',
  'release-bundle.mjs'
])).href);

assert.equal(typeof contractMod.evaluateReportContract, 'function', 'evaluateReportContract export missing');
assert.equal(typeof privacyMod.inspectExportPrivacy, 'function', 'inspectExportPrivacy export missing');
assert.equal(typeof bundleMod.buildReleaseManifest, 'function', 'buildReleaseManifest export missing');

const badContract = contractMod.evaluateReportContract({});
assert.equal(badContract.exportAllowed, false, 'Empty contract input MUST fail closed (exportAllowed=false)');

const badManifest = bundleMod.buildReleaseManifest({ foreignRun: true, blockers: ['test-blocker'] });
assert.ok(badManifest && typeof badManifest === 'object', 'Release manifest must return an object');

console.log(`VERIFY_HARDENING_OK (scanned=${files.length}, conflicts=0, ui_contract=locked, fail_closed=ok)`);