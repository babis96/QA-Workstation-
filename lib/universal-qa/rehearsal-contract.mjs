import { createHash } from 'node:crypto';
import { readdirSync,readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const rehearsalSchema='uqa-local-rehearsal/1';
export const scenarios=Object.freeze({
  api:'PASS', 'api-negative':'FAIL', web:'PASS', quality:'PASS', forms:'PASS',
  crud:'PASS', ticket:'PASS', booking:'PASS', cms:'PASS', lms:'PASS',
  'lms-failed':'PASS', subscription:'PASS', graphql:'PASS', 'graphql-error':'PASS',
  events:'PASS', ai:'PASS', 'ai-missing':'INCONCLUSIVE'
});
export const scenarioChecks=Object.freeze({
  api:1,'api-negative':1,web:3,quality:2,forms:1,crud:6,ticket:1,booking:1,
  cms:1,lms:1,'lms-failed':1,subscription:1,graphql:1,'graphql-error':1,
  events:1,ai:1,'ai-missing':1
});
export const browserScenarios=Object.freeze(['web','quality','forms']);
export const requiredChecks=Object.freeze([
  'roleSeparation','tenantIsolation','redaction','privateDelivery','exports',
  'revocation','retest','audit','cleanup'
]);
export function scenarioIds(mode){
  if(!['core','full'].includes(mode))throw Error('UQA_REHEARSAL_MODE');
  return Object.keys(scenarios).filter(x=>mode==='full'||!browserScenarios.includes(x));
}
export function sha256(bytes){return createHash('sha256').update(bytes).digest('hex');}
// Bind receipts to the shipped runtime, including its legacy scheduler dependencies.
export function runtimePaths(){
  const root=fileURLToPath(new URL('../../',import.meta.url));
  const names=readdirSync(join(root,'lib/universal-qa'))
    .filter(n=>/[.](mjs|cjs|js|css|html|json)$/.test(n)).map(n=>'lib/universal-qa/'+n);
  const dependencies=JSON.parse(readFileSync(join(root,'lib/universal-qa/runtime-dependencies.json'),'utf8'));
  if(!Array.isArray(dependencies)||dependencies.some(p=>typeof p!=='string'||
    !/^lib[/][a-z0-9-]+[.](mjs|cjs)$/.test(p)))throw Error('UQA_RUNTIME_MANIFEST');
  names.push(...dependencies,...['uqa-workspace.mjs','uqa-rehearse.mjs','uqa-readiness.mjs',
    'uqa-data-check.mjs','uqa-engine-check.mjs','uqa-file-check.py','uqa-html-source.py','uqa-native-check.mjs','uqa-studio-record.mjs'].map(n=>'scripts/'+n),
    'docs/universal-qa/market/italy-public-research-20270101.json');
  if(new Set(names).size!==names.length)throw Error('UQA_RUNTIME_MANIFEST');
  return names.sort();
}
export function runtimeFingerprint(){
  const root=fileURLToPath(new URL('../../',import.meta.url));
  const files=runtimePaths().map(path=>({path,sha256:sha256(readFileSync(join(root,path)))}));
  return sha256(JSON.stringify(files));
}
