import { assertFixtureTarget } from '../lib/qbe-execution-gateway.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { preflight } from './preflight.mjs';
import {privateArtifactDirectory} from '../lib/private-artifact-files.mjs';

const root = fs.realpathSync(fileURLToPath(new URL('../', import.meta.url)));
const [dir, ...flags] = process.argv.slice(2);
if (!dir || flags.some(flag => flag !== '--list') || flags.length > 1) {
  console.error('Χρήση: npm run pilot-run -- clients/<πελάτης>-<περιβάλλον> [--list]');
  process.exit(2);
}
if (process.env.CI || process.env.GITHUB_ACTIONS) {
  console.error('Οι πραγματικοί πιλότοι εκτελούνται μόνο τοπικά.');
  process.exit(2);
}
let engagement,clients;
try{
 if(!process.env.QA_ENG_DIR||!path.isAbsolute(process.env.QA_ENG_DIR))throw Error('PRIVATE_ROOT_REQUIRED');
 clients=privateArtifactDirectory(process.env.QA_ENG_DIR||'');
 engagement=privateArtifactDirectory(dir);
}catch{
 console.error('Χρειάζεται ρητά επιλεγμένος ιδιωτικός φάκελος ανάθεσης.');
 process.exit(2);
}
if (path.dirname(engagement) !== clients) {
  console.error('Χρειάζεται ιδιωτικός φάκελος ακριβώς κάτω από το QA_ENG_DIR.');
  process.exit(2);
}
const listing = flags.includes('--list');
if (!listing) {
  const cfg = JSON.parse(fs.readFileSync(path.join(engagement, 'sites.json'), 'utf8'));
  if (!Array.isArray(cfg.sites) || cfg.sites.length !== 1) throw Error('QBE_INVALID_FIXTURE_SITES');
  assertFixtureTarget(cfg.sites[0].baseURL);
  throw Error('QBE_BROWSER_EXECUTION_BLOCKED_PENDING_EGRESS_GUARD');
}
const { errors, warnings } = await preflight(engagement, { online: !listing });
for (const issue of [...errors, ...warnings]) console.error(issue);
if (errors.length || warnings.length) process.exit(1);

const playwright = createRequire(import.meta.url).resolve('@playwright/test/cli');
const runDir = fs.mkdtempSync(path.join(engagement, listing ? 'list-' : 'run-'));
console.log('Ιδιωτικός φάκελος εκτέλεσης: ' + runDir);
const env = { ...process.env, QA_SITES: path.join(engagement, 'sites.json'), QA_PILOT_RUN_DIR: runDir };
delete env.SITE_URL; // The generic demo override must not replace the approved pilot URL.
const run = spawnSync(process.execPath, [
  playwright, 'test', 'tests/checkout.spec.ts', '--project=desktop', '--project=mobile', ...flags,
], {
  cwd: root,
  env,
  stdio: 'inherit',
});
if (run.error) console.error(run.error.message);
process.exit(run.status ?? 1);
