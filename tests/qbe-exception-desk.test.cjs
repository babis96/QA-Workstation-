const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {openStore}=require('../lib/qbe-store.cjs');
test('exception acknowledgments persist without granting execution',()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-exceptions-'));
 const file=path.join(dir,'store.sqlite');let s=openStore(file);
 const scope={tenantId:'tenant',orderId:'order',runId:'run'};
 const result={state:'operator_review_required',liveAuthorized:false,executionAuthorized:false,exceptions:[{code:'selector_missing',field:'checkout'},{code:'preflight_review'}]};
 try{
 s.saveOnboardingResult(scope,result);
 assert.equal(s.pendingOnboardingExceptions(scope).length,2);
 assert.equal(s.resolveOnboardingException(scope,0,'operator'),true);
 assert.equal(s.resolveOnboardingException(scope,0,'operator'),false);
 assert.throws(()=>s.resolveOnboardingException(scope,9,'operator'));
 assert.throws(()=>s.resolveOnboardingException({...scope,tenantId:'other'},0,'operator'));
 s.close();s=openStore(file);
 assert.deepEqual(s.pendingOnboardingExceptions(scope),[{code:'preflight_review',index:1}]);
 assert.deepEqual(s.getOnboardingResult(scope),result);
 }finally{s.close();fs.rmSync(dir,{recursive:true,force:true});}
});
