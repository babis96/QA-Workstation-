import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {performance} from 'node:perf_hooks';
import gateReport from './gate-report.cjs';
import {revision} from './pipeline-proof.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const localChecks=[
 ['TB-OPS','ops','scripts/check-ops.mjs'],
 ['TB-036','contracts','scripts/check-ops-lib-contracts.mjs'],
 ['TB-037','fault-injection','scripts/check-fault-injection.mjs'],
 ['TB-SEC','secrets','scripts/check-secrets.mjs'],
 ['TB-039','trust-snapshot','scripts/build-trust-snapshot.mjs']
];
const separatelyAuthorized=[
 ['TB-040','api-contracts'],['TB-041','playwright-smoke'],['TB-042','a11y-audit'],
 ['TB-043','perf-budget'],['TB-044','visual-diff'],['TB-045','ai-eval-gate']
];
function childEnvironment(){
 const keys=['PATH','HOME','USERPROFILE','SystemRoot','SYSTEMROOT','TEMP','TMP','TMPDIR','LANG','LC_ALL'];
 return Object.fromEntries(keys.filter(k=>typeof process.env[k]==='string').map(k=>[k,process.env[k]]));
}
export function runLocalOps(){
 const source=revision(),env=childEnvironment(),results=[];
 for(const [id,name,file] of localChecks){
  const start=performance.now();
  const child=spawnSync(process.execPath,[file],{cwd:root,env,encoding:'utf8',timeout:120000,
   maxBuffer:2000000,stdio:['ignore','pipe','pipe']});
  const ok=!child.error&&!child.signal&&child.status===0;
  results.push({id,name,status:ok?'PASS':'FAIL',mode:'local-check',durationMs:performance.now()-start,
   reason:ok?'':'LOCAL_CHECK_FAILED',artifacts:[]});
 }
 for(const [id,name] of separatelyAuthorized)
  results.push({id,name,status:'SKIP_ENV',mode:'separate-authorization',durationMs:0,
   reason:'Separate scoped authorization required',artifacts:[]});
 const summary=gateReport.summarizeGates(results);
 if(summary.skipped)summary.overallStatus=summary.failed?'NO-GO':'INCOMPLETE';
 return {schemaVersion:1,scope:'local checks only',timestamp:new Date().toISOString(),
  revision:source&&source===revision()?source:null,...summary};
}
