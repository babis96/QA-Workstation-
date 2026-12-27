'use strict';
function clusterFindings(findings){
 if(!Array.isArray(findings)||findings.length>10000)throw Error('QBE_FINDING_LIMIT');
 const groups=new Map();
 for(const f of findings){
 if(!f||![f.tenantId,f.orderId,f.runId,f.rule,f.target,f.evidenceId].every(v=>typeof v==='string'&&v.length>0&&v.length<=2048))throw Error('QBE_INVALID_FINDING');
 const key=JSON.stringify([f.tenantId,f.orderId,f.runId,f.rule,f.target]);
 if(!groups.has(key))groups.set(key,{tenantId:f.tenantId,orderId:f.orderId,runId:f.runId,rule:f.rule,target:f.target,evidenceIds:new Set(),occurrences:0,reviewRequired:true});
 const g=groups.get(key);g.evidenceIds.add(f.evidenceId);g.occurrences++;
 }
 return [...groups.values()].map(g=>({...g,evidenceIds:[...g.evidenceIds].sort()}));
}
module.exports={clusterFindings};
