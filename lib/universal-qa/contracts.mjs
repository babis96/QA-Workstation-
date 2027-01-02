import { createHash } from 'node:crypto';
import { workflowSpecs } from './workflow-spec.mjs';
import { graphqlRequest } from './graphql-spec.mjs';
import { validateAiScenario } from './ai-spec.mjs';
import { validateRestSchema } from './rest-spec.mjs';
import { validateStudioScenario } from './studio-scenario.mjs';
import { validateBusinessScenario } from './business-spec.mjs';
import { validateDataScenario } from './data-scenario.mjs';
import { validateResponsiveScenario } from './responsive-spec.mjs';
import { validateIdentityScenario } from './identity-spec.mjs';
import { validateStackScenario } from './stack-spec.mjs';
import { validateCapacity } from './capacity-spec.mjs';
import { validateLocalization } from './localization-spec.mjs';
import { validateSiteDiscovery } from './site-discovery-spec.mjs';

// JSON-only snapshots make plan digests portable and reject implicit coercions.
function canonical(value, depth = 0) {
  if (depth > 32) throw Error('UQA_VALUE_DEPTH');
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return value;
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (Array.isArray(value)) return Array.from(value, v => canonical(v, depth + 1));
  if (value && typeof value === 'object' && [Object.prototype, null].includes(Object.getPrototypeOf(value))) {
    return Object.fromEntries(Object.keys(value).sort().map(k => {
      if (['__proto__', 'prototype', 'constructor'].includes(k)) throw Error('UQA_VALUE_KEY');
      return [k, canonical(value[k], depth + 1)];
    }));
  }
  throw Error('UQA_VALUE_TYPE');
}
export const snapshot = value => canonical(value);
export const digest = value => createHash('sha256').update(JSON.stringify(canonical(value))).digest('hex');
export function freeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
}
export function identifier(value) {
  if (typeof value !== 'string' || !/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,95}$/.test(value)) throw Error('UQA_ID');
  return value;
}
export function originOf(value) {
  let url;
  try { url = new URL(value); } catch { throw Error('UQA_URL'); }
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw Error('UQA_URL');
  return url.origin;
}
// V1 accepts explicit paths only. Query parameters and encoded separators require a future reviewed contract.
export function exactPath(value) {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//') ||
      /[?#%\\\u0000-\u0020]/.test(value) || value.split('/').some(s => s === '.' || s === '..') ||
      new URL(value, 'https://scope.invalid').pathname !== value) throw Error('UQA_PATH');
  return value;
}
const common = ['navigation', 'content', 'forms', 'responsive', 'accessibility', 'performance','capacity','localization','site-discovery','source-document','studio'];
export const profiles = freeze({
  website: { version: 1, capabilities: [...common] },
  commerce: { version: 1, capabilities: [...common, 'account', 'catalog', 'cart', 'checkout', 'pricing'] },
  saas: { version: 1, capabilities: [...common, 'account', 'roles', 'crud', 'workflow','business-rules','data-integrity','full-stack'] },
  cms: { version: 1, capabilities: [...common, 'account', 'roles', 'crud', 'workflow','business-rules','data-integrity','full-stack'] },
  booking: { version: 1, capabilities: [...common, 'account', 'roles', 'crud', 'workflow','business-rules','data-integrity','full-stack'] },
  helpdesk: { version: 1, capabilities: [...common, 'account', 'roles', 'crud', 'workflow','business-rules','data-integrity','full-stack'] },
  lms: { version: 1, capabilities: [...common, 'account', 'roles', 'crud', 'workflow','business-rules','data-integrity','full-stack'] },
  api: { version: 1, capabilities: ['rest', 'graphql', 'events', 'data','data-integrity','full-stack','capacity'] },
  mobile: { version: 1, capabilities: ['native-device'] },
  desktop: { version: 1, capabilities: ['native-desktop'] },
  ai: { version: 1, capabilities: ['model-evaluation'] }
});
export const actions = freeze(['read', 'fill', 'submit', 'update', 'delete', 'compare', 'validate']);
export const verdicts = freeze(['PASS', 'FAIL', 'BLOCKED', 'INCONCLUSIVE', 'ERROR', 'NOT_APPLICABLE', 'OUT_OF_SCOPE']);
// Only operations implemented by the local fixture adapter are executable in this version.
const fixtureOperations = freeze({ navigation: ['read'], content: ['read'], forms: ['read','validate'],
 accessibility: ['read'], performance: ['read'], capacity:['read'], localization:['validate'],'site-discovery':['validate','read'], rest: ['read'], graphql: ['read'], crud:['read','submit','update','delete'],
 'full-stack':['read'],account:['validate'],roles:['validate'],responsive:['validate'],workflow:['validate'],events:['validate'],'model-evaluation':['validate'],'source-document':['read'],studio:['validate'],'business-rules':['validate'],'data-integrity':['validate'] });
