import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync,spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {required} from '../../lib/pipeline-proof.mjs';
import {legacyPipelineSnapshot} from './legacy-pipeline-snapshot.mjs';

const root=fileURLToPath(new URL('../../',import.meta.url));
const require=createRequire(import.meta.url);
const {summarizeGates}=require('../../lib/gate-report.cjs');
function temporary(t){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-public-report-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 return dir;
}
function assertNoCanaries(value){
 assert.doesNotMatch(value,/CANARY_|person@sample\.invalid|user:CANARY/i);
}
export function verifyEvidenceReportCanary(t){
 const dir=temporary(t),input=path.join(dir,'summary.json'),out=path.join(dir,'evidence.md');
 const snapshot=legacyPipelineSnapshot();t.after(()=>snapshot.dispose());
 const revision=execFileSync('git',['rev-parse','HEAD'],{cwd:snapshot.root,encoding:'utf8'}).trim();
 const gates=required.map(id=>({id,name:'Authorization: Bearer CANARY_HEADER',status:'PASS',
  mode:'local',durationMs:1,reason:'password=CANARY_PASSWORD person@sample.invalid https:'+'//user:CANARY_URL@shop.invalid/path?token=CANARY_QUERY',
  artifacts:[]}));
 const summary={revision,timestamp:new Date().toISOString(),...summarizeGates(gates)};
 fs.writeFileSync(input,JSON.stringify(summary),{mode:0o600});
 const run=spawnSync(process.execPath,[path.join(snapshot.root,'scripts/build-evidence-report.mjs'),'--summary',input,'--out',out],
  {cwd:dir,encoding:'utf8',env:{...process.env,QA_ENABLE_PAID_TRIAGE:'0',QA_PRIVATE_LEGACY_OUTPUT_ROOT:dir}});
 assert.equal(run.status,0,run.stderr);
 const file=fs.readFileSync(out,'utf8');
 assert.match(file,/Verdict:.*GO/);assert.match(file,/REDACTED/);
 for(const value of [file,run.stdout,run.stderr])assertNoCanaries(value);
 assert.equal(run.stdout.trim(),'Evidence report: GO');
}
export function verifyOfflineTriageCanary(t){
 const dir=temporary(t),step=path.join(dir,'step.md');
 const data={stats:{unexpected:1},suites:[{specs:[{title:'password=CANARY_TITLE',tests:[
  {status:'unexpected',projectName:'person@sample.invalid',results:[{error:{message:
   'Authorization: Bearer CANARY_HEADER\npassword=CANARY_PASSWORD https:'+'//user:CANARY_URL@shop.invalid/path?token=CANARY_QUERY'}}]}
 ]}]}]};
 fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify(data));
 const run=spawnSync(process.execPath,[path.join(root,'triage.mjs')],{cwd:dir,encoding:'utf8',
  env:{...process.env,QA_ENABLE_PAID_TRIAGE:'0',QA_PRIVATE_LEGACY_OUTPUT_ROOT:dir,GITHUB_STEP_SUMMARY:step}});
 assert.equal(run.status,0,run.stderr);
 const report=fs.readFileSync(path.join(dir,'report.md'),'utf8');
 assert.match(report,/REDACTED/);
 assert.equal(fs.existsSync(step),false);
 assert.equal(run.stdout.trim(),'Local triage report saved.');
 for(const value of [report,run.stdout,run.stderr])assertNoCanaries(value);
}
