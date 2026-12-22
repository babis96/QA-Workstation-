'use strict';
function evaluateImprovement(baseline,candidate){
 if(!Array.isArray(baseline)||!Array.isArray(candidate)||!baseline.length||baseline.length!==candidate.length)throw Error('invalid_benchmark');
 const index=rows=>{const m=new Map();for(const r of rows){if(typeof r.id!=='string'||!r.id||m.has(r.id)||typeof r.passed!=='boolean'||!Number.isSafeInteger(r.durationMs)||r.durationMs<0)throw Error('invalid_sample');m.set(r.id,r);}return m;};
 const a=index(baseline),b=index(candidate);
 let regressions=0,improvements=0,beforeMs=0,afterMs=0;
 for(const [id,x] of a){const y=b.get(id);if(!y)throw Error('benchmark_mismatch');regressions+=Number(x.passed&&!y.passed);improvements+=Number(!x.passed&&y.passed);beforeMs+=x.durationMs;afterMs+=y.durationMs;}
 return {regressions,improvements,beforeMs,afterMs,recommendReview:regressions===0&&improvements>0,autoDeploy:false};
}
module.exports={evaluateImprovement};
