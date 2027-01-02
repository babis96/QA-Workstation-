import { assertFixtureTarget } from '../qbe-execution-gateway.mjs';
import { assertAdmission,digest,freeze,identifier } from './contracts.mjs';
import { validateResponsiveScenario } from './responsive-spec.mjs';
import { assertBrowserMatrix,installScopedGuard } from './transport.mjs';
import { observation,summarize } from './results.mjs';

// Measure horizontal clipping in an owned fixture at explicitly pinned viewport sizes.
export async function executeLocalResponsive({browser,plan,grant,run,engine=null,isStopped=()=>false,transport=null}){
  identifier(run);if(grant.environment!=='fixture')throw Error('UQA_FIXTURE_REQUIRED');
  assertFixtureTarget(grant.origin);assertBrowserMatrix(plan,browser,engine);
  if(plan.cases.some(c=>c.executable&&c.capability!=='responsive'))throw Error('UQA_RESPONSIVE_DRIVER');
  if(plan.cases.filter(c=>c.executable).reduce((n,c)=>n+c.scenario.viewports.length,0)>40)
    throw Error('UQA_RESPONSIVE_LIMIT');
  const results=[],evidence=[],usage={requests:0,bytes:0,pages:0,startedAt:Date.now()};
  const limits={pages:20,requests:150,bytes:5_000_000,durationMs:30000};
  const admit=path=>{
    if(isStopped()||usage.exhausted||Date.now()-usage.startedAt>=limits.durationMs)throw Error('UQA_STOPPED');
    return assertAdmission(plan,grant,{url:grant.origin+path,action:'validate'});
  };
  const context=await browser.newContext({serviceWorkers:'block',acceptDownloads:false});
  try{
    await installScopedGuard({transport,context,origin:grant.origin,limits,isStopped,usage,
      authorize:req=>{try{
        const u=new URL(req.url());
        if(!['GET','HEAD'].includes(req.method())||u.origin!==grant.origin||u.search||u.hash||
          !plan.cases.some(c=>c.executable&&c.path===u.pathname))return false;
        return admit(u.pathname);
      }catch{return false;}}});
    for(const c of plan.cases){
      const base={tenant:grant.tenant,project:grant.project,run,caseId:c.id,step:0,expected:0,comparator:'equals'};
      if(!c.executable){results.push(observation({...base,state:'blocked',reason:c.blockedReason}));continue;}
      let page;const measurements=[];let failure=false;
      try{
        validateResponsiveScenario(c.scenario);admit(c.path);page=await context.newPage();
        for(const v of c.scenario.viewports){
          admit(c.path);await page.setViewportSize({width:v.width,height:v.height});
          const response=await page.goto(grant.origin+c.path,{waitUntil:'domcontentloaded',timeout:10000});
          if(!response||response.status()>=400)throw Error('UQA_DOCUMENT');
          const metrics=await page.evaluate(()=>{
            const width=document.documentElement.clientWidth;
            const scrollWidth=Math.max(document.documentElement.scrollWidth,document.body?.scrollWidth||0);
            let clippedControls=0;
            for(const el of document.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,[role=button]')){
              const r=el.getBoundingClientRect(),style=getComputedStyle(el);
              if(!r.width||!r.height||style.visibility==='hidden'||style.display==='none')continue;
              if(r.left< -1||r.right>width+1)clippedControls++;
            }
            return {horizontalOverflow:Math.max(0,scrollWidth-width),clippedControls};
          });
          if(!Number.isSafeInteger(metrics.horizontalOverflow)||!Number.isSafeInteger(metrics.clippedControls))
            throw Error('UQA_RESPONSIVE_METRICS');
          measurements.push({width:v.width,height:v.height,...metrics,
            matched:metrics.horizontalOverflow<=v.maxHorizontalOverflow&&metrics.clippedControls<=v.maxClippedControls});
        }
      }catch{failure=true;}
      finally{try{await page?.close();}catch{failure=true;}}
      const receipt={planDigest:plan.digest,caseId:c.id,measurements,complete:!failure};
      const id='ev-'+digest(receipt);evidence.push({...receipt,id});
      if(failure)results.push(observation({...base,state:'inconclusive',reason:'responsive_driver_or_budget',evidence:[id]}));
      else results.push(observation({...base,actual:measurements.filter(m=>!m.matched).length,evidence:[id]}));
    }
    return freeze({results,evidence,summary:summarize(results),usage:{...usage},
      limitations:['Viewport layout checks on local fixtures; device emulation and visual review are not included.']});
  }finally{await context.close();}
}
