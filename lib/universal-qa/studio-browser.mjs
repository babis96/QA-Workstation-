import { assertFixtureTarget } from '../qbe-execution-gateway.mjs';
import { assertAdmission, digest, freeze, identifier } from './contracts.mjs';
import { validateStudioScenario } from './studio-scenario.mjs';
import { observation, summarize } from './results.mjs';
import { installScopedGuard, assertBrowserMatrix } from './transport.mjs';

const errorCode = e => /^UQA_[A-Z0-9_]+$/.test(e?.message || '') ? e.message : 'UQA_STUDIO_DRIVER';
const normalizeText = s => s.replace(/\s+/g,' ').trim();

// Each case receives a fresh browser context. Only exact test IDs and
// explicitly scoped loopback paths are supported.
export async function executeLocalStudio({browser,plan,grant,run,engine=null,isStopped=()=>false,transport=null}) {
  identifier(run);
  if(grant.environment!=='fixture')throw Error('UQA_FIXTURE_REQUIRED');
  assertFixtureTarget(grant.origin);
  assertBrowserMatrix(plan,browser,engine);
  if(plan.cases.some(c=>c.executable&&c.capability!=='studio'))throw Error('UQA_STUDIO_DRIVER_MISMATCH');
  const results=[],evidence=[];
  const usage={requests:0,bytes:0,pages:0,startedAt:Date.now()};
  const limits={pages:20,requests:150,bytes:5_000_000,durationMs:30000};
  for(const c of plan.cases){
    const base={tenant:grant.tenant,project:grant.project,run,caseId:c.id,step:0,
      expected:0,comparator:'equals'};
    if(!c.executable){results.push(observation({...base,state:'blocked',reason:c.blockedReason}));continue;}
    const admit=()=>{
      if(isStopped()||usage.exhausted||Date.now()-usage.startedAt>=limits.durationMs)throw Error('UQA_STOPPED');
      return assertAdmission(plan,grant,{url:grant.origin+c.path,action:'validate'});
    };
    let context,page;const trace=[];let failure=null,mismatches=0;
    try{
      validateStudioScenario(c.scenario,grant.paths);
      if(c.scenario.steps[0].path!==c.path)throw Error('UQA_STUDIO_PATH');
      admit();context=await browser.newContext({serviceWorkers:'block',acceptDownloads:false});
      await installScopedGuard({transport,context,origin:grant.origin,limits,isStopped,usage,
        authorize:req=>{
          try {
            admit();
            const u=new URL(req.url());
            return ['GET','HEAD'].includes(req.method()) && u.origin===grant.origin && !u.search && !u.hash &&
              c.scenario.steps.some(s=>s.op==='goto'&&s.path===u.pathname);
          } catch {return false;}
        }});
      page=await context.newPage();
      for(const [index,s] of c.scenario.steps.entries()){
        admit();
        const timeout=Math.max(1,Math.min(2000,limits.durationMs-(Date.now()-usage.startedAt)));
        let passed=true;
        if(s.op==='goto'){
          const response=await page.goto(grant.origin+s.path,{waitUntil:'domcontentloaded',timeout});
          passed=!!response&&response.status()<400;
        }else{
          const el=page.getByTestId(s.target),count=await el.count();
          if(s.op==='expectVisible'&&count===0)passed=s.value===false;
          else{
            if(count!==1)throw Error('UQA_STUDIO_TARGET');
            if(s.op==='click')await el.click({timeout});
            else if(s.op==='fill')await el.fill(c.scenario.variables[s.variable],{timeout});
            else if(s.op==='select')await el.selectOption(c.scenario.variables[s.variable],{timeout});
            else if(s.op==='check')await el.setChecked(s.value,{timeout});
            else if(s.op==='expectVisible')passed=(await el.isVisible())===s.value;
            else if(s.op==='expectText')passed=normalizeText(await el.innerText({timeout}))===normalizeText(s.value);
            else if(s.op==='expectValue')passed=(await el.inputValue({timeout}))===c.scenario.variables[s.variable];
            else throw Error('UQA_STUDIO_STEP');
          }
        }
        trace.push({index,op:s.op,passed});
        if(!passed){mismatches++;break;}
      }
    }catch(e){failure=errorCode(e);}
    finally{try{await context?.close();}catch{failure='UQA_STUDIO_CLEANUP';}}
    const receipt={planDigest:plan.digest,caseId:c.id,trace,complete:!failure&&trace.length===c.scenario.steps.length,
      failure};
    const id='ev-'+digest(receipt);evidence.push({...receipt,id});
    if(failure)results.push(observation({...base,state:'inconclusive',reason:failure,evidence:[id]}));
    else results.push(observation({...base,actual:mismatches,evidence:[id]}));
  }
  return freeze({results,evidence,summary:summarize(results),usage:{...usage},
    limitations:['Owned fixture only; reviewed test IDs and synthetic variables.']});
}
