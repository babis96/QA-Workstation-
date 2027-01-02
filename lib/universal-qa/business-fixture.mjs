import { DatabaseSync } from 'node:sqlite';
import { assertFixtureTarget } from '../qbe-execution-gateway.mjs';
import { assertAdmission,digest,freeze,identifier } from './contracts.mjs';
import { validateBusinessScenario } from './business-spec.mjs';
import { observation,summarize } from './results.mjs';

// Each scenario runs in an isolated database. Operation IDs are idempotent and
// revisions prevent lost updates. No external service or real customer is touched.
export function runBusinessScenario(s,isStopped=()=>false){
  validateBusinessScenario(s);
  const db=new DatabaseSync(':memory:');
  db.exec('CREATE TABLE entities(id TEXT PRIMARY KEY,state TEXT NOT NULL,owner TEXT,revision INTEGER NOT NULL);'+
    'CREATE TABLE operations(id TEXT PRIMARY KEY,hash TEXT NOT NULL,response TEXT NOT NULL)');
  const read=db.prepare('SELECT state,owner,revision FROM entities WHERE id=?');
  const save=db.prepare('INSERT INTO entities VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET state=excluded.state,owner=excluded.owner,revision=excluded.revision');
  const prior=db.prepare('SELECT hash,response FROM operations WHERE id=?'),put=db.prepare('INSERT INTO operations VALUES(?,?,?)');
  const trace=[],d=s.definition;
  try{
    for(const [index,e] of s.events.entries()){
      if(isStopped())throw Error('UQA_STOPPED');
      db.exec('BEGIN IMMEDIATE');
      try{
        const row=read.get(e.entity);
        const current=row?{...row}:{state:d.initial,owner:null,revision:0};
        const hash=digest({entity:e.entity,actor:e.actor,role:e.role,action:e.action,data:e.data,revision:e.revision});
        const previous=prior.get(e.operation);
        let result;
        if(previous){
          result=previous.hash===hash?{...JSON.parse(previous.response),replayed:true}:
            {...current,status:'conflict',replayed:false};
        }else{
          const edge=d.transitions.find(t=>t.from===current.state&&t.action===e.action&&t.role===e.role);
          let status=!edge?'denied':edge.ownerOnly&&current.owner!==e.actor?'denied':
            e.revision!==current.revision?'conflict':
            edge.guard&&(!Object.hasOwn(e.data,edge.guard.field)||e.data[edge.guard.field]!==edge.guard.equals)?'invalid':'ok';
          const next=status==='ok'?{state:edge.to,owner:edge.bindOwner?e.actor:current.owner,
            revision:current.revision+1}:current;
          if(status==='ok')save.run(e.entity,next.state,next.owner,next.revision);
          result={...next,status,replayed:false};put.run(e.operation,hash,JSON.stringify(result));
        }
        db.exec('COMMIT');
        const matched=digest(result)===digest(e.expected);
        trace.push({index,observed:result,matched});
      }catch(error){db.exec('ROLLBACK');throw error;}
    }
    const removed=Number(db.prepare('SELECT count(*) n FROM entities').get().n);
    db.exec('DELETE FROM entities; DELETE FROM operations');
    const remaining=Number(db.prepare('SELECT (SELECT count(*) FROM entities)+(SELECT count(*) FROM operations) n').get().n);
    return freeze({trace,cleanup:{removed,remaining,state:remaining?'quarantined':'clean'}});
  }finally{db.close();}
}

export function executeLocalBusiness({plan,grant,run,isStopped=()=>false}){
  identifier(run);
  if(grant.environment!=='fixture')throw Error('UQA_FIXTURE_REQUIRED');
  assertFixtureTarget(grant.origin);
  if(plan.cases.some(c=>c.executable&&c.capability!=='business-rules'))throw Error('UQA_BUSINESS_DRIVER');
  if(plan.cases.reduce((n,c)=>n+(c.scenario?.events.length||0),0)>500)throw Error('UQA_BUSINESS_LIMIT');
  const results=[],evidence=[];let clean=true;
  for(const c of plan.cases){
    const base={tenant:grant.tenant,project:grant.project,run,caseId:c.id,step:0,expected:0,comparator:'equals'};
    if(!c.executable){results.push(observation({...base,state:'blocked',reason:c.blockedReason}));continue;}
    const admit=()=>{if(isStopped())throw Error('UQA_STOPPED');
      assertAdmission(plan,grant,{url:grant.origin+c.path,action:'validate'});return false;};
    admit();const {trace,cleanup}=runBusinessScenario(c.scenario,admit);
    clean&&=cleanup.state==='clean';
    const receipt={planDigest:plan.digest,caseId:c.id,trace,cleanup};
    const id='ev-'+digest(receipt);evidence.push({...receipt,id});
    results.push(observation({...base,actual:trace.filter(x=>!x.matched).length,evidence:[id]}));
  }
  return freeze({results,evidence,summary:summarize(results),cleanup:{state:clean?'clean':'quarantined',remaining:clean?0:1},
    limitations:['Synthetic rules and data only; no external application is exercised.']});
}
