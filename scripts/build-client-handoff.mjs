import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {parseArgs} from 'node:util';
import {requirePrivateOutputDirectory,writePrivateBundle} from '../lib/legacy-private-output.mjs';
import {readPrivateArtifact} from '../lib/private-artifact-files.mjs';
import {handoff} from '../lib/pipeline-proof.mjs';
import {publicCount,publicDecision} from '../lib/public-report-text.mjs';
import {assertClientArtifactValues,assertClientArtifactText} from '../lib/client-artifact-privacy.mjs';

const repoRoot=fileURLToPath(new URL('../',import.meta.url));
try{
 const {values}=parseArgs({options:{'out-dir':{type:'string'}}});
 const root=process.env.QA_PRIVATE_LEGACY_OUTPUT_ROOT;
 if(typeof root!=='string'||!path.isAbsolute(root))throw Error('HANDOFF_PRIVATE_ROOT_REQUIRED');
 const out=values['out-dir']?path.resolve(values['out-dir']):root;
 requirePrivateOutputDirectory(out,{root});
 const read=name=>{
  const bytes=readPrivateArtifact(path.join(root,name),16000000);
  if(!bytes)throw Error('HANDOFF_INPUT_REQUIRED');
  try{const value=JSON.parse(bytes.toString('utf8'));if(!value||typeof value!=='object'||Array.isArray(value))throw 0;return value;}
  catch{throw Error('HANDOFF_INPUT_INVALID');}
 };
 const summary=read('summary.json'),readiness=read('readiness.json');
 let sha='unknown',secretsStatus='PASS';
 try{sha=execFileSync('git',['rev-parse','--short','HEAD'],{cwd:repoRoot,encoding:'utf8'}).trim();}catch{}
 try{execFileSync(process.execPath,[path.join(repoRoot,'scripts/check-secrets.mjs')],{
  cwd:repoRoot,stdio:'pipe',timeout:120000});}catch{secretsStatus='FAIL';}
 const verdict=handoff(summary,readiness,secretsStatus==='PASS');
 const payload={generatedAt:new Date().toISOString(),commit:sha,verdict,secretsStatus,
  pipelineStatus:publicDecision(summary.overallStatus),readiness:publicDecision(readiness.readiness),
  counts:{total:publicCount(summary.total),passed:publicCount(summary.passed),
   skipped:publicCount(summary.skipped),failed:publicCount(summary.failed)}};
 const md=['# QA Workstation — Client Handoff Summary','',
  '- **Commit:** `'+sha+'`','- **Generated:** '+payload.generatedAt,
  '- **Release Verdict:** **'+verdict+'**','- **Secrets Guard:** '+secretsStatus,
  '- **Readiness Gate:** '+payload.readiness,
  '- **Pipeline Counts:** '+payload.counts.passed+' PASS / '+payload.counts.skipped+' SKIP_ENV / '+payload.counts.failed+' FAIL','',
  '## Scope & Caveats','',
  '- Skipped gates require separate authorization.',
  '- Live access requires an independently approved scope and a supported adapter.',''].join('\n');
 assertClientArtifactValues(payload);assertClientArtifactText(md);
 writePrivateBundle(out,{'handoff.json':Buffer.from(JSON.stringify(payload,null,2)+'\n'),'HANDOFF.md':Buffer.from(md)},{root});
 console.log(JSON.stringify({verdict,secretsStatus}));
 process.exitCode=verdict==='GO'?0:verdict==='INCOMPLETE'?2:1;
}catch(error){
 console.error(/^[A-Z_]+$/.test(error.message)?error.message:'HANDOFF_REVIEW_REQUIRED');
 process.exitCode=2;
}
