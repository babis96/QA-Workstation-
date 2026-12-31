// Cold synthetic lab observations. No field metrics or merchant thresholds are inferred.
import {createServer} from 'node:http';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {summarizeLab} from './competitive-performance.mjs';
const ids=Object.freeze(Array.from({length:6},(_,i)=>'ECJA-T'+String(96+i).padStart(3,'0')));
const thresholds=Object.freeze({lcp:3000,cls:0.1,ttfb:800});
const check=(ok,code)=>{if(!ok)throw Error(code);};
const sha=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
export const localPerformanceCaseIds=()=>[...ids];
export function labMetricProvenance(report){
 check(report?.measurementType==='lab'&&report.fieldData===false&&report.medians&&
  ['lcp','cls','ttfb'].every(k=>Number.isFinite(report.medians[k])&&report.medians[k]>=0),
  'LAB_PROVENANCE_INVALID');
 return {source:'synthetic-cold-browser-lab',measurementType:'lab',fieldData:false,
  metrics:['lcp','cls','ttfb'],fieldInp:null};
}
async function server(handler){
 const s=createServer(handler);await new Promise((ok,bad)=>{s.once('error',bad);s.listen(0,'127.0.0.1',ok);});
 return {origin:'http://127.0.0.1:'+s.address().port,close:()=>new Promise((ok,bad)=>s.close(e=>e?bad(e):ok()))};
}
async function samples(browser){
 const site=await server((_req,res)=>{
  res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'});
  res.end('<!doctype html><html lang="en"><title>Lab</title><body><main><h1>Owned performance laboratory</h1><p>Stable content</p></main></body></html>');
 });
 const runs=[];
 try{
  for(let i=0;i<3;i++){
   const context=await browser.newContext({serviceWorkers:'block'});
   try{
    await context.route('**/*',async route=>{
     const u=new URL(route.request().url());
     if(u.origin!==site.origin||u.pathname!=='/'||route.request().method()!=='GET')return route.abort('blockedbyclient');
     return route.continue();
    });
    const page=await context.newPage();
    await page.addInitScript(()=>{
     const supported=PerformanceObserver.supportedEntryTypes;
     window.__qaLab={supported:supported.includes('largest-contentful-paint')&&supported.includes('layout-shift'),lcp:0,cls:0};
     if(!window.__qaLab.supported)return;
     let first=null,last=0,sum=0;
     new PerformanceObserver(list=>{for(const e of list.getEntries())window.__qaLab.lcp=e.startTime;})
      .observe({type:'largest-contentful-paint',buffered:true});
     new PerformanceObserver(list=>{for(const e of list.getEntries()){
      if(e.hadRecentInput)continue;
      if(first===null||e.startTime-last>=1000||e.startTime-first>=5000){first=e.startTime;sum=0;}
      last=e.startTime;sum+=e.value;window.__qaLab.cls=Math.max(window.__qaLab.cls,sum);
     }}).observe({type:'layout-shift',buffered:true});
    });
    const response=await page.goto(site.origin+'/',{waitUntil:'load',timeout:15000});
    check(response?.status()===200,'LAB_NAVIGATION');
    await page.waitForFunction(()=>window.__qaLab?.lcp>0,{},{timeout:10000});
    await page.waitForTimeout(200);
    const run=await page.evaluate(()=>({...window.__qaLab,ttfb:performance.getEntriesByType('navigation')[0]?.responseStart}));
    check(run.supported&&run.lcp>0&&run.ttfb>0&&run.cls>=0,'LAB_METRICS_UNAVAILABLE');
    runs.push({lcp:run.lcp,cls:run.cls,ttfb:run.ttfb});
   }finally{await context.close();}
  }
 }finally{await site.close();}
 return runs;
}
async function thirdParty(browser){
 const third=await server((_req,res)=>{res.writeHead(503,{'content-type':'text/javascript'});res.end('');});
 let first;
 try{
  first=await server((_req,res)=>{
   res.writeHead(200,{'content-type':'text/html; charset=utf-8','content-security-policy':
    "default-src 'none'; script-src "+third.origin});
   res.end('<!doctype html><title>Owned merchant fixture</title><h1>Checkout available</h1><script src="'+third.origin+'/optional.js"></script>');
  });
  const context=await browser.newContext({serviceWorkers:'block'});
  try{
   const page=await context.newPage(),failures=[];
   page.on('response',r=>{if(r.status()>=400)failures.push({origin:new URL(r.url()).origin,status:r.status()});});
   await context.route('**/*',async route=>{
    const u=new URL(route.request().url());
    if(route.request().method()!=='GET'||!(u.origin===first.origin&&u.pathname==='/'||
     u.origin===third.origin&&u.pathname==='/optional.js'))return route.abort('blockedbyclient');
    return route.continue();
   });
   check((await page.goto(first.origin+'/',{waitUntil:'load'}))?.status()===200,'THIRD_PARTY_NAVIGATION');
   check(await page.locator('h1').innerText()==='Checkout available'&&failures.length===1&&
    failures[0].origin===third.origin&&failures[0].status===503,'THIRD_PARTY_ATTRIBUTION');
   return {attribution:'third-party',status:503,merchantPageAvailable:true,impact:'optional-script'};
  }finally{await context.close();}
 }finally{if(first)await first.close();await third.close();}
}
export async function runLocalPerformanceCoverage(input={}){
 if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).some(k=>k!=='ids'))throw Error('LAB_PLAN_INVALID');
 const selected=input.ids??ids;
 if(!Array.isArray(selected)||!selected.length||new Set(selected).size!==selected.length||
  selected.some(id=>!ids.includes(id)))throw Error('LAB_PLAN_INVALID');
 let browser;try{browser=await chromium.launch({headless:true});}catch{
  return {version:1,scope:'owned-synthetic-chromium-lab',complete:false,independentlyCertified:false,releaseAuthorized:false,
   rows:selected.map(id=>({id,status:'blocked',reason:'CHROMIUM_UNAVAILABLE'}))};
 }
 const rows=[];
 try{
  let runs,summary;
  for(const id of selected){
   try{
    let result;
    if(id==='ECJA-T100')result=await thirdParty(browser);
    else{
     if(!runs){runs=await samples(browser);summary=summarizeLab(runs,thresholds);}
     const key={'ECJA-T096':'lcp','ECJA-T097':'cls','ECJA-T098':'ttfb'}[id];
     if(key){check(!summary.findings.some(f=>f.metric===key),'LAB_BUDGET_EXCEEDED');
      result={metric:key,median:summary.medians[key],threshold:thresholds[key],samples:runs.length};}
     else if(id==='ECJA-T099'){
      const oracle=summarizeLab([{lcp:100,cls:0,ttfb:100},{lcp:200,cls:0,ttfb:200},{lcp:900,cls:0,ttfb:900}],thresholds);
      check(oracle.medians.lcp===200&&oracle.medians.ttfb===200&&summary.sampleCount===3,'LAB_MEDIAN');
      result={samples:3,medians:summary.medians,oracleMedian:200};
     }else{
      result=labMetricProvenance(summary);
      check(result.fieldData===false&&result.fieldInp===null&&!result.metrics.includes('inp'),'FIELD_INP_CLAIM');
     }
    }
    const evidence={caseId:id,scope:'owned-synthetic-chromium-lab',result,cleanupVerified:true};
    rows.push({id,status:'observed-local',evidence:{...evidence,sha256:sha(evidence)}});
   }catch(error){rows.push({id,status:'failed',reason:/^[A-Z_]+$/.test(error.message)?error.message:'LAB_OBSERVATION_FAILED'});}
  }
 }finally{await browser.close();}
 return {version:1,scope:'owned-synthetic-chromium-lab',complete:rows.every(r=>r.status==='observed-local'),
  independentlyCertified:false,releaseAuthorized:false,rows};
}