export const documentTargets=freeze(['status','titlePresent','mainCount','h1Count','missingImageAlt','langPresent','formCount',
  'duplicateIds','missingFieldLabels','brokenFragmentLinks','emptyLinks','headingLevelSkips','viewportPresent']);
const fixtureTargets = freeze({
  navigation: ['page','scopedLinks'], content: ['imagesLoaded','imageAlt'],
  forms: ['formCount','fieldLabels','formMismatches'], rest: ['status','body'],
  accessibility: ['a11yViolations','a11yIncomplete'], performance: ['loadMs','ttfbMs','lcpMs','cls'],
  capacity:['p50Ms','p95Ms','p99Ms','throughput','errorRatio'],localization:['localeMismatches'],'site-discovery':['discoveryMismatches'],
  crud:['status','record'],workflow:['workflowMismatches'],graphql:['graphqlMismatches'],events:['eventMismatches'],
  'full-stack':['stackMismatches'],account:['identityMismatches'],roles:['identityMismatches'],responsive:['responsiveMismatches'],'model-evaluation':['aiMismatches'],studio:['studioMismatches'],'business-rules':['businessMismatches'],'data-integrity':['dataMismatches']
});
export function supportedTarget(capability, target, action) {
  if(capability==='localization')return action==='validate'&&target==='localeMismatches';
  if(capability==='site-discovery')return ['validate','read'].includes(action)&&target==='discoveryMismatches';
  if(capability==='full-stack')return action==='read'&&target==='stackMismatches';
  if(['account','roles'].includes(capability))return action==='validate'&&target==='identityMismatches';
  if(capability==='responsive')return action==='validate'&&target==='responsiveMismatches';
  if(capability==='data-integrity')return action==='validate'&&target==='dataMismatches';
  if(capability==='business-rules')return action==='validate'&&target==='businessMismatches';
  if(capability==='studio')return action==='validate'&&target==='studioMismatches';
  if(capability==='model-evaluation')return action==='validate'&&target==='aiMismatches';
  if(capability==='events')return action==='validate'&&target==='eventMismatches';
  if(capability==='graphql')return action==='read'&&target==='graphqlMismatches';
  if(capability==='workflow')return action==='validate'&&target==='workflowMismatches';
  if(capability==='crud')return fixtureOperations.crud.includes(action)&&fixtureTargets.crud.includes(target);
  if(capability==='forms'&&target==='formMismatches')return action==='validate';
  return action==='read'&&fixtureTargets[capability]?.includes(target)===true;
}
function eventScenario(input){
  if(!input||Object.keys(input).sort().join(',')!=='events,version'||input.version!==1||
    !Array.isArray(input.events)||!input.events.length||input.events.length>100)throw Error('UQA_EVENT_SCENARIO');
  let time=0;
  const events=input.events.map(e=>{
    if(!e||Object.keys(e).sort().join(',')!=='atMs,attempt,delta,expected,failUntil,id,signature,version'||
      !Number.isSafeInteger(e.atMs)||e.atMs<time||e.atMs>31536000000||
      !Number.isSafeInteger(e.attempt)||e.attempt<1||e.attempt>10||
      !Number.isSafeInteger(e.failUntil)||e.failUntil<0||e.failUntil>9||
      !Number.isSafeInteger(e.delta)||Math.abs(e.delta)>1000||
      !Number.isSafeInteger(e.version)||e.version<1||e.version>100||
      !['valid','invalid'].includes(e.signature))throw Error('UQA_EVENT_INPUT');
    identifier(e.id);time=e.atMs;
    const x=e.expected;
    if(!x||Object.keys(x).sort().join(',')!=='applied,status,total'||
      !['ok','retry','unauthorized','unsupported','conflict'].includes(x.status)||
      typeof x.applied!=='boolean'||!Number.isSafeInteger(x.total))throw Error('UQA_EVENT_EXPECTATION');
    return {...e,expected:snapshot(x)};
  });
  return {version:1,events};
}
function workflowScenario(input,profile){
  if(!input||!Object.hasOwn(workflowSpecs,input.kind)||Object.keys(input).sort().join(',')!=='events,kind')
    throw Error('UQA_WORKFLOW_SCENARIO');
  const spec=workflowSpecs[input.kind];
  if(!spec.profiles.includes(profile)||!Array.isArray(input.events)||!input.events.length||input.events.length>100)
    throw Error('UQA_WORKFLOW_SCENARIO');
  let last=0;
  const events=input.events.map(e=>{
    if(!e||Object.keys(e).sort().join(',')!=='action,actor,atMs,data,expected,id,role'||
      !spec.commands.includes(e.action)||!spec.roles.includes(e.role)||!Number.isSafeInteger(e.atMs)||
      e.atMs<last||e.atMs>31536000000)throw Error('UQA_WORKFLOW_EVENT');
    last=e.atMs;[e.id,e.actor].forEach(identifier);
    if(e.action==='grade'){
      if(!e.data||Object.keys(e.data).join(',')!=='score'||!Number.isSafeInteger(e.data.score)||
        e.data.score<0||e.data.score>100)throw Error('UQA_WORKFLOW_DATA');
    }else if(!e.data||Object.keys(e.data).length)throw Error('UQA_WORKFLOW_DATA');
    const x=e.expected;
    if(!x||!['ok','denied','conflict','expired','invalid'].includes(x.status)||!spec.states.includes(x.state)||
      typeof x.replayed!=='boolean'||Object.keys(x).some(k=>!['status','state','replayed','owner','members',
        'score','expiresAt','currentState'].includes(k)))throw Error('UQA_WORKFLOW_EXPECTATION');
    if(x.owner!==undefined&&x.owner!==null)identifier(x.owner);
    for(const k of ['members','score','expiresAt'])if(x[k]!==undefined&&x[k]!==null&&
      (!Number.isSafeInteger(x[k])||x[k]<0))throw Error('UQA_WORKFLOW_EXPECTATION');
    if(x.currentState!==undefined&&!spec.states.includes(x.currentState))throw Error('UQA_WORKFLOW_EXPECTATION');
    return {id:e.id,actor:e.actor,role:e.role,action:e.action,atMs:e.atMs,data:snapshot(e.data),expected:snapshot(x)};
  });
  return {kind:input.kind,events};
}

