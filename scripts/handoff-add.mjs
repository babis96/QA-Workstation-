import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {requirePrivateOutputDirectory,writePrivateExport} from '../lib/legacy-private-output.mjs';
import {assertClientArtifactValues} from '../lib/client-artifact-privacy.mjs';
import {publicMarkdownText} from '../lib/public-report-text.mjs';

// Notes can contain customer context. Never write them to the tracked HANDOFF.md.
try{
 const args=process.argv.slice(2),values={};
 for(let i=0;i<args.length;i+=2){
  const key=args[i],value=args[i+1];
  if(!['--title','--note','--by'].includes(key)||Object.hasOwn(values,key)||typeof value!=='string')
   throw Error('HANDOFF_ARGUMENTS_INVALID');
  values[key]=value;
 }
 const title=values['--title'],note=values['--note'],by=values['--by']||'operator';
 if(!title?.trim()||!note?.trim()||title.length>200||note.length>4000||by.length>100||/[\r\n]/.test(title+by))
  throw Error('HANDOFF_ARGUMENTS_INVALID');
 assertClientArtifactValues({title,note,by});
 const root=process.env.QA_PRIVATE_LEGACY_OUTPUT_ROOT;
 requirePrivateOutputDirectory(root,{root});
 const repo=fileURLToPath(new URL('../',import.meta.url));
 const git=(...args)=>{
  try{return execFileSync('git',args,{cwd:repo,encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim();}
  catch{return '';}
 };
 const branch=git('branch','--show-current'),commit=git('rev-parse','--short','HEAD');
 const revision=/^[a-zA-Z0-9._/-]{1,120}$/.test(branch)&&/^[a-f0-9]{7,40}$/.test(commit)
  ? 'Branch `'+branch+'`, commit `'+commit+'`.' : 'Revision unavailable.';
 const flatNote=note.replace(/[\r\n]+/g,' ');
 const formattedNote=Array.from({length:Math.ceil(flatNote.length/2000)},(_,i)=>
  publicMarkdownText(flatNote.slice(i*2000,(i+1)*2000),'')).join('');
 const body=['# '+publicMarkdownText(title),'',
  '- Recorded '+new Date().toISOString(),'- By '+publicMarkdownText(by),'- '+revision,'',
  formattedNote,''].join('\n');
 const name='handoff-note-'+randomUUID()+'.md';
 writePrivateExport(path.join(root,name),Buffer.from(body),{root});
 console.log(name);
}catch(error){
 console.error(/^[A-Z_]+$/.test(error.message||'')?error.message:'HANDOFF_REVIEW_REQUIRED');
 process.exitCode=2;
}
