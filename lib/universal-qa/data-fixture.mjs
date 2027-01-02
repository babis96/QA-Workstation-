import { DatabaseSync } from 'node:sqlite';
import { assertFixtureTarget } from '../qbe-execution-gateway.mjs';
import { assertAdmission,digest,freeze,identifier } from './contracts.mjs';
import { validateDataScenario } from './data-scenario.mjs';
import { reconcileSnapshots,checkReferences } from './sqlite-projection.mjs';
import { observation,summarize } from './results.mjs';

const fields=['id','owner','amountCents','status'];
const columns='id,owner,amountCents,status';
const insert=(db,table,r)=>db.prepare('INSERT INTO '+table+' ('+columns+') VALUES(?,?,?,?)')
  .run(...fields.map(k=>r[k]));
const rows=(db,table)=>db.prepare('SELECT '+columns+' FROM '+table+' ORDER BY rowid').all().map(r=>({...r}));
function integrity(records,owners){
  const issues=[],seen=new Set();
  for(const [index,r] of records.entries()){
    if(r.id===null)issues.push({kind:'missing_key',index});
    else if(seen.has(r.id))issues.push({kind:'duplicate_key',index});
    else seen.add(r.id);
    if(r.amountCents===null||r.amountCents<0)issues.push({kind:'invalid_amount',index});
    if(!['draft','active','archived'].includes(r.status))issues.push({kind:'invalid_status',index});
  }
  const refs=checkReferences(records,owners.map(id=>({id})),{foreignKey:'owner',targetKey:'id'});
  for(const index of refs.missing)issues.push({kind:'missing_reference',index});
  return issues;
}
// No SQL, file paths or external connections are accepted from the scenario.
export function runDataScenario(s,isStopped=()=>false){
  validateDataScenario(s);
  const db=new DatabaseSync(':memory:');
  const stop=()=>{if(isStopped())throw Error('UQA_STOPPED');};
  const schema=table=>db.exec('CREATE TABLE '+table+' (id TEXT,owner TEXT,amountCents INTEGER,status TEXT)');
  try{
    schema('baseline');
    for(const r of s.seed){stop();insert(db,'baseline',r);}
    const before=rows(db,'baseline');let after=before,rolledBack=false;
    if(s.mode==='migration'){
      db.exec('BEGIN IMMEDIATE');
      try{
        schema('migrated');db.exec('INSERT INTO migrated SELECT * FROM baseline');
        apply('migrated');
        if(s.simulateRollback){db.exec('ROLLBACK');rolledBack=true;}
        else{db.exec('COMMIT');after=rows(db,'migrated');}
      }catch(e){try{db.exec('ROLLBACK');}catch{}throw e;}
      if(rolledBack)after=rows(db,'baseline');
    }else if(s.mode==='integrity'){
      schema('working');db.exec('INSERT INTO working SELECT * FROM baseline');apply('working');after=rows(db,'working');
    }
    function apply(table){
      for(const c of s.changes){
        stop();
        if(c.op==='insert'){insert(db,table,c.row);continue;}
        const n=db.prepare('SELECT count(*) n FROM '+table+' WHERE id=?').get(c.id).n;
        if(n!==1)throw Error('UQA_DATA_CHANGE_TARGET');
        if(c.op==='delete')db.prepare('DELETE FROM '+table+' WHERE id=?').run(c.id);
        else{
          const column={owner:'owner',amountCents:'amountCents',status:'status'}[c.field];
          db.prepare('UPDATE '+table+' SET '+column+'=? WHERE id=?').run(c.value,c.id);
        }
      }
    }
    stop();
    const issues=integrity(after,s.owners);
    function compare(a,b,layer){
      for(const issue of reconcileSnapshots(a,b,{key:['id'],fields:fields.slice(1)}).issues)
        issues.push({layer,...issue});
    }
    if(s.mode==='migration')compare(before,after,rolledBack?'rollback':'migration');
    if(s.mode==='layers'){compare(after,s.api,'api');compare(s.api,s.ui,'ui');}
    return freeze({mode:s.mode,beforeDigest:digest(before),afterDigest:digest(after),
      beforeCount:before.length,afterCount:after.length,rolledBack,issues,
      cleanup:{state:'clean',remaining:0}});
  }finally{db.close();}
}
export function executeLocalData({plan,grant,run,isStopped=()=>false}){
  identifier(run);
  if(grant.environment!=='fixture')throw Error('UQA_FIXTURE_REQUIRED');
  assertFixtureTarget(grant.origin);
  if(plan.cases.some(c=>c.executable&&c.capability!=='data-integrity'))throw Error('UQA_DATA_DRIVER');
  if(plan.cases.reduce((n,c)=>n+(c.scenario?.seed.length||0)+(c.scenario?.changes.length||0),0)>2000)
    throw Error('UQA_DATA_LIMIT');
  const results=[],evidence=[];
  for(const c of plan.cases){
    const base={tenant:grant.tenant,project:grant.project,run,caseId:c.id,step:0,expected:0,comparator:'equals'};
    if(!c.executable){results.push(observation({...base,state:'blocked',reason:c.blockedReason}));continue;}
    const admit=()=>{if(isStopped())throw Error('UQA_STOPPED');
      assertAdmission(plan,grant,{url:grant.origin+c.path,action:'validate'});return false;};
    admit();const receipt={planDigest:plan.digest,caseId:c.id,...runDataScenario(c.scenario,admit)};
    const id='ev-'+digest(receipt);evidence.push({...receipt,id});
    results.push(observation({...base,actual:receipt.issues.length,evidence:[id]}));
  }
  return freeze({results,evidence,summary:summarize(results),cleanup:{state:'clean',remaining:0},
    limitations:['Disposable SQLite and supplied synthetic layer snapshots only; no live database or UI was queried.']});
}
