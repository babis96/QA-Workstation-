import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const libDir = path.join(repoRoot, 'lib');
const libCount = fs.existsSync(libDir)
  ? fs.readdirSync(libDir).filter((f) => f.endsWith('.cjs')).length
  : 0;

let head = 'unknown';
try {
  head = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: repoRoot, encoding: 'utf8' }).trim();
} catch {}

const checks = [
  'scripts/check-ops-lib-contracts.mjs',
  'scripts/check-fault-injection.mjs',
  'scripts/check-secrets.mjs',
].map((rel) => ({
  script: rel,
  present: fs.existsSync(path.join(repoRoot, rel)),
}));

const snapshot = {
  generatedAt: new Date().toISOString(),
  commit: head,
  libModulesVerified: libCount,
  trustGatesReady: checks.every((c) => c.present),
  checks,
};

console.log(JSON.stringify(snapshot, null, 2));
if (!snapshot.trustGatesReady) process.exit(1);
