import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {HOSTED,validateOrigin} from '../lib/aster-arena.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const arg=n=>{const i=process.argv.indexOf(n);return i<0?'':process.argv[i+1]||'';};
let tmp;
try{
  if(!arg('--origin')||!arg('--out'))throw Error('Usage: node scripts/aster-origin-checks.mjs --origin https://owned-site --out origin-report.json [--allow-passive-exposure]');
  const origin=validateOrigin(arg('--origin')),out=path.resolve(arg('--out'));
  const state=process.env.ASTER_ARENA_STORAGE_STATE;
  if(origin===HOSTED&&(!state||!path.isAbsolute(state)||!fs.existsSync(state)))throw Error('Authorized storage state required for private site');
  if(fs.existsSync(out))throw Error('Output already exists');
  tmp=fs.mkdtempSync(path.join(os.tmpdir(),'aster-origin-'));fs.chmodSync(tmp,0o700);
  const sites=path.join(tmp,'sites.json'),report=path.join(tmp,'report.json');
  const exposure=process.argv.includes('--allow-passive-exposure');
  fs.writeFileSync(sites,JSON.stringify({sites:[{name:'aster-origin',baseURL:origin+'/arena',exposure,http:{privateStaging:true}}]}),{mode:0o600});
  const env={...process.env,QA_SITES:sites,ASTER_NATIVE_ORIGIN:origin,ASTER_ORIGIN_TEMP:tmp,ASTER_ORIGIN_OUTPUT:report,ASTER_PASSIVE_EXPOSURE:exposure?'1':'0'};
  delete env.SITE_URL;
  const cli=createRequire(path.join(root,'package.json')).resolve('@playwright/test/cli');
  const run=spawnSync(process.execPath,[cli,'test','--config',path.join(root,'playwright.aster-origin.config.ts')],{cwd:root,env,stdio:'inherit'});
  if(run.error)throw run.error;
  if(!fs.existsSync(report))throw Error('Origin report missing');
  const result=JSON.parse(fs.readFileSync(report,'utf8'));
  fs.writeFileSync(out,JSON.stringify(result,null,2),{flag:'wx',mode:0o600});
  const expected=exposure?7:6;
  const incomplete=result.globalErrors||result.checks.length!==expected||
    result.checks.some(c=>['skipped','timedOut','interrupted'].includes(c.status));
  const findings=result.checks.some(c=>c.status!=='passed'||c.warnings.length);
  console.log('Origin evidence: '+out);
  process.exitCode=incomplete?2:findings||run.status!==0?1:0;
}catch(e){console.error(e.message);process.exitCode=2;}
finally{if(tmp)fs.rmSync(tmp,{recursive:true,force:true});}
