import { createRequire } from 'node:module';
import { createFixtureBatchBudget } from '../fixture-batch-budget.mjs';
import { executeBrowserMatrix } from './browser-matrix.mjs';
import { withReservedRunner } from '../qbe-reserved-runner.mjs';
import { assertFixtureTarget } from '../qbe-execution-gateway.mjs';
import { assertAdmission, identifier } from './contracts.mjs';
import { executeLocalPlan } from './execute.mjs';
import { executeLocalApi } from './api.mjs';
import { auditLocalQuality } from './quality.mjs';
import { auditLocalForms } from './form-fixture.mjs';
import { executeLocalCrud } from './crud-fixture.mjs';
import { executeLocalWorkflow } from './workflow-fixture.mjs';
import { executeLocalGraphql } from './graphql-fixture.mjs';
import { executeLocalEvents } from './event-fixture.mjs';
import { executeLocalAi } from './ai-evaluation.mjs';
import { executeLocalBusiness } from './business-fixture.mjs';
import { executeLocalStudio } from './studio-browser.mjs';
import { executeLocalStack } from './stack-fixture.mjs';
import { executeLocalIdentity } from './identity-fixture.mjs';
import { executeLocalResponsive } from './responsive-fixture.mjs';
import { executeLocalData } from './data-fixture.mjs';
import { executeLocalCapacity } from './capacity.mjs';
import { executeLocalLocalization } from './localization.mjs';
import { executeLocalDiscovery } from './site-discovery.mjs';

const require=createRequire(import.meta.url);
const {readPolicySnapshot}=require('../qbe-local-policy.cjs');
const drivers={web:executeLocalPlan,api:executeLocalApi,quality:auditLocalQuality,forms:auditLocalForms,
  crud:executeLocalCrud,workflow:executeLocalWorkflow,graphql:executeLocalGraphql,events:executeLocalEvents,ai:executeLocalAi,studio:executeLocalStudio,business:executeLocalBusiness,data:executeLocalData,responsive:executeLocalResponsive,identity:executeLocalIdentity,stack:executeLocalStack,capacity:executeLocalCapacity,localization:executeLocalLocalization,discovery:executeLocalDiscovery};
const browserDrivers=new Set(['web','quality','forms','studio','responsive']);
const capabilities={web:['navigation','content','forms'],api:['rest'],
  quality:['accessibility','performance'],forms:['forms'],crud:['crud'],workflow:['workflow'],graphql:['graphql'],events:['events'],
  ai:['model-evaluation'],studio:['studio'],business:['business-rules'],data:['data-integrity'],responsive:['responsive'],identity:['account','roles'],stack:['full-stack'],capacity:['capacity'],localization:['localization'],discovery:['site-discovery']};

// Opt-in integration with the existing transactional fixture scheduler.
// This does not authorize external targets or create a production identity.
export async function runReservedFixture({driver,policyDigest,plan,grant,run,isStopped=()=>false,...options}) {
  if (!Object.hasOwn(drivers,driver) || !/^[a-f0-9]{64}$/.test(policyDigest||'')) throw Error('UQA_RESERVATION_REQUIRED');
  identifier(run);
  if (grant.environment!=='fixture' || plan.costCents!==0) throw Error('UQA_FIXTURE_REQUIRED');
  const origin=assertFixtureTarget(grant.origin).origin;
  const {policy}=readPolicySnapshot(policyDigest);
  const scope=policy.scope;
  // The legacy scheduler calls the project identifier orderId.
  if (!scope || Object.keys(scope).sort().join(',')!=='orderId,runId,tenantId' ||
      scope.tenantId!==grant.tenant || scope.orderId!==grant.project || scope.runId!==run ||
      policy.targetOrigin!==origin || policy.request?.costCents!==0 || policy.request?.freeVerified!==true)
    throw Error('UQA_RESERVATION_SCOPE');
  const request=policy.request;
  for (const [key,max] of Object.entries({requests:200,bytes:5_000_000,pages:20,durationMs:60000}))
    if (!Number.isSafeInteger(request[key]) || request[key]<1 || request[key]>max)
      throw Error('UQA_RESERVATION_BUDGET');
  const executable=plan.cases.filter(c=>c.executable);
  if (!executable.length) throw Error('UQA_RESERVATION_EMPTY');
  if (executable.some(c=>!capabilities[driver].includes(c.capability))) throw Error('UQA_RESERVATION_DRIVER');
  for (const c of executable) for (const step of c.steps)
    assertAdmission(plan,grant,{url:origin+c.path,action:step.action});
  return withReservedRunner(origin,async lease=>{
    if (lease.scope.tenantId!==grant.tenant || lease.scope.orderId!==grant.project || lease.scope.runId!==run)
      throw Error('UQA_RESERVATION_SCOPE');
    const deadline=AbortSignal.timeout(request.durationMs);
    const stopped=()=>{try{lease.check();return deadline.aborted || !!isStopped();}catch{return true;}};
    if(stopped())throw Error('UQA_STOPPED');
    const transport={guard:lease.guard,fetch:(url,opts={})=>lease.fetch(url,{
      ...opts,signal:opts.signal?AbortSignal.any([deadline,opts.signal]):deadline})};
    let result;
    if(browserDrivers.has(driver)&&(options.browsers||options.browser)){
      const batchBudget=createFixtureBatchBudget(scope,request);
      const browserTransport={...transport,guard:(context,settings)=>{
        const {sharedBudget,...rest}=settings;
        return lease.guard(context,{...rest,batchBudget});
      }};
      const browsers=options.browsers||{[options.browser.browserType().name()]:options.browser};
      result=await executeBrowserMatrix({plan,grant,run,browsers,isStopped:stopped,
        execute:({engine,browser})=>drivers[driver]({...options,engine,browser,plan,grant,run,
          isStopped:stopped,transport:browserTransport})});
    }else result=await drivers[driver]({...options,plan,grant,run,isStopped:stopped,transport});
    lease.check();
    if(stopped())throw Error('UQA_STOPPED');
    return result;
  },{expectedPolicyDigest:policyDigest,requireTargetBinding:true});
}
