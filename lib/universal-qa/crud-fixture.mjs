import { DatabaseSync } from 'node:sqlite';
import { assertFixtureTarget } from '../qbe-execution-gateway.mjs';
import { assertAdmission, digest, exactPath, freeze, identifier } from './contracts.mjs';
import { observation, summarize } from './results.mjs';

const permissions={owner:['read','submit','update','delete'],admin:['read','submit','update','delete'],
  editor:['read','submit','update'],viewer:['read']};

// Disposable application fixture. Every query is scoped to the synthetic run.
export function openCrudFixture() {
  const db=new DatabaseSync(':memory:');
  db.exec(`CREATE TABLE records(tenant TEXT NOT NULL,project TEXT NOT NULL,run TEXT NOT NULL,
    path TEXT NOT NULL,key TEXT NOT NULL,title TEXT NOT NULL,status TEXT NOT NULL,revision INTEGER NOT NULL,
    PRIMARY KEY(tenant,project,run,path,key))`);
  const where='tenant=? AND project=? AND run=? AND path=? AND key=?';
  const read=db.prepare('SELECT key,title,status,revision FROM records WHERE '+where);
  const insert=db.prepare('INSERT OR IGNORE INTO records VALUES(?,?,?,?,?,?,?,1)');
  const update=db.prepare('UPDATE records SET title=?,status=?,revision=revision+1 WHERE '+where+' AND revision=?');
  const remove=db.prepare('DELETE FROM records WHERE '+where+' AND revision=?');
  const count=db.prepare('SELECT count(*) AS n FROM records WHERE tenant=? AND project=? AND run=?');
  const clear=db.prepare('DELETE FROM records WHERE tenant=? AND project=? AND run=?');
  const scope=s=>[s.tenant,s.project,s.run].map(identifier);
  const record=key=>{const row=read.get(...key);return row?{...row}:null;};
  return Object.freeze({
    apply(s,path,action,input){
      const key=[...scope(s),exactPath(path),identifier(input.key)];
      if(!permissions[input.role]?.includes(action))return {status:403,record:null};
      const before=record(key);
      if(action==='read')return {status:before?200:404,record:before};
      if(action==='submit'){
        const changed=insert.run(...key,input.data.title,input.data.status).changes;
        return {status:changed?201:409,record:record(key)};
      }
      if(!before)return {status:404,record:null};
      if(before.revision!==input.revision)return {status:409,record:before};
      if(action==='update'){
        const changed=update.run(input.data.title,input.data.status,...key,input.revision).changes;
        return {status:changed?200:409,record:record(key)};
      }
      if(action==='delete'){
        const changed=remove.run(...key,input.revision).changes;
        return {status:changed?200:409,record:changed?before:record(key)};
      }
      throw Error('UQA_CRUD_ACTION');
    },
    cleanup(s){const key=scope(s),removed=Number(clear.run(...key).changes),remaining=count.get(...key).n;
      return {removed,remaining,state:remaining===0?'clean':'quarantined'};},
    close(){db.close();}
  });
}

// Exercises a synthetic CRUD application. No network or external writes occur.
export function executeLocalCrud({plan,grant,run,isStopped=()=>false}) {
  identifier(run);
  if(grant.environment!=='fixture')throw Error('UQA_FIXTURE_REQUIRED');
  assertFixtureTarget(grant.origin);
  if(plan.cases.some(c=>c.executable&&c.capability!=='crud'))throw Error('UQA_CRUD_DRIVER_MISMATCH');
  if(plan.cases.reduce((n,c)=>n+c.steps.length,0)>500)throw Error('UQA_CRUD_LIMIT');
  const scope={tenant:grant.tenant,project:grant.project,run},results=[],evidence=[];
  const fixture=openCrudFixture();
  try{
    for(const c of plan.cases)for(const [step,s] of c.steps.entries()){
      const base={...scope,caseId:c.id,step,expected:s.expected,comparator:s.compare};
      if(!c.executable){results.push(observation({...base,state:'blocked',reason:c.blockedReason}));continue;}
      if(isStopped())throw Error('UQA_STOPPED');
      assertAdmission(plan,grant,{url:grant.origin+c.path,action:s.action});
      const response=fixture.apply(scope,c.path,s.action,s.input);
      const receipt={...scope,planDigest:plan.digest,caseId:c.id,step,action:s.action,response};
      const id='ev-'+digest(receipt);evidence.push({...receipt,id});
      results.push(observation({...base,actual:response[s.target],evidence:[id]}));
    }
    const cleanup=fixture.cleanup(scope);
    return freeze({results,evidence,cleanup,summary:summarize(results),limitations:['synthetic in-memory application only']});
  }finally{fixture.close();}
}
