import path from 'node:path';
import fs from 'node:fs';
import {assertClientArtifactValues,assertClientArtifactText} from '../lib/client-artifact-privacy.mjs';
import {runLocalOps} from '../lib/legacy-ops-runner.mjs';
import {requirePrivateOutputDirectory,writePrivateBundle} from '../lib/legacy-private-output.mjs';

try{
 const args=process.argv.slice(2);
 if(args.length===1&&args[0]==='--summary-only'){
  const summary=runLocalOps();assertClientArtifactValues(summary);
  console.log(JSON.stringify({scope:summary.scope,status:summary.overallStatus,passed:summary.passed,skipped:summary.skipped,failed:summary.failed,failedGates:summary.gates.filter(g=>g.status==='FAIL').map(g=>g.id)}));
  process.exitCode=summary.failed?1:summary.skipped?2:0;
 }else{
 if(args.length!==2||args[0]!=='--out-dir')throw Error('OPS_PRIVATE_OUTPUT_REQUIRED');
 const root=process.env.QA_PRIVATE_LEGACY_OUTPUT_ROOT,out=requirePrivateOutputDirectory(args[1],{root});
 for(const name of ['summary.json','evidence.md']){
  const file=path.join(out,name);
  try{fs.lstatSync(file);throw Error('OPS_OUTPUT_EXISTS');}
  catch(error){if(error.code!=='ENOENT')throw error;}
 }
 const summary=runLocalOps();
 assertClientArtifactValues(summary);
 const markdown=['# Local QA operations','','Status '+summary.overallStatus,'',
  '| Gate | Status |','|---|---|',...summary.gates.map(g=>'| '+g.id+' | '+g.status+' |'),''].join('\n');
 assertClientArtifactText(markdown);
 writePrivateBundle(out,{'summary.json':Buffer.from(JSON.stringify(summary,null,2)+'\n'),
  'evidence.md':Buffer.from(markdown)},{root});
 console.log(JSON.stringify({status:summary.overallStatus,passed:summary.passed,skipped:summary.skipped,failed:summary.failed}));
 process.exitCode=summary.failed?1:summary.skipped?2:0;
 }
}catch(error){
 console.error('Local operations blocked:',/^OPS_[A-Z_]+$|^LEGACY_PRIVATE_[A-Z_]+$/.test(error.message||'')?error.message:'PRIVATE_OUTPUT_REVIEW_REQUIRED');
 process.exitCode=2;
}
