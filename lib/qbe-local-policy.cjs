'use strict';
const fs=require('node:fs');
const {createHash}=require('node:crypto');
const {assertPrivatePath}=require('./qbe-private-path.cjs');
const {assertStorePath}=require('./qbe-store.cjs');

function readPolicySnapshot(expectedDigest){
 const file=process.env.QBE_LOCAL_POLICY;
 if(!file)throw Error('QBE_RESERVATION_POLICY_REQUIRED');
 const bytes=fs.readFileSync(assertPrivatePath(file));
 if(bytes.length>65536)throw Error('QBE_POLICY_TOO_LARGE');
 const digest=createHash('sha256').update(bytes).digest('hex');
 if(expectedDigest!==undefined&&digest!==expectedDigest)throw Error('QBE_POLICY_CHANGED');
 return {policy:JSON.parse(bytes.toString('utf8')),digest};
}
function bindFixturePolicy(scope,store){
 const snapshot=readPolicySnapshot();
 const actual=snapshot.policy?.scope;
 if(!actual||Object.keys(actual).sort().join(',')!=='orderId,runId,tenantId'||
  !['tenantId','orderId','runId'].every(k=>actual[k]===scope?.[k]))throw Error('RESERVATION_SCOPE_MISMATCH');
 assertStorePath(store,snapshot.policy.storePath);
 return snapshot;
}
module.exports={readPolicySnapshot,bindFixturePolicy};
