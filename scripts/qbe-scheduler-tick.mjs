import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import storeModule from '../lib/qbe-store.cjs';
import privatePath from '../lib/qbe-private-path.cjs';
import {assertFixtureTarget} from '../lib/qbe-execution-gateway.mjs';
import delivery from '../lib/qbe-delivery.cjs';
import consent from '../lib/qbe-recurring.cjs';
const policyPath=privatePath.assertPrivatePath(process.env.QBE_LOCAL_POLICY);
const policy=JSON.parse(fs.readFileSync(policyPath,'utf8'));
const config=JSON.parse(fs.readFileSync(privatePath.assertPrivatePath(policy.testScopePath),'utf8'));
const target=assertFixtureTarget(config.target).href;
const store=storeModule.openStore(policy.storePath);
try{
 const purged=store.purgeExpiredEvidence();
 const due=store.dueRecurring(policy.scope.tenantId).find(j=>j.orderId===policy.scope.orderId&&j.scopeDigest===delivery.canonicalScopeDigest(config));
 if(!due||store.isExecutionStopped())console.log(JSON.stringify({status:'IDLE',purged}));
 else{
 const admission=consent.loadRecurringConsent(policy,config);
 if(due.due<admission.firstDue)throw Error('RECURRING_DUE_INVALID');
 const stdout=execFileSync(process.execPath,[fileURLToPath(new URL('./qbe-execute-fixture.mjs',import.meta.url)),target,'--recurring'],{env:{...process.env,QBE_LOCAL_POLICY:policyPath},timeout:1800000,maxBuffer:1048576});
 console.log(JSON.stringify({status:'EXECUTED',purged,report:JSON.parse(stdout)}));
 }
}finally{store.close();}
