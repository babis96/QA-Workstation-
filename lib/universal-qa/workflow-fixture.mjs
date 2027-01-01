import { DatabaseSync } from 'node:sqlite';
import { assertFixtureTarget } from '../qbe-execution-gateway.mjs';
import { assertAdmission,digest,freeze,identifier } from './contracts.mjs';
import { observation,summarize } from './results.mjs';
import { workflowSpecs } from './workflow-spec.mjs';

const day=86400000;
function transition(kind,s,e){
  const n={...s},ok=()=>({status:'ok',next:n}),no=status=>({status,next:n});
  const role=(...allowed)=>allowed.includes(e.role);
  if(kind==='ticket'){
    const edges={assign:['manager','new','assigned'],resolve:['agent','assigned','resolved'],
      reopen:['requester','resolved','assigned'],close:['manager','resolved','closed']};
    const [required,from,to]=edges[e.action];
    if(!role(required))return no('denied');
    if(s.state!==from)return no('conflict');n.state=to;return ok();
  }
  if(kind==='booking'){
    if(e.action==='tick')return role('system')?ok():no('denied');
    if(e.action==='reserve'){
      if(!role('customer'))return no('denied');
      if(s.state!=='available')return no('conflict');
      n.state='reserved';n.owner=e.actor;n.expiresAt=e.atMs+300000;return ok();
    }
    if(e.action==='confirm'){
      if(!role('manager'))return no('denied');
      if(s.state!=='reserved')return no('conflict');
      n.state='confirmed';n.expiresAt=null;return ok();
    }
    if(!role('customer','manager')||(role('customer')&&s.owner!==e.actor))return no('denied');
    if(!['reserved','confirmed'].includes(s.state))return no('conflict');
    n.state='available';n.owner=null;n.expiresAt=null;return ok();
  }
  if(kind==='cms'){
    const edges={submit:['author','draft','review'],approve:['editor','review','approved'],
      reject:['editor','review','draft'],publish:['publisher','approved','published']};
    const [required,from,to]=edges[e.action];
    if(!role(required))return no('denied');
    if(s.state!==from)return no('conflict');n.state=to;return ok();
  }
  if(kind==='lms'){
    const required={enroll:'learner',submit:'learner',grade:'instructor',certify:'instructor'}[e.action];
    if(!role(required))return no('denied');
    if(e.action==='enroll'&&s.state==='new'){n.state='enrolled';n.owner=e.actor;return ok();}
    if(e.action==='submit'&&s.state==='enrolled'){
      if(s.owner!==e.actor)return no('denied');n.state='submitted';return ok();
    }
    if(e.action==='grade'&&s.state==='submitted'){
      n.score=e.data.score;n.state=n.score>=70?'passed':'failed';return ok();
    }
    if(e.action==='certify'&&s.state==='passed'){n.state='certified';return ok();}
    return no('conflict');
  }
  if(kind==='subscription'){
    const required={tick:['system'],upgrade:['owner'],invite:['owner','admin'],cancel:['owner']}[e.action];
    if(!role(...required))return no('denied');
    if(e.action==='tick')return ok();
    if(s.state==='expired')return no('expired');
    if(e.action==='upgrade'&&s.state==='trial'){n.state='active';n.expiresAt=null;return ok();}
    if(e.action==='invite'&&['trial','active'].includes(s.state)){n.members++;return ok();}
    if(e.action==='cancel'&&['trial','active'].includes(s.state)){n.state='cancelled';n.expiresAt=null;return ok();}
    return no('conflict');
  }
  throw Error('UQA_WORKFLOW_KIND');
}

