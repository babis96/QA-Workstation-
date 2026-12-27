import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {assertClientPdfPrivacy} from './client-artifact-privacy.mjs';

// Render from the exact PDF bytes that passed the text privacy check. The
// private scratch directory is removed by the caller after inspection.
export function renderCheckedPdfVisuals(bytes,{dpi=110,synthetic=false}={}){
 if(![90,110].includes(dpi))throw Error('PDF_VISUAL_DPI_INVALID');
 assertClientPdfPrivacy(bytes);
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-pdf-visual-'));
 const dispose=()=>fs.rmSync(root,{recursive:true,force:true});
 const run=(bin,args)=>execFileSync(bin,args,{encoding:'utf8',timeout:60000,maxBuffer:16000000,
  stdio:['ignore','pipe','pipe']});
 try{
  const pdf=path.join(root,'source.pdf');
  fs.writeFileSync(pdf,bytes,{flag:'wx',mode:0o600});
  if(synthetic&&!run('pdftotext',[pdf,'-']).includes('SYNTHETIC DEMO'))throw Error('PDF_VISUAL_SYNTHETIC_REQUIRED');
  const pages=Number(/^Pages:\s+(\d+)/m.exec(run('pdfinfo',[pdf]))?.[1]);
  if(!Number.isSafeInteger(pages)||pages<1||pages>100)throw Error('PDF_VISUAL_PAGES_INVALID');
  run('pdftoppm',['-r',String(dpi),'-png',pdf,path.join(root,'page')]);
  const names=fs.readdirSync(root).filter(n=>n.endsWith('.png')).sort();
  if(names.length!==pages||names.some(n=>!/^page-\d+\.png$/.test(n)))throw Error('PDF_VISUAL_OUTPUT_INVALID');
  for(const name of names)fs.chmodSync(path.join(root,name),0o600);
  return {directory:root,names,pages,dispose};
 }catch(error){dispose();throw error;}
}

export function checkedVisualMetadata(bytes,lang,pages){
 let data;
 try{data=JSON.parse(bytes.toString('utf8'));}catch{throw Error('PDF_VISUAL_METADATA_INVALID');}
 const keys=(obj,expected)=>obj&&typeof obj==='object'&&!Array.isArray(obj)&&
  Object.keys(obj).sort().join(',')===expected;
 if(!['el','en'].includes(lang)||!keys(data,'lang,pages,results,words')||data.lang!==lang||data.pages!==pages||
  !Number.isSafeInteger(data.words)||data.words<1||data.words>1000000||!Array.isArray(data.results)||
  data.results.length!==pages)throw Error('PDF_VISUAL_METADATA_INVALID');
 for(const [i,row] of data.results.entries()){
  if(!keys(row,'height,inkRatio,page,width')||row.page!==i+1||
   ![row.width,row.height].every(n=>Number.isSafeInteger(n)&&n>0&&n<=20000)||
   typeof row.inkRatio!=='number'||!Number.isFinite(row.inkRatio)||row.inkRatio<0||row.inkRatio>1)
   throw Error('PDF_VISUAL_METADATA_INVALID');
 }
 return Buffer.from(JSON.stringify(data,null,2));
}
