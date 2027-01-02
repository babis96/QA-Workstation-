import workTime from './qbe-work-time.cjs';
import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {chromium,firefox,webkit} from 'playwright';
import {withReservedRunner} from './qbe-reserved-runner.mjs';
import {assertFixtureTarget} from './qbe-execution-gateway.mjs';
import {evaluateAction} from './onboarding/permission-guard.mjs';
import {renderLocalizedPremium as renderPremium} from '../dashboard/render-localized-premium.mjs';
import {formatMinor} from '../dashboard/monetary-value.mjs';
import {sha} from './phase-eh-gates.mjs';
import delivery from './qbe-delivery.cjs';
import privatePath from './qbe-private-path.cjs';
import {detectBusiness} from './phase-eh-business.mjs';
import {discoverFixture,resolveReadSelector,inspectCookieDecision,applyCookieDecision} from './phase-eh-discovery.mjs';
import onboarding from './qbe-onboarding.cjs';
import orderScope from './fixture-order-scope.cjs';
import {assertPublicMetadata} from './phase-eh-export-audit.mjs';
import {assertClientArtifactText,assertClientPdfPrivacy,assertClientDeliveryPdfs} from './client-artifact-privacy.mjs';
import {sealFixtureCapture,verifyFixtureCapture} from './scoped-evidence.mjs';
import evidenceReceipts from './evidence-receipt.cjs';
import {verifySignedFixturePackage} from './signed-fixture-package.mjs';
import {validateFixtureOracle,requireFixtureObservations} from './fixture-business-oracle.mjs';
import {productGateDecision} from './product-gate-attestation.mjs';
import {requireFixtureEnvironment,createFixtureResourceAdmission} from './fixture-resource-grants.mjs';
import {fixtureViewports,fixtureProfile,fixtureIdentity,viewportKey} from './fixture-viewports.mjs';
import {fixtureFailureReason,fixtureObservationOutcome} from './fixture-outcomes.mjs';
import {captureMaskedFixture} from './fixture-screenshot.mjs';
import {fixtureBatchBudgetSnapshot} from './fixture-batch-budget.mjs';
import {cleanText} from './phase-privacy.mjs';
import {summarizeFixtureFindings,compareFixtureFindings,fixtureRetestComparable} from './competitive-retest.mjs';
import localPolicy from './qbe-local-policy.cjs';
import fixtureModel from './fixture-result-model.cjs';
import {findingAssessmentDigest,verifyFindingAssessment} from './finding-assessment.mjs';
import {buildFindingReviewDesk,renderFindingReviewDesk} from './finding-review-desk.mjs';
import intakeBinding from './fixture-intake-binding.cjs';
import deliveryReviews from './qbe-delivery-reviews.cjs';
const types={chromium,firefox,webkit};
const fixtureAuditBindings=new WeakMap();
function fixtureAuditFingerprint(audit){
 if(!audit||!Array.isArray(audit.images))throw Error('FIXTURE_RETEST_BINDING_INVALID');
 const images=audit.images.map(image=>{
  if(!image||!Buffer.isBuffer(image.bytes))throw Error('FIXTURE_RETEST_BINDING_INVALID');
  return {record:image.record,signature:image.signature,signedReceipt:image.signedReceipt,bytesSha256:sha(image.bytes)};
 });
 return sha(JSON.stringify({...audit,images}));
}
export function assertFixtureAuditIntegrity(audit){
 const binding=fixtureAuditBindings.get(audit);
 if(!binding||binding.digest!==fixtureAuditFingerprint(audit))throw Error('FIXTURE_RETEST_BINDING_INVALID');
 return true;
}
function copyFixtureAudit(audit){
 return {...structuredClone({...audit,images:[]}),images:audit.images.map(image=>({
  record:structuredClone(image.record),signature:image.signature,bytes:Buffer.from(image.bytes),
  ...(image.signedReceipt?{signedReceipt:structuredClone(image.signedReceipt)}:{})
 }))};
}

