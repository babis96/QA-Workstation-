const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {openStore}=require('../lib/qbe-store.cjs');
test('consent withdrawal persists and eligibility remains fail closed',()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-consent-'));
 const file=path.join(dir,'store.sqlite');let s=openStore(file);
 const scope={tenantId:'tenant',orderId:'order',runId:'run'},other={...scope,tenantId:'other'},subject='a'.repeat(64);
 try{
 const grant={subject,eventId:'grant1',action:'grant'};
 assert.equal(s.contactEligibility(scope,subject,'GR').reason,'consent_required');
 assert.equal(s.recordConsent(scope,grant),true);
 assert.equal(s.recordConsent(scope,grant),false);
 assert.throws(()=>s.recordConsent(scope,{...grant,action:'withdraw'}));
 assert.equal(s.contactEligibility(scope,subject,'GR').allowed,false);
 assert.equal(s.recordConsent(scope,{subject,eventId:'withdraw1',action:'withdraw'}),true);
 assert.equal(s.recordConsent(scope,{...grant,eventId:'grant2'}),true);
 s.close();s=openStore(file);
 assert.equal(s.isSuppressed(scope,subject),true);
 assert.equal(s.isSuppressed(other,subject),false);
 assert.equal(s.contactEligibility(scope,subject,'GR').reason,'suppression_unknown_or_active');
 assert.equal(s.contactEligibility(other,subject,'GR').reason,'consent_required');
 }finally{s.close();fs.rmSync(dir,{recursive:true,force:true});}
});
