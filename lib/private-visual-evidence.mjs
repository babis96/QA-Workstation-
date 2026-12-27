import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';
import privatePath from './qbe-private-path.cjs';
import {uuid} from './private-record-store.mjs';
import {privateArtifactDirectory,readPrivateArtifact} from './private-artifact-files.mjs';
import {inspectEvidencePng} from './evidence-png.mjs';
import {evaluateVisualBaseline} from '../dashboard/visual-baseline.mjs';
import {VISUAL_MASK_POLICY} from './fixture-screenshot.mjs';

export const visualHash=bytes=>createHash('sha256').update(bytes).digest('hex');
const digest=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
function metadata(bytes){
 if(!bytes)return null;
 try{return JSON.parse(bytes.toString('utf8'));}catch{throw Error('VISUAL_METADATA_INVALID');}
}
function validCapture(meta,bytes,cfg){
 if(!meta||!bytes||meta.version!==2||meta.slug!==cfg.slug||meta.baseUrl!==cfg.baseUrl||
  meta.width!==1440||meta.height!==900||meta.browser!=='chromium'||
  meta.maskPolicy!==VISUAL_MASK_POLICY||!digest(meta.hash)||meta.hash!==visualHash(bytes))return false;
 try{const size=inspectEvidencePng(bytes);return size.width===1440&&size.height===900;}catch{return false;}
}
export function readVisualReference(dir,cfg){
 privateArtifactDirectory(dir);
 const meta=metadata(readPrivateArtifact(path.join(dir,'reference.json'),1000000));
 const bytes=readPrivateArtifact(path.join(dir,'desktop-home.png'),5*1024*1024);
 if(!meta&&!bytes)return null;
 if(!validCapture(meta,bytes,cfg))throw Error('VISUAL_REFERENCE_REVIEW_REQUIRED');
 return {meta,bytes};
}
// Only a complete, scope-bound capture can be attached to a client audit.
export function readCompletedVisual(dir,cfg){
 privatePath.assertPrivatePath(dir);
 try{fs.lstatSync(dir);}catch(error){if(error.code==='ENOENT')return null;throw error;}
 privateArtifactDirectory(dir);
 const stateFile=path.join(dir,'capture-state.json');
 const stateBytes=readPrivateArtifact(stateFile,1000000),state=metadata(stateBytes);
 if(!state||state.status!=='COMPLETE')return null;
 if(state.version!==1||!uuid(state.runId)||state.slug!==cfg.slug||state.baseUrl!==cfg.baseUrl)
  throw Error('VISUAL_STATE_SCOPE_MISMATCH');
 const reference=readVisualReference(dir,cfg);
 if(!reference||state.referenceHash!==reference.meta.hash)throw Error('VISUAL_STATE_INTEGRITY_FAILED');
 let comparison=null;
 if(state.candidateHash!==null){
  if(!digest(state.candidateHash)||!digest(state.comparisonHash))throw Error('VISUAL_STATE_INTEGRITY_FAILED');
  const bytes=readPrivateArtifact(path.join(dir,'comparison.json'),1000000);
  const candidate=readPrivateArtifact(path.join(dir,'candidate.png'),5*1024*1024);
  const pair=metadata(bytes);
  if(!bytes||visualHash(bytes)!==state.comparisonHash||!validCapture(pair?.candidate,candidate,cfg)||
   pair.candidate.hash!==state.candidateHash||!isDeepStrictEqual(pair.baseline,reference.meta))
   throw Error('VISUAL_STATE_INTEGRITY_FAILED');
  const expected=evaluateVisualBaseline({baseline:reference.meta,candidate:pair.candidate,diffPct:pair.comparison?.diffPct});
  if(!expected.canCompare||!isDeepStrictEqual(expected,pair.comparison))throw Error('VISUAL_STATE_INTEGRITY_FAILED');
  comparison=pair;
 }else if(state.comparisonHash!==null)throw Error('VISUAL_STATE_INTEGRITY_FAILED');
 const current=readPrivateArtifact(stateFile,1000000);
 if(!current||visualHash(current)!==visualHash(stateBytes))return null;
 return {referenceHash:reference.meta.hash,comparison};
}
