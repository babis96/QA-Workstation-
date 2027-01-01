import test from 'node:test';
import assert from 'node:assert/strict';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { executeLocalCrud } from '../../lib/universal-qa/crud-fixture.mjs';
import { buildReport } from '../../lib/universal-qa/evidence.mjs';
import { compareReports,reportCsv,reportHtml } from '../../lib/universal-qa/report-export.mjs';

function report(run,expected=201,build='b'){
  const grant={id:'g',tenant:'t',project:'p',build,origin:'http://127.0.0.1:12345',paths:['/records'],
    actions:['submit'],environment:'fixture',revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0};
  const plan=compilePlan({profile:profileFor('saas'),grant,cases:[{id:'create',path:'/records',capability:'crud',
    steps:[{action:'submit',target:'status',compare:'equals',expected,input:{role:'owner',key:'item',
      data:{title:'Synthetic',status:'draft'}}}]}]});
  return buildReport({plan,run,output:executeLocalCrud({plan,grant,run})}).report;
}
test('report export escapes HTML and spreadsheet formulas and preserves limitations',()=>{
  const r=structuredClone(report('run'));r.results[0].expected='=1+1';r.results[0].actual='<script>alert(1)</script>';
  const html=reportHtml(r,{language:'en'}),csv=reportCsv(r);
  assert.ok(html.includes('No customer system was tested'));
  assert.ok(html.includes('&lt;script&gt;'));assert.ok(!html.includes('<script>'));
  assert.ok(csv.includes('""')||csv.length>0);assert.ok(csv.includes('"\'=1+1"'));
  assert.throws(()=>reportHtml(r,{language:'constructor'}),/EXPORT_LANGUAGE/);
});
test('retest classifies only aligned assertions and rejects cross-project comparisons',()=>{
  const fail=report('first',200),pass=report('second',201,'new-build');
  // Changed expectations are incomparable even when the verdict changes.
  assert.equal(compareReports(fail,pass).rows[0].outcome,'incomparable');
  const aligned=structuredClone(report('second',200,'new-build'));aligned.results[0].verdict='PASS';
  assert.equal(compareReports(fail,aligned).rows[0].outcome,'fixed');
  const regression=structuredClone(report('second',201,'new-build'));regression.results[0].verdict='FAIL';
  assert.equal(compareReports(report('first',201),regression).rows[0].outcome,'regression');
  const blocked=structuredClone(aligned);blocked.results[0].verdict='BLOCKED';
  assert.equal(compareReports(fail,blocked).rows[0].outcome,'blocked');
  assert.throws(()=>compareReports(fail,{...aligned,project:'other'}),/RETEST_SCOPE/);
});
