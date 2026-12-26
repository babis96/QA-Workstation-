import fs from 'node:fs';
import {publishDelivery} from '../../lib/phase-eh-service.mjs';
import storeModule from '../../lib/qbe-store.cjs';
const config=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),fault=process.argv[3];
const rename=fs.renameSync;
if(fault==='before'||fault==='after'){
 fs.renameSync=(from,to)=>{
  if(fault==='before')process.kill(process.pid,'SIGKILL');
  rename(from,to);
  if(fault==='after')process.kill(process.pid,'SIGKILL');
 };
}
const store=storeModule.openStore(config.database);
try{
 const result=publishDelivery({store,scope:config.scope,pending:config.pending,destination:config.destination,scopeDigest:config.scopeDigest});
 console.log(JSON.stringify(result));
}catch(e){console.error(e.message);process.exitCode=1;}
finally{store.close();}
