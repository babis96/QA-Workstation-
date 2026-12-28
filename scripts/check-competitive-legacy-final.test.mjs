import test from 'node:test';
import assert from 'node:assert/strict';
import evidence from '../lib/evidence.cjs';
import gates from '../lib/gate-report.cjs';
import {runGate,execute} from '../lib/gate-runner.mjs';
import notify from '../lib/notify.cjs';
import {decision,required} from '../lib/pipeline-proof.mjs';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';
import {verifyFixtureSelectors} from '../lib/qbe-selector-verification.mjs';
import visual from '../lib/visual-baseline.cjs';
test('evidence redacts fixture email and token',()=>{
 const r=evidence.redactText('a@example.invalid password=fixture-secret');
 assert.equal(r.found.email,1);assert.equal(r.found.secret,1);assert.ok(!r.text.includes('fixture-secret'));
});
test('gate summary fails closed for unknown status and required skips',()=>{
 assert.equal(gates.summarizeGates([{id:'a',status:'PASS'}]).overallStatus,'GO');
 assert.equal(gates.summarizeGates([{id:'a',status:'PASS'},{id:'b',status:'SKIP_ENV'}]).overallStatus,'INCOMPLETE');
 assert.equal(gates.summarizeGates([{status:'unknown'}]).overallStatus,'NO-GO');
});
test('gate runner captures failure and respects pre-aborted execution',async()=>{
 assert.equal((await runGate('fixture',async()=>({status:'PASS'}))).status,'PASS');
 assert.equal((await runGate('fixture',async()=>{throw Error('fixture')})).status,'FAIL');
 assert.equal(await execute(process.execPath,['-e','process.exit(0)'],{deadline:Date.now()+1000,signal:AbortSignal.abort()}),130);
});
test('notification planning deduplicates without sending',()=>{
 const now=new Date('2026-01-01T12:00:00Z'),e={id:'a',type:'new',severity:'critical',title:'fixture'};
 const first=notify.plan({events:[e],now});assert.equal(first.messages.length,1);
 assert.equal(notify.plan({events:[{...e,type:'recurring'}],state:first.state,now}).messages.length,0);
});
test('pipeline proof rejects stale revision and missing gates',()=>{
 const now=Date.now(),summary={...gates.summarizeGates(required.map(id=>({id,status:'PASS'}))),timestamp:new Date(now).toISOString(),revision:'fixture'};
 assert.equal(decision(summary,'fixture',now),'GO');
 assert.equal(decision(summary,'other',now),'INCOMPLETE');
 assert.equal(decision(summary,'fixture',now+86400001),'INCOMPLETE');
 assert.equal(decision({...summary,gates:summary.gates.slice(1)},'fixture',now),'INCOMPLETE');
});
test('reserved runner rejects external target before callback',async()=>{
 let called=false;await assert.rejects(withReservedRunner('https://example.invalid/',()=>{called=true}));assert.equal(called,false);
});
test('selector verifier rejects unsupported fields before navigation',async()=>{
 await assert.rejects(verifyFixtureSelectors('http://127.0.0.1:1/',{unknown:{selector:'a'}}),/invalid_candidate/);
});
test('visual baseline ignores only approved or masked differences',()=>{
 const r=visual.evaluateVisualDiff({clientId:'a',maskedSelectors:['.clock'],approvedChanges:['desktop|.logo|pixel'],diffs:[{selector:'.clock'},{screen:'desktop',selector:'.logo'},{selector:'.price'}]});
 assert.equal(r.ignored.length,2);assert.equal(r.actionable.length,1);assert.equal(r.hasUnapprovedDiff,true);
});
