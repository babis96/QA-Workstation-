import test from 'node:test';
import assert from 'node:assert/strict';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { executeLocalStudio } from '../../lib/universal-qa/studio-browser.mjs';

// A driver double checks control flow without claiming real browser coverage.
function browserDouble(){
  const stats={opened:0,closed:0,actions:[]};
  const browser={browserType:()=>({name:()=> 'chromium'}),async newContext(){
    stats.opened++;let values={};
    const page={async goto(url){stats.actions.push(['goto',url]);return {status:()=>200};},
      getByTestId(id){return {count:async()=>id==='missing'?0:1,
        fill:async v=>{values[id]=v;stats.actions.push(['fill',id]);},
        selectOption:async v=>{values[id]=v;},setChecked:async v=>{values[id]=v;},
        click:async()=>{values.result='Accepted';},isVisible:async()=>!!values[id],
        innerText:async()=>values[id]||'',inputValue:async()=>values[id]||''};}};
    return {newPage:async()=>page,close:async()=>{stats.closed++;}};
  }};
  return {browser,stats};
}
test('studio driver isolates cases, detects mismatches and closes every context',async()=>{
  const {browser,stats}=browserDouble();
  const grant={id:'g',tenant:'t',project:'p',build:'b',origin:'http://127.0.0.1:1234',
    environment:'fixture',revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0,
    paths:['/studio'],actions:['validate']};
  const scenario={version:1,variables:{name:'Example'},steps:[
    {op:'goto',path:'/studio'},{op:'fill',target:'name',variable:'name'},
    {op:'click',target:'submit'},{op:'expectText',target:'result',value:'Accepted'}]};
  const bad=structuredClone(scenario);bad.steps[3].value='Rejected';
  const missing=structuredClone(scenario);missing.steps[1].target='missing';
  const cases=[scenario,bad,missing].map((s,i)=>({id:'c'+i,path:'/studio',capability:'studio',
    steps:[{action:'validate',target:'studioMismatches',compare:'equals',expected:0}],scenario:s}));
  const plan=compilePlan({profile:profileFor('website'),grant,cases});
  const transport={guard:async()=>{}};
  const output=await executeLocalStudio({browser,plan,grant,run:'r',transport});
  assert.deepEqual(output.results.map(x=>x.verdict),['PASS','FAIL','INCONCLUSIVE']);
  assert.equal(stats.opened,3);assert.equal(stats.closed,3);
  assert.equal(JSON.stringify(output.evidence).includes('Example'),false);
});
