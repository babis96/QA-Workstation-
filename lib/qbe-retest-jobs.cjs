'use strict';
const {createHash}=require('node:crypto');
const validId=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const validDigest=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const hash=s=>createHash('sha256').update(s).digest('hex');

// The existing delivery claim and the recovery record are committed together.
function createRetestJobs(db,tx,scope){
 function keyFor(c,retestRun,executionDigest){
  const key=scope(c);
  if(!validId(retestRun)||retestRun===key[2]||!validDigest(executionDigest))throw Error('invalid_retest');
  return key;
 }
 function matchingJob(key,retestRun,executionDigest){
  const row=db.prepare('SELECT * FROM fixture_retest_jobs WHERE tenant=? AND ord=? AND original_run=? AND retest_run=? AND execution_digest=?')
   .get(...key,retestRun,executionDigest);
  if(!row)throw Error('RETEST_JOB_MISMATCH');
  return row;
 }
 function result(row){
  if(row.state!=='complete'||!row.result_json||hash(row.execution_digest+'\n'+row.result_json)!==row.result_digest)
   throw Error('RETEST_RESULT_INVALID');
  return JSON.parse(row.result_json);
 }
 return {
  claimFixtureRetest(c,digest,retestRun,scopeDigest,executionDigest,{resume=false}={}){
   const key=keyFor(c,retestRun,executionDigest),[tenant,ord,run]=key;
   if(!validDigest(digest)||!validDigest(scopeDigest)||typeof resume!=='boolean')throw Error('invalid_retest');
   return tx(()=>{
    const receipt=db.prepare('SELECT delivered_at FROM delivery_receipts WHERE tenant=? AND ord=? AND run=? AND digest=? AND scope_digest=?')
     .get(...key,digest,scopeDigest);
    const delivered=Date.parse(receipt?.delivered_at),now=Date.now();
    if(!Number.isFinite(delivered)||now<delivered||now-delivered>30*86400000)throw Error('retest_not_eligible');
    const prior=db.prepare('SELECT * FROM delivery_retests WHERE tenant=? AND ord=?').get(tenant,ord);
    if(prior){
     if(!resume)throw Error('RETEST_ALREADY_USED');
     if(prior.original_run!==run||prior.retest_run!==retestRun||prior.digest!==digest)throw Error('RETEST_JOB_MISMATCH');
     const job=matchingJob(key,retestRun,executionDigest);
     if(job.original_digest!==digest||job.scope_digest!==scopeDigest)throw Error('RETEST_JOB_MISMATCH');
     if(job.state==='running')throw Error('RETEST_EXECUTION_UNCERTAIN');
     return {state:job.state,...(job.state==='complete'?{comparison:result(job)}:{})};
    }
    if(resume)throw Error('RETEST_NOT_CLAIMED');
    const at=new Date(now).toISOString();
    db.prepare('INSERT INTO delivery_retests VALUES(?,?,?,?,?,?)').run(tenant,ord,run,retestRun,digest,at);
    db.prepare("INSERT INTO fixture_retest_jobs(tenant,ord,original_run,retest_run,original_digest,scope_digest,execution_digest,state,updated_at) VALUES(?,?,?,?,?,?,?,'claimed',?)")
     .run(...key,retestRun,digest,scopeDigest,executionDigest,at);
    return {state:'claimed'};
   });
  },
  startFixtureRetest(c,retestRun,executionDigest,owner){
   const key=keyFor(c,retestRun,executionDigest);
   if(!validId(owner))throw Error('invalid_retest_owner');
   return tx(()=>{
    const job=matchingJob(key,retestRun,executionDigest);
    if(job.state!=='claimed')throw Error('RETEST_EXECUTION_UNCERTAIN');
    const changed=db.prepare("UPDATE fixture_retest_jobs SET state='running',owner=?,updated_at=? WHERE tenant=? AND ord=? AND original_run=? AND retest_run=? AND execution_digest=? AND state='claimed'")
     .run(owner,new Date().toISOString(),key[0],key[1],key[2],retestRun,executionDigest).changes;
    if(changed!==1)throw Error('RETEST_EXECUTION_UNCERTAIN');
   });
  },
  completeFixtureRetest(c,retestRun,executionDigest,owner,comparison){
   const key=keyFor(c,retestRun,executionDigest);
   if(!validId(owner)||!Array.isArray(comparison)||!comparison.length||comparison.length>30000||
    comparison.some(r=>!r||!['resolved','open','new','unchanged','unverified'].includes(r.status)))throw Error('invalid_retest_result');
   const json=JSON.stringify(comparison);
   if(Buffer.byteLength(json)>4194304)throw Error('RETEST_RESULT_TOO_LARGE');
   return tx(()=>{
    const job=matchingJob(key,retestRun,executionDigest);
    if(job.state!=='running'||job.owner!==owner)throw Error('RETEST_OWNER_MISMATCH');
    const changed=db.prepare("UPDATE fixture_retest_jobs SET state='complete',result_json=?,result_digest=?,updated_at=? WHERE tenant=? AND ord=? AND original_run=? AND retest_run=? AND execution_digest=? AND state='running' AND owner=?")
     .run(json,hash(executionDigest+'\n'+json),new Date().toISOString(),key[0],key[1],key[2],retestRun,executionDigest,owner).changes;
    if(changed!==1)throw Error('RETEST_OWNER_MISMATCH');
   });
  }
 };
}
module.exports={createRetestJobs};
