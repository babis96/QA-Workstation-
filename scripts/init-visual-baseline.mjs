import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { digest } from '../dashboard/report-view.mjs';
import { comparePixels, evaluateVisualBaseline } from '../dashboard/visual-baseline.mjs';

const cfgPath = process.argv[2];
const cfg = JSON.parse(fs.readFileSync(cfgPath,'utf8'));
const dir = path.join(path.dirname(cfgPath),'visual-baseline');
fs.mkdirSync(dir,{recursive:true});
const file = path.join(dir,'desktop-home.png');
const meta = path.join(dir,'reference.json');
const result = path.join(dir,'comparison.json');
fs.rmSync(result,{force:true});
const viewport = {width:1440,height:900};
const browser = await chromium.launch();
try {
  const page = await browser.newPage({viewport});
  const response = await page.goto(cfg.baseUrl,{waitUntil:'networkidle',timeout:30000});
  if (!response?.ok() || new URL(page.url()).origin !== new URL(cfg.baseUrl).origin)
    throw new Error('Unexpected capture target');
  const bytes = await page.screenshot({animations:'disabled',fullPage:false});
  const info = {...viewport,browser:'chromium',slug:cfg.slug,baseUrl:cfg.baseUrl,
    capturedAt:new Date().toISOString(),hash:digest(bytes)};
  if (!fs.existsSync(meta)) {
    if (fs.existsSync(file)) fs.renameSync(file,path.join(dir,'legacy-'+Date.now()+'.png'));
    fs.writeFileSync(file,bytes,{flag:'wx'});
    fs.writeFileSync(meta,JSON.stringify(info));
    console.log('REFERENCE_ONLY — run audit to attach this capture.');
  } else {
    const baseline = JSON.parse(fs.readFileSync(meta));
    const previous = fs.readFileSync(file);
    if (baseline.slug !== cfg.slug || baseline.baseUrl !== cfg.baseUrl || digest(previous)!==baseline.hash)
      throw new Error('Foreign or modified reference');
    const blank = await browser.newPage();
    const rgba = async png => Buffer.from(await blank.evaluate(async data=>{
      const img = new Image();
      img.src='data:image/png;base64,'+data;
      await img.decode();
      if(img.width!==1440 || img.height!==900) throw new Error('Incompatible image dimensions');
      const canvas=document.createElement('canvas');
      canvas.width=img.width; canvas.height=img.height;
      const ctx=canvas.getContext('2d');
      ctx.drawImage(img,0,0);
      const pixels=ctx.getImageData(0,0,img.width,img.height).data;
      let binary='';
      for(let i=0;i<pixels.length;i+=16384) binary+=String.fromCharCode(...pixels.subarray(i,i+16384));
      return btoa(binary);
    },png.toString('base64')),'base64');
    const diffPct = comparePixels(await rgba(previous),await rgba(bytes));
    const comparison = evaluateVisualBaseline({baseline,candidate:info,diffPct});
    fs.writeFileSync(path.join(dir,'candidate.png'),bytes);
    fs.writeFileSync(result,JSON.stringify({baseline,candidate:info,comparison}));
    console.log(comparison);
    process.exitCode = comparison.status==='PASS'?0:comparison.canCompare?1:2;
  }
} finally { await browser.close(); }
