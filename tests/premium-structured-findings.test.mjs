import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {chromium} from 'playwright';
import {renderLocalizedPremium} from '../dashboard/render-localized-premium.mjs';
import {buildFindingReviewDesk} from '../lib/finding-review-desk.mjs';
import {checkPremiumPdf} from '../scripts/check-premium-pdf.mjs';

function fixture(image,reject=false){
 const client='Controlled shop',runKey='fixture-run',coverage=[],failures=[],entries=[];
 for(let i=0;i<6;i++){
  const id='case-'+i,project=['chromium','firefox','webkit'][i%3];
  const findingId=(i+1).toString(16).padStart(64,'0'),cap=(i+1).toString(16).padStart(64,'0');
  coverage.push({identity:id,name:id,site:client,project,status:'unexpected',scope:{id},
   resultRefs:[{caseId:id,attempt:1,profile:project,source:'browser'}]});
  failures.push({identity:id,status:'unexpected',error:'totalMinor · incorrect total · ui · expected 2400 · observed 2399'});
  const decision=reject?{state:'rejected',evidenceSha256:'b'.repeat(64)}:i<3?{
   state:'approved',evidenceSha256:'b'.repeat(64),assessment:{verified:true,severity:['critical','high','medium'][i],
    confidence:'high',impact:{en:'The displayed total differs from the approved quote.',el:'Το εμφανιζόμενο σύνολο διαφέρει από την εγκεκριμένη τιμή.'}}
  }:null;
  entries.push({findingId,capture:{sha256:cap},finding:{field:'totalMinor',source:'ui',confirmed:true,expected:2400,actual:2399},
   decision,row:{id,engine:project,viewport:{width:1280,height:720}}});
 }
 const data={client,synthetic:true,runKey,coverage,failures,manual:[],observedFindings:entries.map(e=>({
  findingId:e.findingId,captureSha256:e.capture.sha256,title:'Total',expected:'24.00 EUR',actual:'23.99 EUR',
  steps:'Open the cart and check the displayed total.',context:e.row.id,impact:'The displayed total may be incorrect.',
  evidenceApproved:!!image,image,translations:{en:{title:'Total',expected:'24.00 EUR'},el:{title:'Σύνολο',expected:'24.00 EUR'}}
 })),history:[{runKey,t:'2026-12-25T21:27:00Z',passed:0,failed:6,skipped:0,flaky:0}]};
 const desk=buildFindingReviewDesk({tenantId:'tenant',orderId:'order',runId:'run'},'a'.repeat(64),entries);
 return {data,desk};
}
const section=(html,id)=>html.match(new RegExp('<section id="'+id+'"[\\s\\S]*?</section>'))?.[0];

test('structured findings remove duplicate execution groups and retain rejected evidence privately',()=>{
 const {data,desk}=fixture();
 for(const lang of ['en','el']){
  const html=renderLocalizedPremium(data,lang,{reviewDesk:desk});
  assert.equal((section(html,'detail').match(/<article class="finding">/g)||[]).length,6);
  assert.doesNotMatch(section(html,'detail'),/UNKNOWN/);
  assert.doesNotMatch(section(html,'impact'),/>UNKNOWN</);
  assert.doesNotMatch(section(html,'findings'),/>UNKNOWN</);
 }
 const rejected=fixture(undefined,true);
 const html=renderLocalizedPremium(rejected.data,'en',{reviewDesk:rejected.desk});
 assert.doesNotMatch(section(html,'detail'),/<article class="finding">/);
 assert.match(section(html,'detail'),/No recorded data/);
 assert.match(section(html,'detail'),/Original automated logs are retained separately/);
 assert.doesNotMatch(section(html,'findings'),/>A-\d+</);
 assert.equal(rejected.desk.rows.length,6);
});

test('structured reviewed findings print without orphaned evidence or sparse pages',{timeout:120000},async t=>{
 const directory=fs.mkdtempSync(path.join(os.tmpdir(),'qa-structured-v4-'));
 const browser=await chromium.launch();
 t.after(async()=>{await browser.close();fs.rmSync(directory,{recursive:true,force:true});});
 const context=await browser.newContext({offline:true,serviceWorkers:'block'});
 await context.route('**/*',r=>r.abort());
 const page=await context.newPage();
 await page.setContent('<html><body style="background:#eef1f5"><h1>Controlled fixture</h1><p>Observed checkout</p></body></html>');
 const image='data:image/png;base64,'+(await page.screenshot()).toString('base64');
 const {data,desk}=fixture(image);
 for(const lang of ['en','el']){
  await page.setContent(renderLocalizedPremium(data,lang,{reviewDesk:desk}));
  await page.evaluate(()=>document.fonts.ready);
  const file=path.join(directory,lang+'.pdf');
  fs.writeFileSync(file,await page.pdf({format:'A4',printBackground:true,preferCSSPageSize:true}),{mode:0o600});
  checkPremiumPdf(file,lang,{maxPages:30});
 }
});
