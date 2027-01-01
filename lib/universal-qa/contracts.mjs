import { createHash } from 'node:crypto';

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
const common = ['navigation', 'content', 'forms', 'responsive', 'accessibility', 'performance'];
export const profiles = freeze({
  website: { version: 1, capabilities: [...common] },
  commerce: { version: 1, capabilities: [...common, 'account', 'catalog', 'cart', 'checkout', 'pricing'] },
  saas: { version: 1, capabilities: [...common, 'account', 'roles', 'crud', 'workflow'] },
  api: { version: 1, capabilities: ['rest', 'graphql', 'events', 'data'] },
  mobile: { version: 1, capabilities: ['native-device'] },
  desktop: { version: 1, capabilities: ['native-desktop'] },
  ai: { version: 1, capabilities: ['model-evaluation'] }
});
export const actions = freeze(['read', 'fill', 'submit', 'update', 'delete', 'compare', 'validate']);
export const verdicts = freeze(['PASS', 'FAIL', 'BLOCKED', 'INCONCLUSIVE', 'ERROR', 'NOT_APPLICABLE', 'OUT_OF_SCOPE']);
// Only operations implemented by the local fixture adapter are executable in this version.
const fixtureOperations = freeze({ navigation: ['read'], content: ['read'], forms: ['read','validate'],
  accessibility: ['read'], performance: ['read'], rest: ['read'], graphql: [], crud:['read','submit','update','delete'] });
const fixtureTargets = freeze({
  navigation: ['page','scopedLinks'], content: ['imagesLoaded','imageAlt'],
  forms: ['formCount','fieldLabels','formMismatches'], rest: ['status','body'],
  accessibility: ['a11yViolations','a11yIncomplete'], performance: ['loadMs','ttfbMs','lcpMs','cls'],
  crud:['status','record']
});
export function supportedTarget(capability, target, action) {
  if(capability==='crud')return fixtureOperations.crud.includes(action)&&fixtureTargets.crud.includes(target);
  if(capability==='forms'&&target==='formMismatches')return action==='validate';
  return action==='read'&&fixtureTargets[capability]?.includes(target)===true;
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
  return { available: true, driver: capability === 'rest' ? 'local-api-fixture' :
    capability === 'crud' ? 'local-crud-fixture' :
    ['accessibility','performance'].includes(capability) ? 'local-quality-fixture' : 'local-web-fixture', version: 1 };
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
  const ids = new Set();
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
    const support = steps.map(s => resolveCapability(p.kind, c.capability, s.action));
    const executable = support.every(s => s.available) &&
      steps.every(s => supportedTarget(c.capability, s.target, s.action)) && g.environment === 'fixture';
    return { id, capability: c.capability, path, steps, executable,
      blockedReason: executable ? null : g.environment !== 'fixture' ? 'fixture_only' : 'driver_unavailable' };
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
  if (!plan.cases.some(c => c.executable && c.path === u.pathname && c.steps.some(s => s.action === action)))
    throw Error('UQA_PLAN_SCOPE_DENIED');
  if (plan.costCents > current.costCents) throw Error('UQA_COST');
  return true;
}
