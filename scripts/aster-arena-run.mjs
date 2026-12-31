import {newAsterOutput} from '../lib/aster-private-output.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {HOSTED,readPlan,validateOrigin} from '../lib/aster-arena.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
function arg(name) {const i=process.argv.indexOf(name);return i<0?'':process.argv[i+1]||'';}
try {
  const plan=path.resolve(arg('--plan')||''),out=path.resolve(arg('--out')||'');
  if(!arg('--plan')||!arg('--out')||!arg('--origin'))throw Error('Usage: node scripts/aster-arena-run.mjs --plan public-plan.json --origin https://owned-site --out results.json');
  newAsterOutput(out);newAsterOutput(out+'.native.json');newAsterOutput(out+'.artifacts');
  const origin=validateOrigin(arg('--origin'));readPlan(plan,origin);
  if(fs.existsSync(out)||fs.existsSync(out+'.native.json'))throw Error('Output already exists; choose a new path');
  const storage=process.env.ASTER_ARENA_STORAGE_STATE;
  if(origin===HOSTED&&(!storage||!path.isAbsolute(storage)||!fs.existsSync(storage)))
    throw Error('An existing authorized Playwright storage state is required for the private hosted site');
  const cli=createRequire(path.join(root,'package.json')).resolve('@playwright/test/cli');
  const env={...process.env,ASTER_ARENA_ORIGIN:origin,ASTER_ARENA_PLAN:plan,ASTER_ARENA_OUTPUT:out};
  delete env.SITE_URL;delete env.QA_SITES;
  const r=spawnSync(process.execPath,[cli,'test','--config',path.join(root,'playwright.aster.config.ts')],{cwd:root,env,stdio:'inherit'});
  if(r.error)throw r.error;
  // Faults deliberately fail tests. A missing output is an execution failure.
  if(!fs.existsSync(out))process.exitCode=2;
  else {
    const results=JSON.parse(fs.readFileSync(out,'utf8'));
    const incomplete=results.some(x=>x.checks.some(c=>['blocked','skipped','not_run'].includes(c.status)));
    const findings=results.some(x=>x.findings.length);
    console.log('Normalized results: '+out);
    process.exitCode=incomplete?2:findings||r.status!==0?1:0;
  }
} catch(e) {console.error(e.message);process.exitCode=2;}
