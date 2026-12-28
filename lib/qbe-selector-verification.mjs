import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';
import {withReservedRunner} from './qbe-reserved-runner.mjs';
import {assertFixtureTarget} from './qbe-execution-gateway.mjs';
import {inspectLocator,inspectSelector,diagnoseSelectorFailure,createHealingProposal,
 checkHealingProposal,recordHealingValidation} from './competitive-selectors.mjs';

const targetHash=url=>createHash('sha256').update(url.href).digest('hex');
export async function verifyFixtureSelectors(target,candidates){
 if(!candidates||typeof candidates!=='object'||Array.isArray(candidates)||Object.keys(candidates).length>5)
  throw Error('invalid_candidates');
 for(const [field,c] of Object.entries(candidates))
  if(!['search','product','add','cart','checkout'].includes(field)||typeof c?.selector!=='string'||
   !c.selector.trim()||c.selector.length>300)throw Error('invalid_candidate');
 return withReservedRunner(target,async runner=>{
  const browser=await chromium.launch();
  try{
   const context=await browser.newContext({serviceWorkers:'block'});await runner.guard(context);
   const page=await context.newPage(),response=await page.goto(target,{waitUntil:'domcontentloaded'});
   if(!response?.ok())throw Error('fixture_navigation_failed');
   const results={};
   for(const [field,c] of Object.entries(candidates)){
    const probe=await inspectLocator(page,c.selector);
    results[field]={selector:c.selector,visibleCount:probe.visibleCount,
     status:probe.actionable?'unique_visible':probe.count>1?'ambiguous':probe.count===0?'missing':'blocked',
     source:'chromium_fixture_dom',functionalVerified:false};
   }
   return results;
  }finally{await browser.close();}
 });
}
// Inspect only. A failed operation is never retried here.
export async function proposeFixtureHealing(page,request){
 const url=assertFixtureTarget(page.url());
 if(url.search||url.hash||targetHash(url)!==request?.targetDigest)throw Error('HEALING_TARGET_MISMATCH');
 const inspection=await inspectSelector(page,request.fingerprint);
 const diagnosis=diagnoseSelectorFailure(inspection,request.failure);
 return {diagnosis,proposal:diagnosis==='locator-drift'?createHealingProposal({...request,inspection}):null};
}
// Each attempt uses a new browser and context, with scripts and non-document
// requests disabled. Only the exact loopback document may be requested.
export async function validateFixtureSelectorHealing(target,proposal,{attempts=1,executablePath,recorder}={}){
 const body=checkHealingProposal(proposal),url=assertFixtureTarget(target);
 if(url.search||url.hash||targetHash(url)!==body.targetDigest||!recorder?.recorderId||!recorder.privateKey||
  !Number.isSafeInteger(attempts)||attempts<1||attempts>3)throw Error('HEALING_VALIDATION_SCOPE');
 for(let attempt=0;attempt<attempts;attempt++){
  const result=await withReservedRunner(url.href,async runner=>{
   if(!isDeepStrictEqual(runner.scope,body.scope))throw Error('HEALING_VALIDATION_SCOPE');
   const browser=await chromium.launch(executablePath?{executablePath}:{});
   try{
    const context=await browser.newContext({serviceWorkers:'block',acceptDownloads:false,javaScriptEnabled:false});
    let unexpected=false;
    context.on('request',request=>{
     if(request.url()!==url.href||request.method()!=='GET'||!request.isNavigationRequest())unexpected=true;
    });
    await runner.guard(context,{pageLimit:1,requestLimit:1,authorizeRequest:request=>
     request.url()===url.href&&request.method()==='GET'&&request.isNavigationRequest()});
    const page=await context.newPage(),response=await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:15000});
    if(!response?.ok()||page.url()!==url.href||unexpected)throw Error('HEALING_VALIDATION_DOCUMENT');
    const inspection=await inspectSelector(page,{...body.fingerprint,selector:body.candidate});
    runner.check();
    return inspection.status==='unchanged'?recordHealingValidation(proposal,{
     selector:body.candidate,inspection,readOnly:true,freshContext:true},recorder):null;
   }finally{await browser.close();}
  },{requireTargetBinding:true});
  if(result)return result;
 }
 throw Error('HEALING_VALIDATION_FAILED');
}
