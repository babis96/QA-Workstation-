import { digest,freeze } from './contracts.mjs';
import { observation,summarize } from './results.mjs';
import { collectEvidence } from './evidence.mjs';
import { assertBrowserMatrix } from './transport.mjs';

const priority={FAIL:7,ERROR:6,INCONCLUSIVE:5,BLOCKED:4,OUT_OF_SCOPE:3,NOT_APPLICABLE:2,PASS:1};
export async function executeBrowserMatrix({plan,grant,run,browsers,execute,isStopped=()=>false}){
  if(grant.environment!=='fixture'||!Array.isArray(plan.matrix)||typeof execute!=='function')
    throw Error('UQA_BROWSER_MATRIX');
  const expected=plan.cases.flatMap(c=>c.steps.map((s,step)=>({c,s,step})));
  if(expected.length>100)throw Error('UQA_BROWSER_MATRIX_LIMIT');
  const collected=[],artifacts=new Map(),engines=[];let cleanupUnconfirmed=false;
  for(const engine of plan.matrix){
    let output=null,reason='browser_unavailable';
    if(browsers?.[engine]&&!isStopped()){
      try{
        assertBrowserMatrix(plan,browsers[engine],engine);
        const candidate=await execute({engine,browser:browsers[engine]});
        if(candidate.cleanup&&(candidate.cleanup.state!=='clean'||candidate.cleanup.remaining!==0)||candidate.results.some(r=>/cleanup/i.test(r.reason)))cleanupUnconfirmed=true;
        summarize(candidate.results);
        if(candidate.results.length!==expected.length)throw Error('UQA_MATRIX_COVERAGE');
        const byKey=new Map(candidate.results.map(r=>[r.caseId+'/'+r.step,r]));
        for(const {c,s,step} of expected){
          const r=byKey.get(c.id+'/'+step);
          if(!r||r.tenant!==grant.tenant||r.project!==grant.project||r.run!==run||
            r.comparator!==s.compare||digest(r.expected)!==digest(s.expected)||!c.executable&&r.verdict!=='BLOCKED')throw Error('UQA_MATRIX_SCOPE');
        }
        const evidence=collectEvidence(candidate);
        for(const [id,body] of evidence)artifacts.set(id,body);
        output=byKey;
      }catch{reason='browser_driver_failed';cleanupUnconfirmed=true;}
    }else if(isStopped())reason='stopped';
    const records=expected.map(({c,s,step})=>output?.get(c.id+'/'+step)||
      observation({tenant:grant.tenant,project:grant.project,run,caseId:c.id,step,expected:s.expected,
        comparator:s.compare,state:'blocked',reason:c.executable?reason:c.blockedReason}));
    collected.push(records);
    engines.push({engine,results:records.map(r=>({caseId:r.caseId,step:r.step,verdict:r.verdict,
      digest:r.digest,evidence:r.evidence}))});
  }
  const cleanup={state:cleanupUnconfirmed?'unconfirmed':'clean',remaining:cleanupUnconfirmed?null:0};
  const receipt={planDigest:plan.digest,engines,cleanup},id='ev-'+digest(receipt);
  const results=expected.map((_,i)=>{
    const worst=collected.map(rows=>rows[i]).reduce((a,b)=>priority[a.verdict]>=priority[b.verdict]?a:b);
    return observation({...worst,evidence:[id]});
  });
  return freeze({results,evidence:[...artifacts].map(([key,body])=>({...body,id:key})).concat([{...receipt,id}]),
    summary:summarize(results),cleanup,limitations:['Each requested browser is evaluated independently on the owned fixture.']});
}
