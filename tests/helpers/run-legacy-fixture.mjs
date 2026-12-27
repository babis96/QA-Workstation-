import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../../',import.meta.url));
// Forward coverage only to a private suite directory created by the output auditor.
export function legacyCoverageDirectory(value){
 if(typeof value!=='string'||!path.isAbsolute(value)||value!==path.resolve(value))return null;
 try{
  const parent=path.dirname(value),tmp=fs.realpathSync(os.tmpdir());
  if(path.dirname(parent)!==tmp||!/^qa-output-coverage-[A-Za-z0-9]{6}$/.test(path.basename(parent))||
   !/^suite-[A-Za-z0-9]{6}$/.test(path.basename(value)))return null;
  for(const dir of [parent,value]){
   const st=fs.lstatSync(dir);
   if(!st.isDirectory()||st.isSymbolicLink()||(st.mode&0o077)!==0||
    (typeof process.getuid==='function'&&st.uid!==process.getuid())||fs.realpathSync(dir)!==dir)return null;
  }
  return value;
 }catch{return null;}
}

export async function runLegacyFixture(script,marker){
 const scratch=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-route-test-'));
 const env={PATH:process.env.PATH,HOME:process.env.HOME,TMPDIR:scratch};
 for(const k of ['LANG','LC_ALL','CI','PLAYWRIGHT_BROWSERS_PATH','XDG_CACHE_HOME'])
  if(process.env[k]!==undefined)env[k]=process.env[k];
 const coverage=legacyCoverageDirectory(process.env.NODE_V8_COVERAGE);
 if(coverage)env.NODE_V8_COVERAGE=coverage;
 try{
  const result=await new Promise((resolve,reject)=>{
   const child=spawn(process.execPath,[path.join(root,script)],{cwd:root,env,detached:process.platform!=='win32',stdio:['ignore','pipe','pipe']});
   let out='',err='',expired=false;
   const append=(a,b)=>(a+b.toString()).slice(-262144);
   child.stdout.on('data',v=>out=append(out,v));child.stderr.on('data',v=>err=append(err,v));
   const timer=setTimeout(()=>{
    expired=true;
    try{if(process.platform!=='win32')process.kill(-child.pid,'SIGKILL');else child.kill('SIGKILL');}catch{}
   },540000);
   child.once('error',e=>{clearTimeout(timer);reject(e);});
   child.once('close',(code,signal)=>{clearTimeout(timer);resolve({code,signal,expired,out,err});});
  });
  assert.equal(result.expired,false,'fixture timed out: '+script);
  assert.equal(result.code,0,(script+' '+result.signal+'\n'+result.out+'\n'+result.err).slice(-6000));
  assert.match(result.out+'\n'+result.err,marker,'fixture did not reach its final assertion: '+script);
 }finally{fs.rmSync(scratch,{recursive:true,force:true});}
}
