import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {fileURLToPath} from 'node:url';
import {assertFixtureTarget} from '../lib/qbe-execution-gateway.mjs';
import {planFixtureExecution} from '../lib/qbe-execution-plan.mjs';
import fs from 'node:fs';
const target=assertFixtureTarget(process.argv[2]).href;
const policy=JSON.parse(fs.readFileSync(process.env.QBE_LOCAL_POLICY,'utf8'));
const plan=planFixtureExecution({orderId:policy.scope.orderId});
const scripts={smoke:'run-playwright-smoke.mjs',api:'run-api-contracts.mjs',a11y:'run-a11y-audit.mjs',performance:'run-perf-budget.mjs'};
const results=[];
for(const shard of plan.plan.scheduled){
 if(!Object.hasOwn(scripts,shard.id)){results.push({id:shard.id,status:'NOT_IMPLEMENTED'});continue;}
 // Only the smoke runner's target interface has been verified here.
 if(shard.id!=='smoke'){results.push({id:shard.id,status:'NOT_WIRED'});continue;}
 try{
 const {stdout}=await promisify(execFile)(process.execPath,[fileURLToPath(new URL(scripts[shard.id],import.meta.url))],{env:{...process.env,QA_TARGET_URL:target,QBE_SCREENSHOT_PATH:''},timeout:shard.estimatedMinutes*60000,maxBuffer:1048576});
 const report=JSON.parse(stdout);
 results.push({id:shard.id,status:['PASS','WARN','FAIL'].includes(report.status)?report.status:'UNVERIFIED'});
 }catch{results.push({id:shard.id,status:'FAILED_OR_BLOCKED'});}
}
console.log(JSON.stringify({mode:'fixture',liveAuthorized:false,results,uncovered:plan.plan.uncovered,complete:results.every(r=>r.status==='PASS')&&!plan.plan.partial}));
