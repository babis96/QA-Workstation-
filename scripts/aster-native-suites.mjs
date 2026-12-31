import {newAsterOutput} from '../lib/aster-private-output.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {HOSTED,readPlan,validateOrigin} from '../lib/aster-arena.mjs';
import {siteFor,nativeEvidenceComplete} from '../lib/aster-workstation-config.cjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const arg=name=>{const i=process.argv.indexOf(name);return i<0?'':process.argv[i+1]||'';};
let tmp;
try{
  if(!arg('--plan')||!arg('--origin')||!arg('--out'))throw Error('Usage: node scripts/aster-native-suites.mjs --plan public-plan.json --origin https://owned-site --out native-suites.json');
  const origin=validateOrigin(arg('--origin')),plan=readPlan(path.resolve(arg('--plan')),origin),out=path.resolve(arg('--out'));
  newAsterOutput(out);
  const storage=process.env.ASTER_ARENA_STORAGE_STATE;
  if(origin===HOSTED&&(!storage||!path.isAbsolute(storage)||!fs.existsSync(storage)))throw Error('Authorized storage state required for private site');
  tmp=fs.mkdtempSync(path.join(os.tmpdir(),'aster-native-'));fs.chmodSync(tmp,0o700);
  const sites=path.join(tmp,'sites.json');
  fs.writeFileSync(sites,JSON.stringify({sites:plan.targets.map(siteFor)}),{mode:0o600});
  const cli=createRequire(path.join(root,'package.json')).resolve('@playwright/test/cli');
  const env={...process.env,QA_SITES:sites,ASTER_NATIVE_TEMP:tmp,ASTER_NATIVE_OUTPUT:out};
  delete env.SITE_URL;
  const extended=process.argv.includes('--extended');
  env.ASTER_NATIVE_EXTENDED=extended?'1':'0';
  // Never send unrelated QA credentials to an Aster target.
  const login=extended&&env.ASTER_SYNTHETIC_LOGIN==='1'&&env.QA_USER==='buyer@aster.test'&&!!env.QA_PASS;
  for(const key of Object.keys(env))if(/^QA_(USER|PASS)(_|$)/.test(key))delete env[key];
  if(login){env.QA_USER='buyer@aster.test';env.QA_PASS=process.env.QA_PASS;}
  const r=spawnSync(process.execPath,[cli,'test','--config',path.join(root,'playwright.aster-native.config.ts')],{cwd:root,env,stdio:'inherit'});
  if(r.error)throw r.error;
  if(!fs.existsSync(out))process.exitCode=2;
  else {
    const report=JSON.parse(fs.readFileSync(out,'utf8'));
    const incomplete=!nativeEvidenceComplete(report,plan.targets,extended);
    const failed=Object.values(report.cases).some(s=>Object.values(s).some(c=>c.failed));
    const warnings=Object.values(report.cases).some(s=>Object.values(s).some(c=>c.warnings));
    console.log('Native suites evidence: '+out);
    process.exitCode=incomplete?2:failed||warnings||r.status!==0?1:0;
  }
}catch(e){console.error(e.message);process.exitCode=2;}
finally{if(tmp)fs.rmSync(tmp,{recursive:true,force:true});}
