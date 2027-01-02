import test from 'node:test';
import assert from 'node:assert/strict';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { validateResponsiveScenario } from '../../lib/universal-qa/responsive-spec.mjs';
import { executeLocalResponsive } from '../../lib/universal-qa/responsive-fixture.mjs';

const scenario=()=>({version:1,viewports:[{width:375,height:812,maxHorizontalOverflow:0,maxClippedControls:0},
  {width:1440,height:900,maxHorizontalOverflow:0,maxClippedControls:0}]});
function plan(s){
  return compilePlan({profile:profileFor('website'),grant:{id:'g',tenant:'t',project:'p',build:'b',
    origin:'http://127.0.0.1:8123',environment:'fixture',revision:1,expiresAt:Date.now()+600000,
    revoked:false,costCents:0,paths:['/'],actions:['validate']},cases:[{id:'responsive',path:'/',
      capability:'responsive',scenario:s,steps:[{action:'validate',target:'responsiveMismatches',
        compare:'equals',expected:0}]}]});
}
function browser(metrics){
  const calls={widths:[],closed:0};let size;
  const page={async setViewportSize(v){size=v;calls.widths.push(v.width);},
    async goto(){return {status:()=>200};},async evaluate(){return metrics(size);},async close(){calls.closed++;}};
  const context={async newPage(){return page;},async close(){calls.closed++;}};
  return {calls,browserType:()=>({name:()=> 'chromium'}),async newContext(){return context;}};
}
test('responsive driver records each viewport and detects clipping',async()=>{
  const p=plan(scenario()),b=browser(v=>({horizontalOverflow:v.width===375?12:0,clippedControls:0}));
  const output=await executeLocalResponsive({browser:b,plan:p,grant:p.grant,run:'run',
    transport:{guard:async()=>{}}});
  assert.equal(output.results[0].verdict,'FAIL');assert.deepEqual(b.calls.widths,[375,1440]);
  assert.equal(output.evidence[0].measurements.length,2);assert.equal(b.calls.closed,2);
});
test('responsive contracts reject invalid sizes, repeated viewports and driver failures',async()=>{
  const s=scenario();s.viewports.push({...s.viewports[0]});
  assert.throws(()=>validateResponsiveScenario(s),/VIEWPORT/);
  const x=scenario();x.viewports[0].width=1;assert.throws(()=>plan(x),/VIEWPORT/);
  const p=plan(scenario()),b=browser(()=>{throw Error('driver failed');});
  const output=await executeLocalResponsive({browser:b,plan:p,grant:p.grant,run:'run',transport:{guard:async()=>{}}});
  assert.equal(output.results[0].verdict,'INCONCLUSIVE');assert.equal(b.calls.closed,2);
});