// CRUD inputs are synthetic fixture values and are pinned into the plan digest.
function crudInput(action,input) {
  const keys={read:['role','key'],submit:['role','key','data'],
    update:['role','key','data','revision'],delete:['role','key','revision']};
  if(!input||typeof input!=='object'||Array.isArray(input)||!keys[action]||
    Object.keys(input).sort().join(',')!==[...keys[action]].sort().join(','))throw Error('UQA_CRUD_INPUT');
  if(!['owner','admin','editor','viewer'].includes(input.role))throw Error('UQA_CRUD_ROLE');
  const result={role:input.role,key:identifier(input.key)};
  if(keys[action].includes('revision')){
    if(!Number.isSafeInteger(input.revision)||input.revision<1)throw Error('UQA_CRUD_REVISION');
    result.revision=input.revision;
  }
  if(keys[action].includes('data')){
    const data=input.data;
    if(!data||Object.keys(data).sort().join(',')!=='status,title'||typeof data.title!=='string'||
      !data.title.trim()||[...data.title].length>80||!['draft','active','archived'].includes(data.status))
      throw Error('UQA_CRUD_DATA');
    result.data={title:data.title,status:data.status};
  }
  return result;
}
export function resolveCapability(kind, capability, action) {
  const profile = profileFor(kind);
  if (!profile.capabilities.includes(capability)) return { available: false, reason: 'profile_capability' };
  if (!fixtureOperations[capability]?.includes(action)) return { available: false, reason: 'driver_unavailable' };
  return { available: true, driver: capability==='full-stack' ? 'local-stack-fixture' : ['account','roles'].includes(capability) ? 'local-identity-fixture' : capability === 'responsive' ? 'local-responsive-fixture' : capability === 'data-integrity' ? 'local-data-fixture' : capability === 'business-rules' ? 'local-business-fixture' : capability === 'studio' ? 'local-studio-fixture' : capability === 'source-document' ? 'offline-html-parser' :
    capability === 'rest' ? 'local-api-fixture' :
    capability === 'model-evaluation' ? 'local-ai-evaluator' :
    capability === 'graphql' ? 'local-graphql-fixture' :
    capability === 'events' ? 'local-event-fixture' :
    capability === 'crud' ? 'local-crud-fixture' :
    capability === 'workflow' ? 'local-workflow-fixture' :
    capability==='capacity'?'local-capacity-fixture':capability==='localization'?'local-locale-check':capability==='site-discovery'?'local-site-discovery':['accessibility','performance'].includes(capability) ? 'local-quality-fixture' : 'local-web-fixture', version: 1 };
}

