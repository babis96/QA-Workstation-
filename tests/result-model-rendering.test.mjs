import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
import {verifyPremiumPage} from '../dashboard/premium-quality-gate.mjs';
import resultModule from '../lib/qa-result-model.cjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const sha=value=>createHash('sha256').update(value).digest('hex');
test('legacy dashboard and bilingual PDF retain the same result model and manual scope',{timeout:120000},async t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-result-render-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 fs.copyFileSync(path.join(root,'dashboard.template.html'),path.join(dir,'dashboard.template.html'));
 const scope={client:'shop',environment:'local',origin:'http://127.0.0.1',id:'cart',variant:'default'};
 const identity=JSON.stringify([scope.client,scope.environment,scope.origin,scope.id,scope.variant,'chromium']);
 const annotation={type:'checkout-scope',description:JSON.stringify(scope)};
 const results={stats:{startTime:'2026-12-26T12:00:00Z',expected:0,unexpected:1,flaky:1,skipped:0},
  suites:[{title:'Shop · cart',specs:[
   {id:'one',title:'Cart',tests:[{projectName:'chromium',status:'unexpected',annotations:[annotation],
    results:[{status:'failed',error:{message:'Controlled failure'}}]}]},
   {id:'two',title:'Checkout',tests:[{projectName:'chromium',status:'flaky',annotations:[],
    results:[{status:'failed',error:{message:'Retry'}},{status:'passed'}]}]}
  ]}]};
 const bytes=Buffer.from(JSON.stringify(results)),runKey=sha(bytes);
 fs.writeFileSync(path.join(dir,'results.json'),bytes);
 const notes=path.join(dir,'notes.json');
 fs.writeFileSync(notes,JSON.stringify({version:1,site:'Shop',run:runKey,bugs:[
  {title:'Cart issue',steps:'Open cart',expected:'Correct total',actual:'Wrong total',impact:'Review',
   decision:'confirmed',source:identity}]}));
 const env={...process.env,QA_REPORT_SITE:'Shop',QA_MANUAL_FILE:notes,QA_PREMIUM_REPORT:'1',QA_SYNTHETIC_DEMO:'1'};
 for(const k of Object.keys(env))if((k.startsWith('QA_')&&!['QA_REPORT_SITE','QA_MANUAL_FILE','QA_PREMIUM_REPORT','QA_SYNTHETIC_DEMO','QA_EH_CHROMIUM'].includes(k))||
  k.startsWith('GITHUB_'))delete env[k];
 execFileSync(process.execPath,[path.join(root,'dashboard.mjs')],{cwd:dir,env,stdio:'pipe'});
 const dashboard=fs.readFileSync(path.join(dir,'docs/index.html'),'utf8');
 const data=JSON.parse(/^const D = (.*);$/m.exec(dashboard)[1]);
 const model=data.resultModel;
 assert.equal(resultModule.assertResultView(model,data.coverage),true);
 assert.equal(model.counts.failed,2);assert.equal(model.counts.passed,1);
 assert.equal(model.findings[0].origin,'manual');assert.ok(model.findings[0].target);
 const browser=await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
 try{
  const page=await browser.newPage({javaScriptEnabled:false,serviceWorkers:'block'});
  await page.route('**/*',r=>r.abort());
  for(const lang of ['el','en']){
   const html=fs.readFileSync(path.join(dir,'docs/premium-'+lang+'.html'),'utf8');
   assert.ok(html.includes('name="qa-result-model" content="'+model.digest+'"'));
   await page.setContent(html);
   await verifyPremiumPage(page,lang,true);
   const cells=await page.locator('#result-model tbody tr').first().locator('td').allTextContents();
   assert.deepEqual(cells,['legacy','1','2','0','0','0','0']);
   const file=path.join(dir,'report-'+lang+'.pdf');
   await page.pdf({path:file,format:'A4',printBackground:true});
   const layout=execFileSync('pdftotext',['-layout',file,'-'],{encoding:'utf8'});
   const text=layout.replace(/\s+/g,'');
   assert.ok(text.includes(model.digest),'PDF must retain the model digest for '+lang);
   assert.match(layout,/^\s*legacy\s+1\s+2\s+0\s+0\s+0\s+0\s*$/m,'PDF counts must match the model for '+lang);
  }
 }finally{await browser.close();}
});
