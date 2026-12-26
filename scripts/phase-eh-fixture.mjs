import fs from 'node:fs';
import path from 'node:path';
import {executeFixtureOrder,stageDelivery,publishDelivery,runRetest} from '../lib/phase-eh-service.mjs';
import storeModule from '../lib/qbe-store.cjs';
import delivery from '../lib/qbe-delivery.cjs';
import privatePath from '../lib/qbe-private-path.cjs';
const [command,configPath,actor,expectedDigest]=process.argv.slice(2);
if(!['stage','approve','publish','retest'].includes(command)||!configPath)throw Error('Usage: phase-eh-fixture.mjs stage|approve|publish|retest PRIVATE_CONFIG [ACTOR SHA256]');
const config=JSON.parse(fs.readFileSync(privatePath.assertPrivatePath(configPath),'utf8'));
const policy=JSON.parse(fs.readFileSync(privatePath.assertPrivatePath(process.env.QBE_LOCAL_POLICY),'utf8'));
const store=storeModule.openStore(policy.storePath);
const progress=p=>console.log(p.engine+' '+p.caseId+' '+p.percent+'%');
try{
 if(command==='stage'){
  const {audit,onboarding}=await executeFixtureOrder({store,target:config.target,scope:config.scope,
   permission:config.permission,cases:config.cases,onProgress:progress});
  const result=await stageDelivery(audit,{directory:config.pending,site:config.site});
  console.log(JSON.stringify({...result,onboarding: onboarding.state},null,2));
 }else if(command==='approve'){
  const pending=privatePath.assertPrivatePath(config.pending),digest=delivery.inspectPackage(pending);
  const manifest=JSON.parse(fs.readFileSync(path.join(pending,'receipt.json'),'utf8'));
  if(!actor||expectedDigest!==digest||!['tenantId','orderId','runId'].every(k=>manifest.scope?.[k]===config.scope?.[k]))
   throw Error('EXPLICIT_APPROVAL_AND_MATCHING_DIGEST_REQUIRED');
  console.log(JSON.stringify({approved:store.approveDelivery(config.scope,digest,actor),digest}));
 }else if(command==='publish'){
  console.log(JSON.stringify(publishDelivery({store,scope:config.scope,pending:config.pending,
   destination:config.destination,scopeDigest:config.scopeDigest})));
 }else{
  const {comparison}=await runRetest({store,originalScope:config.scope,originalDirectory:config.destination,
   originalDigest:config.digest,scopeDigest:config.scopeDigest,retestRun:config.retestRun,
   target:config.target,permission:config.permission,cases:config.cases});
  console.log(JSON.stringify({comparison},null,2));
 }
}finally{store.close();}
