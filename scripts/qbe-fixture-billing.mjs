import fs from 'node:fs';
import privatePath from '../lib/qbe-private-path.cjs';
import storeModule from '../lib/qbe-store.cjs';
import localPolicy from '../lib/qbe-local-policy.cjs';

const [command,input]=process.argv.slice(2);
if(!['open','status','apply'].includes(command)||(command!=='status'&&!input))
 throw Error('Usage: qbe-fixture-billing.mjs open INTAKE_DIGEST | status | apply PRIVATE_SIGNED_EVENT');
const {policy}=localPolicy.readPolicySnapshot();
const store=storeModule.openStore(policy.storePath);
try{
 localPolicy.bindFixturePolicy(policy.scope,store);
 if(command==='open')console.log(JSON.stringify(store.openFixtureBilling(policy.scope,input)));
 else if(command==='status')console.log(JSON.stringify(store.getFixtureBilling(policy.scope)));
 else{
  const file=privatePath.assertPrivatePath(input),stat=fs.statSync(file);
  if(!stat.isFile()||stat.size>65536)throw Error('BILLING_EVENT_FILE_INVALID');
  console.log(JSON.stringify(store.applyFixtureBillingEvent(policy.scope,JSON.parse(fs.readFileSync(file,'utf8')))));
 }
}finally{store.close();}