const validVersion=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const validId=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
function checkedScope(scope){
 if(!scope||Object.keys(scope).sort().join(',')!=='orderId,runId,tenantId'||
  !['tenantId','orderId','runId'].every(k=>validId(scope[k])))throw Error('INVALID_SCOPE');
 return scope;
}
function validateCases(cases){
 if(!Array.isArray(cases)||!cases.length||cases.length>10||new Set(cases.map(c=>c.id)).size!==cases.length||
  cases.some(c=>!validId(c.id)||typeof c.path!=='string'||!/^\/[a-zA-Z0-9/_-]*$/.test(c.path)||
   typeof c.selector!=='string'||!c.selector.length||c.selector.length>300))throw Error('INVALID_CASES');
 for(const [index,c] of cases.entries()){
  if(c.business)validateFixtureOracle(c.business);
  const transition=c.transition;
  if(transition!==undefined&&(!transition||Object.keys(transition).sort().join(',')!=='fromCaseId,selector'||
   index===0||transition.fromCaseId!==cases[index-1].id||typeof transition.selector!=='string'||
   !transition.selector.trim()||transition.selector.length>300))throw Error('INVALID_JOURNEY_TRANSITION');
  const choice=c.cookieDecision;
  if(choice!==undefined&&(!choice||Object.keys(choice).sort().join(',')!=='decision,selector'||
   !['accept','reject'].includes(choice.decision)||typeof choice.selector!=='string'||
   !choice.selector.trim()||choice.selector.length>300))throw Error('INVALID_COOKIE_DECISION');
 }
}
async function journeyLink(page,c,root,previous){
 if(!c.transition)return null;
 const from=new URL(previous.path,root).href,to=new URL(c.path,root).href;
 const link=page.locator(c.transition.selector);
 if(page.url()!==from||await link.count()!==1||!await link.isVisible()||
  !await link.evaluate((el,to)=>el.localName==='a'&&!el.hasAttribute('download')&&
   (!el.target||el.target==='_self')&&el.href===to,to))throw Error('JOURNEY_TRANSITION_MISMATCH');
 return {link,to};
}
function ruleConfirmations(cases){
 return cases.flatMap(c=>{
  if(!c.business)return [];
  const binding=validateFixtureOracle(c.business);
  return Object.keys(c.business.expected).sort().map(field=>{
   const expected=c.business.expected[field];
   const ruleDigest=sha(JSON.stringify([c.id,binding.reference,binding.revision,binding.digest,field,expected]));
   return {code:'business_rule_confirmation_required',status:'open',owner:'operator',
    caseId:c.id,reference:binding.reference,revision:binding.revision,field,expected,ruleDigest};
  });
 });
}
function authorizationDigest({scope,target,permission,cases,viewports,policyDigest}){
 // The optional fixture version is included in the approved permission digest.
 if(!validVersion(policyDigest))throw Error('QBE_POLICY_DIGEST_REQUIRED');
 if(permission?.storeVersionDigest!==undefined&&!validVersion(permission.storeVersionDigest))throw Error('FIXTURE_STORE_VERSION_INVALID');
 const oracleBindings=cases.filter(c=>c.business).map(c=>validateFixtureOracle(c.business));
 return delivery.canonicalScopeDigest(JSON.parse(JSON.stringify({scope,target:assertFixtureTarget(target).href,permission,cases,viewports:fixtureViewports(viewports),oracleBindings,policyDigest})));
}
function checkFixturePolicy(scope,store){
 checkedScope(scope);
 return localPolicy.bindFixturePolicy(scope,store);
}
function requireAcceptedFixtureBilling(store,scope,permission,cases){
 const plan=intakeBinding.requireFixtureIntake(store,scope,permission,cases);
 // Direct synthetic harnesses may operate without a customer intake.
 if(!plan)return;
 const account=store.getFixtureBilling(scope);
 if(!account||account.state!=='paid'||account.intakeDigest!==plan.digest||
  account.quoteDigest!==plan.quote.digest||account.amountCents!==plan.quote.priceCents||
  account.currency!==plan.currency||account.realPayment!==false||account.refundedCents!==0)
  throw Error('FIXTURE_BILLING_REQUIRED');
}
export async function prepareFixtureOrder({store,target,scope,permission,cases,viewports,executablePaths={}}){
 const {digest:policyDigest}=checkFixturePolicy(scope,store);validateCases(cases);fixtureViewports(viewports);
 const plan=intakeBinding.requireFixtureIntake(store,scope,permission,cases),assignmentScope=orderScope.fixtureOrderScope(plan,scope,cases);
 if(store.isExecutionStopped())throw Error('QBE_EXECUTION_STOPPED');
 requireFixtureEnvironment(permission,target);
 const allowed=evaluateAction(permission,{url:target,scope,method:'GET'});
 if(!allowed.allowed)throw Error('PERMISSION_DENIED_'+allowed.reason);
 const digest=authorizationDigest({scope,target,permission,cases,viewports,policyDigest});
 const prior=store.getOnboardingResult(scope);
 if(prior){
  if(prior.authorizationDigest!==digest||JSON.stringify(prior.quote?.scope)!==JSON.stringify(assignmentScope))throw Error('ONBOARDING_SCOPE_CHANGED');
  return prior;
 }
 const authorizeRequest=createFixtureResourceAdmission(permission,target,{purpose:'preflight',scope,store,digest});
 const discovery=await discoverFixture(target,{limit:1,executablePath:executablePaths.chromium,authorizeRequest,policyDigest,journal:{store,scope,bindingDigest:digest,resume:true}});
 if(discovery.errors.length||!discovery.pages.length)throw Error('ONBOARDING_PREFLIGHT_FAILED');
 let verified=true;
 await withReservedRunner(target,async runner=>{
  const browser=await chromium.launch(executablePaths.chromium?{executablePath:executablePaths.chromium}:{});
  try{
   const context=await browser.newContext({serviceWorkers:'block'});await runner.guard(context,{authorizeRequest});
   const page=await context.newPage();
   for(const [index,c] of cases.entries()){
    if(store.isExecutionStopped())throw Error('QBE_EXECUTION_STOPPED');
    const url=new URL(c.path,assertFixtureTarget(target)).href;
    const grant=evaluateAction(permission,{url,scope,method:'GET'});
    if(!grant.allowed)throw Error('PERMISSION_DENIED_'+grant.reason);
    if(c.transition)await journeyLink(page,c,assertFixtureTarget(target).href,cases[index-1]);
    const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:10000});
    if(!response?.ok()||await page.locator(c.selector).count()!==1||
     !await page.locator(c.selector).isVisible()){verified=false;break;}
    if(c.cookieDecision)await inspectCookieDecision(page,target,c.cookieDecision);
   }
  }finally{await browser.close();}
 },{minimumRequests:cases.length,expectedPolicyDigest:policyDigest});
 const currentPlan=intakeBinding.requireFixtureIntake(store,scope,permission,cases);
 if(currentPlan?.digest!==plan?.digest||JSON.stringify(orderScope.fixtureOrderScope(currentPlan,scope,cases))!==JSON.stringify(assignmentScope))throw Error('ONBOARDING_SCOPE_CHANGED');
 const draft=onboarding.prepareOnboarding({scope:assignmentScope,authorityVerified:true,
  preflightPassed:true,selectorsVerified:verified,
  businessRulesVerified:cases.every(c=>!c.business||!!c.business.expected)});
 localPolicy.readPolicySnapshot(policyDigest);
 intakeBinding.requireFixtureIntake(store,scope,permission,cases);
 const record={...draft,exceptions:[...draft.exceptions,...ruleConfirmations(cases)],
  state:'operator_review_required',liveAuthorized:false,executionAuthorized:false,
  authorizationDigest:digest,preflightVerified:verified,
  discovery:{platform:discovery.platform.platform,observedPages:discovery.pages.length,truncated:discovery.truncated,
   cases:discovery.cases.map(({testId,status,missingPrerequisites,executionAuthorized})=>({testId,status,missingPrerequisites,executionAuthorized}))}};
 store.saveOnboardingResult(scope,record);
 if(!record.quote||!verified)throw Error('ONBOARDING_PREFLIGHT_FAILED');
 return record;
}
export function assertFixtureOrderAuthorized({store,target,scope,permission,cases,viewports}){
 const {digest:policyDigest}=checkFixturePolicy(scope,store);validateCases(cases);fixtureViewports(viewports);
 intakeBinding.requireFixtureIntake(store,scope,permission,cases);
 const digest=authorizationDigest({scope,target,permission,cases,viewports,policyDigest});
 store.requireFixtureExecution(scope,digest);
 requireAcceptedFixtureBilling(store,scope,permission,cases);
 return digest;
}
export async function executeFixtureOrder({store,target,scope,permission,cases,viewports,executablePaths={},onProgress,batchBudget=null,evidenceSigner}){
 assertFixtureOrderAuthorized({store,target,scope,permission,cases,viewports});
 const record=store.getOnboardingResult(scope);
 const audit=await workTime.withMachineTime(store,scope,{sessionId:randomUUID(),stage:'fixture-audit'},
  ()=>auditFixture({store,target,scope,permission,cases,viewports,executablePaths,onProgress,batchBudget,evidenceSigner}));
 return {onboarding:record,audit};
}
// Each finding has its own authenticated capture identity, even when the
// same screenshot provides context for multiple observations.
function findingCaptures(row){
 if(row.status!=='unexpected')return [];
 const findings=row.findings?.length?row.findings:[{fingerprint:'selector'}];
 return findings.map(f=>({fingerprint:f.fingerprint,
  findingId:sha(JSON.stringify([row.findingId,f.fingerprint]))}));
}
const captureKey=(identity,fingerprint)=>JSON.stringify([identity,fingerprint]);
export async function auditFixture({store,target,scope,permission,cases,viewports,executablePaths={},onProgress,batchBudget=null,evidenceSigner}){
 if(!store)throw Error('fixture_execution_approval_required');
 const signer=evidenceSigner===undefined?null:evidenceReceipts.validateEvidenceSigner(evidenceSigner);
 validateCases(cases);
 intakeBinding.requireFixtureIntake(store,scope,permission,cases);
 const {digest:policyDigest}=checkFixturePolicy(scope,store);
 const grantDigest=authorizationDigest({scope,target,permission,cases,viewports,policyDigest});
 const storeVersionDigest=permission.storeVersionDigest??null;
 store.requireFixtureExecution(scope,grantDigest);
 requireAcceptedFixtureBilling(store,scope,permission,cases);
 checkedScope(scope);
 const root=assertFixtureTarget(target).href;
 if(!Array.isArray(cases)||!cases.length||cases.length>10||new Set(cases.map(c=>c.id)).size!==cases.length||
  cases.some(c=>!validId(c.id)||typeof c.path!=='string'||!new RegExp('^/[a-zA-Z0-9/_-]*$').test(c.path)||
   typeof c.selector!=='string'||c.selector.length>300))throw Error('INVALID_CASES');
 const dimensions=fixtureViewports(viewports);
 const caseDigest=delivery.canonicalScopeDigest({cases,viewports:dimensions});
 const oracleDigest=delivery.canonicalScopeDigest({bindings:cases.filter(c=>c.business).map(c=>({id:c.id,...validateFixtureOracle(c.business)}))});
 const targetDigest=sha(root);
 const scopeRevision=delivery.canonicalScopeDigest({scope,caseDigest,targetDigest});
 const sharedBudget={requests:0,bytes:0,pages:0,startedAt:Date.now()};
 const authorizeRequest=createFixtureResourceAdmission(permission,target,{purpose:'execution',scope,store,digest:grantDigest});
 const isStopped=()=>{try{store.requireFixtureExecution(scope,grantDigest);
  requireAcceptedFixtureBilling(store,scope,permission,cases);return false;}catch{return true;}};
 const results=[],images=[];
 const progress=row=>{
  try{onProgress?.({completed:results.length,total:cases.length*3*dimensions.length,
   percent:Math.round(results.length/(cases.length*3*dimensions.length)*100),engine:row.engine,
   caseId:row.id,identity:row.identity,viewport:row.viewport,status:row.status,
   outcomeKind:row.outcomeKind,reason:row.reason});}
  catch{throw Error('FIXTURE_PROGRESS_WRITE_FAILED');}
 };
 for(const [engine,type] of Object.entries(types))for(const viewport of dimensions){
  if(isStopped())throw Error('QBE_EXECUTION_STOPPED');
  try{await withReservedRunner(root,async runner=>{
   let browser;
   try{browser=await type.launch(executablePaths[engine]?{executablePath:executablePaths[engine]}:{});}
   catch{throw Error('ENGINE_UNAVAILABLE');}
   try{
    const context=await browser.newContext({serviceWorkers:'block',viewport});await runner.guard(context,{isStopped,authorizeRequest,pageLimit:permission.maxPages??20,...(batchBudget?{batchBudget}:{sharedBudget})});
    const page=await context.newPage();
    for(const [index,c] of cases.entries()){
     if(isStopped())throw Error('QBE_EXECUTION_STOPPED');
     store.requireFixtureExecution(scope,grantDigest);
     const url=new URL(c.path,root).href;
     const allowed=evaluateAction(permission,{url,scope,method:'GET'},{});
     if(!allowed.allowed)throw Error('PERMISSION_DENIED_'+allowed.reason);
     if(assertFixtureTarget(url).origin!==new URL(root).origin)throw Error('ORIGIN_MISMATCH');
     const identity=fixtureIdentity(engine,viewport,dimensions,c.id);
     let stage='navigation';
     try{
      if(c.transition){
       const {link,to}=await journeyLink(page,c,root,cases[index-1]);
       await Promise.all([page.waitForURL(to,{waitUntil:'domcontentloaded',timeout:10000}),link.click({timeout:10000})]);
       if(page.url()!==to)throw Error('JOURNEY_TRANSITION_MISMATCH');
      }else{
       const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:10000});
       if(!response?.ok())throw Error('NAVIGATION_FAILED');
      }
      if(c.cookieDecision){
       stage='cookie';
       // The exact choice is part of grantDigest. Consume its one-use claim before clicking.
       const claim='execution_cookie_'+sha(JSON.stringify([c.id,engine,viewport,c.cookieDecision])).slice(0,32);
       if(!store.claimFixtureResource(scope,grantDigest,claim,1))throw Error('COOKIE_DECISION_ALREADY_CLAIMED');
       await applyCookieDecision(page,root,{...c.cookieDecision,approved:true});
      }
      stage='selector';
      const selected=await resolveReadSelector(page,{primary:c.selector,alternatives:c.alternatives||[],fingerprint:c.fingerprint});
      const count=selected.selector?await page.locator(selected.selector).filter({visible:true}).count():0;
      let findings=[],financial=[],monetary={};
      if(c.business){
       stage='observation';
       const {expected,uiSelectors,apiPath}=c.business;
       if(!expected||!uiSelectors||!new RegExp('^/[a-zA-Z0-9/_-]+$').test(apiPath))throw Error('INVALID_BUSINESS_CASE');
       const observations=[];
       for(let repeat=0;repeat<2;repeat++){
        if(repeat){const reload=await page.reload({waitUntil:'domcontentloaded'});if(!reload?.ok())throw Error('REPLAY_FAILED');}
        const values=await page.evaluate(selectors=>Object.fromEntries(Object.entries(selectors).map(([field,selector])=>{
         const el=document.querySelector(selector);const value=el?.getAttribute('data-value');
         return [field,value===null||value===undefined?null:/^-?\d+$/.test(value)?Number(value):value];
        })),uiSelectors);
        const api=await page.evaluate(async p=>{const r=await fetch(p,{redirect:'error'});if(!r.ok)throw Error('API_FAILED');return r.json();},apiPath);
        for(const [source,observed] of [['ui',values],['api',api]])observations.push({captureId:source+'-'+repeat,source,scope,scenarioId:c.id,values:observed});
       }
       requireFixtureObservations(c.business,observations);
       findings=detectBusiness({scope,scenarioId:c.id,expected,observations});
       const context=values=>({currency:values?.currency??null,precision:values?.precision??null});
       monetary={expected:context(expected),ui:context(observations.find(o=>o.source==='ui')?.values),
        api:context(observations.find(o=>o.source==='api')?.values)};
       const labels={priceMinor:'price',subtotalMinor:'subtotal',discountMinor:'discount',shippingMinor:'shipping',taxMinor:'vat',totalMinor:'total'};
       for(const [field,label] of Object.entries(labels)){
        const ui=observations.find(o=>o.source==='ui')?.values[field],api=observations.find(o=>o.source==='api')?.values[field];
        if([expected[field],ui,api].every(n=>Number.isSafeInteger(n)&&n>=0))
         financial.push({field:label,expected:expected[field],ui,api,expectedContext:monetary.expected,
          uiContext:monetary.ui,apiContext:monetary.api});
       }
      }
      stage='selector';
      if(count!==1&&!findings.length)throw Error('SELECTOR_UNRESOLVED');
      const status=count===1&&!findings.length?'expected':'unexpected';
      const {outcomeKind,reason,causes}=fixtureObservationOutcome({visibleCount:count,findings});
      const apiFindings=findings.filter(f=>f.source==='api');
      const apiStatus=!c.business?null:apiFindings.some(f=>f.confirmed)?'failed':apiFindings.length?'blocked':'passed';
      const findingId=status==='unexpected'?sha(JSON.stringify([scopeRevision,identity,findings.map(f=>f.fingerprint).sort(),selected.status,count])):null;
      results.push({identity,id:c.id,engine,status,outcomeKind,reason,causes,findingId,apiStatus,viewport,visibleCount:count,selectorSource:selected.status,findings,financial,monetary,
       provenance:{urlDigest:sha(url),route:c.path,capturedAt:new Date().toISOString()}});
      if(status==='unexpected'){
       // Mask editable fields and explicitly marked private content before capture.
       // Only loopback fixtures are supported by this runner.
       stage='capture';
       const bytes=await captureMaskedFixture(page);
       for(const capture of findingCaptures(results.at(-1)))
        images.push(sealFixtureCapture({bytes,scope,scopeRevision,caseId:c.id,engine,viewport,findingId:capture.findingId,maskPolicy:'fixture-private-fields-v1'},signer));
      }
      progress(results.find(r=>r.identity===identity));
     }catch(error){
      if(isStopped())throw Error('QBE_EXECUTION_STOPPED');
      if(error?.message==='FIXTURE_PROGRESS_WRITE_FAILED')throw error;
      const failure=fixtureFailureReason(error,stage),prior=results.find(r=>r.identity===identity);
      if(prior)Object.assign(prior,{status:'skipped',...failure});
      else results.push({identity,id:c.id,engine,viewport,status:'skipped',...failure});
      progress(results.find(r=>r.identity===identity));
     }
    }
   }finally{await browser.close();}
  },{minimumRequests:cases.length,expectedPolicyDigest:policyDigest});}
  catch(error){
   if(isStopped())throw Error('QBE_EXECUTION_STOPPED');
   if(['QBE_POLICY_CHANGED','FIXTURE_PROGRESS_WRITE_FAILED'].includes(error?.message))throw error;
   const message=String(error?.message??''),reason=message.includes('ENGINE_UNAVAILABLE')?'ENGINE_UNAVAILABLE':
    /BUDGET|RESERVATION/.test(message)?'BUDGET_OR_RESERVATION_BLOCKED':
    message.includes('PERMISSION_DENIED')?'PERMISSION_DENIED':'RUNNER_UNAVAILABLE';
   for(const c of cases){
    const identity=fixtureIdentity(engine,viewport,dimensions,c.id);
    if(!results.some(r=>r.identity===identity)){
     const row={identity,id:c.id,engine,viewport,status:'skipped',
      outcomeKind:reason==='PERMISSION_DENIED'?'access-blocked':'runner-error',reason};
     results.push(row);progress(row);
    }
   }
  }
 }
 localPolicy.readPolicySnapshot(policyDigest);
 store.requireFixtureExecution(scope,grantDigest);
 requireAcceptedFixtureBilling(store,scope,permission,cases);
 const usage=batchBudget?fixtureBatchBudgetSnapshot(batchBudget):sharedBudget;
 const plannerCases=store.getOnboardingResult(scope)?.discovery?.cases??[];
 const audit={scope,viewports:dimensions,plannerCases,plannedCases:cases.map(c=>c.id),businessCases:cases.filter(c=>c.business).map(c=>c.id),
  caseDigest,targetDigest,oracleDigest,scopeRevision,synthetic:true,results,images,
  storeVersionDigest,...(signer?{evidenceSigningRequired:true}:{}),
  usage:{requests:usage.requests,bytes:usage.bytes,pages:usage.pages,elapsedMs:Date.now()-usage.startedAt},complete:results.length===cases.length*3*dimensions.length&&results.every(r=>r.status!=='skipped')};
 fixtureAuditBindings.set(audit,{version:audit.storeVersionDigest,oracleDigest,digest:fixtureAuditFingerprint(audit)});
 return audit;
}
export function dashboardSnapshot(audit){
 checkedScope(audit.scope);
 const resultModel=fixtureModel.fixtureResultModel(audit);
 const total=resultModel.entries.filter(r=>r.source==='browser').length;
 const count=status=>audit.results.filter(r=>r.status===status).length;
 const counts={expected:count('expected'),unexpected:count('unexpected'),skipped:total-count('expected')-count('unexpected')};
 const done=counts.expected+counts.unexpected;
 return {scope:audit.scope,synthetic:true,productGate:productGateDecision(),total,completed:done,
  percent:total?Math.round(done/total*100):0,counts,resultModel,
  results:audit.results.map(({identity,id,engine,viewport,status,outcomeKind,reason})=>({identity,id,engine,viewport,
   project:fixtureProfile(engine,viewport,audit.viewports),status,outcomeKind,reason}))};
}
function reportData(audit,site,captures,assessments=new Map()){
 if(!/^[a-zA-Z0-9 _-]{1,60}$/.test(site))throw Error('INVALID_SITE_LABEL');
 const snap=dashboardSnapshot(audit),runKey=sha(JSON.stringify(snap));
 const coverage=snap.results.map(r=>({identity:r.identity,name:r.id,scope:{id:r.id},site,project:r.project,status:r.status,
  resultRefs:[{caseId:r.id,attempt:1,profile:r.project,source:'browser'}]}));
 const failures=audit.results.filter(r=>r.status==='unexpected').map(r=>({
  identity:r.identity,status:r.status,
  error:r.findings?.length?r.findings.map(f=>f.rule+' · '+f.impact.description+' · '+f.source+' · expected '+String(f.expected)+' · observed '+String(f.actual)).join(' | '):
   r.reason
 }));
 // Include validated capture bytes and the actual observations in the rendered report.
 const labels={productTitle:['Product title','Τίτλος προϊόντος'],sku:['Product identifier','Κωδικός προϊόντος'],
  priceMinor:['Product price','Τιμή προϊόντος'],currency:['Currency','Νόμισμα'],
  totalMinor:['Total','Σύνολο'],stock:['Stock','Απόθεμα'],quantity:['Quantity','Ποσότητα']};
 const impacts={
  productTitle:['Buyers may identify the wrong product.','Οι αγοραστές μπορεί να αναγνωρίσουν λάθος προϊόν.'],
  sku:['Product identity may be inconsistent during purchase.','Η ταυτότητα προϊόντος μπορεί να διαφέρει κατά την αγορά.'],
  priceMinor:['Buyers may not know the displayed price. The charged amount was not verified.','Οι αγοραστές μπορεί να μη γνωρίζουν την εμφανιζόμενη τιμή. Η χρέωση δεν επαληθεύτηκε.'],
  currency:['Buyers may see the wrong currency.','Οι αγοραστές μπορεί να δουν λάθος νόμισμα.'],
  totalMinor:['The displayed total may be incorrect. The charged amount was not verified.','Το εμφανιζόμενο σύνολο μπορεί να είναι λάθος. Η χρέωση δεν επαληθεύτηκε.'],
  stock:['Availability may be displayed incorrectly.','Η διαθεσιμότητα μπορεί να εμφανίζεται λανθασμένα.'],
  quantity:['The displayed quantity may be incorrect.','Η εμφανιζόμενη ποσότητα μπορεί να είναι λανθασμένη.']
 };
 const value=(field,v,lang,context)=>v===null||v===undefined?(lang==='el'?'Δεν παρατηρήθηκε':'Not observed'):
  field.endsWith('Minor')&&Number.isSafeInteger(v)?formatMinor(v,context,lang):cleanText(String(v));
 const manual=audit.results.filter(r=>r.status==='unexpected').flatMap(r=>{
  const findings=r.findings?.length?r.findings:[{field:'selector',expected:'visible',actual:r.visibleCount,source:'ui'}];
  return findings.map(f=>{
   const capture=captures.get(captureKey(r.identity,f.fingerprint||'selector'));
   const route=typeof r.provenance?.route==='string'&&/^\/[a-zA-Z0-9/_-]*$/.test(r.provenance.route)?r.provenance.route:'';
   const title=labels[f.field]||['Selector visibility','Ορατότητα στοιχείου'];
   const assessment=capture?assessments.get(capture.record.findingId):null;
   const translation=lang=>({
    title:title[lang==='el'?1:0],
    steps:lang==='el'?'Ανοίξτε '+route+' στον '+r.engine+', ελέγξτε το πεδίο και επαναφορτώστε τη σελίδα.':
     'Open '+route+' in '+r.engine+', inspect the field and reload the page.',
    context:r.id+' · '+fixtureProfile(r.engine,r.viewport,audit.viewports)+' · '+f.source,
    expected:value(f.field,f.expected,lang,r.monetary?.expected),actual:value(f.field,f.actual,lang,r.monetary?.[f.source]),
    impact:assessment?.impact[lang]||(impacts[f.field]||['Displayed information requires review.','Απαιτείται έλεγχος της εμφανιζόμενης πληροφορίας.'])[lang==='el'?1:0]
   });
   return {...translation('en'),translations:{en:translation('en'),el:translation('el')},
    ...(capture?{findingId:capture.record.findingId,captureSha256:capture.record.sha256}:{}),
    kind:'automated',decision:'needs-retest',...(assessment?{assessment}:{}),...(capture?{evidenceApproved:true,image:'data:image/png;base64,'+capture.bytes.toString('base64')}:{} )};
  });
 });
 const pricing=audit.results.filter(r=>r.financial?.length).map(r=>({site,id:r.id,project:fixtureProfile(r.engine,r.viewport,audit.viewports),rows:r.financial}));
 return {client:site,synthetic:true,runKey,resultModel:snap.resultModel,coverage,failures,manual:[],observedFindings:manual,pricing,
  history:[{runKey,t:new Date().toISOString(),passed:snap.counts.expected,failed:snap.counts.unexpected,skipped:snap.counts.skipped,flaky:0}]};
}
function validateFixtureReviewContext(audit,{assessments=[],requireSignedEvidence=false,evidenceTrust}={}){
 const binding=fixtureAuditBindings.get(audit);
 if(!binding)throw Error('FIXTURE_RETEST_BINDING_INVALID');
 assertFixtureAuditIntegrity(audit);
 if(requireSignedEvidence&&!audit.evidenceSigningRequired)throw Error('SIGNED_EVIDENCE_REQUIRED');
 if(audit.evidenceSigningRequired&&(!evidenceTrust||evidenceTrust.tenantId!==audit.scope.tenantId||
  !(evidenceTrust.trustedKeys instanceof Map)||!Number.isSafeInteger(evidenceTrust.maxAgeMs)||evidenceTrust.maxAgeMs<0))
  throw Error('SIGNED_EVIDENCE_TRUST_REQUIRED');
 // Render from an isolated snapshot across asynchronous browser operations.
 audit=copyFixtureAudit(audit);

 checkedScope(audit.scope);
 const rows=audit.results||[],ids=[...new Set(rows.map(r=>r.id))],dimensions=fixtureViewports(audit.viewports);
 if(audit.synthetic!==true||!audit.complete||rows.some(r=>!['passed','failed'].includes(fixtureModel.browserResultStatus(r).status))||!ids.length||rows.length!==ids.length*3*dimensions.length||
  ids.some(id=>!validId(id)||Object.keys(types).some(engine=>dimensions.some(viewport=>
   rows.filter(r=>r.id===id&&r.engine===engine&&r.viewport&&viewportKey(r.viewport)===viewportKey(viewport)&&r.identity===fixtureIdentity(engine,viewport,dimensions,id)&&['expected','unexpected'].includes(r.status)).length!==1))))throw Error('INCOMPLETE_FIXTURE_AUDIT');
 const revision=delivery.canonicalScopeDigest({scope:audit.scope,caseDigest:audit.caseDigest,targetDigest:audit.targetDigest});
 if(audit.scopeRevision!==revision||!Array.isArray(audit.images))throw Error('CAPTURE_SCOPE_MISMATCH');
 const captures=new Map(),required=new Map();
 for(const row of rows)for(const finding of findingCaptures(row)){
  if(required.has(finding.findingId))throw Error('CAPTURE_SCOPE_MISMATCH');
  required.set(finding.findingId,{row,...finding});
 }
 for(const image of audit.images){
  const match=required.get(image.record?.findingId);
  if(!match)throw Error('CAPTURE_SCOPE_MISMATCH');
  const key=captureKey(match.row.identity,match.fingerprint);
  if(captures.has(key))throw Error('CAPTURE_SCOPE_MISMATCH');
  const record=verifyFixtureCapture(image,{scope:audit.scope,scopeRevision:revision,caseId:match.row.id,
   engine:match.row.engine,viewport:match.row.viewport,findingId:match.findingId},
   {requireSigned:!!audit.evidenceSigningRequired,trust:evidenceTrust});
  captures.set(key,{record,bytes:image.bytes,...(image.signedReceipt?{signedReceipt:image.signedReceipt}:{})});
 }
 if(captures.size!==required.size)throw Error('MISSING_REQUIRED_CAPTURE');
 if(!Array.isArray(assessments)||assessments.length>required.size)throw Error('FINDING_REVIEW_INVALID');
 const reviewed=new Map(),seenReviews=new Set(),decisions=new Map();
 for(const evidence of assessments){
  const findingId=evidence?.payload?.findingId,match=required.get(findingId);
  if(!match||seenReviews.has(findingId))throw Error('FINDING_REVIEW_UNEXPECTED');
  seenReviews.add(findingId);
  const finding=match.row.findings?.find(f=>f.fingerprint===match.fingerprint);
  const capture=captures.get(captureKey(match.row.identity,match.fingerprint));
  if(!capture)throw Error('FINDING_REVIEW_UNEXPECTED');
  const evidenceSha256=findingAssessmentDigest({scope:audit.scope,scopeRevision:revision,findingId,
   finding,captureSha256:capture.record.sha256});
  const producerPublicKey=audit.evidenceSigningRequired?evidenceTrust?.trustedKeys?.get(capture.signedReceipt?.record?.signerId):undefined;
  if(audit.evidenceSigningRequired&&!producerPublicKey)throw Error('EVIDENCE_SIGNER_UNTRUSTED');
  const result=verifyFindingAssessment(evidence,{scope:audit.scope,scopeRevision:revision,findingId,evidenceSha256},{producerPublicKey});
  if(result)reviewed.set(findingId,result);
  decisions.set(findingId,{state:result?'approved':'rejected',assessment:result,evidenceSha256});
 }

 if(!binding||binding.version!==(audit.storeVersionDigest??null)||binding.oracleDigest!==audit.oracleDigest||
  !validVersion(audit.oracleDigest)||(audit.storeVersionDigest&&!validVersion(audit.storeVersionDigest)))
  throw Error('FIXTURE_RETEST_BINDING_INVALID');

 return {audit,revision,captures,required,reviewed,decisions,rows,dimensions};
}

