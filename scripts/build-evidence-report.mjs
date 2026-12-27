import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {parseArgs} from 'node:util';
import {decision} from '../lib/pipeline-proof.mjs';
import {publicMarkdownText,publicCount,publicGateId} from '../lib/public-report-text.mjs';
import {assertClientArtifactText} from '../lib/client-artifact-privacy.mjs';
import {requirePrivateOutputDirectory,writePrivateExport} from '../lib/legacy-private-output.mjs';
import {readPrivateArtifact} from '../lib/private-artifact-files.mjs';

const repoRoot=fileURLToPath(new URL('../',import.meta.url));
try{
 const {values}=parseArgs({options:{summary:{type:'string'},out:{type:'string'}}});
 const root=process.env.QA_PRIVATE_LEGACY_OUTPUT_ROOT;
 if(typeof root!=='string'||!path.isAbsolute(root)||!values.out)throw Error('EVIDENCE_PRIVATE_ROOT_REQUIRED');
 requirePrivateOutputDirectory(root,{root});
 const input=values.summary?path.resolve(values.summary):path.join(root,'summary.json'),out=path.resolve(values.out);
 if(path.dirname(input)!==root||path.dirname(out)!==root||!input.endsWith('.json')||
  !out.endsWith('.md')||input===out)throw Error('EVIDENCE_PRIVATE_PATH_REQUIRED');
 const bytes=readPrivateArtifact(input,16000000);
 if(!bytes)throw Error('EVIDENCE_SUMMARY_REQUIRED');
 let summary;
 try{summary=JSON.parse(bytes.toString('utf8'));}catch{throw Error('EVIDENCE_SUMMARY_INVALID');}
 if(!summary||typeof summary!=='object'||Array.isArray(summary))throw Error('EVIDENCE_SUMMARY_INVALID');
 const verdict=decision(summary);
 let commit='unknown';
 try{commit=execFileSync('git',['rev-parse','--short','HEAD'],{cwd:repoRoot,encoding:'utf8'}).trim();}catch{}
 const md=['# QA Workstation — Client Evidence Report','',
  '- **Commit:** `'+commit+'`','- **Generated:** '+new Date().toISOString(),
  '- **Verdict:** **'+verdict+'**',
  '- **Summary:** '+publicCount(summary.passed)+' PASS / '+publicCount(summary.skipped)+' SKIP_ENV / '+publicCount(summary.failed)+' FAIL','',
  '| Gate | Check | Status | Mode | Notes |','|---|---|---|---|---|',
  ...(Array.isArray(summary.gates)?summary.gates.filter(Boolean):[]).map(g=>
   '| '+publicGateId(g.id)+' | '+publicMarkdownText(g.name)+' | '+(['PASS','SKIP_ENV','FAIL'].includes(g.status)?g.status:'FAIL')+
   ' | '+publicMarkdownText(g.mode)+' | '+publicMarkdownText(g.reason)+' |'),''].join('\n');
 assertClientArtifactText(md);
 writePrivateExport(out,Buffer.from(md),{root});
 console.log('Evidence report: '+verdict);
 process.exitCode=verdict==='GO'?0:verdict==='INCOMPLETE'?2:1;
}catch(error){
 console.error(/^[A-Z_]+$/.test(error.message)?error.message:'EVIDENCE_REVIEW_REQUIRED');
 process.exitCode=2;
}
