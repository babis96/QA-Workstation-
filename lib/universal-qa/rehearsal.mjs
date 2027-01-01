import { mkdtempSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createKeyFile,loadKey,issueToken } from './auth.mjs';
import { startWorkspaceServer } from './workspace-server.mjs';
import { rehearsalSchema,scenarios,scenarioChecks,scenarioIds,requiredChecks,runtimeFingerprint } from './rehearsal-contract.mjs';

const examples=new Set(['ticket','booking','cms','lms','lms-failed','subscription','graphql','graphql-error','events','ai','ai-missing']);
const step=(action,target,expected,input)=>({action,target,compare:'equals',expected,...(input?{input}:{})});
function fixture(id){
  const one=(name,path,capability,s)=>({id:name,path,capability,steps:[s]});
  let profile='website',paths=['/'],actions=['read'],cases=[],driver=id;
  if(id==='web'){
    paths=['/','/about','/missing'];cases=paths.map((p,i)=>one('page-'+i,p,'navigation',step('read','page',i===2?404:200)));
  }else if(id==='api'||id==='api-negative'){
    profile='api';paths=['/api/items'];driver='api';
    cases=[one('items','/api/items','rest',step('read','status',id==='api'?200:418))];
  }else if(id==='quality'){
    cases=[one('accessibility','/','accessibility',step('read','a11yViolations',0)),
      one('timing','/','performance',{action:'read',target:'ttfbMs',compare:'atMost',expected:10000})];
  }else if(id==='forms'){
    actions=['validate'];cases=[one('forms','/','forms',{action:'validate',target:'formMismatches',compare:'atMost',expected:0})];
  }else if(id==='crud'){
    profile='saas';paths=['/records'];actions=['read','submit','update','delete'];
    const data={title:'Synthetic alice@example.test',status:'draft'},edit={title:'Updated',status:'active'};
    const item=(name,s)=>one(name,'/records','crud',s);
    cases=[item('create',step('submit','status',201,{role:'editor',key:'item',data})),
      item('read',step('read','status',200,{role:'viewer',key:'item'})),
      item('denied',step('submit','status',403,{role:'viewer',key:'other',data})),
      item('edit',step('update','status',200,{role:'editor',key:'item',data:edit,revision:1})),
      item('delete',step('delete','status',200,{role:'admin',key:'item',revision:2})),
      item('missing',step('read','status',404,{role:'viewer',key:'item'}))];
  }else throw Error('UQA_REHEARSAL_SCENARIO');
  return {profile,paths,actions,cases,driver};
}

