import privatePath from '../lib/qbe-private-path.cjs';
import stores from '../lib/qbe-store.cjs';

const [action,value,...extra]=process.argv.slice(2);
if(!['review','approve','summary'].includes(action)||!value||extra.length)
 throw Error('Usage: qbe-recurring-history.mjs review|approve RUN_ID | summary YYYY-MM');
const policy=privatePath.readPrivateTrustJson(process.env.QBE_LOCAL_POLICY);
if(!policy?.scope||!policy.storePath)throw Error('RECURRING_POLICY_REQUIRED');
const store=stores.openStore(policy.storePath);
try{
 const scope=action==='summary'?policy.scope:{...policy.scope,runId:value};
 const result=action==='review'?store.reviewRecurringBaseline(scope):
  action==='summary'?store.recurringMonthlySummary(scope,value):
   store.approveRecurringBaseline(scope,privatePath.readPrivateTrustJson(policy.baselineProofPath));
 console.log(JSON.stringify(result));
}finally{store.close();}
