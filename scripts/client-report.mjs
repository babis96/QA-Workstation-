import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const [input, site, destination, notes] = process.argv.slice(2);
if (!input || !site?.trim() || !destination) throw Error('Usage: npm run client-report -- results.json "Site name" new-folder');
const root = fileURLToPath(new URL('../', import.meta.url));
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-export-'));
const env = { ...process.env, QA_REPORT_SITE: site };
delete env.QA_MANUAL_FILE;
if (notes) env.QA_MANUAL_FILE = path.resolve(notes);
delete env.GITHUB_OUTPUT;
delete env.GITHUB_SHA;
let created = false;
try {
  fs.copyFileSync(input, path.join(dir, 'results.json'));
  fs.copyFileSync(path.join(root, 'dashboard.template.html'), path.join(dir, 'dashboard.template.html'));
  for (const script of ['dashboard.mjs', 'report-pdf.mjs']) {
    execFileSync(process.execPath, [path.join(root, script)], { cwd: dir, env, stdio: 'inherit' });
  }
  fs.mkdirSync(destination, { mode: 0o700 });
  created = true;
  for (const file of ['index.html', 'report.pdf']) {
    fs.copyFileSync(path.join(dir, 'docs', file), path.join(destination, file));
  }
  console.log(path.resolve(destination));
} catch (error) {
  if (created) fs.rmSync(destination, { recursive: true, force: true });
  throw error;
} finally { fs.rmSync(dir, { recursive: true, force: true }); }
