import path from 'node:path';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {parseArgs} from 'node:util';
import {decision,digest} from '../lib/pipeline-proof.mjs';
import {requirePrivateOutputDirectory,writePrivateExport} from '../lib/legacy-private-output.mjs';
import {readPrivateArtifact} from '../lib/private-artifact-files.mjs';

const repoRoot=fileURLToPath(new URL('../',import.meta.url));
const requiredPaths=[
 'lib/gate-report.cjs','lib/api-contract.cjs','lib/security-headers.cjs',
 'scripts/run-ops-pipeline.mjs','scripts/build-evidence-report.mjs',
 'scripts/run-staging-check.mjs','config/qa.targets.staging.example.json',
 'docs/CLIENT_ONBOARDING.md','.github/workflows/qa-gates.yml'
];

try{
 const {values}=parseArgs({options:{summary:{type:'string'},out:{type:'string'}}});
 const root=process.env.QA_PRIVATE_LEGACY_OUTPUT_ROOT;
 if(typeof root!=='string'||!path.isAbsolute(root))throw Error('READINESS_PRIVATE_ROOT_REQUIRED');
 requirePrivateOutputDirectory(root,{root});
 const summaryFile=values.summary?path.resolve(values.summary):path.join(root,'summary.json');
 const out=values.out?path.resolve(values.out):null;
 if(path.dirname(summaryFile)!==root||!summaryFile.endsWith('.json')||
  (out&&(path.dirname(out)!==root||!out.endsWith('.json')||out===summaryFile)))
  throw Error('READINESS_PRIVATE_PATH_REQUIRED');
 // Validate the requested output before running any checks.
 if(out){
  try{fs.lstatSync(out);throw Error('READINESS_OUTPUT_EXISTS');}
  catch(error){if(error.code!=='ENOENT')throw error;}
 }
 const bytes=readPrivateArtifact(summaryFile,16000000);
 if(!bytes)throw Error('READINESS_SUMMARY_REQUIRED');
 let summary;try{summary=JSON.parse(bytes.toString('utf8'));}catch{throw Error('READINESS_SUMMARY_INVALID');}
 if(!summary||typeof summary!=='object'||Array.isArray(summary))throw Error('READINESS_SUMMARY_INVALID');
 const missingFiles=requiredPaths.filter(p=>!fs.existsSync(path.join(repoRoot,p)));
 let secretsOk=true;
 try{execFileSync(process.execPath,[path.join(repoRoot,'scripts/check-secrets.mjs')],{
  cwd:repoRoot,stdio:'pipe',timeout:120000});}
 catch{secretsOk=false;}
 const pipelineStatus=decision(summary);
 const readiness=missingFiles.length||!secretsOk?'NO-GO':pipelineStatus;
 const report={summaryHash:digest(summary),gate:'TB-055-release-readiness',readiness,secretsOk,
  missingFiles,pipelineStatus,counts:{
   total:Number.isSafeInteger(summary.total)?summary.total:0,
   passed:Number.isSafeInteger(summary.passed)?summary.passed:0,
   skipped:Number.isSafeInteger(summary.skipped)?summary.skipped:0,
   failed:Number.isSafeInteger(summary.failed)?summary.failed:0
  }};
 if(out)writePrivateExport(out,Buffer.from(JSON.stringify(report,null,2)+'\n'),{root});
 console.log(JSON.stringify(report));
 process.exitCode=readiness==='GO'?0:readiness==='INCOMPLETE'?2:1;
}catch(error){
 console.error(/^[A-Z_]+$/.test(error.message)?error.message:'READINESS_REVIEW_REQUIRED');
 process.exitCode=2;
}
