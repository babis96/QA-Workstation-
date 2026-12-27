import {chromium} from 'playwright';
import {assertFixtureTarget} from './qbe-execution-gateway.mjs';
import {captureMaskedFixture} from './fixture-screenshot.mjs';
import {comparePixels} from '../dashboard/visual-baseline.mjs';

export const VISUAL_MASK_POLICY='fixture-private-fields-v1';
export function visualFixtureTarget(value){
 const target=assertFixtureTarget(value);
 if(target.search||target.hash)throw Error('VISUAL_TARGET_COMPONENT_BLOCKED');
 return target;
}
async function pixels(page,png,viewport){
 return Buffer.from(await page.evaluate(async({data,width,height})=>{
  const image=new Image();image.src='data:image/png;base64,'+data;await image.decode();
  if(image.width!==width||image.height!==height)throw Error('VISUAL_DIMENSIONS_INVALID');
  const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
  const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);
  const bytes=ctx.getImageData(0,0,width,height).data;let binary='';
  for(let i=0;i<bytes.length;i+=16384)binary+=String.fromCharCode(...bytes.subarray(i,i+16384));
  return btoa(binary);
 },{data:png.toString('base64'),width:viewport.width,height:viewport.height}),'base64');
}
export async function captureFixtureVisual(value,{reference=null,executablePath,guard}={}){
 if(typeof guard!=='function')throw Error('VISUAL_RESERVED_GUARD_REQUIRED');
 const target=visualFixtureTarget(value),viewport={width:1440,height:900};
 const browser=await chromium.launch(executablePath?{executablePath}:{});
 try{
  const context=await browser.newContext({viewport,serviceWorkers:'block',acceptDownloads:false});
  await guard(context,{pageLimit:1,requestLimit:150,byteLimit:20000000,durationLimitMs:30000});
  const page=await context.newPage();
  const response=await page.goto(target.href,{waitUntil:'domcontentloaded',timeout:15000});
  if(!response?.ok()||page.url()!==target.href)throw Error('VISUAL_TARGET_MISMATCH');
  const bytes=await captureMaskedFixture(page);
  if(!reference)return {bytes,diffPct:null};
  const blank=await context.newPage();
  const before=await pixels(blank,reference,viewport),after=await pixels(blank,bytes,viewport);
  return {bytes,diffPct:comparePixels(before,after)};
 }finally{await browser.close();}
}
