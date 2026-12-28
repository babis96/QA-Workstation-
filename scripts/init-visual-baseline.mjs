import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';
import {validSlug} from '../dashboard/report-contract.mjs';
import {evaluateVisualBaseline} from '../dashboard/visual-baseline.mjs';
import {captureFixtureVisual,visualFixtureTarget,VISUAL_MASK_POLICY} from '../lib/fixture-visual-capture.mjs';
import privatePath from '../lib/qbe-private-path.cjs';
import {readPrivateBytes} from '../lib/private-record-store.mjs';
import {privateArtifactDirectory,writePrivateArtifact,acquirePrivateArtifactLock} from '../lib/private-artifact-files.mjs';
import {readVisualReference,visualHash} from '../lib/private-visual-evidence.mjs';
import {inspectEvidencePng} from '../lib/evidence-png.mjs';

const json=value=>Buffer.from(JSON.stringify(value));
export async function runFixtureVisual(configFile,{executablePath}={}){
 const absolute=privatePath.assertPrivatePath(path.resolve(configFile||''));
 const parent=privateArtifactDirectory(path.dirname(absolute));
 const cfg=JSON.parse(readPrivateBytes(absolute,1000000).toString('utf8'));
 if(!validSlug(cfg?.slug)||typeof cfg.baseUrl!=='string')throw Error('VISUAL_CONFIG_INVALID');
 visualFixtureTarget(cfg.baseUrl);
 const dir=privateArtifactDirectory(path.join(parent,'visual-baseline'),{create:true});
 const lock=acquirePrivateArtifactLock(path.join(dir,'.visual-lock.sqlite'));
 const stateFile=path.join(dir,'capture-state.json'),runId=randomUUID();
 const base={version:1,runId,slug:cfg.slug,baseUrl:cfg.baseUrl};
 let started=false,complete=false;
 try{
  writePrivateArtifact(stateFile,json({...base,status:'RUNNING'}));started=true;
  const previous=readVisualReference(dir,cfg);
  const {bytes,diffPct}=await withReservedRunner(cfg.baseUrl,runner=>{
   if(runner.scope.tenantId!==cfg.slug)throw Error('QBE_RESERVATION_SCOPE_MISMATCH');
   return captureFixtureVisual(cfg.baseUrl,{reference:previous?.bytes,executablePath,guard:runner.guard});
  },{requireTargetBinding:true});
  const size=inspectEvidencePng(bytes);
  if(size.width!==1440||size.height!==900)throw Error('VISUAL_CAPTURE_INVALID');
  const info={version:2,width:1440,height:900,browser:'chromium',slug:cfg.slug,baseUrl:cfg.baseUrl,
   maskPolicy:VISUAL_MASK_POLICY,capturedAt:new Date().toISOString(),hash:visualHash(bytes)};
  let result,referenceHash,candidateHash=null,comparisonHash=null;
  if(!previous){
   writePrivateArtifact(path.join(dir,'desktop-home.png'),bytes);
   writePrivateArtifact(path.join(dir,'reference.json'),json(info));
   referenceHash=info.hash;
   result={status:'REFERENCE_ONLY',canCompare:false};
  }else{
   const comparison=evaluateVisualBaseline({baseline:previous.meta,candidate:info,diffPct});
   if(!comparison.canCompare)throw Error('VISUAL_COMPARISON_INVALID');
   const pair=json({baseline:previous.meta,candidate:info,comparison});
   writePrivateArtifact(path.join(dir,'candidate.png'),bytes);
   writePrivateArtifact(path.join(dir,'comparison.json'),pair);
   referenceHash=previous.meta.hash;candidateHash=info.hash;comparisonHash=visualHash(pair);
   result=comparison;
  }
  writePrivateArtifact(stateFile,json({...base,status:'COMPLETE',referenceHash,candidateHash,comparisonHash}));
  complete=true;return result;
 }finally{
  try{if(started&&!complete)writePrivateArtifact(stateFile,json({...base,status:'INCOMPLETE'}));}
  finally{lock.release();}
 }
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  if(!process.argv[2])throw Error('VISUAL_CONFIG_REQUIRED');
  const result=await runFixtureVisual(process.argv[2],{executablePath:process.env.QA_EH_CHROMIUM});
  console.log(JSON.stringify(result));
  process.exitCode=result.status==='PASS'?0:result.status==='REFERENCE_ONLY'?2:1;
 }catch(error){console.error('Visual capture blocked:',/^[A-Z_]{1,80}$/.test(error.message||'')?error.message:'VISUAL_REVIEW_REQUIRED');process.exitCode=2;}
}
