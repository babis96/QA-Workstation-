import {spawn} from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {once} from 'node:events';

const root=fileURLToPath(new URL('../',import.meta.url));
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'QA δοκιμή χώρου '));
const ps=process.argv.includes('--powershell');
function start(...args){
 const cmd=ps?'pwsh':process.execPath;
 const [action,...rest]=args;
 const argv=ps?['-NoProfile','-File',path.join(dir,'qa.ps1'),...args]:
  [path.join(dir,'scripts/qa-hub.mjs'),action,rest.includes('-TimeoutSeconds')?'1':'30',...rest.slice(0,rest.includes('-TimeoutSeconds')?-2:undefined)];
 const child=spawn(cmd,argv,{cwd:os.tmpdir(),env:{...process.env,QA_TARGET_URL:'https://example.invalid'}});
 let out='';
 for(const stream of [child.stdout,child.stderr])stream.on('data',d=>out+=d);
 return once(child,'close').then(([code])=>({code,out}));
}
async function check(code,...args){
 const result=await start(...args);
 assert.equal(result.code,code,args.join(' ')+' '+result.out);
 return result.out;
}
let status=200,hits=0;
const server=http.createServer((req,res)=>{hits++; if(status){res.statusCode=status;res.end('ok')}});
try{
 for(const name of ['qa.ps1','lib/gate-runner.mjs','scripts/qa-hub.mjs','scripts/run-client-audit.mjs',
   'scripts/run-ops-pipeline.mjs','dashboard/decision-policy.mjs','dashboard/report-evidence.mjs',
   'dashboard/report-view.mjs','dashboard/report-contract.mjs','dashboard/privacy-guard.mjs','dashboard/report.html']){
   const file=path.join(dir,name);
   fs.mkdirSync(path.dirname(file),{recursive:true});
   fs.copyFileSync(path.join(root,name),file);
   assert.ok(fs.statSync(file).size>0,file);
 }
 server.listen(0,'127.0.0.1');await once(server,'listening');
 const url='http://127.0.0.1:'+server.address().port+'/';
 await check(0,'new','alpha',url);
 await check(2,'new','alpha',url);
 await check(2,'run','alpha');
 assert.equal(hits,0);
 const client=path.join(dir,'engagements/alpha'),file=path.join(client,'client-config.json');
 const plan={...JSON.parse(fs.readFileSync(file)),hasApprovedPlan:true,approvedTargets:[url],
   plannedTotal:1,requiredIds:['ITEM'],apiChecks:[{name:'ITEM',path:'/item',expectedStatus:200}]};
 fs.writeFileSync(file,'\uFEFF'+JSON.stringify(plan));
 status=503;
 await check(1,'run','alpha');
 const latest=()=>JSON.parse(fs.readFileSync(path.join(client,'reports/client-summary.json')));
 const id=latest().runId;
 await check(1,'preview','alpha');
 await check(2,'retest','alpha','bad');
 status=200;
 await check(0,'retest','alpha',id);
 assert.equal(latest().context.retests[0].state,'Passed on retest');
 await check(0,'preview','alpha');
 assert.ok(fs.readFileSync(path.join(client,'reports/preview.html'),'utf8').includes('Passed on retest'));
 status=0;
 const pending=start('run','alpha','-TimeoutSeconds',ps?'6':'1');
 await Promise.race([once(server,'request'),pending.then(r=>assert.fail('Run ended before request '+r.out))]);
 await check(2,'run','alpha');
 assert.equal((await pending).code,124);
 if(ps)await check(130,'verify','-Cancel');
 fs.writeFileSync(path.join(dir,'scripts/run-ops-pipeline.mjs'),"process.exit(process.env.QA_TARGET_URL ? 1 : 3)");
 await check(3,'verify');
 fs.unlinkSync(path.join(dir,'scripts/run-ops-pipeline.mjs'));
 await check(2,'verify');
 console.log('PASS hub',ps?'PowerShell':'Node','draft, approval, archived retest, preview, lock, timeout, isolation, exit codes');
}finally{server.closeAllConnections();server.close();fs.rmSync(dir,{recursive:true,force:true})}
