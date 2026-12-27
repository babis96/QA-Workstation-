import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {chromium} from 'playwright';

const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const pngHeader=Buffer.from('89504e470d0a1a0a','hex');
function size(bytes){
 if(bytes.length<24||!bytes.subarray(0,8).equals(pngHeader)||bytes.toString('ascii',12,16)!=='IHDR')
  throw Error('INVALID_CAPTURE_PNG');
 return [bytes.readUInt32BE(16),bytes.readUInt32BE(20)];
}

// Compare the actual embedded pixels, independently of HTML image tags and
// receipt file hashes. Poppler extracts images from the printed PDF.
export async function verifyPrintedCaptures({pdf,directory,provenance,executablePath}){
 if(!Array.isArray(provenance))throw Error('INVALID_CAPTURE_PROVENANCE');
 const expected=new Map();
 for(const record of provenance){
  if(!/^[a-f0-9]{64}$/.test(record?.sha256??''))throw Error('INVALID_CAPTURE_PROVENANCE');
  const bytes=fs.readFileSync(path.join(directory,'evidence-'+record.sha256+'.png'));
  if(bytes.length!==record.size||sha(bytes)!==record.sha256)throw Error('CAPTURE_HASH_MISMATCH');
  expected.set(record.sha256,{bytes,size:size(bytes)});
 }
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'qa-pdf-captures-'));
 let browser;
 try{
  execFileSync('pdfimages',['-png',pdf,path.join(tmp,'image')],{maxBuffer:24*1024*1024});
  const embedded=fs.readdirSync(tmp).filter(n=>n.endsWith('.png')).map(n=>{
   const bytes=fs.readFileSync(path.join(tmp,n));return {name:n,bytes,size:size(bytes)};
  });
  if(!expected.size)return [];
  browser=await chromium.launch(executablePath?{executablePath}:{});
  const context=await browser.newContext({offline:true,serviceWorkers:'block'});
  await context.route('**/*',route=>route.abort());
  const page=await context.newPage(),used=new Set(),matches=[];
  for(const [digest,original] of expected){
   let best=null;
   for(const candidate of embedded){
    if(used.has(candidate.name)||String(candidate.size)!==String(original.size))continue;
    const metrics=await page.evaluate(async({a,b})=>{
     async function pixels(encoded){
      const image=new Image();image.src='data:image/png;base64,'+encoded;await image.decode();
      const canvas=document.createElement('canvas');canvas.width=image.width;canvas.height=image.height;
      const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);
      return ctx.getImageData(0,0,canvas.width,canvas.height).data;
     }
     const x=await pixels(a),y=await pixels(b);
     if(x.length!==y.length)throw Error('IMAGE_SIZE_MISMATCH');
     let error=0,large=0;
     for(let i=0;i<x.length;i+=4){
      const d=Math.max(Math.abs(x[i]-y[i]),Math.abs(x[i+1]-y[i+1]),Math.abs(x[i+2]-y[i+2]),Math.abs(x[i+3]-y[i+3]));
      error+=d;if(d>32)large++;
     }
     return {mean:error/(x.length/4),largeFraction:large/(x.length/4)};
    },{a:original.bytes.toString('base64'),b:candidate.bytes.toString('base64')});
    if(!best||metrics.mean<best.mean)best={name:candidate.name,...metrics};
   }
   if(!best||best.mean>1||best.largeFraction>0.005)throw Error('PRINTED_CAPTURE_MISMATCH:'+digest);
   used.add(best.name);matches.push({sha256:digest,...best});
  }
  return matches;
 }finally{await browser?.close();fs.rmSync(tmp,{recursive:true,force:true});}
}
