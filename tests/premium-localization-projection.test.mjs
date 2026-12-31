import test from 'node:test';
import assert from 'node:assert/strict';
import {renderLocalizedPremium} from '../dashboard/render-localized-premium.mjs';
test('localized premium rendering does not expose untranslated originals in the cover or mutate evidence',()=>{
 const scope={client:'fixture',environment:'local',origin:'http://127.0.0.1',id:'variant',variant:'M'};
 const coverage=[{identity:'case',name:'variant',scope,site:'Fixture',project:'desktop',status:'unexpected'}];
 const manual=[{title:'Original title',context:'Original context',steps:'Original steps',
  actual:'Original actual',expected:'Original expected',impact:'Original impact',
  source:'case',decision:'confirmed',sourceLanguage:'en',translations:{el:{
   title:'Ελληνικός τίτλος',context:'Ελληνικό πλαίσιο',steps:'Ελληνικά βήματα',
   actual:'Ελληνικό πραγματικό',expected:'Ελληνικό αναμενόμενο',impact:'Ελληνικός αντίκτυπος'}}}];
 const data={client:'Fixture',synthetic:true,runKey:'a'.repeat(64),coverage,manual,
  failures:[{identity:'case',status:'unexpected',error:'CART-VARIANT\nReceived string: "S"'}],
  history:[{runKey:'a'.repeat(64),t:'2026-12-25T21:27:00Z',passed:0,failed:1,skipped:0,flaky:0}]};
 const original=structuredClone(data),html=renderLocalizedPremium(data,'el');
 for(const text of ['Original title','Original context','Original steps','Original actual','Original expected','Original impact'])
  assert.ok(!html.includes(text),text);
 assert.ok(html.includes('Ελληνικό πραγματικό'));assert.deepEqual(data,original);
 assert.ok(renderLocalizedPremium(data,'en').includes('Original title'));
});
