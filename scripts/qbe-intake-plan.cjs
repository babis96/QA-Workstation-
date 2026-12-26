'use strict';
const fs=require('node:fs');
const {assertPrivatePath}=require('../lib/qbe-private-path.cjs');
const {openStore}=require('../lib/qbe-store.cjs');
const [database,requestFile]=process.argv.slice(2);
if(!database||!requestFile)throw Error('Usage: qbe-intake-plan.cjs ABS_DATABASE ABS_PRIVATE_REQUEST_JSON');
const request=JSON.parse(fs.readFileSync(assertPrivatePath(requestFile),'utf8'));
const store=openStore(database);
try{console.log(JSON.stringify(store.planAcceptedIntake(request.scope,request.digest),null,2));}
finally{store.close();}
