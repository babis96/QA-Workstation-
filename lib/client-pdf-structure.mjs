import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const fail=reason=>{throw Error('CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED PDF_'+reason);};

// Poppler versions differ in which actions `pdfinfo -js` reports. Inspect
// PDF names as well, including their #xx encodings. Object streams are
// refused because their compressed objects are not visible to this scan.
// Scanning the original bytes conservatively also rejects matching names
// inside streams and strings.
export function assertPassivePdfNames(bytes){
 const delimiters='\\x00\\x09\\x0a\\x0c\\x0d\\x20()<>\\[\\]{}\\/%';
 const names=new Set();
 for(const match of bytes.toString('latin1').matchAll(new RegExp('/([^'+delimiters+']+)','g'))){
  names.add(match[1].replace(/#([0-9a-f]{2})/gi,(_,hex)=>String.fromCharCode(parseInt(hex,16))));
 }
 if(names.has('JavaScript')||names.has('JS'))fail('JAVASCRIPT');
 if(['EmbeddedFiles','EmbeddedFile','Filespec'].some(name=>names.has(name)))fail('EMBEDDED_FILES');
 if(names.has('ObjStm'))fail('OBJECT_STREAM');
 if(['OpenAction','AA','Launch','SubmitForm','ImportData','GoToR','GoToE','RichMedia','XFA','AcroForm'].some(name=>names.has(name)))
  fail('ACTIVE_ACTION');
}

// Poppler reads the exact bytes that are later released. The private scratch
// directory is removed even when a tool fails or finds unreviewed content.
export function inspectClientPdfStructure(bytes){
 if(!Buffer.isBuffer(bytes)||bytes.length<5||bytes.length>50000000||
  bytes.subarray(0,5).toString()!=='%PDF-')throw Error('CLIENT_ARTIFACT_PDF_INVALID');
 assertPassivePdfNames(bytes);
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-pdf-privacy-'));
 const run=(tool,args)=>execFileSync(tool,args,{encoding:'utf8',timeout:20000,maxBuffer:1000000,
  stdio:['ignore','pipe','pipe'],windowsHide:true,env:{...process.env,LC_ALL:'C'}});
 try{
  const file=path.join(root,'source.pdf');
  fs.writeFileSync(file,bytes,{flag:'wx',mode:0o600});
  const info=run('pdfinfo',[file]);
  if(!/^Pages:\s+[1-9]\d*\s*$/m.test(info)||!/^Encrypted:\s+no\s*$/m.test(info))fail('DOCUMENT');
  if(run('pdfdetach',['-list',file]).trim()!=='0 embedded files')fail('EMBEDDED_FILES');
  if(run('pdfinfo',['-js',file]).trim())fail('JAVASCRIPT');
  // Extensible metadata can contain arbitrary XML and encoded private values.
  if(run('pdfinfo',['-meta',file]).trim())fail('XMP_METADATA');
  const metadata=[];
  const fields=new Set(['Title','Subject','Keywords','Creator','Producer','CreationDate','ModDate','Trapped']);
  for(const line of run('pdfinfo',['-custom',file]).split(/\r?\n/)){
   if(!line.trim())continue;
   const match=/^([A-Za-z][A-Za-z0-9]*):\s*(.*)$/.exec(line);
   if(!match||!fields.has(match[1]))fail('METADATA_FIELD');
   metadata.push(match[2]);
  }
  const lines=run('pdfinfo',['-url',file]).trim().split(/\r?\n/);
  if(!/^Page\s+Type\s+URL\s*$/.test(lines.shift()||''))fail('LINKS');
  const links=[];
  for(const line of lines){
   const match=/^\s*\d+\s+\S+\s+(\S+)\s*$/.exec(line);
   if(!match)fail('LINKS');
   let url;try{url=new URL(match[1]);}catch{fail('LINKS');}
   if(!['http:','https:'].includes(url.protocol)||url.username||url.password||url.search||url.hash)fail('LINKS');
   links.push(match[1]);
  }
  return {metadata,links};
 }catch(error){
  if(String(error.message).startsWith('CLIENT_ARTIFACT_'))throw error;
  throw Error('CLIENT_ARTIFACT_PDF_STRUCTURE_UNAVAILABLE');
 }finally{fs.rmSync(root,{recursive:true,force:true});}
}
