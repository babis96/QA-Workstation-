import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {exceptionDesk,recordExceptionDecision} from '../lib/competitive-exception-desk.mjs';
import {saveOnboarding,loadExceptionDesk,saveExceptionDecision} from '../lib/competitive-onboarding-store.mjs';
const scope={tenantId:'alpha',orderId:'order1'};
test('exception queue deduplicates and never auto approves missing oracle or selector',()=>{
 const draft={id:'fixture',scope,executionAuthorized:false,exceptions:['authorization','authorization'],plan:[{testId:'A',status:'missing-oracle'},{testId:'B',status:'ambiguous-selector'}]};
 const desk=exceptionDesk(draft,scope);
 assert.equal(desk.items.length,3);assert.ok(desk.items.every(x=>x.blocking&&x.requiresHuman));
 const input={exceptionId:desk.items[0].id,revision:desk.revision,decision:'reviewed',note:'fixture',operator:'local'};
 assert.equal(recordExceptionDecision(desk,scope,input).executionAuthorized,false);
 assert.throws(()=>recordExceptionDecision(desk,scope,{...input,decision:'approved'}));
 assert.throws(()=>recordExceptionDecision(desk,scope,{...input,revision:'stale'}));
 assert.throws(()=>recordExceptionDecision(desk,{...scope,tenantId:'beta'},input));
});
test('exception decisions persist privately and reject foreign drafts',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-exception-'));
 try{
 const draft=saveOnboarding(root,scope,{...scope,url:'http://127.0.0.1:1234/'});
 const desk=loadExceptionDesk(root,scope,draft.id);
 const row=saveExceptionDecision(root,scope,draft.id,{exceptionId:desk.items[0].id,revision:desk.revision,decision:'needs-information',note:'fixture',operator:'local'});
 assert.equal(row.blocking,true);assert.equal(row.operatorIdentityVerified,false);
 assert.deepEqual(loadExceptionDesk(root,scope,draft.id).decisions,[row]);
 assert.throws(()=>loadExceptionDesk(root,{...scope,tenantId:'beta'},draft.id));
 assert.throws(()=>loadExceptionDesk(root,{...scope,orderId:'other'},draft.id));
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
