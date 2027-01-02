import test from 'node:test';
import assert from 'node:assert/strict';
import {renderLocalizedPremium} from '../dashboard/render-localized-premium.mjs';
import {projectPremiumPriorities} from '../dashboard/premium-priority-projection.mjs';
import {buildFindingReviewDesk} from '../lib/finding-review-desk.mjs';
import {checkoutDesignFixture} from './fixtures/premium-v4-checkout.mjs';

function fixture(){
 const scope={tenantId:'tenant',orderId:'order',runId:'run'},revision='a'.repeat(64);
 const entries=['medium','critical','high','pending','rejected'].map((level,i)=>{
  const findingId=String(i+1).repeat(64),capture={sha256:String(i+5).repeat(64)};
  const finding={field:'totalMinor',source:'ui',confirmed:true,expected:2400,actual:2399};
  const decision=level==='pending'?null:{state:level==='rejected'?'rejected':'approved',evidenceSha256:'b'.repeat(64),
   assessment:{verified:true,severity:level,confidence:'high',impact:{en:'Reviewed impact '+level,el:'Αντίκτυπος '+level}}};
  return {findingId,capture,finding,decision,row:{id:'case-'+i,engine:'chromium',viewport:{width:1280,height:720}}};
 });
 const data=checkoutDesignFixture();
 data.observedFindings=entries.map((e,i)=>({
  findingId:e.findingId,captureSha256:e.capture.sha256,title:'Finding '+i,
  expected:'Approved total',actual:'Observed total',impact:'Pending review',
  translations:{en:{title:'Finding '+i,expected:'Approved total'},el:{title:'Εύρημα '+i,expected:'Εγκεκριμένο σύνολο'}}
 }));
 return {data,entries,desk:buildFindingReviewDesk(scope,revision,entries)};
}
const section=(html,id)=>html.match(new RegExp('<section id="'+id+'"[\\s\\S]*?</section>'))?.[0];
test('V4 priorities use reviewed findings and keep unreviewed actions provisional',()=>{
 const {data,desk}=fixture();
 for(const lang of ['en','el']){
  const html=renderLocalizedPremium(data,lang,{reviewDesk:desk});
  const cover=section(html,'cover'),roadmap=section(html,'remediation');
  const prefix=lang==='en'?'Finding ':'Εύρημα ';
  assert.ok(cover.indexOf(prefix+'1')<cover.indexOf(prefix+'2'));
  assert.ok(cover.indexOf(prefix+'2')<cover.indexOf(prefix+'0'));
  assert.ok(cover.includes('A-002')&&cover.includes('A-003')&&cover.includes('A-001'));
  assert.ok(!cover.includes(prefix+'3')&&!cover.includes(prefix+'4'));
  assert.ok(roadmap.includes(prefix+'3')&&!roadmap.includes(prefix+'4'));
  assert.ok(!html.includes(prefix+'4'),'rejected findings must not be presented to the client');
  assert.ok(roadmap.includes(lang==='en'?'Review required':'Απαιτείται αξιολόγηση'));
  assert.ok(roadmap.includes(lang==='en'?'Effort not estimated':'Χωρίς εκτίμηση προσπάθειας'));
  assert.ok(roadmap.includes('case-1'));
 }
});
test('V4 priorities reject changed evidence and never promote unreviewed findings',()=>{
 const {data,entries,desk}=fixture();
 const changed=structuredClone(data);changed.observedFindings[0].captureSha256='f'.repeat(64);
 assert.throws(()=>renderLocalizedPremium(changed,'en',{reviewDesk:desk}),/PREMIUM_PRIORITY_EVIDENCE_CHANGED/);
 const altered=structuredClone(desk);altered.rows[0].severity='critical';
 assert.throws(()=>renderLocalizedPremium(data,'en',{reviewDesk:altered}),/PREMIUM_PRIORITY_DESK_CHANGED/);
 assert.throws(()=>projectPremiumPriorities('',data,'en',altered),/PREMIUM_PRIORITY_DESK_CHANGED/);
 const noReview=buildFindingReviewDesk(desk.scope,desk.scopeRevision,entries.map(e=>({...e,decision:null})));
 const cover=section(renderLocalizedPremium(data,'en',{reviewDesk:noReview}),'cover');
 assert.match(cover,/No independently confirmed findings yet/);
 assert.doesNotMatch(cover,/Finding [0-4]/);
});
test('V4 priority projection escapes reviewed text and rejects duplicate observations',()=>{
 const {data,desk}=fixture();
 data.observedFindings[1].translations.en.title='<script>unsafe</script>';
 const html=renderLocalizedPremium(data,'en',{reviewDesk:desk});
 assert.match(section(html,'cover'),/&lt;script&gt;unsafe&lt;\/script&gt;/);
 assert.doesNotMatch(section(html,'cover'),/<script>/);
 data.observedFindings.push(data.observedFindings[0]);
 assert.throws(()=>renderLocalizedPremium(data,'en',{reviewDesk:desk}),/PREMIUM_PRIORITY_DUPLICATE/);
});
