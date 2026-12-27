import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {execFileSync} from 'node:child_process';
import {requirePrivateOutputDirectory} from '../lib/legacy-private-output.mjs';
import {privateArtifactDirectory,readPrivateArtifact} from '../lib/private-artifact-files.mjs';
import {renderCheckedPdfVisuals} from '../lib/verified-pdf-visuals.mjs';
const run=(bin,args)=>execFileSync(bin,args,{encoding:'utf8',maxBuffer:24*1024*1024});
// Chromium rounds CSS millimetres to device units before writing the PDF.
export function verifyA4Dimensions(info){
 const size=/^Page size:\s+([\d.]+) x ([\d.]+) pts/m.exec(info);
 assert.ok(size,'Missing PDF page dimensions');
 const [width,height]=size.slice(1).map(Number);
 assert.ok(Math.abs(width-210/25.4*72)<=1&&Math.abs(height-297/25.4*72)<=1,'Not A4: '+width+' x '+height+' pt');
}
 // Independent checks on the actual printed PDF, rather than its HTML alone.
export function checkPremiumPdf(pdf,lang,{visualDirectory,maxPages=20}={}){
 if(!['el','en'].includes(lang))throw Error('INVALID_PDF_LANGUAGE');
 pdf=path.resolve(pdf);
 privateArtifactDirectory(path.dirname(pdf));
 const pdfBytes=readPrivateArtifact(pdf,16000000);
 if(!pdfBytes)throw Error('INVALID_PDF_CONTENT');
 if(visualDirectory)requirePrivateOutputDirectory(path.dirname(visualDirectory),{root:path.dirname(visualDirectory)});
 const info=run('pdfinfo',[pdf]);
 const pages=Number(/^Pages:\s+(\d+)/m.exec(info)?.[1]);
 assert.ok(pages>=8&&pages<=maxPages,'Premium V4 physical page count outside supported dynamic range 8-'+maxPages+': '+pages);
 verifyA4Dimensions(info);
 const fonts=run('pdffonts',[pdf]);
 const noto=fonts.split('\n').slice(2).filter(l=>l.trim()&&l.includes('NotoSans'));
 assert.ok(noto.length,'Noto Sans must be present');
 assert.ok(noto.every(l=>/\byes\s+(?:yes|no)\s+(?:yes|no)\s+\d+\s+\d+\s*$/.test(l)),fonts);
 const extracted=run('pdftotext',['-layout',pdf,'-']);
 const physical=extracted.split('\f').filter(p=>p.trim());
 assert.equal(physical.length,pages);
 for(let i=0;i<pages;i++){
  const page=physical[i];
  assert.ok(page.trim().length>=100,'Sparse physical page '+(i+1));
  assert.match(page,new RegExp('(?:^|\\s)'+(i+1)+'\\s*/\\s*'+pages+'(?:\\s|$)'),'Missing dynamic page number: '+(i+1));
  assert.match(page,/SYNTHETIC DEMO/,'Missing synthetic label on page '+(i+1));
 }
 assert.doesNotMatch(extracted,/expect\(locator\)|Call log:|EVIDENCE IMAGE SLOT|DESIGN SPECIFICATION/);
 for(const phrase of ['29%','75%','CART-VARIANT','M-001','E-001','23.98','24.00','-0.02','SYNTHETIC DEMO'])assert.ok(extracted.includes(phrase),phrase);
 assert.ok(extracted.includes(lang==='en'?'Wrong size in cart':'Λανθασμένο μέγεθος στο καλάθι'));
 if(lang==='el')for(const phrase of ['Cart shows size M','Cart shows size S','Buyer receives the wrong size'])assert.ok(!extracted.includes(phrase),'Untranslated demo evidence: '+phrase);
 assert.ok(extracted.includes(lang==='en'?'25 December 2026 UTC':'25 Δεκεμβρίου 2026 UTC'));
 assert.ok(extracted.includes(lang==='en'?'Executive summary':'Εκτελεστική σύνοψη'));
 if(lang==='en')assert.doesNotMatch(extracted,/\p{Script=Greek}/u);
 const imageListing=run('pdfimages',['-list',pdf]);
 assert.match(imageListing,/image\s+640\s+320\b/,'Synthetic checkout browser evidence unavailable');
 const bbox=run('pdftotext',['-bbox',pdf,'-']);
 let words=0;
 for(const m of bbox.matchAll(/<word xMin="(-?[\d.]+)" yMin="(-?[\d.]+)" xMax="(-?[\d.]+)" yMax="(-?[\d.]+)"/g)){
  words++;
  const [x0,y0,x1,y1]=m.slice(1).map(Number);
  assert.ok(x0>=37&&x1<=559&&y0>=0&&y1<=843,'Printed text out of safe bounds: '+m[0]);
 }
 assert.ok(words>150,'No extracted text geometry');
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'premium-v4-visual-'));
 const results=[];
 try{
  run('pdftoppm',['-r','60',pdf,path.join(temp,'p')]);
  const images=fs.readdirSync(temp).filter(n=>n.endsWith('.ppm')).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
  assert.equal(images.length,pages);
  for(const [i,name] of images.entries()){
   const bytes=fs.readFileSync(path.join(temp,name));
   const header=/^P6\s+(\d+)\s+(\d+)\s+255\s/.exec(bytes.subarray(0,100).toString('latin1'));
   assert.ok(header,'Invalid PPM header');
   const [w,h]=header.slice(1).map(Number), start=header[0].length;
   assert.equal(bytes.length,start+w*h*3);
   let dark=0,ink=0,pixel=0;
   // Ignore header/footer and the white outside margin, then measure each physical page.
   for(let y=Math.floor(h*.085);y<Math.floor(h*.91);y++)for(let x=Math.floor(w*.075);x<Math.floor(w*.925);x++){
    const p=start+3*(y*w+x); const r=bytes[p],g=bytes[p+1],b=bytes[p+2];
    pixel++;if(Math.min(r,g,b)<220)ink++;if(r<35&&g<65&&b<100)dark++;
   }
   assert.ok(ink/pixel>.012,'Visually blank or sparse page '+(i+1));
   if(i===0)assert.ok(dark/pixel>.12,'Missing navy V4 cover treatment');
   results.push({page:i+1,width:w,height:h,inkRatio:Number((ink/pixel).toFixed(4))});
  }
  if(visualDirectory){
   const rendered=renderCheckedPdfVisuals(pdfBytes,{dpi:110,synthetic:true});
   let created=false;
   try{
    if(rendered.pages!==pages)throw Error('RASTER_PAGE_COUNT');
    fs.mkdirSync(visualDirectory,{mode:0o700});created=true;
    for(const name of rendered.names)
     fs.writeFileSync(path.join(visualDirectory,name),fs.readFileSync(path.join(rendered.directory,name)),{flag:'wx',mode:0o600});
    fs.writeFileSync(path.join(visualDirectory,'visual-checks.json'),JSON.stringify({lang,pages,words,results},null,2),{flag:'wx',mode:0o600});
   }catch(error){if(created)fs.rmSync(visualDirectory,{recursive:true,force:true});throw error;}
   finally{rendered.dispose();}
  }
 }finally{fs.rmSync(temp,{recursive:true,force:true});}
 console.log('PREMIUM-V4 '+lang+' pages='+pages+'; Noto Sans embedded; physical page numbers, image, text bounds and raster checks PASS');
 return {pages,results};
}
