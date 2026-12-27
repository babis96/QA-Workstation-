import fs from 'node:fs';
import path from 'node:path';
import {createHash,randomUUID} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';
import privatePath from './qbe-private-path.cjs';
import {loadExploratory,exploratoryScopeKey} from './competitive-exploratory-store.mjs';
import {uuid,readPrivateBytes,readPrivateJson,writePrivateBytes,writePrivateJson} from './private-record-store.mjs';
import {inspectEvidencePng} from './evidence-png.mjs';
const hash=b=>createHash('sha256').update(b).digest('hex');
const binding=scope=>({tenantId:scope.tenantId,orderId:scope.orderId,runId:scope.runId});
function directory(root,scope,recordId){
 if(typeof root!=='string'||!path.isAbsolute(root)||!uuid(recordId)||
  !loadExploratory(root,scope).some(r=>r.id===recordId))throw Error('EVIDENCE_RECORD_NOT_FOUND');
 return privatePath.assertPrivatePath(path.join(root,exploratoryScopeKey(scope),'evidence',recordId));
}
function metadata(scope,recordId,id,bytes,dimensions){
 return {version:2,id,recordId,scope:binding(scope),sha256:hash(bytes),bytes:bytes.length,
  width:dimensions.width,height:dimensions.height,mime:'image/png',source:'operator-uploaded',
  independentlyVerified:false,exportStatus:'private-review-required'};
}
export function saveScreenshot(root,scope,recordId,bytes){
 const dimensions=inspectEvidencePng(bytes),dir=directory(root,scope,recordId);
 fs.mkdirSync(dir,{recursive:true,mode:0o700});privatePath.assertPrivatePath(dir);
 const id=randomUUID(),file=path.join(dir,id+'.png'),meta=metadata(scope,recordId,id,bytes,dimensions);
 writePrivateBytes(file,bytes,5*1024*1024);
 try{writePrivateJson(path.join(dir,id+'.json'),meta,65536);}
 catch(error){fs.rmSync(file,{force:true});throw error;}
 return meta;
}
export function readScreenshot(root,scope,recordId,id){
 if(!uuid(id))throw Error('INVALID_EVIDENCE_ID');
 const dir=directory(root,scope,recordId);
 const meta=readPrivateJson(path.join(dir,id+'.json'),65536);
 if(meta.version!==2||meta.id!==id||meta.recordId!==recordId||!isDeepStrictEqual(meta.scope,binding(scope)))
  throw Error('EVIDENCE_SCOPE_REVIEW_REQUIRED');
 const bytes=readPrivateBytes(path.join(dir,id+'.png'),5*1024*1024);
 if(meta.sha256!==hash(bytes)||meta.bytes!==bytes.length)throw Error('EVIDENCE_INTEGRITY_FAILED');
 const dimensions=inspectEvidencePng(bytes);
 if(!isDeepStrictEqual(meta,metadata(scope,recordId,id,bytes,dimensions)))throw Error('EVIDENCE_INTEGRITY_FAILED');
 return {meta,bytes};
}
export function listVerifiedScreenshots(root,scope,recordId){
 const dir=directory(root,scope,recordId);
 if(!fs.existsSync(dir))return [];
 return fs.readdirSync(dir).filter(n=>n.endsWith('.json')&&uuid(n.slice(0,-5))).sort()
  .map(n=>readScreenshot(root,scope,recordId,n.slice(0,-5)).meta);
}
