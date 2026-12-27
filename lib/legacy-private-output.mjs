import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import privatePath from './qbe-private-path.cjs';

// Legacy reports may only be written into an explicitly selected private directory.
export function requirePrivateOutputDirectory(directory,{root=process.env.QA_PRIVATE_LEGACY_OUTPUT_ROOT}={}){
 if(typeof root!=='string'||!path.isAbsolute(root)||typeof directory!=='string'||!path.isAbsolute(directory))
  throw Error('LEGACY_PRIVATE_OUTPUT_ROOT_REQUIRED');
 root=privatePath.assertPrivatePath(root);
 directory=privatePath.assertPrivatePath(directory);
 if(root!==directory||fs.realpathSync(root)!==root)throw Error('LEGACY_PRIVATE_OUTPUT_ROOT_MISMATCH');
 const stat=fs.lstatSync(root);
 if(!stat.isDirectory()||(stat.mode&0o077)!==0||
  (typeof process.getuid==='function'&&stat.uid!==process.getuid()))
  throw Error('LEGACY_PRIVATE_OUTPUT_DIRECTORY_REQUIRED');
 return root;
}

// Publish a new file without replacing an existing path, including during a race.
export function writePrivateExport(file,bytes,options){
 if(typeof file!=='string'||!path.isAbsolute(file)||!Buffer.isBuffer(bytes)||bytes.length>16000000)
  throw Error('LEGACY_PRIVATE_OUTPUT_INVALID');
 const target=privatePath.assertPrivatePath(file);
 const root=requirePrivateOutputDirectory(path.dirname(target),options);
 if(!/^[A-Za-z0-9][A-Za-z0-9_.-]{0,127}$/.test(path.basename(target)))
  throw Error('LEGACY_PRIVATE_OUTPUT_INVALID');
 const temp=privatePath.assertPrivatePath(path.join(root,'.pending-'+randomUUID()));
 let created=false;
 try{
  const fd=fs.openSync(temp,'wx',0o600);created=true;
  try{fs.writeFileSync(fd,bytes);fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
  fs.linkSync(temp,target);
 }finally{if(created)fs.rmSync(temp,{force:true});}
 return target;
}

export function writePrivateBundle(directory,entries,options){
 const root=requirePrivateOutputDirectory(directory,options);
 const items=Object.entries(entries||{});
 if(!items.length||items.some(([name,bytes])=>!/^[A-Za-z0-9][A-Za-z0-9_.-]{0,127}$/.test(name)||
  !Buffer.isBuffer(bytes)||bytes.length>16000000))throw Error('LEGACY_PRIVATE_OUTPUT_INVALID');
 // Reject the whole bundle before writing when any destination already exists.
 for(const [name] of items){
  const file=privatePath.assertPrivatePath(path.join(root,name));
  try{fs.lstatSync(file);throw Error('LEGACY_PRIVATE_OUTPUT_EXISTS');}
  catch(e){if(e.code!=='ENOENT')throw e;}
 }
 const created=[];
 try{
  for(const [name,bytes] of items){
   const file=writePrivateExport(path.join(root,name),bytes,options);
   const stat=fs.lstatSync(file);created.push({file,dev:stat.dev,ino:stat.ino});
  }
 }catch(e){
  for(const entry of created){
   try{const stat=fs.lstatSync(entry.file);if(stat.dev===entry.dev&&stat.ino===entry.ino)fs.unlinkSync(entry.file);}
   catch(err){if(err.code!=='ENOENT')throw err;}
  }
  throw e;
 }
}
