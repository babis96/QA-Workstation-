import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {execFileSync} from 'node:child_process';
import {verifyA4Dimensions} from '../scripts/check-premium-pdf.mjs';
import {privateArtifactDirectory,readPrivateArtifact} from './private-artifact-files.mjs';
import {renderCheckedPdfVisuals} from './verified-pdf-visuals.mjs';
const run=(bin,args)=>execFileSync(bin,args,{encoding:'utf8',maxBuffer:24*1024*1024});
// A dedicated empty findings page is part of the locked report layout. Its
// short content is intentional only when the title, empty state and evidence
// notice all survive printing. Every other sparse page remains a failure.
export function isIntentionalEmptyDetailPage(text,lang){
 if(typeof text!=='string'||!['el','en'].includes(lang))return false;
 const normalized=text.replace(/\s+/g,' ').trim();
 const markers=lang==='el'?['Αναλυτικά ευρήματα','Δεν υπάρχουν καταγεγραμμένα δεδομένα',
  'Τα πρωτογενή αυτοματοποιημένα logs διατηρούνται χωριστά για εξουσιοδοτημένο τεχνικό έλεγχο.']:
  ['Findings in detail','No recorded data',
   'Original automated logs are retained separately for authorized technical review.'];
 return markers.every(marker=>normalized.includes(marker));
}

export function checkDeliveryVisual(pdf,lang,output){
 if(!['el','en'].includes(lang))throw Error('INVALID_PDF_LANGUAGE');
 pdf=path.resolve(pdf);
 privateArtifactDirectory(path.dirname(pdf));
 const bytes=readPrivateArtifact(pdf,16000000);
 if(!bytes)throw Error('INVALID_PDF_CONTENT');
 if(output){
  output=path.resolve(output);
  privateArtifactDirectory(path.dirname(output));
  if(fs.existsSync(output))throw Error('PDF_VISUAL_OUTPUT_EXISTS');
 }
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
   let intentionalEmptySection=false;
   if(ink/total<.008){
    const number=Number(/^page-(\d+)\.ppm$/.exec(f)?.[1]);
    if(Number.isSafeInteger(number)&&number>=1&&number<=pages){
     const pageText=run('pdftotext',['-f',String(number),'-l',String(number),'-layout',pdf,'-']);
     intentionalEmptySection=isIntentionalEmptyDetailPage(pageText,lang);
    }
    if(!intentionalEmptySection)throw Error('SPARSE_PAGE_'+f);
   }
   results.push({file:f,inkRatio:ink/total,...(intentionalEmptySection?{intentionalEmptySection:true}:{})});
  }
  if(output){
   const rendered=renderCheckedPdfVisuals(bytes,{dpi:90,synthetic:true});
   let created=false;
   try{
    if(rendered.pages!==pages)throw Error('RASTER_PAGE_COUNT');
    fs.mkdirSync(output,{mode:0o700});created=true;
    for(const name of rendered.names)
     fs.writeFileSync(path.join(output,name),fs.readFileSync(path.join(rendered.directory,name)),{flag:'wx',mode:0o600});
    fs.writeFileSync(path.join(output,'visual-checks.json'),JSON.stringify({lang,pages,results},null,2),{flag:'wx',mode:0o600});
   }catch(error){if(created)fs.rmSync(output,{recursive:true,force:true});throw error;}
   finally{rendered.dispose();}
  }
 }finally{fs.rmSync(tmp,{recursive:true,force:true});}
 return {pages,results};
}
