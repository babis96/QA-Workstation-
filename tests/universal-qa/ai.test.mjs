import test from 'node:test';
import assert from 'node:assert/strict';
import { aiExample,aiPlanExample } from '../../lib/universal-qa/ai-example.mjs';
import { evaluateAiScenario,compareAiEvaluations,executeLocalAi } from '../../lib/universal-qa/ai-evaluation.mjs';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { buildReport } from '../../lib/universal-qa/evidence.mjs';
import { demonstratedClaims } from '../../lib/universal-qa/market.mjs';

const grant={id:'g-ai',tenant:'tenant',project:'project',build:'fixture-v1',origin:'http://127.0.0.1:4178',
  paths:['/ai'],actions:['validate'],environment:'fixture',revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0};
function plan(name){const x=aiPlanExample(name);return compilePlan({profile:profileFor(x.profile),grant,cases:x.cases});}
test('AI evaluation scores supplied outputs, slices, variance, latency and unknown cost',()=>{
  const s=structuredClone(aiExample);
  s.examples[0].trials[1].output='{"answer":"42","citations":["not-approved"]}';
  s.examples[1].trials[0].costCents=null;
  const r=evaluateAiScenario(s);
  assert.deepEqual(r.overall.counts,{pass:3,fail:1,unscored:0});
  assert.equal(r.slices.grounded.passRate,.5);
  assert.equal(r.slices.grounded.variance,.25);
  assert.equal(r.overall.latencyMs.p95,120);
  assert.equal(r.overall.costCents,null);
  assert.ok(!JSON.stringify(r).includes('Insufficient evidence'));
  assert.throws(()=>evaluateAiScenario(s,()=>true),/UQA_STOPPED/);
});
test('AI reference gaps, malformed schema and incomparable datasets fail closed',()=>{
  const s=structuredClone(aiExample);s.examples[0].referenceId=null;
  assert.equal(evaluateAiScenario(s).overall.counts.unscored,2);
  const a=evaluateAiScenario(aiExample),b=structuredClone(aiExample);
  b.model='other';b.examples[1].trials[0].output='wrong';
  assert.equal(compareAiEvaluations(a,evaluateAiScenario(b)).changes.find(x=>x.slice==='abstention').passRateChange,-.5);
  b.datasetVersion='another';b.examples[1].rules[0].value='another';
  assert.throws(()=>compareAiEvaluations(a,evaluateAiScenario(b)),/UQA_AI_INCOMPARABLE/);
  const c=structuredClone(aiExample);c.examples[0].rules[1].value={type:'string',unsupported:true};
  assert.throws(()=>evaluateAiScenario(c),/UQA_SCHEMA/);
});
test('AI fixture evidence is plan-bound and missing references are inconclusive',()=>{
  const p=plan('ai'),output=executeLocalAi({plan:p,grant,run:'run-ai'});
  const report=buildReport({plan:p,run:'run-ai',output}).report;
  assert.equal(report.summary.counts.PASS,1);
  assert.ok(demonstratedClaims(p,report).includes('ai-evaluation'));
  const missing=executeLocalAi({plan:plan('ai-missing'),grant,run:'run-missing'});
  assert.equal(missing.results[0].verdict,'INCONCLUSIVE');
  assert.throws(()=>executeLocalAi({plan:p,grant:{...grant,environment:'staging'},run:'run-ai'}),/UQA_FIXTURE_REQUIRED/);
});