// The operator view is private. It never signs, approves or publishes findings.
function findingDeskFromContext(context){
 const entries=[...context.required.values()].map(({row,fingerprint,findingId})=>{
  const finding=row.findings?.find(f=>f.fingerprint===fingerprint);
  const capture=context.captures.get(captureKey(row.identity,fingerprint));
  const decision=context.decisions.get(findingId);
  const evidenceSha256=finding?.confirmed&&['ui','api'].includes(finding.source)?
   findingAssessmentDigest({scope:context.audit.scope,scopeRevision:context.revision,findingId,
    finding,captureSha256:capture.record.sha256}):null;
  return {findingId,row,finding,capture:capture.record,
   decision:decision??(evidenceSha256?{state:'review-required',evidenceSha256}:null)};
 });
 return buildFindingReviewDesk(context.audit.scope,context.revision,entries);
}
export function prepareFixtureFindingReview(audit,options={}){
 return findingDeskFromContext(validateFixtureReviewContext(audit,options));
}
export function renderFixtureFindingReview(audit,options={}){
 const context=validateFixtureReviewContext(audit,options);
 const desk=findingDeskFromContext(context);
 const images=new Map([...context.captures.values()].map(c=>[c.record.findingId,c.bytes]));
 return renderFindingReviewDesk(desk,images,options);
}

