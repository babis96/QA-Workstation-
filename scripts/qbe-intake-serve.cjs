'use strict';
const fs=require('node:fs');
const {randomBytes}=require('node:crypto');
const {assertPrivatePath}=require('../lib/qbe-private-path.cjs');
const {openStore}=require('../lib/qbe-store.cjs');
const {createIntakeServer}=require('../lib/qbe-intake-server.cjs');
const [database,configFile,linkFile]=process.argv.slice(2);
if(!database||!configFile||!linkFile)throw Error('Usage: qbe-intake-serve.cjs ABS_DATABASE ABS_PRIVATE_SCOPE_JSON ABS_NEW_LINK_FILE');
const config=JSON.parse(fs.readFileSync(assertPrivatePath(configFile),'utf8'));
const link=assertPrivatePath(linkFile);
const token=randomBytes(32).toString('hex'),expiresAt=Date.now()+3600000;
const store=openStore(database);
let server;
try{server=createIntakeServer({store,scope:config.scope,token,expiresAt});}
catch(e){store.close();throw e;}
let written=false;
server.on('error',e=>{store.close();console.error(e.message);process.exitCode=1;});
server.listen(0,'127.0.0.1',()=>{
 try{
  fs.writeFileSync(link,'http://127.0.0.1:'+server.address().port+'/#token='+token+'\n',{mode:0o600,flag:'wx'});
  written=true;console.log('Local intake session ready. Private link written to '+link+' (expires in 1 hour).');
 }catch(e){console.error(e.message);server.close(()=>store.close());process.exitCode=1;}
});
function stop(){server.close(()=>{if(written){try{fs.unlinkSync(link);}catch{}}store.close();});}
process.once('SIGINT',stop);process.once('SIGTERM',stop);
