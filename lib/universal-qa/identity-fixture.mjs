import { DatabaseSync } from 'node:sqlite';
import { assertFixtureTarget } from '../qbe-execution-gateway.mjs';
import { assertAdmission,digest,freeze,identifier } from './contracts.mjs';
import { validateIdentityScenario } from './identity-spec.mjs';
import { observation,summarize } from './results.mjs';

// Symbolic credentials and tokens exist only in the disposable fixture.
export function runIdentityScenario(s,isStopped=()=>false){
  validateIdentityScenario(s);const trace=[];
  const stop=()=>{if(isStopped())throw Error('UQA_STOPPED');};
  if(s.mode==='roles'){
    const policy=new Map(s.policy.map(p=>[p.role,new Set(p.actions)]));
    for(const c of s.checks){stop();const allowed=policy.get(c.role).has(c.action);
      trace.push({role:c.role,action:c.action,allowed,matched:allowed===c.allowed});}
    return freeze({trace,cleanup:{state:'clean',remaining:0}});
  }
  const db=new DatabaseSync(':memory:');
  db.exec('CREATE TABLE accounts(id TEXT PRIMARY KEY,credential TEXT NOT NULL,verified INTEGER NOT NULL,name TEXT,revision INTEGER NOT NULL);'+
    'CREATE TABLE tokens(id TEXT PRIMARY KEY,user TEXT NOT NULL,kind TEXT NOT NULL,expires INTEGER NOT NULL);'+
    'CREATE TABLE sessions(id TEXT PRIMARY KEY,user TEXT NOT NULL,expires INTEGER NOT NULL);'+
    'CREATE TABLE issued(id TEXT PRIMARY KEY);');
  const one=(sql,...args)=>db.prepare(sql).get(...args);
  const change=(sql,...args)=>db.prepare(sql).run(...args);
  const account=user=>one('SELECT * FROM accounts WHERE id=?',user);
  const used=t=>!!one('SELECT id FROM issued WHERE id=?',t);
  const issue=t=>change('INSERT INTO issued VALUES(?)',t);
  let now=0;
  function session(user,t){return !!one('SELECT id FROM sessions WHERE id=? AND user=? AND expires>?',t,user,now);}
  function consume(user,t,kind){
    const row=one('SELECT * FROM tokens WHERE id=? AND user=? AND kind=?',t,user,kind);
    if(!row)return 'denied';
    if(row.expires<=now)return 'expired';
    change('DELETE FROM tokens WHERE id=?',t);return null;
  }
  try{
    for(const [index,e] of s.events.entries()){
      stop();const a=account(e.user||'');let status='denied';
      if(e.op==='advance'){now+=e.ms;status='advanced';}
      else if(['sso','mfa'].includes(e.op))status='handoff_required';
      else if(e.op==='register'){
        if(a||used(e.token))status='conflict';
        else{issue(e.token);change('INSERT INTO accounts VALUES(?,?,0,NULL,1)',e.user,e.credential);
          change('INSERT INTO tokens VALUES(?,?,?,?)',e.token,e.user,'verify',now+60000);status='created';}
      }else if(!a)status='denied';
      else if(e.op==='verify'){
        status=consume(e.user,e.token,'verify')||'verified';
        if(status==='verified')change('UPDATE accounts SET verified=1,revision=revision+1 WHERE id=?',e.user);
      }else if(e.op==='login'){
        if(a.verified&&a.credential===e.credential&&!used(e.token)){
          issue(e.token);change('INSERT INTO sessions VALUES(?,?,?)',e.token,e.user,now+(e.remember?300000:60000));status='authenticated';
        }
      }else if(e.op==='profile'){
        if(session(e.user,e.token)){change('UPDATE accounts SET name=?,revision=revision+1 WHERE id=?',e.displayName,e.user);status='updated';}
      }else if(e.op==='logout'){
        if(session(e.user,e.token)){change('DELETE FROM sessions WHERE id=?',e.token);status='logged_out';}
      }else if(e.op==='remove'){
        if(session(e.user,e.token)){
          change('DELETE FROM sessions WHERE user=?',e.user);change('DELETE FROM tokens WHERE user=?',e.user);
          change('DELETE FROM accounts WHERE id=?',e.user);status='removed';
        }
      }else if(e.op==='requestReset'){
        if(a.verified&&!used(e.token)){issue(e.token);change('INSERT INTO tokens VALUES(?,?,?,?)',e.token,e.user,'reset',now+60000);status='reset_requested';}
      }else if(e.op==='reset'){
        status=consume(e.user,e.token,'reset')||'reset';
        if(status==='reset'){
          change('UPDATE accounts SET credential=?,revision=revision+1 WHERE id=?',e.credential,e.user);
          change('DELETE FROM sessions WHERE user=?',e.user);
          change("DELETE FROM tokens WHERE user=? AND kind='reset'",e.user);
        }
      }else if(e.op==='changePassword'){
        if(session(e.user,e.token)&&a.credential===e.previous){
          change('UPDATE accounts SET credential=?,revision=revision+1 WHERE id=?',e.credential,e.user);
          change('DELETE FROM sessions WHERE user=?',e.user);
          change("DELETE FROM tokens WHERE user=? AND kind='reset'",e.user);status='updated';
        }
      }
      const current=account(e.user||'');
      const observed={status,verified:!!current?.verified,sessionActive:e.token?session(e.user,e.token):false,
        revision:current?.revision||0};
      const matched=Object.entries(e.expect).every(([k,v])=>observed[k]===v);
      trace.push({index,op:e.op,atMs:now,observed,matched});
    }
    change('DELETE FROM sessions');change('DELETE FROM tokens');change('DELETE FROM accounts');change('DELETE FROM issued');
    const remaining=one('SELECT (SELECT count(*) FROM accounts)+(SELECT count(*) FROM tokens)+(SELECT count(*) FROM sessions)+(SELECT count(*) FROM issued) n').n;
    return freeze({trace,cleanup:{state:remaining?'quarantined':'clean',remaining}});
  }finally{db.close();}
}
export function executeLocalIdentity({plan,grant,run,isStopped=()=>false}){
  identifier(run);if(grant.environment!=='fixture')throw Error('UQA_FIXTURE_REQUIRED');
  assertFixtureTarget(grant.origin);
  if(plan.cases.some(c=>c.executable&&!['account','roles'].includes(c.capability)))throw Error('UQA_IDENTITY_DRIVER');
  if(plan.cases.reduce((n,c)=>n+(c.scenario?.events?.length||c.scenario?.checks?.length||0),0)>500)
    throw Error('UQA_IDENTITY_LIMIT');
  const results=[],evidence=[];
  for(const c of plan.cases){
    const base={tenant:grant.tenant,project:grant.project,run,caseId:c.id,step:0,expected:0,comparator:'equals'};
    if(!c.executable){results.push(observation({...base,state:'blocked',reason:c.blockedReason}));continue;}
    const admit=()=>{if(isStopped())throw Error('UQA_STOPPED');
      assertAdmission(plan,grant,{url:grant.origin+c.path,action:'validate'});return false;};
    admit();const receipt={planDigest:plan.digest,caseId:c.id,...runIdentityScenario(c.scenario,admit)};
    const id='ev-'+digest(receipt);evidence.push({...receipt,id});
    results.push(observation({...base,actual:receipt.trace.filter(t=>!t.matched).length,evidence:[id]}));
  }
  return freeze({results,evidence,summary:summarize(results),cleanup:{state:'clean',remaining:0},
    limitations:['Synthetic accounts and role policies only; external identity providers require a handoff.']});
}
