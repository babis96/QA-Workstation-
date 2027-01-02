import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { assertFixtureTarget } from '../qbe-execution-gateway.mjs';
import { assertAdmission, digest, freeze, identifier } from './contracts.mjs';
import { observation, summarize } from './results.mjs';
import { installScopedGuard,assertBrowserMatrix } from './transport.mjs';

const require=createRequire(import.meta.url);
async function axeSource() {
  let path=process.env.AXE_CORE_PATH;
  if(!path) {
    try { path=require.resolve('axe-core/axe.min.js'); }
    catch {
      const wrapper=require.resolve('@axe-core/playwright');
      path=require.resolve('axe-core/axe.min.js',{paths:[dirname(wrapper),join(dirname(wrapper),'..')]});
    }
  }
  return readFile(path,'utf8');
}
function collectVitals() {
  const data={lcp:null,cls:0};
  let first=0,last=0,session=0;
  Object.defineProperty(window,'__uqaVitals',{value:data});
  try { new PerformanceObserver(list=>{
    for(const entry of list.getEntries())data.lcp=entry.startTime;
  }).observe({type:'largest-contentful-paint',buffered:true}); } catch {}
  try { new PerformanceObserver(list=>{
    for(const entry of list.getEntries())if(!entry.hadRecentInput){
      if(session && entry.startTime-last<1000 && entry.startTime-first<5000)session+=entry.value;
      else {first=entry.startTime;session=entry.value;}
      last=entry.startTime;data.cls=Math.max(data.cls,session);
    }
  }).observe({type:'layout-shift',buffered:true}); } catch { data.cls=null; }
}
// Automated accessibility and synthetic navigation timing for loopback fixtures only.
export async function auditLocalQuality({browser,plan,grant,run,engine=null,isStopped=()=>false,transport=null}) {
  identifier(run);
  if(grant.environment!=='fixture')throw Error('UQA_FIXTURE_REQUIRED');
  assertBrowserMatrix(plan,browser,engine);
  assertFixtureTarget(grant.origin);
  if(plan.cases.some(c=>c.executable&&!['accessibility','performance'].includes(c.capability)))
    throw Error('UQA_QUALITY_DRIVER_MISMATCH');
  const paths=plan.cases.filter(c=>c.executable).map(c=>c.path);
  const admit=url=>{
    if(isStopped())throw Error('UQA_STOPPED');
    return assertAdmission(plan,grant,{url,action:'read'});
  };
  for(const path of paths)admit(grant.origin+path);
  const source=plan.cases.some(c=>c.executable&&c.capability==='accessibility')?await axeSource():null;
  const context=await browser.newContext({serviceWorkers:'block'}),cache=new Map(),results=[],evidence=[];
  const usage={requests:0,bytes:0,pages:0,startedAt:Date.now()};
  try{
    await context.addInitScript(collectVitals);
    await installScopedGuard({transport,context,origin:grant.origin,
      limits:{pages:20,requests:150,bytes:5_000_000,durationMs:30000},isStopped,usage,
      authorize:req=>{try{return ['GET','HEAD'].includes(req.method())&&admit(req.url());}catch{return false;}}});
    for(const c of plan.cases){
      let actual,reason,state;
      if(!c.executable){state='blocked';reason=c.blockedReason;}
      else if(isStopped()||usage.exhausted){state='blocked';reason='stopped_or_budget';}
      else {
        const key=c.path+'|'+c.capability;
        if(!cache.has(key)){
          let page,details,failedRequests=0;
          try{
            admit(grant.origin+c.path);
            page=await context.newPage();
            page.on('requestfailed',()=>failedRequests++);
            const response=await page.goto(grant.origin+c.path,{waitUntil:'load',timeout:10000});
            if(!response||response.status()>=400)throw Error('document_unavailable');
            if(c.capability==='accessibility'){
              await page.addScriptTag({content:source});
              const scan=await page.evaluate(async()=>window.axe.run(document,{
                runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}
              }));
              actual={a11yViolations:scan.violations.length,a11yIncomplete:scan.incomplete.length};
              details={violations:scan.violations.map(v=>({rule:v.id,impact:v.impact,nodes:v.nodes.length})),
                incomplete:scan.incomplete.map(v=>({rule:v.id,nodes:v.nodes.length})),scope:'automated WCAG 2 A/AA and 2.1 A/AA'};
            }else{
              await page.waitForTimeout(100);
              actual=await page.evaluate(()=>{
                const n=performance.getEntriesByType('navigation')[0],v=window.__uqaVitals;
                return {loadMs:n&&n.loadEventEnd>0?n.loadEventEnd-n.startTime:null,
                  ttfbMs:n?n.responseStart-n.startTime:null,lcpMs:v?.lcp??null,cls:v?.cls??null};
              });
            }
            const receipt={path:c.path,capability:c.capability,actual,details:details||null};
            const evidenceId='ev-'+digest(receipt);
            evidence.push({...receipt,id:evidenceId});
            cache.set(key,failedRequests?{state:'inconclusive',reason:'resources_unavailable'}:{actual,evidenceId});
          }catch{cache.set(key,{state:'error',reason:'quality_driver_or_document'});}
          finally{await page?.close();}
        }
        ({actual,state,reason}=cache.get(key));
      }
      for(const [step,s] of c.steps.entries()){
        const base={tenant:grant.tenant,project:grant.project,run,caseId:c.id,step,expected:s.expected,comparator:s.compare};
        if(state)results.push(observation({...base,state,reason}));
        else if(actual[s.target]===null||actual[s.target]===undefined)
          results.push(observation({...base,state:'inconclusive',reason:'metric_unavailable'}));
        else results.push(observation({...base,actual:actual[s.target],evidence:[cache.get(c.path+'|'+c.capability).evidenceId]}));
      }
    }
    return freeze({results,evidence,summary:summarize(results),usage:{...usage},
      limitations:['automated accessibility only','synthetic timing only','field INP not measured']});
  }finally{await context.close();}
}
