import test from 'node:test';
import assert from 'node:assert/strict';
import {traceSourcePaths,buildImplementationTrace} from '../lib/product-implementation-trace.mjs';

function example(){
 const requirements=Array.from({length:200},(_,i)=>({id:'QBE-'+String(i+1).padStart(3,'0'),phase:'A',prerequisite:'none'}));
 const reviews={},tasks={},phaseTasks={};
 for(const r of requirements){
  reviews[r.id]={disposition:'ready',reason:'Candidate only',artifacts:['lib/example.mjs'],checks:{AC1:['candidate']}};
  tasks[r.id]={status:'open',depends_on:['QA-0101'],acceptance:[{id:'AC2',statement:'Check the negative case'}]};
 }
 for(let i=1;i<=6;i++){const id='QA-010'+i;phaseTasks[id]={id,title:'Phase '+i,depends_on:[]};}
 const sources={};
 for(const [p,text] of Object.entries({
  'lib/example.mjs':'export function run(){return 1;}',
  // The trace always includes these production review targets.
  'lib/qbe-intake-history.cjs':'module.exports = {};',
  'lib/qbe-intake-consent.cjs':'module.exports = {};',
  'lib/qbe-work-time.cjs':'module.exports = {};',
  'lib/qa-result-model.cjs':'module.exports = {};',
  'lib/legacy-result-model.cjs':'module.exports = {};',
  'lib/legacy-failure-cause.cjs':'module.exports = {};',
  'lib/fixture-result-model.cjs':'module.exports = {};',
  'lib/manual-result-model.cjs':'module.exports = {};',
  'scripts/example.mjs':"import {run} from '../lib/example.mjs';\nrun();",
  'tests/example.test.mjs':"import {run} from '../lib/example.mjs';\ntest('runs',()=>run());"
 }))sources[p]={text,sha256:'a'.repeat(64)};
 for(const p of ['dashboard/render-localized-premium.mjs','dashboard/premium-journey-projection.mjs',
  'dashboard/premium-priority-projection.mjs','dashboard/premium-structured-findings.mjs','dashboard/journey-evidence.mjs','lib/finding-review-desk.mjs'])
  sources[p]={text:'',sha256:'a'.repeat(64)};
 return {requirements,reviews,tasks,phaseTasks,sources};
}
test('trace records lexical callers and named tests without certifying acceptance',()=>{
 const report=buildImplementationTrace(example()),link=report.files['lib/example.mjs'].links.run;
 assert.equal(report.rows.length,200);assert.equal(report.summary.independentlyVerified,0);
 assert.equal(report.summary.withStaticCallerAndTest,200);
 assert.equal(link.callerCandidates[0].path,'scripts/example.mjs');
 assert.equal(link.testCandidates[0].name,'runs');
 assert.match(report.rows[0].remaining,/AC2: Check the negative case/);
});
test('trace rejects missing requirements and duplicate artifacts',()=>{
 const a=example();a.requirements[1].id=a.requirements[0].id;
 assert.throws(()=>buildImplementationTrace(a),/REQUIREMENT_COUNT/);
 const b=example();b.reviews['QBE-001'].artifacts.push('lib/example.mjs');
 assert.throws(()=>buildImplementationTrace(b),/DUPLICATE_ARTIFACT/);
});
test('trace rejects cycles and unknown task dependencies',()=>{
 const a=example();a.requirements[0].prerequisite='QBE-002';a.requirements[1].prerequisite='QBE-001';
 assert.throws(()=>buildImplementationTrace(a),/DEPENDENCY_CYCLE/);
 const b=example();b.tasks['QBE-001'].depends_on=['UNKNOWN'];
 assert.throws(()=>buildImplementationTrace(b),/UNKNOWN_TASK_DEPENDENCY/);
});
test('source paths reject traversal and missing artifacts',()=>{
 assert.throws(()=>traceSourcePaths({x:{artifacts:['../outside']}},{suites:[]},[],{scripts:{}}),/INVALID_SOURCE_PATH/);
 const a=example();delete a.sources['lib/example.mjs'];
 assert.throws(()=>buildImplementationTrace(a),/MISSING_REVIEW_ARTIFACT/);
});
test('an unrelated test cannot certify a candidate symbol',()=>{
 const a=example();a.sources['tests/example.test.mjs'].text="import {run} from '../lib/example.mjs';\ntest('unrelated',()=>42);";
 const report=buildImplementationTrace(a);
 assert.equal(report.summary.withStaticCallerAndTest,0);
 assert.match(report.rows[0].remaining,/No direct named test/);
});

test('trace retains existing test bindings when additional callers are added',()=>{
 const input=example();
 input.sources['tests/example.test.mjs'].text="import {run} from '../lib/example.mjs';\n"+
  Array.from({length:7},(_,i)=>"test('case "+i+"',()=>run());").join('\n');
 const link=buildImplementationTrace(input).files['lib/example.mjs'].links.run;
 assert.equal(link.testCandidates.length,7);
 assert.equal(link.testCandidates.at(-1).name,'case 6');
});
