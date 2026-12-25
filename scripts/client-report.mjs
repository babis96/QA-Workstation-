import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const args = process.argv.slice(2);
const langArgs = args.filter(a => a.startsWith('--lang='));
const language = langArgs[0]?.slice(7) || process.env.QA_REPORT_LANG || 'el';
if (langArgs.length > 1 || !['el','en'].includes(language)) throw Error('Report language must be el or en');
const [input, site, destination, notes] = args.filter(a => !a.startsWith('--lang='));
if (!input || !site?.trim() || !destination) throw Error('Usage: npm run client-report -- results.json "Site name" new-folder');
const root = fileURLToPath(new URL('../', import.meta.url));
const dest = path.resolve(destination);
const lock = dest + '.qa-lock';
const env = { ...process.env, QA_REPORT_SITE: site, QA_REPORT_LANG: language };
delete env.QA_MANUAL_FILE;
if (notes) env.QA_MANUAL_FILE = path.resolve(notes);
delete env.GITHUB_OUTPUT;
delete env.GITHUB_SHA;
let stage;
function exists(file) { try { fs.lstatSync(file); return true; } catch (e) { if (e.code === 'ENOENT') return false; throw e; } }
if (exists(dest)) throw Error('Ο φάκελος παράδοσης υπάρχει ήδη.');
fs.mkdirSync(lock, { mode: 0o700 });
try {
  if (exists(dest)) throw Error('Ο φάκελος παράδοσης υπάρχει ήδη.');
  stage = fs.mkdtempSync(path.join(path.dirname(dest), '.qa-export-'));
  fs.chmodSync(stage, 0o700);
  fs.copyFileSync(input, path.join(stage, 'results.json'));
  fs.copyFileSync(path.join(root, language === 'en' ? 'dashboard.en.template.html' : 'dashboard.template.html'), path.join(stage, 'dashboard.template.html'));
  for (const script of ['dashboard.mjs', 'report-pdf.mjs']) {
    execFileSync(process.execPath, [path.join(root, script)], { cwd: stage, env, stdio: 'inherit', timeout: 120000 });
  }
  const output = path.join(stage,'delivery');
  fs.mkdirSync(output, { mode: 0o700 });
  const sha = f => createHash('sha256').update(fs.readFileSync(f)).digest('hex');
  const files = {};
  for (const file of ['index.html', 'report.pdf', ...(env.QA_PREMIUM_REPORT === '1' ? ['premium-'+language+'.html','premium-'+language+'.pdf'] : [])]) {
    const source = path.join(stage,'docs',file);
    if (!fs.statSync(source).size) throw Error('Κενό αρχείο παράδοσης: ' + file);
    const target = path.join(output,file);
    fs.copyFileSync(source,target,fs.constants.COPYFILE_EXCL);
    fs.chmodSync(target,0o600);
    const fd = fs.openSync(target,'r+'); try { fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
    files[file] = sha(target);
  }
  if(env.QA_PREMIUM_REPORT==='1'){
    const evidence='premium-technical-evidence.json';
    const target=path.join(output,evidence);
    fs.copyFileSync(path.join(stage,'docs',evidence),target,fs.constants.COPYFILE_EXCL);
    fs.chmodSync(target,0o600);
    const fd=fs.openSync(target,'r+');try{fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
    files[evidence]=sha(target);
  }
  fs.writeFileSync(path.join(output,'receipt.json'), JSON.stringify({ version:1, site, language, run:sha(path.join(stage,'results.json')), files },null,2), {mode:0o600,flag:'wx'});
  if (exists(dest)) throw Error('Ο φάκελος παράδοσης υπάρχει ήδη.');
  // Same-filesystem directory rename publishes the completed package in one operation.
  fs.renameSync(output,dest);
  console.log(dest);
} finally {
  if (stage) fs.rmSync(stage,{recursive:true,force:true});
  fs.rmdirSync(lock);
}