// Each event is committed atomically in a disposable database. Duplicate
// operation IDs replay the original response only for an identical request.
function replay(scenario,checkStop){
  const {kind,events}=scenario,spec=workflowSpecs[kind],db=new DatabaseSync(':memory:');
  db.exec('CREATE TABLE state(id INTEGER PRIMARY KEY,payload TEXT NOT NULL); CREATE TABLE operations(id TEXT PRIMARY KEY,hash TEXT NOT NULL,result TEXT NOT NULL)');
  const initial={state:spec.initial,owner:null,members:kind==='subscription'?1:0,score:null,
    expiresAt:kind==='subscription'?7*day:null};
  db.prepare('INSERT INTO state VALUES(1,?)').run(JSON.stringify(initial));
  const read=db.prepare('SELECT payload FROM state WHERE id=1'),write=db.prepare('UPDATE state SET payload=? WHERE id=1');
  const get=db.prepare('SELECT hash,result FROM operations WHERE id=?'),
    put=db.prepare('INSERT INTO operations VALUES(?,?,?)');
  const trace=[];
  try{
    for(const e of events){
      if(checkStop())throw Error('UQA_STOPPED');
      db.exec('BEGIN IMMEDIATE');
      try{
        let s=JSON.parse(read.get().payload);
        if(s.expiresAt!==null&&e.atMs>=s.expiresAt){
          if(kind==='booking'&&s.state==='reserved')s={...s,state:'available',owner:null,expiresAt:null};
          if(kind==='subscription'&&s.state==='trial')s={...s,state:'expired'};
        }
        const hash=digest({actor:e.actor,role:e.role,action:e.action,data:e.data});
        const prior=get.get(e.id);let result;
        if(prior){
          result=prior.hash===hash?{...JSON.parse(prior.result),replayed:true,currentState:s.state}:
            {...s,status:'conflict',replayed:false,currentState:s.state};
        }else{
          const {status,next}=transition(kind,s,e);s=next;
          result={...s,status,replayed:false,currentState:s.state};
          put.run(e.id,hash,JSON.stringify(result));
        }
        write.run(JSON.stringify(s));db.exec('COMMIT');
        const matched=Object.entries(e.expected).every(([k,v])=>Object.is(result[k],v));
        trace.push({id:e.id,actor:e.actor,role:e.role,action:e.action,atMs:e.atMs,observed:result,matched});
      }catch(error){db.exec('ROLLBACK');throw error;}
    }
    const count=db.prepare('SELECT count(*) AS n FROM operations').get().n;
    db.exec('DELETE FROM operations; DELETE FROM state');
    const remaining=db.prepare('SELECT count(*) AS n FROM operations').get().n+
      db.prepare('SELECT count(*) AS n FROM state').get().n;
    return {trace,cleanup:{removed:count,remaining,state:remaining===0?'clean':'quarantined'}};
  }finally{db.close();}
}

export function executeLocalWorkflow({plan,grant,run,isStopped=()=>false}){
  identifier(run);
  if(grant.environment!=='fixture')throw Error('UQA_FIXTURE_REQUIRED');
  assertFixtureTarget(grant.origin);
  if(plan.cases.some(c=>c.executable&&c.capability!=='workflow'))throw Error('UQA_WORKFLOW_DRIVER_MISMATCH');
  if(plan.cases.reduce((n,c)=>n+(c.scenario?.events.length||0),0)>500)throw Error('UQA_WORKFLOW_LIMIT');
  const results=[],evidence=[];let clean=true;
  for(const c of plan.cases){
    for(const [step,s] of c.steps.entries()){
      const base={tenant:grant.tenant,project:grant.project,run,caseId:c.id,step,expected:s.expected,comparator:s.compare};
      if(!c.executable){results.push(observation({...base,state:'blocked',reason:c.blockedReason}));continue;}
      const admit=()=>{if(isStopped())throw Error('UQA_STOPPED');
        assertAdmission(plan,grant,{url:grant.origin+c.path,action:s.action});return false;};
      admit();
      const {trace,cleanup}=replay(c.scenario,admit);
      clean&&=cleanup.state==='clean';
      const receipt={planDigest:plan.digest,run,caseId:c.id,kind:c.scenario.kind,trace,cleanup};
      const id='ev-'+digest(receipt);evidence.push({...receipt,id});
      results.push(observation({...base,actual:trace.filter(e=>!e.matched).length,evidence:[id]}));
    }
  }
  return freeze({results,evidence,summary:summarize(results),cleanup:{state:clean?'clean':'quarantined',remaining:clean?0:1},
    limitations:['synthetic workflow rules only','no external application or billing actions']});
}
