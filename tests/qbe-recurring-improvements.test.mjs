import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {saveOnboarding,loadExceptionDesk,saveExceptionDecision} from '../lib/competitive-onboarding-store.mjs';
import {loadRecurringImprovements} from '../lib/competitive-improvement.mjs';
import improvement from '../lib/qbe-improvement.cjs';

const scope={tenantId:'alpha',orderId:'order-a'};
function fixture(work){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-improvements-'));
 const draft=()=>{
  const saved=saveOnboarding(root,scope,{...scope,url:'https://example.invalid/'});
  const desk=loadExceptionDesk(root,scope,saved.id);
  const item=desk.items.find(i=>i.kind==='authorization');
  assert.ok(item);
  const decide=()=>saveExceptionDecision(root,scope,saved.id,{exceptionId:item.id,
   revision:desk.revision,decision:'needs-information',note:'Private operator note',operator:'fixture'});
  return {id:saved.id,decide};
 };
 try{return work(root,draft);}finally{fs.rmSync(root,{recursive:true,force:true});}
}

test('QBE-067 repeated manual exceptions produce a review-only backlog',()=>fixture((root,draft)=>{
 const first=draft(),second=draft();first.decide();second.decide();
 const result=loadRecurringImprovements(root,scope);
 assert.equal(result.automaticDeployment,false);
 assert.equal(result.items.length,1);
 assert.equal(result.items[0].kind,'authorization');
 assert.equal(result.items[0].distinctDrafts,2);
 assert.equal(result.items[0].reviewRequired,true);
 assert.equal(result.items[0].executionAuthorized,false);
 assert.equal(result.items[0].evidenceDigests.length,2);
 const desks=[first,second].map(d=>loadExceptionDesk(root,scope,d.id));
 assert.deepEqual(improvement.proposeRecurringImprovements(desks,scope),result);
 assert.deepEqual(loadRecurringImprovements(root,scope),result);
}));

test('QBE-067 repeated decisions in one draft do not count as recurrence',()=>fixture((root,draft)=>{
 const first=draft();first.decide();first.decide();draft();
 assert.deepEqual(loadRecurringImprovements(root,scope).items,[]);
}));

test('QBE-067 proposals exclude notes and isolate tenant and order',()=>fixture((root,draft)=>{
 const first=draft(),second=draft();first.decide();second.decide();
 const result=loadRecurringImprovements(root,scope),text=JSON.stringify(result);
 assert.doesNotMatch(text,/Private operator note|example\.invalid|fixture/);
 assert.deepEqual(loadRecurringImprovements(root,{tenantId:'beta',orderId:'order-a'}).items,[]);
 assert.deepEqual(loadRecurringImprovements(root,{tenantId:'alpha',orderId:'order-b'}).items,[]);
}));

test('QBE-067 foreign or malformed decisions cannot create proposals',()=>fixture((root,draft)=>{
 const first=draft();first.decide();
 const desk=loadExceptionDesk(root,scope,first.id);
 assert.throws(()=>improvement.proposeRecurringImprovements([desk],{...scope,tenantId:'beta'}),/IMPROVEMENT_DESK_INVALID/);
 const broken=structuredClone(desk);broken.decisions[0].revision='0'.repeat(64);
 assert.throws(()=>improvement.proposeRecurringImprovements([broken],scope),/IMPROVEMENT_DECISION_INVALID/);
 assert.throws(()=>improvement.proposeRecurringImprovements([desk,desk],scope),/IMPROVEMENT_DESK_INVALID/);
}));

test('QBE-067 command reads the private records without deploying changes',()=>fixture((root,draft)=>{
 const first=draft(),second=draft();first.decide();second.decide();
 const output=execFileSync(process.execPath,['scripts/qbe-propose-improvements.mjs',root,scope.tenantId,scope.orderId],{encoding:'utf8'});
 assert.deepEqual(JSON.parse(output),loadRecurringImprovements(root,scope));
 assert.equal(JSON.parse(output).automaticDeployment,false);
}));
