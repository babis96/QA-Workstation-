import { assertFixtureTarget } from '../qbe-execution-gateway.mjs';
import { assertAdmission, digest, freeze, identifier } from './contracts.mjs';
import { observation, summarize } from './results.mjs';
import { formCases } from './forms.mjs';
import { installScopedGuard,assertBrowserMatrix } from './transport.mjs';

function fieldMetadata(el) {
  return {type:el.tagName==='TEXTAREA'?'textarea':el.type,required:el.required,
    disabled:el.disabled,readOnly:el.readOnly,minLength:el.minLength??-1,maxLength:el.maxLength??-1,
    min:el.getAttribute('min'),max:el.getAttribute('max'),step:el.getAttribute('step'),
    pattern:el.hasAttribute('pattern'),multiple:el.multiple||false,
    numericValueBase:el.type==='number'&&!el.hasAttribute('min')&&el.hasAttribute('value')};
}
// Exercises native validation in a disposable local browser context. Never submits a form.
export async function auditLocalForms({browser,plan,grant,run,engine=null,isStopped=()=>false,transport=null}) {
  identifier(run);
  if(grant.environment!=='fixture')throw Error('UQA_FIXTURE_REQUIRED');
  assertBrowserMatrix(plan,browser,engine);
  assertFixtureTarget(grant.origin);
  if(plan.cases.some(c=>c.executable&&(c.capability!=='forms'||c.steps.some(s=>s.action!=='validate'))))
    throw Error('UQA_FORM_DRIVER_MISMATCH');
  const admit=url=>{
    if(isStopped())throw Error('UQA_STOPPED');
    return assertAdmission(plan,grant,{url,action:'validate'});
  };
  for(const c of plan.cases.filter(c=>c.executable))admit(grant.origin+c.path);
  const context=await browser.newContext({serviceWorkers:'block'}),cache=new Map(),results=[],evidence=[];
  const usage={requests:0,bytes:0,pages:0,startedAt:Date.now()};
  try{
    await installScopedGuard({transport,context,origin:grant.origin,
      limits:{pages:20,requests:150,bytes:5_000_000,durationMs:30000},isStopped,usage,
      authorize:req=>{try{return ['GET','HEAD'].includes(req.method())&&admit(req.url());}catch{return false;}}});
    for(const c of plan.cases) {
      if(c.executable&&!cache.has(c.path)){
        let page;
        try{
          admit(grant.origin+c.path);
          page=await context.newPage();
          const response=await page.goto(grant.origin+c.path,{waitUntil:'domcontentloaded',timeout:10000});
          if(!response||response.status()>=400)throw Error('document_unavailable');
          const fields=page.locator('form input, form textarea'), count=await fields.count();
          const checks=[];let blocked=count>30?count-30:0;
          for(let i=0;i<Math.min(count,30);i++){
            admit(grant.origin+c.path);
            const field=fields.nth(i), meta=await field.evaluate(fieldMetadata);
            if(meta.disabled||meta.readOnly||meta.type==='hidden')continue;
            if(meta.pattern||meta.multiple||meta.numericValueBase||meta.type==='date'||
              (['email','url'].includes(meta.type)&&(meta.minLength>=0||meta.maxLength>=0))){
              blocked++;continue;
            }
            let cases;
            try{cases=formCases(meta);}catch{blocked++;continue;}
            if(!cases.length){blocked++;continue;}
            for(const item of cases){
              if(checks.length>=200||Date.now()-usage.startedAt>=30000){blocked++;break;}
              admit(grant.origin+c.path);
              try{
                if(meta.type==='checkbox')await field.setChecked(item.value,{timeout:1000});
                else await field.fill(item.value,{timeout:1000});
                const seen=await field.evaluate(el=>({valid:el.checkValidity(),length:el.value.length}));
                // Browsers may prevent entry beyond maxlength rather than mark the field invalid.
                const prevented=item.name==='aboveMax'&&seen.length<=meta.maxLength;
                checks.push({field:i,case:item.name,expected:item.valid,actual:seen.valid,
                  matched:prevented||seen.valid===item.valid});
              }catch{blocked++;}
            }
          }
          const receipt={path:c.path,checks,blocked};
          const id='ev-'+digest(receipt);evidence.push({...receipt,id});
          cache.set(c.path,{id,blocked,count:checks.length,mismatches:checks.filter(x=>!x.matched).length});
        }catch{cache.set(c.path,{error:true});}
        finally{await page?.close();}
      }
      const rec=cache.get(c.path);
      for(const [step,s] of c.steps.entries()){
        const base={tenant:grant.tenant,project:grant.project,run,caseId:c.id,step,expected:s.expected,comparator:s.compare};
        if(!c.executable)results.push(observation({...base,state:'blocked',reason:c.blockedReason}));
        else if(rec?.error)results.push(observation({...base,state:'error',reason:'form_driver_or_document'}));
        else if(!rec?.count||rec.blocked&&!rec.mismatches)
          results.push(observation({...base,state:'inconclusive',reason:'form_coverage_incomplete'}));
        else results.push(observation({...base,actual:rec.mismatches,evidence:[rec.id]}));
      }
    }
    return freeze({results,evidence,summary:summarize(results),usage:{...usage},limitations:['native fields only','no submissions']});
  }finally{await context.close();}
}
