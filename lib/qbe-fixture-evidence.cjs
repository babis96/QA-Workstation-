'use strict';
const {createHash}=require('node:crypto');
const {clusterFindings}=require('./qbe-finding-clusters.cjs');
function prepareFixtureEvidence(findings,scope,now=new Date()){
 if(!scope||![scope.tenantId,scope.orderId,scope.runId].every(v=>typeof v==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(v)))throw Error('QBE_INVALID_SCOPE');
 const expiresAt=new Date(now.getTime()+7*86400000).toISOString();
 const evidence=findings.map(f=>{
 if(!['broken-link','broken-image','horizontal-overflow','missing-alt'].includes(f.rule))throw Error('QBE_UNKNOWN_RULE');
 const target=f.target==='viewport'||f.target==='document'?f.target:'path-sha256:'+createHash('sha256').update(f.target).digest('hex');
 const record={tenantId:scope.tenantId,orderId:scope.orderId,runId:scope.runId,rule:f.rule,target,expiresAt};
 return {...record,evidenceId:createHash('sha256').update(JSON.stringify(record)).digest('hex')};
 });
 return {evidence,clusters:clusterFindings(evidence)};
}
module.exports={prepareFixtureEvidence};
