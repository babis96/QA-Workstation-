import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {execFileSync} from 'node:child_process';
import {verifyA4Dimensions} from '../scripts/check-premium-pdf.mjs';
const run=(bin,args)=>execFileSync(bin,args,{encoding:'utf8',maxBuffer:24*1024*1024});
export function checkDeliveryVisual(pdf,lang,output){
 const info=run('pdfinfo',[pdf]);verifyA4Dimensions(info);
 const pages=Number(/^Pages:\s+(\d+)/m.exec(info)?.[1]);
 if(!Number.isSafeInteger(pages)||pages<1||pages>100)throw Error('INVALID_PDF_PAGES');
 const text=run('pdftotext',['-layout',pdf,'-']);
 if(!text.includes('SYNTHETIC DEMO')||!text.includes(lang==='el'?'Εκτελεστική σύνοψη':'Executive summary'))throw Error('INVALID_PDF_CONTENT');
 if(!run('pdffonts',[pdf]).includes('NotoSans'))throw Error('NOTO_FONT_MISSING');
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'qa-visual-'));
 const results=[];
 try{
  run('pdftoppm',['-r','45',pdf,path.join(tmp,'page')]);
  const files=fs.readdirSync(tmp).filter(n=>n.endsWith('.ppm')).sort();
  if(files.length!==pages)throw Error('RASTER_PAGE_COUNT');
  for(const f of files){
   const b=fs.readFileSync(path.join(tmp,f)),header=/^P6\s+(\d+)\s+(\d+)\s+255\s/.exec(b.subarray(0,100).toString('latin1'));
   if(!header)throw Error('INVALID_RASTER');
   const [w,h]=header.slice(1).map(Number),start=header[0].length;
   if(b.length!==start+w*h*3)throw Error('INVALID_RASTER_SIZE');
   let ink=0,total=0;
   for(let y=Math.floor(h*.1);y<Math.floor(h*.9);y++)for(let x=Math.floor(w*.08);x<Math.floor(w*.92);x++){
    const i=start+3*(y*w+x);total++;if(Math.min(b[i],b[i+1],b[i+2])<220)ink++;
   }
   if(ink/total<.008)throw Error('SPARSE_PAGE_'+f);
   results.push({file:f,inkRatio:ink/total});
  }
  if(output){fs.mkdirSync(output,{recursive:true,mode:0o700});run('pdftoppm',['-r','90','-png',pdf,path.join(output,'page')]);
   fs.writeFileSync(path.join(output,'visual-checks.json'),JSON.stringify({lang,pages,results},null,2),{mode:0o600});}
 }finally{fs.rmSync(tmp,{recursive:true,force:true});}
 return {pages,results};
}