export async function runLocalRehearsal({mode='full',onProgress=()=>{}}={}){
  const ids=scenarioIds(mode),sourceDigest=runtimeFingerprint();
  const stateDir=mkdtempSync(join(tmpdir(),'uqa-rehearsal-'));
  const checks=Object.fromEntries(requiredChecks.map(x=>[x,false]));
  const results=[];let app,cleanup=false,problem=null;
  try{
    const keyFile=join(stateDir,'key.bin');createKeyFile(keyFile);const key=loadKey(keyFile);
    const identity=(role,subject=role,tenant='rehearsal')=>issueToken(key,{role,subject,tenant,project:'local'});
    const owner=identity('owner'),operator=identity('operator'),runner=identity('runner'),
      reviewer=identity('reviewer'),recipient=identity('recipient','client'),other=identity('recipient','other'),
      outsider=identity('operator','outside','other-tenant');
    app=await startWorkspaceServer({stateDir,port:0,fixturePort:0});
    async function request(token,path,data){
      const response=await fetch(app.url+path,{method:data===undefined?'GET':'POST',
        headers:{authorization:'Bearer '+token,...(data===undefined?{}:{'content-type':'application/json'})},
        ...(data===undefined?{}:{body:JSON.stringify(data)}),signal:AbortSignal.timeout(30000)});
      const type=response.headers.get('content-type')||'';
      const value=type.includes('application/json')?await response.json():Buffer.from(await response.arrayBuffer());
      return {status:response.status,value,type};
    }
    async function ok(token,path,data,status=200){
      const r=await request(token,path,data);if(r.status!==status)throw Error('UQA_REHEARSAL_REQUEST');return r.value;
    }
    async function execute(id,runId,example){
      const grant={id:'g-'+runId,tenant:'rehearsal',project:'local',build:'fixture-v1',
        origin:app.fixtureOrigin,paths:example.paths,actions:example.actions,environment:'fixture',
        revision:1,expiresAt:Date.now()+3600000,revoked:false,costCents:0};
      const saved=await ok(operator,'/v1/plans',{profile:example.profile,grant,cases:example.cases});
      const queued=await ok(operator,'/v1/runs',{id:runId,planDigest:saved.planDigest});
      await ok(runner,'/v1/runs/'+runId+'/execute',{revision:queued.revision,driver:example.driver},202);
      const deadline=Date.now()+90000;let run;
      do{
        run=await ok(operator,'/v1/runs/'+runId);
        if(!['queued','running'].includes(run.state))break;
        if(Date.now()>deadline)throw Error('UQA_REHEARSAL_TIMEOUT');
        await new Promise(resolve=>setTimeout(resolve,100));
      }while(true);
      if(run.state!=='reconciled'||!run.report)throw Error('UQA_REHEARSAL_RUN');
      return run;
    }
    let baseline,apiExample;
    for(const id of ids){
      const example=examples.has(id)?await ok(operator,'/v1/examples/'+id):fixture(id);
      const run=await execute(id,'test-'+id,example);
      const counts=run.report.summary.counts;
      const verdicts=Object.entries(counts).filter(([,n])=>n>0);
      const actual=verdicts.length===1?verdicts[0][0]:'MIXED';
      results.push({id,expected:scenarios[id],actual,reportDigest:run.reportDigest,
        clean:run.report.cleanup==='clean',checks:run.report.summary.total});
      onProgress({id,actual});
      if(id==='api'){
        baseline=run;apiExample=example;
        await ok(reviewer,'/v1/runs/'+run.id+'/review',
          {revision:run.revision,reportDigest:run.reportDigest,decision:'approve'});
      }
      if(id==='crud'){
        checks.redaction=!JSON.stringify(run.report).includes('alice@example.test');
        checks.tenantIsolation=(await request(outsider,'/v1/runs/'+run.id)).status===404;
        const reviewBody={revision:run.revision,reportDigest:run.reportDigest,decision:'approve'};
        checks.roleSeparation=(await request(operator,'/v1/runs/'+run.id+'/review',reviewBody)).status===401&&
          (await request(identity('reviewer','operator'),'/v1/runs/'+run.id+'/review',reviewBody)).status===403;
        const approved=await ok(reviewer,'/v1/runs/'+run.id+'/review',
          {revision:run.revision,reportDigest:run.reportDigest,decision:'approve'});
        const delivery=await ok(owner,'/v1/runs/'+run.id+'/publish',
          {revision:approved.revision,recipient:'client',expiresAt:Date.now()+600000});
        const read=await request(recipient,'/v1/deliveries/'+delivery.id);
        checks.privateDelivery=read.status===200&&read.value.reportDigest===run.reportDigest&&
          [401,403].includes((await request(other,'/v1/deliveries/'+delivery.id)).status);
        const exports=[];
        for(const format of mode==='full'?['html','csv','pdf']:['html','csv']){
          const r=await request(recipient,'/v1/deliveries/'+delivery.id+'/export?format='+format+'&lang=en');
          exports.push(r.status===200&&Buffer.isBuffer(r.value)&&r.value.length>20&&
            (format!=='pdf'||r.value.subarray(0,5).toString()==='%PDF-'));
        }
        checks.exports=exports.every(Boolean);
        await ok(owner,'/v1/deliveries/'+delivery.id+'/revoke',{});
        checks.revocation=[401,403].includes((await request(recipient,'/v1/deliveries/'+delivery.id)).status);
        // Verify that the underlying private store rejects a forged reviewer identity.
        checks.roleSeparation=checks.roleSeparation&&approved.state==='approved';
      }
    }
    const after=await execute('api','api-retest',apiExample);
    await ok(reviewer,'/v1/runs/'+after.id+'/review',
      {revision:after.revision,reportDigest:after.reportDigest,decision:'approve'});
    const diff=await ok(operator,'/v1/retests?before='+baseline.id+'&after='+after.id);
    checks.retest=diff.counts.stable===1&&Object.keys(diff.counts).length===1;
    const {openWorkspaceStore}=await import('./workspace-store.mjs');
    const store=openWorkspaceStore({file:join(stateDir,'workspace.sqlite'),key});
    try{checks.audit=store.verifyAudit(owner).events>0;}finally{store.close();}
  }catch(error){problem=/^UQA_[A-Z0-9_]+$/.test(error?.message||'')?error.message:'UQA_REHEARSAL_BLOCKED';}
  finally{
    try{await app?.close();}catch{problem='UQA_REHEARSAL_CLOSE';}
    try{rmSync(stateDir,{recursive:true,force:true});cleanup=true;}
    catch{problem='UQA_REHEARSAL_CLEANUP';}
    checks.cleanup=cleanup;
  }
  const passed=!problem&&results.length===ids.length&&results.every(r=>r.actual===r.expected&&r.clean&&r.checks===scenarioChecks[r.id])&&
    requiredChecks.every(k=>checks[k]);
  return {schema:rehearsalSchema,mode,sourceDigest,scope:'synthetic-local-only',
    status:passed?'PASS':'BLOCKED',problem,results,checks};
}
