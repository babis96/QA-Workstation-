import test from 'node:test';
import assert from 'node:assert/strict';
import {draftOnboarding} from '../lib/competitive-onboarding.mjs';
const scope={tenantId:'tenant-a',orderId:'order-a'};
const input={...scope,url:'http://127.0.0.1:8080/'};
test('onboarding JSON and object produce identical unapproved plans',()=>{
 const observations={signals:['shopify-section'],pages:[{url:input.url,capabilities:['search','cart'],links:['https://example.invalid/']}]};
 const a=draftOnboarding(input,scope,observations);
 assert.deepEqual(a,draftOnboarding(JSON.stringify(input),scope,observations));
 assert.equal(a.platform,'Shopify');assert.equal(a.graph.edges.length,0);assert.equal(a.plan.length,2);
 assert.ok(a.plan.every(p=>!p.executionAuthorized&&p.status==='missing-oracle'));assert.equal(a.executionAuthorized,false);
});
test('onboarding rejects malformed and foreign imports',()=>{
 for(const bad of ['{',{...input,tenantId:'other'},{...input,executionAuthorized:true},{...input,url:'file:///tmp/x'},{...input,currency:'eur'}])assert.throws(()=>draftOnboarding(bad,scope));
 assert.throws(()=>draftOnboarding(input,scope,{pages:[{url:'https://example.invalid/',capabilities:[],links:[]}]}));
});
test('external URL is draft only and observations blocked',()=>{
 const external={...input,url:'https://example.invalid/'};
 const a=draftOnboarding(external,scope);assert.equal(a.executionAuthorized,false);assert.ok(a.exceptions.includes('external-execution-blocked'));
 assert.throws(()=>draftOnboarding(external,scope,{signals:['shopify-section']}));
});