export function profileFor(kind, version = 1) {
  if (!Object.hasOwn(profiles, kind) || profiles[kind].version !== version) throw Error('UQA_PROFILE_VERSION');
  return freeze({ kind, ...snapshot(profiles[kind]) });
}
function unique(values, validator, max, error) {
  if (!Array.isArray(values) || !values.length || values.length > max) throw Error(error);
  const result = values.map(validator);
  if (new Set(result).size !== result.length) throw Error(error);
  return result.sort();
}
export function grantSnapshot(input) {
  if (!input || typeof input !== 'object') throw Error('UQA_GRANT');
  const origin = originOf(input.origin);
  if (input.origin !== origin || !['fixture', 'staging', 'production'].includes(input.environment) ||
      !Number.isSafeInteger(input.expiresAt) || !Number.isSafeInteger(input.revision) || input.revision < 1 ||
      !Number.isSafeInteger(input.costCents) || input.costCents < 0 ||
      typeof input.revoked !== 'boolean') throw Error('UQA_GRANT');
  return freeze({
    id: identifier(input.id), tenant: identifier(input.tenant), project: identifier(input.project),
    build: identifier(input.build), environment: input.environment, origin, revision: input.revision,
    expiresAt: input.expiresAt, revoked: input.revoked, costCents: input.costCents,
    paths: unique(input.paths, exactPath, 500, 'UQA_PATHS'),
    actions: unique(input.actions, a => { if (!actions.includes(a)) throw Error('UQA_ACTION'); return a; }, actions.length, 'UQA_ACTION')
  });
}
export function compilePlan({ profile, grant, cases, matrix = ['chromium'], costCents = 0 }) {
  const p = profileFor(profile.kind, profile.version);
  const g = grantSnapshot(grant);
  if (!Number.isSafeInteger(costCents) || costCents < 0 || costCents > g.costCents) throw Error('UQA_COST');
  const engines = unique(matrix, x => { if (!['chromium','firefox','webkit'].includes(x)) throw Error('UQA_ENGINE'); return x; }, 3, 'UQA_ENGINE');
  if (!Array.isArray(cases) || !cases.length || cases.length > 2000) throw Error('UQA_CASES');
  const ids = new Set(),stagingPaths=new Set();
  const normalized = cases.map(c => {
    const id = identifier(c.id);
    if (ids.has(id)) throw Error('UQA_DUPLICATE_CASE');
    ids.add(id);
    if (!p.capabilities.includes(c.capability)) throw Error('UQA_CAPABILITY');
    const path = exactPath(c.path);
    if (!g.paths.includes(path)) throw Error('UQA_PATH_DENIED');
    if (!Array.isArray(c.steps) || !c.steps.length || c.steps.length > 100) throw Error('UQA_STEPS');
    const steps = c.steps.map(s => {
      if (!g.actions.includes(s.action)) throw Error('UQA_ACTION_DENIED');
      if (!['equals','contains','exists','atMost'].includes(s.compare) || !Object.hasOwn(s, 'expected')) throw Error('UQA_EXPECTATION');
      return { action: s.action, target: identifier(s.target), compare: s.compare, expected: snapshot(s.expected),
        ...(c.capability==='crud'&&fixtureOperations.crud.includes(s.action)?{input:crudInput(s.action,s.input)}:{}) };
    });
    if(c.capability==='workflow'&&steps.length!==1)throw Error('UQA_WORKFLOW_STEPS');
    if(['graphql','events','model-evaluation'].includes(c.capability)&&steps.length!==1)throw Error('UQA_SCENARIO_STEPS');
    if(['workflow','events','graphql','model-evaluation'].includes(c.capability)&&
      steps.some(s=>!['equals','atMost'].includes(s.compare)||s.expected!==0))throw Error('UQA_SCENARIO_EXPECTATION');
    let scenario=c.capability==='workflow'?workflowScenario(c.scenario,p.kind):null;
    if(c.capability==='graphql'){graphqlRequest(c.scenario);scenario=snapshot(c.scenario);}
    if(c.capability==='events')scenario=eventScenario(c.scenario);
    if(c.capability==='model-evaluation'){validateAiScenario(c.scenario);scenario=snapshot(c.scenario);}
    if(c.capability==='full-stack'){
      validateStackScenario(c.scenario,g.paths);
      if(g.environment!=='fixture'||c.scenario.uiPath!==path||steps.length!==1||
        steps[0].action!=='read'||steps[0].target!=='stackMismatches'||steps[0].compare!=='equals'||
        steps[0].expected!==0)throw Error('UQA_STACK_CONTRACT');
      scenario=snapshot(c.scenario);
    }
    if(['account','roles'].includes(c.capability)){
      validateIdentityScenario(c.scenario);
      if(g.environment!=='fixture'||c.scenario.mode!==(c.capability==='account'?'account':'roles')||
        steps.length!==1||steps[0].action!=='validate'||steps[0].target!=='identityMismatches'||
        steps[0].compare!=='equals'||steps[0].expected!==0)throw Error('UQA_IDENTITY_CONTRACT');
      scenario=snapshot(c.scenario);
    }
    if(c.capability==='responsive'){
      validateResponsiveScenario(c.scenario);
      if(g.environment!=='fixture'||steps.length!==1||steps[0].action!=='validate'||
        steps[0].target!=='responsiveMismatches'||steps[0].compare!=='equals'||steps[0].expected!==0)
        throw Error('UQA_RESPONSIVE_CONTRACT');
      scenario=snapshot(c.scenario);
    }
    if(c.capability==='data-integrity'){
      validateDataScenario(c.scenario);
      if(g.environment!=='fixture'||steps.length!==1||steps[0].action!=='validate'||
        steps[0].target!=='dataMismatches'||steps[0].compare!=='equals'||steps[0].expected!==0)
        throw Error('UQA_DATA_CONTRACT');
      scenario=snapshot(c.scenario);
    }
    if(c.capability==='business-rules'){
      validateBusinessScenario(c.scenario);
      if(g.environment!=='fixture'||steps.length!==1||steps[0].action!=='validate'||
        steps[0].target!=='businessMismatches'||steps[0].compare!=='equals'||steps[0].expected!==0)
        throw Error('UQA_BUSINESS_CONTRACT');
      scenario=snapshot(c.scenario);
    }
    if(c.capability==='studio'){
      validateStudioScenario(c.scenario,g.paths);
      if(g.environment!=='fixture'||c.scenario.steps[0].path!==path||steps.length!==1||
        steps[0].action!=='validate'||steps[0].target!=='studioMismatches'||
        steps[0].compare!=='equals'||steps[0].expected!==0)throw Error('UQA_STUDIO_CONTRACT');
      scenario=snapshot(c.scenario);
    }
    if(c.capability==='capacity'){
      validateCapacity(c.scenario);
      if(g.environment!=='fixture'||cases.length!==1||steps.some(s=>s.action!=='read'||
        !fixtureTargets.capacity.includes(s.target)||!['equals','atMost'].includes(s.compare)||
        !Number.isFinite(s.expected)||s.expected<0))throw Error('UQA_CAPACITY_CONTRACT');
      scenario=snapshot(c.scenario);
    }
    if(c.capability==='localization'){
      validateLocalization(c.scenario);
      if(g.environment!=='fixture'||steps.length!==1||steps[0].action!=='validate'||
        steps[0].target!=='localeMismatches'||steps[0].compare!=='equals'||steps[0].expected!==0)
        throw Error('UQA_LOCALE_CONTRACT');
      scenario=snapshot(c.scenario);
    }
    if(c.capability==='site-discovery'){
      validateSiteDiscovery(c.scenario,g.paths);
      if(!['fixture','staging'].includes(g.environment)||cases.length!==1||path!==c.scenario.startPath||steps.length!==1||
        steps[0].action!==(g.environment==='staging'?'read':'validate')||steps[0].target!=='discoveryMismatches'||
        steps[0].compare!=='equals'||steps[0].expected!==0)throw Error('UQA_DISCOVERY_CONTRACT');
      scenario=snapshot(c.scenario);
    }
    if(g.environment==='staging'&&['rest','source-document'].includes(c.capability)){
      if(stagingPaths.has(path))throw Error('UQA_REST_DUPLICATE_PATH');
      stagingPaths.add(path);
      if(c.capability==='source-document'){
        if(c.scenario!==undefined||steps.some(s=>s.action!=='read'||s.compare!=='equals'||!documentTargets.includes(s.target)||
          (['titlePresent','langPresent','viewportPresent'].includes(s.target)?typeof s.expected!=='boolean':
            !Number.isSafeInteger(s.expected)||s.expected<0||s.expected>100000||
              s.target==='status'&&(s.expected<100||s.expected>599))))throw Error('UQA_DOCUMENT_CONTRACT');
      }else{
      if(steps.some(s=>s.action!=='read'||s.compare!=='equals'||
        !(s.target==='status'&&Number.isSafeInteger(s.expected)&&s.expected>=100&&s.expected<=599||
          s.target==='schemaMismatches'&&s.expected===0)))throw Error('UQA_REST_CONTRACT');
      if(c.scenario!==undefined){
        if(!c.scenario||Object.keys(c.scenario).join(',')!=='schema')throw Error('UQA_REST_CONTRACT');
        validateRestSchema(c.scenario.schema);scenario=snapshot(c.scenario);
      }
      if(steps.some(s=>s.target==='schemaMismatches')&&!scenario)throw Error('UQA_REST_CONTRACT');
      }
    }
    let studioSource=null;
    if(c.studioSource!==undefined){
      const v=c.studioSource;
      if(c.capability!=='studio'||!v||typeof v!=='object'||Array.isArray(v)||
        Object.keys(v).sort().join(',')!=='digest,id,revision'||
        typeof v.id!=='string'||!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(v.id)||
        !Number.isSafeInteger(v.revision)||v.revision<1||v.revision>9999||
        typeof v.digest!=='string'||!/^[a-f0-9]{64}$/.test(v.digest))throw Error('UQA_STUDIO_SOURCE');
      studioSource=snapshot(v);
    }
    const support = steps.map(s => resolveCapability(p.kind, c.capability, s.action));
    const needsBrowser=['navigation','content','forms','responsive','accessibility','performance','source-document','studio'].includes(c.capability);
    const browserAvailable=!needsBrowser||g.environment==='fixture'&&c.capability!=='source-document'||
      engines.length===1&&engines[0]==='chromium';
    const executable = support.every(s => s.available) &&
      (g.environment==='staging'&&['rest','source-document','site-discovery'].includes(c.capability) ?
        steps.every(s=>(c.capability==='rest'?['status','schemaMismatches']:c.capability==='site-discovery'?['discoveryMismatches']:documentTargets).includes(s.target)&&s.action==='read')&&browserAvailable :
        steps.every(s => supportedTarget(c.capability, s.target, s.action)) && g.environment==='fixture'&&browserAvailable);
    return { id, capability: c.capability, path, steps, ...(scenario?{scenario}:{}), ...(studioSource?{studioSource}:{}), executable,
      blockedReason: executable ? null : !browserAvailable?'browser_matrix_unavailable' :
        g.environment === 'staging' && ['rest','source-document','site-discovery'].includes(c.capability) ? 'authorized_rest_only' :
        g.environment !== 'fixture' ? 'fixture_only' : 'driver_unavailable' };
  });
  const body = { schema: 1, profile: p, grant: g, cases: normalized, matrix: engines, costCents };
  return freeze({ ...body, digest: digest(body) });
}
export function assertAdmission(plan, grant, { url, action, now = Date.now() }) {
  if (!plan || !Number.isSafeInteger(now)) throw Error('UQA_PLAN');
  const { digest: supplied, ...body } = plan;
  if (supplied !== digest(body)) throw Error('UQA_PLAN_CHANGED');
  const current = grantSnapshot(grant);
  if (digest(current) !== digest(plan.grant)) throw Error('UQA_GRANT_CHANGED');
  if (current.revoked || now >= current.expiresAt) throw Error('UQA_GRANT_EXPIRED');
  if (originOf(url) !== current.origin) throw Error('UQA_ORIGIN_DENIED');
  const u = new URL(url);
  if (u.search || u.hash || !current.paths.includes(exactPath(u.pathname))) throw Error('UQA_PATH_DENIED');
  if (!current.actions.includes(action)) throw Error('UQA_ACTION_DENIED');
  if (!plan.cases.some(c => {
    if(!c.executable||!c.steps.some(s=>s.action===action))return false;
    if(c.path===u.pathname)return true;
    if(c.capability==='site-discovery'&&action===(current.environment==='staging'?'read':'validate')){
      validateSiteDiscovery(c.scenario,current.paths);
      return [...c.scenario.allowedPaths,...c.scenario.sitemaps].includes(u.pathname);
    }
    if(c.capability!=='full-stack'||action!=='read')return false;
    validateStackScenario(c.scenario,current.paths);
    return [c.scenario.uiPath,c.scenario.apiPath,c.scenario.dataPath].includes(u.pathname);
  }))
    throw Error('UQA_PLAN_SCOPE_DENIED');
  if (plan.costCents > current.costCents) throw Error('UQA_COST');
  return true;
}
