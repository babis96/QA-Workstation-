// Visual approval is external. Preparing a candidate never approves it.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {chromium,firefox,webkit} from 'playwright';
import {createEcjaJourneyFixture} from '../fixtures/ecja-journey.mjs';
import {captureMaskedFixture} from './fixture-screenshot.mjs';
import {inspectEvidencePng} from './evidence-png.mjs';
import {comparePixels,evaluateVisualBaseline} from '../dashboard/visual-baseline.mjs';
import {VISUAL_MASK_POLICY} from './visual-mask-policy.mjs';
import {verifyEcjaReview} from './ecja-review-evidence.mjs';
import {privateArtifactDirectory,readPrivateArtifact,writePrivateArtifact,acquirePrivateArtifactLock} from './private-artifact-files.mjs';
const browsers={chromium,firefox,webkit},engines=Object.keys(browsers);
const viewport={width:1280,height:720},thresholdPct=0.5;
const scope={tenantId:'visual_lab',orderId:'baseline',runId:'local'};
const hash=b=>createHash('sha256').update(b).digest('hex');
const json=x=>Buffer.from(JSON.stringify(x));
const fileHash=url=>hash(fs.readFileSync(new URL(url,import.meta.url)));
const check=(ok,code)=>{if(!ok)throw Error(code);};
function revision(engine){
 return hash(json({version:1,caseId:'ECJA-T077',engine,viewport,thresholdPct,maskPolicy:VISUAL_MASK_POLICY,
  fixture:fileHash('../fixtures/ecja-journey.mjs'),lock:fileHash('../package-lock.json')}));
}
function request(engine,bytes){
 return {caseId:'ECJA-T077',project:engine,scope:{...scope},scopeRevision:revision(engine),evidenceSha256:hash(bytes)};
}
async function capture(browser,{shift=false}={}){
 const fixture=await createEcjaJourneyFixture();let context;
 try{
  context=await browser.newContext({viewport,serviceWorkers:'block'});
  await context.route('**/*',route=>{
   const u=new URL(route.request().url());
   if(u.origin!==fixture.origin||!['/product','/state'].includes(u.pathname)||route.request().method()!=='GET')
    return route.abort('blockedbyclient');
   return route.continue();
  });
  const page=await context.newPage();
  check((await page.goto(fixture.origin+'/product',{waitUntil:'load'}))?.status()===200,'VISUAL_NAVIGATION');
  await page.locator('#status').filter({hasText:'Ready'}).waitFor();
  await page.evaluate(()=>document.fonts.ready);
  if(shift)await page.addStyleTag({content:'#add{transform:translateX(100px)!important}'});
  const bytes=await captureMaskedFixture(page),size=inspectEvidencePng(bytes);
  check(size.width===viewport.width&&size.height===viewport.height,'VISUAL_DIMENSIONS');
  return bytes;
 }finally{try{if(context)await context.close();}finally{await fixture.close();}}
}
async function pixelDifference(browser,before,after){
 const page=await browser.newPage();
 try{
  const decode=async bytes=>Buffer.from(await page.evaluate(async({data,width,height})=>{
   const image=new Image();image.src='data:image/png;base64,'+data;await image.decode();
   if(image.width!==width||image.height!==height)throw Error('VISUAL_DIMENSIONS');
   const c=document.createElement('canvas');c.width=width;c.height=height;
   const ctx=c.getContext('2d');ctx.drawImage(image,0,0);
   const pixels=ctx.getImageData(0,0,width,height).data;let out='';
   for(let i=0;i<pixels.length;i+=16384)out+=String.fromCharCode(...pixels.subarray(i,i+16384));
   return btoa(out);
  },{data:bytes.toString('base64'),...viewport}),'base64');
  return comparePixels(await decode(before),await decode(after));
 }finally{await page.close();}
}
export async function prepareLocalVisualCandidate(engine,directory){
 check(engines.includes(engine),'VISUAL_ENGINE_INVALID');
 const dir=privateArtifactDirectory(directory);
 const lock=acquirePrivateArtifactLock(path.join(dir,engine+'.lock'));
 let browser;
 try{
  const png=path.join(dir,engine+'.png'),req=path.join(dir,engine+'.request.json'),review=path.join(dir,engine+'.review.json');
  check(!readPrivateArtifact(png,5*1024*1024)&&!readPrivateArtifact(req,65536)&&
   !readPrivateArtifact(review,65536),'VISUAL_CANDIDATE_EXISTS');
  browser=await browsers[engine].launch({headless:true});
  const bytes=await capture(browser),payload=request(engine,bytes);
  writePrivateArtifact(png,bytes);writePrivateArtifact(req,json(payload));
  return {status:'REVIEW_REQUIRED',request:payload};
 }finally{try{if(browser)await browser.close();}finally{lock.release();}}
}
export async function runLocalVisualCoverage(input={}){
 if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).some(k=>k!=='engines'))throw Error('VISUAL_PLAN_INVALID');
 const targets=input.engines??engines;
 if(!Array.isArray(targets)||!targets.length||new Set(targets).size!==targets.length||targets.some(e=>!engines.includes(e)))
  throw Error('VISUAL_PLAN_INVALID');
 const projects=[];
 for(const engine of targets){
  let browser;
  try{
   const configured=process.env.ECJA_VISUAL_BASELINE_DIRECTORY;
   if(!configured||!process.env.ECJA_REVIEW_TRUST_PATH)throw Error('VISUAL_APPROVAL_REQUIRED');
   const dir=privateArtifactDirectory(configured);
   const bytes=readPrivateArtifact(path.join(dir,engine+'.png'),5*1024*1024);
   const receipt=readPrivateArtifact(path.join(dir,engine+'.review.json'),65536);
   if(!bytes||!receipt)throw Error('VISUAL_APPROVAL_REQUIRED');
   const size=inspectEvidencePng(bytes);
   check(size.width===viewport.width&&size.height===viewport.height,'VISUAL_BASELINE_DIMENSIONS');
   let decision;try{decision=verifyEcjaReview(JSON.parse(receipt),request(engine,bytes));}
   catch{throw Error('VISUAL_APPROVAL_INVALID');}
   check(decision==='approved','VISUAL_APPROVAL_INVALID');
   browser=await browsers[engine].launch({headless:true});
   const candidate=await capture(browser),diffPct=await pixelDifference(browser,bytes,candidate);
   const comparison=evaluateVisualBaseline({baseline:{...viewport,browser:engine},candidate:{...viewport,browser:engine},diffPct,thresholdPct});
   projects.push({engine,status:comparison.status==='PASS'?'observed':'failed',
    evidence:{baselineSha256:hash(bytes),candidateSha256:hash(candidate),diffPct,thresholdPct,cleanupVerified:true}});
  }catch(error){
   const reason=/^VISUAL_[A-Z_]+$/.test(error.message)?error.message:'VISUAL_OBSERVATION_BLOCKED';
   projects.push({engine,status:'blocked',reason});
  }finally{if(browser)await browser.close();}
 }
 return {version:1,scope:'owned-synthetic-approved-visual-baseline',complete:targets.length===engines.length&&
  projects.every(p=>p.status==='observed'),independentlyCertified:false,releaseAuthorized:false,
  rows:[{id:'ECJA-T077',projects}]};
}
// Test-only controlled visual shift to verify comparison sensitivity.
export async function probeVisualShift(engine='chromium'){
 check(engines.includes(engine),'VISUAL_ENGINE_INVALID');
 const browser=await browsers[engine].launch({headless:true});
 try{return await pixelDifference(browser,await capture(browser),await capture(browser,{shift:true}));}
 finally{await browser.close();}
}
