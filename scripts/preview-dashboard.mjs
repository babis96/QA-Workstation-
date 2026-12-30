import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {spawn} from 'node:child_process';
import {createDashboardDraft} from '../lib/dashboard-client-records.mjs';

// Preview data is isolated from QA_ENG_DIR and retained after shutdown so
// changes made while exploring can be inspected.
if(process.argv.slice(2).some(a=>a!=='--open'))throw Error('Use --open or no arguments');
const open=process.argv.includes('--open');
const port=process.env.QA_DASH_PORT===undefined?4173:Number(process.env.QA_DASH_PORT);
if(!Number.isInteger(port)||port<0||port>65535)throw Error('Invalid QA_DASH_PORT');
const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-dashboard-preview-'));
process.env.QA_ENG_DIR=dir;
process.env.QA_DASH_PREVIEW='1';
for(const key of ['PRODUCT_GATE_DIRECTORY','PRODUCT_MANIFEST_SHA','PRODUCT_SOURCE_SHA','PRODUCT_RECEIPT_SHA'])
 delete process.env[key];

for(const [slug,name] of [['demo-shop','DEMO Shop'],['demo-market','DEMO Market']])
 createDashboardDraft(dir,{slug,name,baseUrl:'http://127.0.0.1/'});
const reports=path.join(dir,'demo-shop','reports');
fs.mkdirSync(reports,{mode:0o700});
const runId=randomUUID();
const write=(name,value)=>fs.writeFileSync(path.join(reports,name),JSON.stringify(value,null,2)+'\n',{mode:0o600,flag:'wx'});
write('audit-state.json',{version:1,status:'COMPLETE',runId});
write('client-summary.json',{
 slug:'demo-shop',client:'DEMO Shop',baseUrl:'http://127.0.0.1',runId,
 timestamp:new Date().toISOString(),hasApprovedPlan:false,plannedTotal:3,requiredIds:['HOME','CART','API'],
 rows:[
  {id:'HOME',status:'PASS',level:'HEALTHY',details:'Synthetic homepage check'},
  {id:'CART',status:'WARN',level:'CONDITION',details:'Synthetic cart review'},
  {id:'API',status:'FAIL',level:'BLOCKER',details:'Synthetic API response mismatch'}
 ]
});
const {server}=await import('../dashboard/server.mjs');
server.on('error',error=>{
 console.error('Preview could not start:',error.code||'SERVER_ERROR');
 console.error('Preview data:',dir);process.exitCode=1;
});
server.listen(port,'127.0.0.1',()=>{
 const url='http://127.0.0.1:'+server.address().port;
 console.log('QA dashboard preview:',url);
 console.log('Isolated preview data:',dir);
 console.log('Press Ctrl+C to stop.');
 if(open&&process.platform==='linux'&&(process.env.WSL_DISTRO_NAME||/microsoft/i.test(os.release()))){
  const child=spawn('powershell.exe',['-NoProfile','-NonInteractive','-Command',"Start-Process '"+url+"'"],{stdio:'ignore',detached:true});
  child.on('error',()=>console.log('Open the URL above in your browser.'));
  child.unref();
 }
});
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>server.close(()=>process.exit(0)));
