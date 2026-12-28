import path from 'node:path';
import windowsLock from './windows-comparison-lock.cjs';
import {acquirePrivateArtifactLock,privateArtifactDirectory,readPrivateArtifact,writePrivateArtifact} from './private-artifact-files.mjs';
import {assertClientArtifactValues} from './client-artifact-privacy.mjs';

// Serialize the read, comparison and replacement so concurrent runs cannot
// silently discard each other's finding history.
export function withPrivateComparisonState(name,{write=false}={},work){
 if(typeof name!=='string'||!name)throw Error('COMPARISON_STATE_REQUIRED');
 const file=path.resolve(name),base=path.basename(file);
 if(!/^[A-Za-z0-9][A-Za-z0-9_.-]{0,100}$/.test(base))throw Error('COMPARISON_STATE_INVALID');
 privateArtifactDirectory(path.dirname(file));
 const lockFile=path.join(path.dirname(file),'.'+base+'.lock.sqlite');
 const lock=write?(process.platform==='win32'?windowsLock.acquireWindowsComparisonLock(lockFile):acquirePrivateArtifactLock(lockFile)):null;
 try{
  const bytes=readPrivateArtifact(file,16000000);
  const saved=bytes?JSON.parse(bytes.toString('utf8').replace(/^\uFEFF/,'')):{findings:{}};
  if(!saved||!saved.findings||typeof saved.findings!=='object'||Array.isArray(saved.findings))
   throw Error('COMPARISON_STATE_INVALID');
  assertClientArtifactValues(saved);
  const result=work(saved);
  if(!result||!result.state||!result.state.findings)throw Error('COMPARISON_STATE_INVALID');
  if(write){
   assertClientArtifactValues(result.state);
   writePrivateArtifact(file,Buffer.from(JSON.stringify(result.state,null,2)+'\n'));
  }
  return result.value;
 }finally{lock?.release();}
}