export async function stageDelivery(audit,{directory,site='Fixture shop',executablePath,assessments=[],requireSignedEvidence=false,evidenceTrust}={}){
 const context=validateFixtureReviewContext(audit,{assessments,requireSignedEvidence,evidenceTrust});
 ({audit}=context);
 const {revision,captures,reviewed,rows,dimensions}=context;
 const dir=privatePath.assertPrivatePath(directory);
 fs.mkdirSync(dir,{mode:0o700});
 const write=(name,bytes)=>fs.writeFileSync(path.join(dir,name),bytes,{flag:'wx',mode:0o600});
 try{
  const snapshot=dashboardSnapshot(audit),data=reportData(audit,site,captures,reviewed);
  const reviewDesk=findingDeskFromContext(context);
  for(const r of snapshot.results)assertPublicMetadata({caseId:r.id,engine:r.engine,status:r.status});
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  write('index.html','<!doctype html><meta charset="utf-8"><title>QA dashboard</title><h1>'+esc(site)+'</h1><p>Synthetic audit · '+snapshot.percent+'% complete</p><p>Local product gates: '+esc(snapshot.productGate.status)+'</p><table><tr><th>Case</th><th>Browser / viewport</th><th>Status</th><th>Reason</th></tr>'+
   snapshot.results.map(r=>'<tr><td>'+esc(r.id)+'</td><td>'+esc(r.project)+'</td><td>'+esc(r.status)+'</td><td>'+esc(r.reason??'')+'</td></tr>').join('')+'</table>');
  const browser=await chromium.launch(executablePath?{executablePath}:{});
  try{
   const context=await browser.newContext({javaScriptEnabled:false,serviceWorkers:'block'});
   await context.route('**/*',r=>r.abort());
   const page=await context.newPage();
   for(const lang of ['el','en']){
    const html=renderPremium(data,lang,{reviewDesk});
    write('premium-'+lang+'.html',html);
    await page.setContent(html,{waitUntil:'load'});
    assertClientArtifactText(await page.locator('body').innerText());
    const pdf=await page.pdf({format:'A4',printBackground:true,preferCSSPageSize:true});
    assertClientPdfPrivacy(pdf);
    write('premium-'+lang+'.pdf',pdf);
    if(lang==='en')write('report.pdf',pdf);
   }
  }finally{await browser.close();}
  const evidenceFiles=[];
  for(const {bytes} of captures.values()){
   if(!Buffer.isBuffer(bytes)||!bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex')))throw Error('INVALID_SCREENSHOT');
   const name='evidence-'+sha(bytes)+'.png';
   if(!evidenceFiles.includes(name)){write(name,bytes);evidenceFiles.push(name);}
  }
  const names=fs.readdirSync(dir).sort(),files=Object.fromEntries(names.map(n=>[n,sha(fs.readFileSync(path.join(dir,n)))]));
  if(!/^[a-f0-9]{64}$/.test(audit.caseDigest)||!/^[a-f0-9]{64}$/.test(audit.targetDigest))throw Error('INVALID_CASE_DIGEST');
  const manifest={version:1,approvalPolicy:'signed-delivery-review-v1',scope:audit.scope,scopeDigest:delivery.canonicalScopeDigest({scope:audit.scope,site,caseDigest:audit.caseDigest,targetDigest:audit.targetDigest}),
   caseDigest:audit.caseDigest,targetDigest:audit.targetDigest,oracleDigest:audit.oracleDigest??null,scopeRevision:revision,
   plannedCases:audit.plannedCases,businessCases:audit.businessCases,plannerCases:audit.plannerCases,resultModel:snapshot.resultModel,
   evidenceProvenanceVersion:2,reportSummary:{total:snapshot.total,completed:snapshot.completed,counts:snapshot.counts},
   captureProvenance:[...captures.values()].map(({record})=>record),
   ...(audit.evidenceSigningRequired?{signedEvidencePolicy:'ed25519-v1',
    signedCaptureReceipts:[...captures.values()].map(({signedReceipt})=>signedReceipt)}:{}),summaryVersion:2,
   storeVersionDigest:audit.storeVersionDigest??null,results:summarizeFixtureFindings(audit.results),
   outcomes:rows.map(r=>({id:r.id,engine:r.engine,viewport:r.viewport,identity:r.identity,status:r.status,
    findingId:r.findingId??null,apiStatus:r.apiStatus??null,visibleCount:r.visibleCount,
    modelFindings:(r.findings??[]).map(({field,fingerprint,source,confirmed})=>({field,fingerprint,source,confirmed})),
    fingerprints:findingCaptures(r).map(f=>f.fingerprint),
    ...fixtureObservationOutcome({visibleCount:r.visibleCount,findings:r.findings})})),
   provenance:audit.results.map(r=>({id:r.id,engine:r.engine,...r.provenance})),site,run:data.runKey,
   viewports:dimensions,premiumLanguages:['el','en'],evidenceFiles,files,synthetic:true};
  write('receipt.json',JSON.stringify(manifest,null,2));
  return {directory:dir,digest:delivery.inspectPackage(dir),scopeDigest:manifest.scopeDigest,scope:audit.scope};
 }catch(e){fs.rmSync(dir,{recursive:true,force:true});throw e;}
}
function deliveryReviewContext(scope,folder,scopeDigest,language,{requireSignedEvidence=false,requirePackageAttestation=false,evidenceTrust}={}){
 const digest=delivery.inspectPackage(folder);
 const manifest=JSON.parse(fs.readFileSync(path.join(folder,'receipt.json'),'utf8'));
 if(!['tenantId','orderId','runId'].every(k=>manifest.scope?.[k]===scope[k])||manifest.scopeDigest!==scopeDigest)
  throw Error('DELIVERY_SCOPE_MISMATCH');
 if(requireSignedEvidence||requirePackageAttestation||manifest.signedEvidencePolicy!==undefined||manifest.signedCaptureReceipts!==undefined)
  verifySignedFixturePackage(folder,{expectedScope:scope,expectedPackageDigest:digest,evidenceTrust,requirePackageAttestation});
 if(!['el','en'].includes(language)||!manifest.premiumLanguages?.includes(language)||
  !/^[a-f0-9]{64}$/.test(manifest.files?.['premium-'+language+'.html']??''))
  throw Error('DELIVERY_REVIEW_PREVIEW_REQUIRED');
 return {digest,scopeDigest,previewSha256:manifest.files['premium-'+language+'.html']};
}
export function reviewDelivery({store,scope,pending,scopeDigest,proof,requireSignedEvidence=false,requirePackageAttestation=false,evidenceTrust}){
 checkedScope(scope);
 pending=privatePath.assertPrivatePath(pending);
 const context=deliveryReviewContext(scope,pending,scopeDigest,proof?.payload?.previewLanguage,{requireSignedEvidence,requirePackageAttestation,evidenceTrust});
 return store.recordSignedDeliveryReview(scope,context.digest,context.scopeDigest,context.previewSha256,proof);
}
function requireReviewedDelivery(store,scope,folder,scopeDigest,digest,options={}){
 const proof=store.getSignedDeliveryReview(scope,digest);
 if(!proof)throw Error('DELIVERY_REVIEW_REQUIRED');
 const context=deliveryReviewContext(scope,folder,scopeDigest,proof.payload?.previewLanguage,options);
 if(context.digest!==digest)throw Error('DELIVERY_SCOPE_MISMATCH');
 const review=deliveryReviews.verifyDeliveryReview(proof,{scope,...context});
 if(review.decision!=='approve')throw Error('DELIVERY_REVIEW_REJECTED');
 return context;
}
// Publication freezes the reviewed package in the same transaction as the intent.
export function publishDelivery({store,scope,pending,destination,scopeDigest,requireSignedEvidence=false,requirePackageAttestation=false,evidenceTrust}){
 checkedScope(scope);
 pending=privatePath.assertPrivatePath(pending);destination=privatePath.assertPrivatePath(destination);
 if(path.dirname(pending)!==path.dirname(destination)||fs.existsSync(destination))throw Error('INVALID_DESTINATION');
 const digest=delivery.inspectPackage(pending);
 const manifest=JSON.parse(fs.readFileSync(path.join(pending,'receipt.json'),'utf8'));
 if(!['tenantId','orderId','runId'].every(k=>manifest.scope?.[k]===scope[k])||manifest.scopeDigest!==scopeDigest)throw Error('DELIVERY_SCOPE_MISMATCH');
 const context=requireReviewedDelivery(store,scope,pending,scopeDigest,digest,{requireSignedEvidence,requirePackageAttestation,evidenceTrust});
 assertClientDeliveryPdfs(pending,manifest);
 store.beginReviewedPublication(scope,digest,scopeDigest,context.previewSha256);
 fs.renameSync(pending,destination);
 try{store.recordDelivery(scope,digest,scopeDigest,{requireIntent:true});}
 catch(e){fs.renameSync(destination,pending);throw e;}
 return {destination,digest};
}
// Resume only a previously approved and durably recorded publication intent.
// Never overwrite or remove either directory during recovery.
export function recoverPublication({store,scope,pending,destination,scopeDigest,requireSignedEvidence=false,requirePackageAttestation=false,evidenceTrust}){
 checkedScope(scope);
 pending=privatePath.assertPrivatePath(pending);destination=privatePath.assertPrivatePath(destination);
 if(pending===destination||path.dirname(pending)!==path.dirname(destination))throw Error('INVALID_DESTINATION');
 const intent=store.getPublicationIntent(scope);
 if(!intent||intent.scopeDigest!==scopeDigest)throw Error('PUBLICATION_INTENT_REQUIRED');
 const pendingExists=fs.existsSync(pending),destinationExists=fs.existsSync(destination);
 if(pendingExists===destinationExists)throw Error('PUBLICATION_RECOVERY_AMBIGUOUS');
 const folder=pendingExists?pending:destination;
 const digest=delivery.requireApproval(store,scope,folder);
 const manifest=JSON.parse(fs.readFileSync(path.join(folder,'receipt.json'),'utf8'));
 if(digest!==intent.digest||manifest.scopeDigest!==scopeDigest||
  !['tenantId','orderId','runId'].every(k=>manifest.scope?.[k]===scope[k]))throw Error('DELIVERY_SCOPE_MISMATCH');
 requireReviewedDelivery(store,scope,folder,scopeDigest,digest,{requireSignedEvidence,requirePackageAttestation,evidenceTrust});
 assertClientDeliveryPdfs(folder,manifest);
 if(pendingExists)return {...publishDelivery({store,scope,pending,destination,scopeDigest,requireSignedEvidence,requirePackageAttestation,evidenceTrust}),recovered:true};
 const recorded=store.recordDelivery(scope,digest,scopeDigest,{requireIntent:true});
 return {destination,digest,recovered:recorded};
}
export async function runRetest({store,originalScope,originalDirectory,originalDigest,scopeDigest,retestRun,target,permission,cases,viewports,executablePaths,recover=false,requireSignedEvidence=false,requirePackageAttestation=false,evidenceTrust,evidenceSigner}){
 if(typeof recover!=='boolean')throw Error('INVALID_RETEST_RECOVERY');
 checkedScope(originalScope);
 originalDirectory=privatePath.assertPrivatePath(originalDirectory);
 const digest=delivery.requireApproval(store,originalScope,originalDirectory);
 if(digest!==originalDigest)throw Error('RETEST_DIGEST_MISMATCH');
 if(requirePackageAttestation)verifySignedFixturePackage(originalDirectory,{expectedScope:originalScope,
  expectedPackageDigest:digest,evidenceTrust,requirePackageAttestation:true});
 const manifest=JSON.parse(fs.readFileSync(path.join(originalDirectory,'receipt.json'),'utf8'));
 if(!['tenantId','orderId','runId'].every(k=>manifest.scope?.[k]===originalScope[k])||
  manifest.scopeDigest!==scopeDigest||manifest.caseDigest!==delivery.canonicalScopeDigest({cases,viewports:fixtureViewports(viewports)})||
  manifest.targetDigest!==sha(assertFixtureTarget(target).href)||
  !Array.isArray(manifest.results))throw Error('RETEST_SCOPE_MISMATCH');
 const signedRequired=requireSignedEvidence||requirePackageAttestation||manifest.signedEvidencePolicy!==undefined;
 if(signedRequired&&evidenceSigner===undefined)throw Error('SIGNED_EVIDENCE_SIGNER_REQUIRED');
 if(evidenceSigner!==undefined)evidenceReceipts.validateEvidenceSigner(evidenceSigner);
 if(requirePackageAttestation||manifest.approvalPolicy==='signed-delivery-review-v1')
  requireReviewedDelivery(store,originalScope,originalDirectory,scopeDigest,digest,{requireSignedEvidence:signedRequired,requirePackageAttestation,evidenceTrust});
 const nextScope={...originalScope,runId:retestRun};checkedScope(nextScope);
 const {policy,digest:policyDigest}=checkFixturePolicy(nextScope,store);
 if(!['tenantId','orderId','runId'].every(k=>policy.scope?.[k]===nextScope[k])||
  !evaluateAction(permission,{url:target,scope:nextScope,method:'GET'}).allowed)throw Error('RETEST_PERMISSION_MISMATCH');
 const executionDigest=authorizationDigest({scope:nextScope,target,permission,cases,viewports,policyDigest});
 store.requireFixtureExecution(nextScope,executionDigest);
 const prior={scope:manifest.scope,caseDigest:manifest.caseDigest,targetDigest:manifest.targetDigest,
  storeVersionDigest:manifest.storeVersionDigest,oracleDigest:manifest.oracleDigest,summaryVersion:manifest.summaryVersion,results:manifest.results};
 const proposed={scope:nextScope,caseDigest:manifest.caseDigest,targetDigest:manifest.targetDigest,
  oracleDigest:delivery.canonicalScopeDigest({bindings:cases.filter(c=>c.business).map(c=>({id:c.id,...validateFixtureOracle(c.business)}))}),
  storeVersionDigest:permission.storeVersionDigest??null,summaryVersion:2,results:[]};
 if(!fixtureRetestComparable(prior,proposed))return {audit:null,comparison:compareFixtureFindings(prior,proposed),claimConsumed:false};
 const job=store.claimFixtureRetest(originalScope,digest,retestRun,scopeDigest,executionDigest,{resume:recover});
 if(job.state==='complete')return {audit:null,comparison:job.comparison,claimConsumed:false,recovered:true};
 const owner=randomUUID();
 store.startFixtureRetest(originalScope,retestRun,executionDigest,owner);
 const audit=await auditFixture({store,target,scope:nextScope,permission,cases,viewports,executablePaths,evidenceSigner});
 const comparison=compareFixtureFindings(prior,
  {scope:audit.scope,caseDigest:audit.caseDigest,targetDigest:audit.targetDigest,oracleDigest:audit.oracleDigest,storeVersionDigest:audit.storeVersionDigest,
   summaryVersion:2,results:summarizeFixtureFindings(audit.results)});
 store.completeFixtureRetest(originalScope,retestRun,executionDigest,owner,comparison);
 return {audit,comparison,claimConsumed:!recover,recovered:recover};
}
