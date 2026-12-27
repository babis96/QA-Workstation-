const test=require('node:test');
const assert=require('node:assert/strict');
const {evaluateImprovement}=require('../lib/qbe-improvement.cjs');
test('paired evaluation never deploys and rejects regressions',()=>{
 const baseline=[{id:'a',passed:true,durationMs:10},{id:'b',passed:false,durationMs:20}];
 const candidate=[{id:'a',passed:true,durationMs:9},{id:'b',passed:true,durationMs:15}];
 assert.deepEqual(evaluateImprovement(baseline,candidate),{regressions:0,improvements:1,beforeMs:30,afterMs:24,recommendReview:true,autoDeploy:false});
 assert.equal(evaluateImprovement(baseline,[{...candidate[0],passed:false},candidate[1]]).recommendReview,false);
 assert.throws(()=>evaluateImprovement(baseline,[candidate[0],{...candidate[1],id:'c'}]));
 assert.throws(()=>evaluateImprovement(baseline,[candidate[0],candidate[0]]));
});
