import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

// Inspect the actual staged files, including the text extracted from the PDF.
export function checkExportPrivacy(){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-export-privacy-'));
 try{
  const canary='QAPrivateCanary83917',input=path.join(dir,'results.json'),
   scopeFile=path.join(dir,'scope.json'),policy=path.join(dir,'policy.json'),dest=path.join(dir,'delivery');
  const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
  const message='SyntheticCheckoutMarker Authorization: Bearer '+canary+
   '\npassword='+canary+'\nhttps://shop.example/cart?access_token='+canary+'\n'+canary+'@example.com';
  const result={stats:{startTime:new Date().toISOString(),expected:0,unexpected:1},
   errors:[{message}],suites:[{title:'Synthetic',specs:[{title:'SyntheticCheckoutMarker',
    tests:[{projectName:'chromium',status:'unexpected',results:[{status:'failed',error:{message},errors:[{message}]}]}]}]}]};
  fs.writeFileSync(input,JSON.stringify(result),{mode:0o600});
  fs.writeFileSync(scopeFile,JSON.stringify({site:'Synthetic'}),{mode:0o600});
  fs.writeFileSync(policy,JSON.stringify({scope,testScopePath:scopeFile,storePath:path.join(dir,'state.sqlite')}),{mode:0o600});
  const env={...process.env,QBE_LOCAL_POLICY:policy,QBE_PUBLISH_APPROVED:'0',QBE_RECOVER_DELIVERY:'0',QA_PREMIUM_REPORT:'0'};
  const run=spawnSync(process.execPath,['scripts/client-report.mjs',input,'Synthetic',dest],
   {encoding:'utf8',timeout:120000,env});
  assert.equal(run.status,0,run.stderr||String(run.error));
  const pending=dest+'.pending',html=fs.readFileSync(path.join(pending,'index.html'),'utf8');
  const pdf=spawnSync('pdftotext',[path.join(pending,'report.pdf'),'-'],{encoding:'utf8'});
  assert.equal(pdf.status,0,pdf.stderr||String(pdf.error));
  assert.match(html,/SyntheticCheckoutMarker/);
  for(const name of fs.readdirSync(pending)){
   if(/\.(html|json|txt|md)$/i.test(name))assert.doesNotMatch(fs.readFileSync(path.join(pending,name),'utf8'),new RegExp(canary));
  }
  assert.doesNotMatch(pdf.stdout,new RegExp(canary));
  assert.equal(fs.existsSync(dest),false);
  const summary=path.join(dir,'summary.json'),report=path.join(dir,'evidence.md');
  fs.writeFileSync(summary,JSON.stringify({passed:'api_key='+canary,skipped:0,failed:1,
   gates:[{id:'TB-OPS',name:'Check | password='+canary,status:'FAIL',mode:'local',
    reason:'Authorization: Bearer '+canary+'\n'+canary+'@example.com'},
    {id:canary,name:'ordinary',status:canary,mode:'local'}]}),{mode:0o600});
  const evidence=spawnSync(process.execPath,['scripts/build-evidence-report.mjs','--summary',summary,'--out',report],
   {encoding:'utf8',timeout:30000,env:{...process.env,QA_PRIVATE_LEGACY_OUTPUT_ROOT:dir}});
  assert.notEqual(evidence.status,0);
  for(const text of [evidence.stdout,evidence.stderr,fs.readFileSync(report,'utf8')])
   assert.doesNotMatch(text,new RegExp(canary));
  assert.match(fs.readFileSync(report,'utf8'),/UNKNOWN/);
  const triage=spawnSync(process.execPath,[fileURLToPath(new URL('../../triage.mjs',import.meta.url))],
   {cwd:dir,encoding:'utf8',timeout:30000,env:{...process.env,QA_ENABLE_PAID_TRIAGE:'0',QA_PRIVATE_LEGACY_OUTPUT_ROOT:dir}});
  assert.equal(triage.status,0,triage.stderr);
  for(const text of [triage.stdout,triage.stderr,fs.readFileSync(path.join(dir,'report.md'),'utf8')])
   assert.doesNotMatch(text,new RegExp(canary));
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
}
