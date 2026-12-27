import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

// Exercise the real CLI against a disposable, clean Git source.
export function legacyPipelineSnapshot(){
 const source=fileURLToPath(new URL('../../',import.meta.url));
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-pipeline-source-'));
 const git=(cwd,args)=>execFileSync('git',args,{cwd,encoding:'utf8',stdio:['ignore','pipe','pipe']});
 try{
  const files=new Set(git(source,['ls-files','-co','--exclude-standard','-z']).split('\0').filter(Boolean));
  for(const name of files){
   const from=path.join(source,name),to=path.join(root,name);
   if(!fs.existsSync(from))continue;
   if(!fs.lstatSync(from).isFile())throw Error('SNAPSHOT_SOURCE_NOT_REGULAR');
   fs.mkdirSync(path.dirname(to),{recursive:true});fs.copyFileSync(from,to);
  }
  git(root,['init','-q']);
  git(root,['add','-f','-A']);
  git(root,['-c','user.name=QA fixture','-c','user.email=qa-fixture@example.invalid',
   '-c','core.hooksPath=/dev/null','commit','--no-gpg-sign','-q','-m','Synthetic source']);
  const modules=path.join(source,'node_modules');
  if(fs.existsSync(modules))fs.symlinkSync(fs.realpathSync(modules),path.join(root,'node_modules'),'dir');
  return {root,dispose:()=>fs.rmSync(root,{recursive:true,force:true})};
 }catch(error){fs.rmSync(root,{recursive:true,force:true});throw error;}
}
