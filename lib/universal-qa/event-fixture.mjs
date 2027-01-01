import { DatabaseSync } from 'node:sqlite';
import { createHmac,randomBytes,timingSafeEqual } from 'node:crypto';
import { assertFixtureTarget } from '../qbe-execution-gateway.mjs';
import { assertAdmission,digest,freeze,identifier } from './contracts.mjs';
import { observation,summarize } from './results.mjs';

// A local webhook sink with a virtual retry schedule and durable-in-run deduplication.
function replay(events,checkStop){
  const key=randomBytes(32),sign=payload=>createHmac('sha256',key).update(JSON.stringify(payload)).digest();
  const db=new DatabaseSync(':memory:');
  db.exec('CREATE TABLE state(total INTEGER NOT NULL); INSERT INTO state VALUES(0);'+
    'CREATE TABLE received(id TEXT PRIMARY KEY,hash TEXT NOT NULL)');
  const total=db.prepare('SELECT total FROM state'),seen=db.prepare('SELECT hash FROM received WHERE id=?'),
    add=db.prepare('INSERT INTO received VALUES(?,?)'),update=db.prepare('UPDATE state SET total=total+?');
  const trace=[];
  try{
    for(const e of events){
      if(checkStop())throw Error('UQA_STOPPED');
      const payload={id:e.id,version:e.version,delta:e.delta},signature=sign(payload);
      if(e.signature==='invalid')signature[0]^=255;
      const expected=sign(payload),auth=timingSafeEqual(signature,expected);
      db.exec('BEGIN IMMEDIATE');
      try{
        let status,applied=false;
        const prior=seen.get(e.id),hash=digest(payload);
        if(!auth)status='unauthorized';
        else if(e.version!==1)status='unsupported';
        else if(prior)status=prior.hash===hash?'ok':'conflict';
        else if(e.attempt<=e.failUntil)status='retry';
        else{add.run(e.id,hash);update.run(e.delta);status='ok';applied=true;}
        const observed={status,applied,total:total.get().total};
        db.exec('COMMIT');
        const matched=Object.keys(e.expected).every(k=>observed[k]===e.expected[k]);
        trace.push({id:e.id,attempt:e.attempt,atMs:e.atMs,observed,matched});
      }catch(error){db.exec('ROLLBACK');throw error;}
    }
    const removed=db.prepare('SELECT count(*) AS n FROM received').get().n;
    db.exec('DELETE FROM received; DELETE FROM state');
    const remaining=db.prepare('SELECT count(*) AS n FROM received').get().n+
      db.prepare('SELECT count(*) AS n FROM state').get().n;
    return {trace,cleanup:{removed,remaining,state:remaining===0?'clean':'quarantined'}};
  }finally{db.close();key.fill(0);}
}
export function executeLocalEvents({plan,grant,run,isStopped=()=>false}){
  identifier(run);
  if(grant.environment!=='fixture')throw Error('UQA_FIXTURE_REQUIRED');
  assertFixtureTarget(grant.origin);
  if(plan.cases.some(c=>c.executable&&c.capability!=='events'))throw Error('UQA_EVENT_DRIVER_MISMATCH');
  if(plan.cases.reduce((n,c)=>n+(c.scenario?.events.length||0),0)>500)throw Error('UQA_EVENT_LIMIT');
  const results=[],evidence=[];let clean=true;
  for(const c of plan.cases)for(const [step,s] of c.steps.entries()){
    const base={tenant:grant.tenant,project:grant.project,run,caseId:c.id,step,expected:s.expected,comparator:s.compare};
    if(!c.executable){results.push(observation({...base,state:'blocked',reason:c.blockedReason}));continue;}
    const admit=()=>{if(isStopped())throw Error('UQA_STOPPED');
      assertAdmission(plan,grant,{url:grant.origin+c.path,action:s.action});return false;};
    admit();const {trace,cleanup}=replay(c.scenario.events,admit);
    clean&&=cleanup.state==='clean';
    const receipt={planDigest:plan.digest,run,caseId:c.id,trace,cleanup},id='ev-'+digest(receipt);
    evidence.push({...receipt,id});results.push(observation({...base,actual:trace.filter(e=>!e.matched).length,evidence:[id]}));
  }
  return freeze({results,evidence,summary:summarize(results),cleanup:{state:clean?'clean':'quarantined',remaining:clean?0:1},
    limitations:['synthetic signed events and virtual retries only']});
}
