const test=require('node:test');
const assert=require('node:assert/strict');
const {assessAdmission}=require('../lib/qbe-discovery-admission.cjs');
test('archive metadata cannot authorize execution',()=>{
 const p={mode:'authorized-live',permission:true,robotsAllowed:true,method:'GET'};
 assert.equal(assessAdmission({...p,mode:'archive-only'}).allowed,false);
 assert.equal(assessAdmission({...p,robotsAllowed:false}).reason,'permission_required');
 assert.equal(assessAdmission({...p,method:'POST'}).reason,'method_blocked');
 for(const status of [401,403,429])assert.equal(assessAdmission({...p,status}).reason,'stop_status');
 assert.equal(assessAdmission(p).reason,'external_execution_disabled');
});
