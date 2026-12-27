import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {assertClientArtifactValues,assertClientPdfPrivacy} from './client-artifact-privacy.mjs';
import evidenceReceipt from './evidence-receipt.cjs';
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

// Inspect serialized bytes before any file is created. Binary outputs require
// a separately verified receipt and are never accepted as ordinary text.
function parseJsonArtifact(text){
 let value;
 try{value=JSON.parse(text);}catch{throw Error('LEGACY_PRIVATE_OUTPUT_JSON_INVALID');}
 // JSON.parse otherwise silently accepts duplicate keys.
 const stack=[];
 for(let i=0;i<text.length;i++){
  const ch=text[i];
  if(ch==='"'){
   const start=i++;
   while(i<text.length){if(text[i]==='\\')i+=2;else if(text[i]==='"')break;else i++;}
   const top=stack.at(-1);
   if(top?.object&&top.expectKey){
    const key=JSON.parse(text.slice(start,i+1));
    if(top.keys.has(key))throw Error('LEGACY_PRIVATE_OUTPUT_JSON_DUPLICATE_KEY');
    top.keys.add(key);top.expectKey=false;
   }
  }else if(ch==='{')stack.push({object:true,expectKey:true,keys:new Set()});
  else if(ch==='[')stack.push({object:false});
  else if(ch==='}'||ch===']')stack.pop();
  else if(ch===','&&stack.at(-1)?.object)stack.at(-1).expectKey=true;
 }
 return value;
}
function inspectTextArtifact(name,bytes){
 const ext=path.extname(name);
 if(!['.json','.md','.txt'].includes(ext))throw Error('LEGACY_PRIVATE_OUTPUT_FORMAT_UNREVIEWED');
 let text;
 try{text=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(bytes);}
 catch{throw Error('LEGACY_PRIVATE_OUTPUT_ENCODING_INVALID');}
 if(!text||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(text)||
  /data:[^\s,;]+(?:;[^,\s]*)?;base64,/i.test(text))
  throw Error('LEGACY_PRIVATE_OUTPUT_ENCODING_INVALID');
 if(ext==='.json')assertClientArtifactValues(parseJsonArtifact(text));
 else assertClientArtifactValues(text);
}
function inspectBundle(items,options){
 const images=items.filter(([name])=>name.endsWith('.png'));
 if(images.length){
  if(images.length!==1||items.length!==2)throw Error('LEGACY_PRIVATE_OUTPUT_EVIDENCE_REQUIRED');
  const [name,bytes]=images[0],sidecar=items.find(([n])=>n===name+'.receipt.json');
  if(!sidecar||!options?.evidence)throw Error('LEGACY_PRIVATE_OUTPUT_EVIDENCE_REQUIRED');
   inspectTextArtifact(sidecar[0],sidecar[1]);
  // The verifier checks scope, signer, age and the exact PNG bytes.
  evidenceReceipt.verifyEvidenceReceipt(bytes,JSON.parse(new TextDecoder().decode(sidecar[1])),options.evidence);
 }else{
  for(const [name,bytes] of items){
   if(name.endsWith('.png.receipt.json'))throw Error('LEGACY_PRIVATE_OUTPUT_EVIDENCE_REQUIRED');
   inspectTextArtifact(name,bytes);
  }
 }
}
// Publish a new file without replacing an existing path, including during a race.
function persistPrivateExport(file,bytes,options){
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

export function writePrivateExport(file,bytes,options){
 if(typeof file!=='string'||!path.isAbsolute(file)||!Buffer.isBuffer(bytes)||bytes.length>16000000)
  throw Error('LEGACY_PRIVATE_OUTPUT_INVALID');
 inspectTextArtifact(path.basename(file),bytes);
 return persistPrivateExport(file,bytes,options);
}

export function writePrivateBundle(directory,entries,options){
 const root=requirePrivateOutputDirectory(directory,options);
 const items=Object.entries(entries||{});
 if(!items.length||items.some(([name,bytes])=>!/^[A-Za-z0-9][A-Za-z0-9_.-]{0,127}$/.test(name)||
  !Buffer.isBuffer(bytes)||bytes.length>16000000))throw Error('LEGACY_PRIVATE_OUTPUT_INVALID');
 inspectBundle(items,options);
 // Reject the whole bundle before writing when any destination already exists.
 for(const [name] of items){
  const file=privatePath.assertPrivatePath(path.join(root,name));
  try{fs.lstatSync(file);throw Error('LEGACY_PRIVATE_OUTPUT_EXISTS');}
  catch(e){if(e.code!=='ENOENT')throw e;}
 }
 const created=[];
 try{
  for(const [name,bytes] of items){
   const file=persistPrivateExport(path.join(root,name),bytes,options);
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

// Validate the entire rendered batch before publishing any PDF. The private
// directory and exclusive links prevent replacement of an existing report.
export function writePrivateReportPdfBundle(directory,entries){
 const root=requirePrivateOutputDirectory(directory,{root:directory});
 const items=Object.entries(entries||{});
 if(!items.length||items.some(([name,bytes])=>!(/^(?:report|premium-(?:el|en))\.pdf$/).test(name)||
  !Buffer.isBuffer(bytes)||bytes.length>16000000||!bytes.subarray(-1024).includes(Buffer.from('%%EOF'))))
  throw Error('PRIVATE_REPORT_PDF_INVALID');
 for(const [name,bytes] of items){
  const file=privatePath.assertPrivatePath(path.join(root,name));
  try{fs.lstatSync(file);throw Error('PRIVATE_REPORT_PDF_EXISTS');}
  catch(error){if(error.code!=='ENOENT')throw error;}
  assertClientPdfPrivacy(bytes);
 }
 const created=[];
 try{
  for(const [name,bytes] of items){
   const file=persistPrivateExport(path.join(root,name),bytes,{root});
   const stat=fs.lstatSync(file);created.push({file,dev:stat.dev,ino:stat.ino});
  }
  const fd=fs.openSync(root,fs.constants.O_RDONLY);
  try{fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
 }catch(error){
  for(const {file,dev,ino} of created){
   try{const stat=fs.lstatSync(file);if(stat.dev===dev&&stat.ino===ino)fs.unlinkSync(file);}
   catch(e){if(e.code!=='ENOENT')throw e;}
  }
  throw error;
 }
}
