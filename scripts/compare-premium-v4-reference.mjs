#!/usr/bin/env node
// Read-only comparison of the owner-supplied V4 reference and a candidate PDF.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {parseArgs} from 'node:util';
import {comparePpm,sha256,V4_REFERENCE_SHA256} from '../lib/premium-reference-comparison.mjs';

try {
 const {values}=parseArgs({options:{reference:{type:'string'},candidate:{type:'string'}}});
 const read=filename=>{
  if(typeof filename!=='string'||!path.isAbsolute(filename))throw Error('ABSOLUTE_PDF_REQUIRED');
  const fd=fs.openSync(filename,fs.constants.O_RDONLY|fs.constants.O_NOFOLLOW);
  try{
   const stat=fs.fstatSync(fd);
   if(!stat.isFile()||stat.size<5||stat.size>16000000)throw Error('PDF_INVALID');
   const bytes=Buffer.alloc(stat.size);
   let offset=0;
   while(offset<bytes.length){
    const n=fs.readSync(fd,bytes,offset,bytes.length-offset,null);
    if(!n)throw Error('PDF_INVALID');
    offset+=n;
   }
   if(fs.fstatSync(fd).size!==stat.size||bytes.subarray(0,5).toString()!=='%PDF-')throw Error('PDF_INVALID');
   return {bytes,sha256:sha256(bytes)};
  }finally{fs.closeSync(fd);}
 };
 const reference=read(values.reference),candidate=read(values.candidate);
 if(reference.sha256!==V4_REFERENCE_SHA256)throw Error('REFERENCE_SHA256_MISMATCH');
 const info=pdf=>{
  const text=execFileSync('pdfinfo',['-'],{input:pdf.bytes,encoding:'utf8',timeout:30000,maxBuffer:1000000});
  const pages=Number(/^Pages:\s+(\d+)/m.exec(text)?.[1]);
  const size=/^Page size:\s+([\d.]+) x ([\d.]+) pts/m.exec(text);
  if(!size||!Number.isSafeInteger(pages))throw Error('PDF_METADATA_INVALID');
  const dimensions=size.slice(1).map(Number);
  if(Math.abs(dimensions[0]-595.28)>2||Math.abs(dimensions[1]-841.89)>2)throw Error('A4_REQUIRED');
  return {pages,dimensions};
 };
 const refInfo=info(reference),candidateInfo=info(candidate);
 if(refInfo.pages!==12||candidateInfo.pages!==9)throw Error('V4_PAGE_COUNT_MISMATCH');
 const raster=(pdf,page)=>execFileSync('pdftoppm',[
  '-f',String(page),'-l',String(page),'-singlefile','-scale-to-x','794','-scale-to-y','1123','-'
 ],{input:pdf.bytes,timeout:30000,maxBuffer:4000000});
 const pages=[];
 for(let page=1;page<=9;page++)pages.push({page,...comparePpm(
  raster(reference,page),raster(candidate,page))});
 console.log(JSON.stringify({schema:'premium-v4-reference-comparison-v1',
  reference:{sha256:reference.sha256,...refInfo},candidate:{sha256:candidate.sha256,...candidateInfo},
  pages,referenceSpecificationPagesExcluded:[10,11,12],
  visualApproval:'REQUIRED',releaseAuthorized:false},null,2));
}catch(error){
 const message=/^[A-Z][A-Z0-9_]{0,63}$/.test(error.message||'')?error.message:'COMPARISON_FAILED';
 console.error(message);process.exitCode=2;
}
