import fs from 'node:fs';
import path from 'node:path';
import {randomUUID,createHash} from 'node:crypto';
import privatePath from './qbe-private-path.cjs';
import {recordExploratory} from './competitive-exploratory.mjs';
import {assertClientArtifactValues} from './client-artifact-privacy.mjs';
import {uuid,readPrivateJson,writePrivateJson} from './private-record-store.mjs';

export function exploratoryScopeKey(scope){
 const fields=['tenantId','orderId','runId'].map(k=>scope?.[k]);
 if(fields.some(v=>typeof v!=='string'||!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,127}$/.test(v)))
  throw Error('INVALID_EXPLORATORY_SCOPE');
 return createHash('sha256').update(JSON.stringify(fields)).digest('hex');
}
function directory(root,scope){
 if(typeof root!=='string'||!path.isAbsolute(root))throw Error('INVALID_EXPLORATORY_SCOPE');
 return privatePath.assertPrivatePath(path.join(root,exploratoryScopeKey(scope)));
}
export function saveExploratory(root,scope,input){
 const dir=directory(root,scope),record=recordExploratory(input);
 assertClientArtifactValues(record);
 fs.mkdirSync(dir,{recursive:true,mode:0o700});
 const id=randomUUID(),file=path.join(dir,id+'.json');
 writePrivateJson(file,{id,scopeKey:exploratoryScopeKey(scope),record},50000);
 return id;
}
export function loadExploratory(root,scope){
 const key=exploratoryScopeKey(scope),dir=directory(root,scope);
 if(!fs.existsSync(dir))return [];
 return fs.readdirSync(dir).filter(n=>n.endsWith('.json')&&uuid(n.slice(0,-5))).sort().map(n=>{
  const row=readPrivateJson(path.join(dir,n),50000);
  if(row.scopeKey!==key||row.id+'.json'!==n)throw Error('EXPLORATORY_SCOPE_MISMATCH');
  const record=recordExploratory(row.record);
  assertClientArtifactValues(record);
  return {id:row.id,...record};
 });
}
