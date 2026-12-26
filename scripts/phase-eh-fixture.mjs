import fs from 'node:fs';
import path from 'node:path';
import {prepareFixtureOrder,executeFixtureOrder,stageDelivery,reviewDelivery,publishDelivery,recoverPublication,runRetest} from '../lib/phase-eh-service.mjs';
import storeModule from '../lib/qbe-store.cjs';
import delivery from '../lib/qbe-delivery.cjs';
import privatePath from '../lib/qbe-private-path.cjs';
const [command,configPath,actor,expectedDigest,index,ruleDigest]=process.argv.slice(2);
if(!['prepare','resolve-run','confirm-rule','approve-run','revoke-run','stage','approve','publish','recover-publish','retest','recover-retest'].includes(command)||!configPath)throw Error('Usage: phase-eh-fixture.mjs prepare|resolve-run|confirm-rule|approve-run|revoke-run|stage|approve|publish|recover-publish|retest|recover-retest PRIVATE_CONFIG [ACTOR_OR_SIGNED_REVIEW_FILE SHA256 INDEX RULE_SHA256]');
const config=JSON.parse(fs.readFileSync(privatePath.assertPrivatePath(configPath),'utf8'));
const policy=JSON.parse(fs.readFileSync(privatePath.assertPrivatePath(process.env.QBE_LOCAL_POLICY),'utf8'));
const store=storeModule.openStore(policy.storePath);
const progress=p=>console.log(p.engine+' '+p.caseId+' '+p.percent+'%');
try{
 if(['prepare','stage','retest','recover-retest'].includes(command)&&!config.permission?.intakeBinding)
  throw Error('ACCEPTED_INTAKE_BINDING_REQUIRED');
 if(command==='prepare'){
  const review=await prepareFixtureOrder({store,target:config.target,scope:config.scope,permission:config.permission,cases:config.cases});
  console.log(JSON.stringify({state:review.state,digest:review.authorizationDigest,exceptions:review.exceptions}));
 }else if(command==='resolve-run'||command==='confirm-rule'||command==='approve-run'){
  const review=store.getOnboardingResult(config.scope);
  if(!actor||!review||expectedDigest!==review.authorizationDigest)throw Error('EXPLICIT_REVIEW_AND_MATCHING_DIGEST_REQUIRED');
  if(command==='resolve-run'||command==='confirm-rule'){
   if(!/^\d+$/.test(index||''))throw Error('EXCEPTION_INDEX_REQUIRED');
   const resolved=command==='confirm-rule'?store.confirmFixtureRule(config.scope,Number(index),actor,expectedDigest,ruleDigest):
    store.resolveOnboardingException(config.scope,Number(index),actor);
   console.log(JSON.stringify({resolved}));
  }else console.log(JSON.stringify({approved:store.approveFixtureExecution(config.scope,expectedDigest,actor)}));
 }else if(command==='revoke-run'){
  console.log(JSON.stringify({revoked:store.revokeFixtureExecution(config.scope)}));
 }else if(command==='stage'){
  const {audit,onboarding}=await executeFixtureOrder({store,target:config.target,scope:config.scope,
   permission:config.permission,cases:config.cases,onProgress:progress});
  const result=await stageDelivery(audit,{directory:config.pending,site:config.site});
  console.log(JSON.stringify({...result,onboarding: onboarding.state},null,2));
 }else if(command==='approve'){
  const pending=privatePath.assertPrivatePath(config.pending),digest=delivery.inspectPackage(pending);
  const manifest=JSON.parse(fs.readFileSync(path.join(pending,'receipt.json'),'utf8'));
  if(!actor||expectedDigest!==digest||!['tenantId','orderId','runId'].every(k=>manifest.scope?.[k]===config.scope?.[k]))
   throw Error('SIGNED_REVIEW_AND_MATCHING_DIGEST_REQUIRED');
  const proofFile=privatePath.assertPrivatePath(actor),stat=fs.statSync(proofFile);
  if(!stat.isFile()||stat.size>65536)throw Error('INVALID_REVIEW_FILE');
  const proof=JSON.parse(fs.readFileSync(proofFile,'utf8'));
  const recorded=reviewDelivery({store,scope:config.scope,pending,scopeDigest:manifest.scopeDigest,proof});
  console.log(JSON.stringify({recorded,decision:proof.payload.decision,digest}));
 }else if(command==='publish'){
  console.log(JSON.stringify(publishDelivery({store,scope:config.scope,pending:config.pending,
   destination:config.destination,scopeDigest:config.scopeDigest})));
 }else if(command==='recover-publish'){
  console.log(JSON.stringify(recoverPublication({store,scope:config.scope,pending:config.pending,
   destination:config.destination,scopeDigest:config.scopeDigest})));
 }else{
  const {comparison,recovered}=await runRetest({store,originalScope:config.scope,originalDirectory:config.destination,
   originalDigest:config.digest,scopeDigest:config.scopeDigest,retestRun:config.retestRun,
   target:config.target,permission:config.permission,cases:config.cases,recover:command==='recover-retest'});
  console.log(JSON.stringify({comparison,recovered},null,2));
 }
}finally{store.close();}
