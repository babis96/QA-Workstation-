#!/usr/bin/env node
import {loadRecurringImprovements} from '../lib/competitive-improvement.mjs';

const [root,tenantId,orderId,...extra]=process.argv.slice(2);
if(!root||!tenantId||!orderId||extra.length){
 console.error('Usage: node scripts/qbe-propose-improvements.mjs PRIVATE_ROOT TENANT_ID ORDER_ID');
 process.exitCode=2;
}else{
 try{console.log(JSON.stringify(loadRecurringImprovements(root,{tenantId,orderId}),null,2));}
 catch(error){console.error(String(error.message).startsWith('IMPROVEMENT_')?error.message:'IMPROVEMENT_RECORDS_UNAVAILABLE');process.exitCode=1;}
}
