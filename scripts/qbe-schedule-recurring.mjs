import fs from 'node:fs';
import privatePath from '../lib/qbe-private-path.cjs';
import storeModule from '../lib/qbe-store.cjs';
import consent from '../lib/qbe-recurring.cjs';

const action=process.argv[2];
if(!['create','cancel'].includes(action)||process.argv.length!==3)throw Error('Usage: qbe-schedule-recurring.mjs create|cancel');
const policy=privatePath.readPrivateTrustJson(process.env.QBE_LOCAL_POLICY);
const store=storeModule.openStore(policy.storePath);
try{
 if(action==='cancel')console.log(JSON.stringify({cancelled:store.cancelRecurring(policy.scope),liveAuthorized:false}));
 else{
  const config=JSON.parse(fs.readFileSync(privatePath.assertPrivatePath(policy.testScopePath),'utf8'));
  const admission=consent.loadRecurringConsent(policy,config);
  console.log(JSON.stringify({created:store.createRecurring(policy.scope,config,admission.firstDue),
   configDigest:admission.configDigest,liveAuthorized:false}));
 }
}finally{store.close();}
