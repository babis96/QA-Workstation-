'use strict';
const {DatabaseSync}=require('node:sqlite');
const SCHEMA_VERSION=31;
const {mkdirSync,statSync,chmodSync}=require('node:fs');
const {dirname}=require('node:path');
const {assertPrivatePath}=require('./qbe-private-path.cjs');
const storePaths=new WeakMap();
function assertStorePath(store,file){
 const expected=assertPrivatePath(file);
 if(!store||storePaths.get(store)!==expected)throw Error('QBE_STORE_PATH_MISMATCH');
 return true;
}
const id=x=>typeof x==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(x);
const count=x=>Number.isSafeInteger(x)&&x>=0;
function openStore(file){
 const path=assertPrivatePath(file); mkdirSync(dirname(path),{recursive:true,mode:0o700});
 const db=new DatabaseSync(path); if(process.platform!=='win32') chmodSync(path,0o600);
 db.exec('PRAGMA busy_timeout=5000; PRAGMA foreign_keys=ON;');
 function tx(fn){db.exec('BEGIN IMMEDIATE');try{const r=fn();db.exec('COMMIT');return r}catch(e){db.exec('ROLLBACK');throw e}}
 try{tx(()=>{const v=db.prepare('PRAGMA user_version').get().user_version;if(v>SCHEMA_VERSION)throw Error('unsupported_schema');if(v===0)db.exec(`CREATE TABLE records(tenant TEXT NOT NULL, ord TEXT NOT NULL, run TEXT NOT NULL, payload TEXT NOT NULL, PRIMARY KEY(tenant,ord,run)); CREATE TABLE reservations(tenant TEXT NOT NULL, token TEXT NOT NULL, requests INTEGER NOT NULL CHECK(requests>=0), bytes INTEGER NOT NULL CHECK(bytes>=0), active INTEGER NOT NULL CHECK(active IN(0,1)), PRIMARY KEY(tenant,token)); PRAGMA user_version=1;`);if(v<2)db.exec(`ALTER TABLE reservations ADD COLUMN ord TEXT; ALTER TABLE reservations ADD COLUMN run TEXT; PRAGMA user_version=2;`);if(v<3)db.exec(`CREATE TABLE reservation_reconciliation(tenant TEXT NOT NULL, token TEXT NOT NULL, actor TEXT NOT NULL, reason TEXT NOT NULL, recorded_at TEXT NOT NULL, PRIMARY KEY(tenant,token)); PRAGMA user_version=3;`);if(v<4)db.exec(`CREATE TABLE archive_observations(domain TEXT NOT NULL, index_id TEXT NOT NULL, snapshot TEXT NOT NULL, digest TEXT NOT NULL, source_url TEXT NOT NULL, PRIMARY KEY(domain,index_id,snapshot,digest)); PRAGMA user_version=4;`);if(v<5)db.exec(`CREATE TABLE source_observations(domain TEXT NOT NULL, source TEXT NOT NULL, snapshot TEXT NOT NULL, PRIMARY KEY(domain,source,snapshot)); PRAGMA user_version=5;`);if(v<6)db.exec(`CREATE TABLE fixture_evidence(tenant TEXT NOT NULL, ord TEXT NOT NULL, run TEXT NOT NULL, evidence_id TEXT NOT NULL, expires_at TEXT NOT NULL, payload TEXT NOT NULL, PRIMARY KEY(tenant,ord,run,evidence_id)); PRAGMA user_version=6;`);if(v<7)db.exec(`CREATE TABLE consent_events(tenant TEXT NOT NULL, subject TEXT NOT NULL, event_id TEXT NOT NULL, action TEXT NOT NULL CHECK(action IN ('grant','withdraw')), recorded_at TEXT NOT NULL, PRIMARY KEY(tenant,event_id)); CREATE TABLE suppression(tenant TEXT NOT NULL, subject TEXT NOT NULL, PRIMARY KEY(tenant,subject)); PRAGMA user_version=7;`);if(v<8)db.exec(`CREATE TABLE leads(tenant TEXT NOT NULL, lead_id TEXT NOT NULL, state TEXT NOT NULL, PRIMARY KEY(tenant,lead_id)); PRAGMA user_version=8;`);if(v<9)db.exec(`CREATE TABLE offer_drafts(tenant TEXT NOT NULL, ord TEXT NOT NULL, run TEXT NOT NULL, request_id TEXT NOT NULL, payload TEXT NOT NULL, PRIMARY KEY(tenant,ord,run,request_id)); PRAGMA user_version=9;`);if(v<10)db.exec(`CREATE TABLE fixture_orders(tenant TEXT NOT NULL, ord TEXT NOT NULL, state TEXT NOT NULL, PRIMARY KEY(tenant,ord)); CREATE TABLE fixture_payment_events(tenant TEXT NOT NULL,event_id TEXT NOT NULL,ord TEXT NOT NULL,PRIMARY KEY(tenant,event_id)); PRAGMA user_version=10;`);if(v<11)db.exec(`CREATE TABLE onboarding_results(tenant TEXT NOT NULL, ord TEXT NOT NULL, run TEXT NOT NULL, payload TEXT NOT NULL, PRIMARY KEY(tenant,ord,run)); PRAGMA user_version=11;`);if(v<12)db.exec(`CREATE TABLE onboarding_resolutions(tenant TEXT NOT NULL, ord TEXT NOT NULL, run TEXT NOT NULL, exception_index INTEGER NOT NULL, actor TEXT NOT NULL, recorded_at TEXT NOT NULL, PRIMARY KEY(tenant,ord,run,exception_index)); PRAGMA user_version=12;`);if(v<13)db.exec(`CREATE TABLE execution_stop(id INTEGER PRIMARY KEY CHECK(id=1), stopped INTEGER NOT NULL CHECK(stopped IN(0,1))); INSERT INTO execution_stop VALUES(1,0); PRAGMA user_version=13;`);if(v<14)db.exec(`CREATE TABLE delivery_approvals(tenant TEXT NOT NULL, ord TEXT NOT NULL, run TEXT NOT NULL, digest TEXT NOT NULL, actor TEXT NOT NULL, approved_at TEXT NOT NULL, PRIMARY KEY(tenant,ord,run,digest)); PRAGMA user_version=14;`);if(v<15)db.exec(`CREATE TABLE delivery_retests(tenant TEXT NOT NULL, ord TEXT NOT NULL, original_run TEXT NOT NULL, retest_run TEXT NOT NULL, digest TEXT NOT NULL, requested_at TEXT NOT NULL, PRIMARY KEY(tenant,ord)); PRAGMA user_version=15;`);if(v<16)db.exec(`CREATE TABLE delivery_receipts(tenant TEXT NOT NULL, ord TEXT NOT NULL, run TEXT NOT NULL, digest TEXT NOT NULL, scope_digest TEXT NOT NULL, delivered_at TEXT NOT NULL, PRIMARY KEY(tenant,ord,run)); PRAGMA user_version=16;`);if(v<17)db.exec(`CREATE TABLE recurring_jobs(tenant TEXT NOT NULL, ord TEXT NOT NULL, scope_digest TEXT NOT NULL, state TEXT NOT NULL, due INTEGER NOT NULL, PRIMARY KEY(tenant,ord)); CREATE TABLE recurring_claims(tenant TEXT NOT NULL, ord TEXT NOT NULL, due INTEGER NOT NULL, run TEXT NOT NULL, PRIMARY KEY(tenant,ord,due), UNIQUE(tenant,ord,run)); PRAGMA user_version=17;`);if(v<18)db.exec(`CREATE TABLE recurring_completions(tenant TEXT NOT NULL, ord TEXT NOT NULL, run TEXT NOT NULL, status TEXT NOT NULL, completed_at INTEGER NOT NULL, PRIMARY KEY(tenant,ord,run)); CREATE TABLE recurring_alerts(tenant TEXT NOT NULL, ord TEXT NOT NULL, run TEXT NOT NULL, kind TEXT NOT NULL, PRIMARY KEY(tenant,ord,run,kind)); PRAGMA user_version=18;`);if(v<19)db.exec(`CREATE TABLE economics_events(tenant TEXT NOT NULL, ord TEXT NOT NULL, run TEXT NOT NULL, event_id TEXT NOT NULL, labor_seconds INTEGER NOT NULL, cost_cents INTEGER NOT NULL CHECK(cost_cents=0), PRIMARY KEY(tenant,ord,run,event_id)); PRAGMA user_version=19;`);if(v<20)db.exec(`CREATE TABLE publication_intents(tenant TEXT NOT NULL, ord TEXT NOT NULL, run TEXT NOT NULL, digest TEXT NOT NULL, scope_digest TEXT NOT NULL, started_at TEXT NOT NULL, PRIMARY KEY(tenant,ord,run)); PRAGMA user_version=20;`);if(v<21)db.exec(`CREATE TABLE fixture_execution_grants(tenant TEXT NOT NULL, ord TEXT NOT NULL, run TEXT NOT NULL, digest TEXT NOT NULL, actor TEXT NOT NULL, revoked INTEGER NOT NULL DEFAULT 0 CHECK(revoked IN(0,1)), PRIMARY KEY(tenant,ord,run)); PRAGMA user_version=21;`);if(v<22)db.exec(`CREATE TABLE fixture_resource_usage(tenant TEXT NOT NULL, ord TEXT NOT NULL, run TEXT NOT NULL, grant_id TEXT NOT NULL, digest TEXT NOT NULL, max_uses INTEGER NOT NULL CHECK(max_uses>0), uses INTEGER NOT NULL CHECK(uses>=0), PRIMARY KEY(tenant,ord,run,grant_id)); PRAGMA user_version=22;`);if(v<23)db.exec(`CREATE TABLE fixture_retest_jobs(
  tenant TEXT NOT NULL,ord TEXT NOT NULL,original_run TEXT NOT NULL,retest_run TEXT NOT NULL,
  original_digest TEXT NOT NULL,scope_digest TEXT NOT NULL,execution_digest TEXT NOT NULL,
  state TEXT NOT NULL CHECK(state IN ('claimed','running','complete')),owner TEXT,result_json TEXT,result_digest TEXT,
  updated_at TEXT NOT NULL,PRIMARY KEY(tenant,ord),
  FOREIGN KEY(tenant,ord) REFERENCES delivery_retests(tenant,ord)
 ); PRAGMA user_version=23;`);if(v<24)db.exec(`CREATE TABLE fixture_live_progress(
  tenant TEXT NOT NULL,ord TEXT NOT NULL,run TEXT NOT NULL,owner TEXT NOT NULL,grant_digest TEXT NOT NULL,
  state TEXT NOT NULL CHECK(state IN ('running','completed','completed_with_gaps','failed','stopped')),
  total INTEGER NOT NULL CHECK(total>0),events_json TEXT NOT NULL,reason TEXT,updated_at TEXT NOT NULL,
  PRIMARY KEY(tenant,ord,run)
 ); PRAGMA user_version=24;`);if(v<25)db.exec(`CREATE TABLE fixture_discovery_pages(
  tenant TEXT NOT NULL,ord TEXT NOT NULL,run TEXT NOT NULL,url TEXT NOT NULL,request_digest TEXT NOT NULL,
  state TEXT NOT NULL CHECK(state IN ('running','failed','complete')),attempts INTEGER NOT NULL CHECK(attempts BETWEEN 1 AND 3),
  token TEXT,lease_until INTEGER NOT NULL,payload TEXT,payload_digest TEXT,PRIMARY KEY(tenant,ord,run,url)
 ); PRAGMA user_version=25;`);if(v<26)db.exec(`CREATE TABLE delivery_review_events(seq INTEGER PRIMARY KEY AUTOINCREMENT,tenant TEXT NOT NULL,ord TEXT NOT NULL,run TEXT NOT NULL,digest TEXT NOT NULL,proof TEXT NOT NULL); PRAGMA user_version=26;`);if(v<27)db.exec(`CREATE TABLE fixture_billing_accounts(
  tenant TEXT NOT NULL,ord TEXT NOT NULL,run TEXT NOT NULL,intake_digest TEXT NOT NULL,quote_digest TEXT NOT NULL,
  amount INTEGER NOT NULL CHECK(amount>0),currency TEXT NOT NULL,state TEXT NOT NULL,refunded INTEGER NOT NULL CHECK(refunded>=0),
  PRIMARY KEY(tenant,ord,run));
  CREATE TABLE fixture_billing_events(tenant TEXT NOT NULL,ord TEXT NOT NULL,run TEXT NOT NULL,event_id TEXT NOT NULL,
  fingerprint TEXT NOT NULL,action TEXT NOT NULL,amount INTEGER NOT NULL CHECK(amount>=0),PRIMARY KEY(tenant,event_id));
  PRAGMA user_version=27;`);if(v<28){
   const columns=db.prepare('PRAGMA table_info(execution_stop)').all();
   if(!columns.some(c=>c.name==='generation'))db.exec('ALTER TABLE execution_stop ADD COLUMN generation INTEGER NOT NULL DEFAULT 0 CHECK(generation>=0)');
   db.exec(`CREATE TRIGGER IF NOT EXISTS execution_stop_generation AFTER UPDATE OF stopped ON execution_stop
    WHEN NEW.stopped=1 BEGIN UPDATE execution_stop SET generation=OLD.generation+1 WHERE id=NEW.id; END;
    PRAGMA user_version=28;`);
  }if(v<29)require('./qbe-work-time.cjs').installWorkTimeSchema(db);if(v<30)require('./qbe-growth-consent.cjs').installGrowthSchema(db);if(v<31)require('./qbe-recurring-history.cjs').installHistorySchema(db);db.prepare('DELETE FROM fixture_evidence WHERE expires_at<=?').run(new Date().toISOString());});}catch(e){db.close();throw e}
 function scope(c){if(!c||![c.tenantId,c.orderId,c.runId].every(id))throw Error('invalid_scope');return [c.tenantId,c.orderId,c.runId]}
 function intakeState(key){
 const row=db.prepare('SELECT payload FROM records WHERE tenant=? AND ord=? AND run=?').get(...key);
 if(!row)return null;
 const state=JSON.parse(row.payload);
 if(state.kind!=='order-intake'||!Array.isArray(state.revisions))throw Error('INTAKE_RECORD_COLLISION');
 return state;
 }
 function retainIntakeProof(proof){
  return {payload:JSON.parse(require('./qbe-intake-consent.cjs').signingBytes(proof.payload).toString('utf8')),
   signature:proof.signature};
 }
 function saveIntakeState(key,state){
 db.prepare('UPDATE records SET payload=? WHERE tenant=? AND ord=? AND run=?').run(JSON.stringify(state),...key);
 }
 const store={...require('./qbe-recurring-history.cjs').createRecurringHistory(db,tx,scope),...require('./qbe-growth-consent.cjs').createGrowthLedger(db,tx),...require('./qbe-work-time.cjs').createWorkTime(db,tx,scope),...require('./qbe-fixture-billing.cjs').createFixtureBilling(db,tx,scope,(c,d)=>store.planAcceptedIntake(c,d)),...require('./qbe-delivery-reviews.cjs').createDeliveryReviews(db,tx,scope),...require('./qbe-discovery-journal.cjs').createDiscoveryJournal(db,tx,scope),...require('./qbe-retest-jobs.cjs').createRetestJobs(db,tx,scope),...require('./qbe-live-progress.cjs').createLiveProgress(db,tx,scope,(c,d)=>store.requireFixtureExecution(c,d)),acceptIntake(c,proofs){
 const key=scope(c);return tx(()=>{
  const state=intakeState(key),draft=state?.revisions.at(-1);
  if(!draft||state.state!=='draft')throw Error('INTAKE_DRAFT_REQUIRED');
  const event=require('./qbe-intake-consent.cjs').verifyAcceptance(c,draft,proofs);
  event.dueAt=new Date(event.at+draft.deadline.targetHours*3600000).toISOString();
  state.events??=[];state.events.push({...event,signedProofs:{
   domain:retainIntakeProof(proofs.domainProof),representative:retainIntakeProof(proofs.representative)}});
  state.state='accepted';saveIntakeState(key,state);
  return event;
 });
 },revokeIntake(c,proof){
 const key=scope(c);return tx(()=>{
  const state=intakeState(key),draft=state?.revisions.at(-1);
  if(!draft||state.state!=='accepted')throw Error('INTAKE_ACCEPTANCE_REQUIRED');
  const event=require('./qbe-intake-consent.cjs').verifyRevocation(c,draft,proof);
  state.events??=[];state.events.push({...event,signedProofs:{representative:retainIntakeProof(proof)}});
  state.state='revoked';saveIntakeState(key,state);return event;
 });
 },requireIntakeConsent(c,digest){
 const state=intakeState(scope(c)),draft=state?.revisions.at(-1),event=state?.events?.at(-1);
 if(!draft||state.state!=='accepted'||event?.kind!=='accepted'||event.digest!==digest||
  draft.digest!==digest||event.revision!==draft.revision||event.expiresAt<=Date.now())throw Error('INTAKE_CONSENT_REQUIRED');
 return draft;
 },planAcceptedIntake(c,digest){
  const draft=this.requireIntakeConsent(c,digest),state=intakeState(scope(c)),event=state.events.at(-1);
  return {scope:{tenantId:c.tenantId,orderId:c.orderId,runId:c.runId},revision:draft.revision,
   digest:draft.digest,domain:draft.domain,urls:[...draft.urls],skus:[...draft.skus],journeys:[...draft.journeys],
   language:draft.language,currency:draft.currency,environment:draft.environment,retests:draft.retests,
   quote:draft.quote,dueAt:event.dueAt,consentExpiresAt:event.expiresAt,executionAuthorized:false};
 },saveIntakeDraft(c,input,expectedRevision=0){
 const key=scope(c);
 if(!count(expectedRevision)||expectedRevision>=100)throw Error('INTAKE_REVISION_INVALID');
 return tx(()=>{
  const prior=db.prepare('SELECT payload FROM records WHERE tenant=? AND ord=? AND run=?').get(...key);
  const state=prior?JSON.parse(prior.payload):{kind:'order-intake',revisions:[]};
  if(state.kind!=='order-intake'||!Array.isArray(state.revisions)||state.revisions.length!==expectedRevision)
   throw Error('INTAKE_REVISION_CONFLICT');
  const draft=require('./qbe-intake.cjs').draftIntake(input,expectedRevision+1);
  state.revisions.push(draft);state.state='draft';
  db.prepare('INSERT INTO records VALUES(?,?,?,?) ON CONFLICT(tenant,ord,run) DO UPDATE SET payload=excluded.payload')
   .run(...key,JSON.stringify(state));
  return draft;
 });
 },getIntakeStatus(c){
  const state=intakeState(scope(c)),draft=state?.revisions.at(-1)??null,event=state?.events?.at(-1);
  const status=state?.state==='accepted'&&event?.expiresAt<=Date.now()?'expired':state?.state??'empty';
  return {draft,status,dueAt:status==='accepted'?event.dueAt:null,consentExpiresAt:status==='accepted'?event.expiresAt:null};
 },getIntakeDraft(c){
  const row=db.prepare('SELECT payload FROM records WHERE tenant=? AND ord=? AND run=?').get(...scope(c));
  if(!row)return null;
  const state=JSON.parse(row.payload);
  if(state.kind!=='order-intake')throw Error('INTAKE_RECORD_COLLISION');
  return state.revisions.at(-1)??null;
 },claimFixtureResource(c,digest,grantId,maxUses,{preflight=false}={}){
 const key=scope(c);
 if(!/^[a-f0-9]{64}$/.test(digest)||!id(grantId)||!count(maxUses)||maxUses<1||maxUses>10000||
  typeof preflight!=='boolean'||(preflight?!grantId.startsWith('preflight_'):!grantId.startsWith('execution_')))
  throw Error('invalid_resource_grant');
 return tx(()=>{
  if(db.prepare('SELECT stopped FROM execution_stop WHERE id=1').get().stopped)return false;
  if(!preflight)this.requireFixtureExecution(c,digest);
  const prior=db.prepare('SELECT digest,max_uses,uses FROM fixture_resource_usage WHERE tenant=? AND ord=? AND run=? AND grant_id=?').get(...key,grantId);
  if(prior&&(prior.digest!==digest||prior.max_uses!==maxUses))throw Error('resource_grant_collision');
  if(!prior)db.prepare('INSERT INTO fixture_resource_usage VALUES(?,?,?,?,?,?,0)').run(...key,grantId,digest,maxUses);
  return db.prepare('UPDATE fixture_resource_usage SET uses=uses+1 WHERE tenant=? AND ord=? AND run=? AND grant_id=? AND uses<max_uses').run(...key,grantId).changes===1;
 });
 },approveFixtureExecution(c,digest,actor){
 const key=scope(c);if(!/^[a-f0-9]{64}$/.test(digest)||!id(actor))throw Error('invalid_fixture_approval');
 return tx(()=>{
  const row=db.prepare('SELECT payload FROM onboarding_results WHERE tenant=? AND ord=? AND run=?').get(...key);
  const review=row&&JSON.parse(row.payload);
  if(!review||review.authorizationDigest!==digest||review.preflightVerified!==true)throw Error('fixture_review_required');
  const resolved=new Set(db.prepare('SELECT exception_index FROM onboarding_resolutions WHERE tenant=? AND ord=? AND run=?').all(...key).map(r=>r.exception_index));
  if(review.exceptions.some((_,i)=>!resolved.has(i)))throw Error('fixture_exceptions_open');
  if(db.prepare('SELECT stopped FROM execution_stop WHERE id=1').get().stopped)throw Error('fixture_execution_stopped');
  const prior=db.prepare('SELECT digest,revoked FROM fixture_execution_grants WHERE tenant=? AND ord=? AND run=?').get(...key);
  if(prior){if(prior.digest!==digest||prior.revoked)throw Error('fixture_grant_collision');return false;}
  if(review.state!=='operator_review_required')throw Error('fixture_review_required');
  db.prepare('INSERT INTO fixture_execution_grants(tenant,ord,run,digest,actor) VALUES(?,?,?,?,?)').run(...key,digest,actor);
  const approved={...review,state:'fixture_execution_approved',executionAuthorized:true};
  db.prepare('UPDATE onboarding_results SET payload=? WHERE tenant=? AND ord=? AND run=?').run(JSON.stringify(approved),...key);
  return true;
 });
 },requireFixtureExecution(c,digest){
 const key=scope(c);
 if(!/^[a-f0-9]{64}$/.test(digest)||db.prepare('SELECT stopped FROM execution_stop WHERE id=1').get().stopped)throw Error('fixture_execution_stopped');
 const row=db.prepare('SELECT digest,revoked FROM fixture_execution_grants WHERE tenant=? AND ord=? AND run=?').get(...key);
 const review=db.prepare('SELECT payload FROM onboarding_results WHERE tenant=? AND ord=? AND run=?').get(...key);
 if(!row||row.revoked||row.digest!==digest||!review||JSON.parse(review.payload).state!=='fixture_execution_approved')
  throw Error('fixture_execution_approval_required');
 return true;
 },revokeFixtureExecution(c){
 const key=scope(c);return tx(()=>{
  const changed=db.prepare('UPDATE fixture_execution_grants SET revoked=1 WHERE tenant=? AND ord=? AND run=? AND revoked=0').run(...key).changes;
  if(!changed)return false;
  const row=db.prepare('SELECT payload FROM onboarding_results WHERE tenant=? AND ord=? AND run=?').get(...key);
  if(row){const review=JSON.parse(row.payload);review.state='fixture_execution_revoked';review.executionAuthorized=false;
   db.prepare('UPDATE onboarding_results SET payload=? WHERE tenant=? AND ord=? AND run=?').run(JSON.stringify(review),...key);}
  return true;
 });
 },recordEconomics(c,eventId,laborSeconds,costCents=0){const key=scope(c);if(!id(eventId)||!count(laborSeconds)||costCents!==0)throw Error('invalid_economics_event');return tx(()=>{const prior=db.prepare('SELECT labor_seconds FROM economics_events WHERE tenant=? AND ord=? AND run=? AND event_id=?').get(...key,eventId);if(prior){if(prior.labor_seconds!==laborSeconds)throw Error('economics_collision');return false;}db.prepare('INSERT INTO economics_events VALUES(?,?,?,?,?,?)').run(...key,eventId,laborSeconds,costCents);return true;})},economicsSummary(tenant){if(!id(tenant))throw Error('invalid_tenant');return db.prepare('SELECT count(*) AS events,coalesce(sum(labor_seconds),0) AS laborSeconds,coalesce(sum(cost_cents),0) AS costCents FROM economics_events WHERE tenant=?').get(tenant)},dueRecurring(tenant){if(!id(tenant))throw Error('invalid_tenant');return db.prepare("SELECT ord AS orderId,due,scope_digest AS scopeDigest FROM recurring_jobs j WHERE tenant=? AND state='fixture-active' AND due<=? AND NOT EXISTS(SELECT 1 FROM recurring_claims c WHERE c.tenant=j.tenant AND c.ord=j.ord AND c.due=j.due) ORDER BY due,ord LIMIT 100").all(tenant,Date.now())},purgeExpiredEvidence(){return Number(db.prepare('DELETE FROM fixture_evidence WHERE expires_at<=?').run(new Date().toISOString()).changes)},completeRecurring(c,status,stopGeneration){const [tenant,ord,run]=scope(c);if(!['PASS','FAIL','STOPPED'].includes(status))throw Error('invalid_completion');return tx(()=>{const claim=db.prepare('SELECT due FROM recurring_claims WHERE tenant=? AND ord=? AND run=?').get(tenant,ord,run);if(!claim)throw Error('missing_claim');if(status==='PASS'){
 const job=db.prepare('SELECT state FROM recurring_jobs WHERE tenant=? AND ord=?').get(tenant,ord);
 const stop=db.prepare('SELECT stopped,generation FROM execution_stop WHERE id=1').get();
 if(!job||job.state!=='fixture-active'||stop.stopped||
  (stopGeneration!==undefined&&stop.generation!==stopGeneration))throw Error('RECURRING_ADMISSION_REVOKED');
 }
 const now=Date.now();if(!db.prepare('INSERT OR IGNORE INTO recurring_completions VALUES(?,?,?,?,?)').run(tenant,ord,run,status,now).changes)return false;db.prepare("UPDATE recurring_jobs SET due=? WHERE tenant=? AND ord=? AND due=? AND state='fixture-active'").run(now+30*86400000,tenant,ord,claim.due);if(status==='FAIL')db.prepare("INSERT OR IGNORE INTO recurring_alerts VALUES(?,?,?,'regression_failed')").run(tenant,ord,run);if(status==='STOPPED')db.prepare("INSERT OR IGNORE INTO recurring_alerts VALUES(?,?,?,'execution_interrupted')").run(tenant,ord,run);return true;})},createRecurring(c,config,due){const [tenant,ord]=scope(c);if(!count(due))throw Error('invalid_due');const digest=require('./qbe-delivery.cjs').canonicalScopeDigest(config);return db.prepare("INSERT OR IGNORE INTO recurring_jobs VALUES(?,?,?,'fixture-active',?)").run(tenant,ord,digest,due).changes===1},cancelRecurring(c){const [tenant,ord]=scope(c);return tx(()=>db.prepare("UPDATE recurring_jobs SET state='cancelled' WHERE tenant=? AND ord=? AND state IN ('fixture-active','payment-failed')").run(tenant,ord).changes===1)},recurringState(c){const [tenant,ord]=scope(c);return db.prepare('SELECT state FROM recurring_jobs WHERE tenant=? AND ord=?').get(tenant,ord)?.state??null},suspendRecurring(c){const [tenant,ord]=scope(c);return db.prepare("UPDATE recurring_jobs SET state='payment-failed' WHERE tenant=? AND ord=? AND state='fixture-active'").run(tenant,ord).changes===1},claimRecurring(c,config){const [tenant,ord,run]=scope(c);const digest=require('./qbe-delivery.cjs').canonicalScopeDigest(config);return tx(()=>{const row=db.prepare('SELECT * FROM recurring_jobs WHERE tenant=? AND ord=?').get(tenant,ord);if(!row||row.state!=='fixture-active'||row.scope_digest!==digest||row.due>Date.now()||db.prepare('SELECT stopped FROM execution_stop WHERE id=1').get().stopped)return false;return db.prepare('INSERT OR IGNORE INTO recurring_claims VALUES(?,?,?,?)').run(tenant,ord,row.due,run).changes===1;})},getPublicationIntent(c){const row=db.prepare('SELECT digest,scope_digest,started_at FROM publication_intents WHERE tenant=? AND ord=? AND run=?').get(...scope(c));return row?{digest:row.digest,scopeDigest:row.scope_digest,startedAt:row.started_at}:null},
 beginPublication(c,digest,scopeDigest){const key=scope(c);if(![digest,scopeDigest].every(x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x)))throw Error('invalid_delivery');return tx(()=>{if(!db.prepare('SELECT 1 FROM delivery_approvals WHERE tenant=? AND ord=? AND run=? AND digest=?').get(...key,digest))throw Error('delivery_approval_required');const prior=db.prepare('SELECT * FROM publication_intents WHERE tenant=? AND ord=? AND run=?').get(...key);if(prior){if(prior.digest!==digest||prior.scope_digest!==scopeDigest)throw Error('publication_collision');return prior.started_at;}const started=new Date().toISOString();db.prepare('INSERT INTO publication_intents VALUES(?,?,?,?,?,?)').run(...key,digest,scopeDigest,started);return started;})},recordDelivery(c,digest,scopeDigest,{requireIntent=false}={}){const key=scope(c);if(![digest,scopeDigest].every(x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x)))throw Error('invalid_delivery');return tx(()=>{if(!db.prepare('SELECT 1 FROM delivery_approvals WHERE tenant=? AND ord=? AND run=? AND digest=?').get(...key,digest))throw Error('delivery_approval_required');const prior=db.prepare('SELECT digest,scope_digest FROM delivery_receipts WHERE tenant=? AND ord=? AND run=?').get(...key);if(prior){if(prior.digest!==digest||prior.scope_digest!==scopeDigest)throw Error('delivery_collision');return false;}const intent=db.prepare('SELECT * FROM publication_intents WHERE tenant=? AND ord=? AND run=?').get(...key);if(requireIntent&&!intent)throw Error('publication_intent_required');if(intent&&(intent.digest!==digest||intent.scope_digest!==scopeDigest))throw Error('publication_collision');db.prepare('INSERT INTO delivery_receipts VALUES(?,?,?,?,?,?)').run(...key,digest,scopeDigest,intent?.started_at??new Date().toISOString());return true;})},claimRetest(c,digest,retestRun,scopeDigest){const [tenant,ord,run]=scope(c);if(!id(retestRun)||retestRun===run||!/^[a-f0-9]{64}$/.test(digest))throw Error('invalid_retest');return tx(()=>{const approval=db.prepare('SELECT delivered_at FROM delivery_receipts WHERE tenant=? AND ord=? AND run=? AND digest=? AND scope_digest=?').get(tenant,ord,run,digest,scopeDigest);const now=Date.now();if(!approval||now<Date.parse(approval.delivered_at)||now-Date.parse(approval.delivered_at)>30*86400000)throw Error('retest_not_eligible');return db.prepare('INSERT OR IGNORE INTO delivery_retests VALUES(?,?,?,?,?,?)').run(tenant,ord,run,retestRun,digest,new Date(now).toISOString()).changes===1;})},approveDelivery(c,digest,actor){const key=scope(c);if(!/^[a-f0-9]{64}$/.test(digest)||!id(actor))throw Error('invalid_approval');return db.prepare('INSERT OR IGNORE INTO delivery_approvals VALUES(?,?,?,?,?,?)').run(...key,digest,actor,new Date().toISOString()).changes===1},getDeliveryApproval(c,digest){return db.prepare('SELECT actor,approved_at FROM delivery_approvals WHERE tenant=? AND ord=? AND run=? AND digest=?').get(...scope(c),digest)??null},setExecutionStop(stopped){if(typeof stopped!=='boolean')throw Error('invalid_stop');db.prepare('UPDATE execution_stop SET stopped=? WHERE id=1').run(Number(stopped));},getExecutionStopState(){const row=db.prepare('SELECT stopped,generation FROM execution_stop WHERE id=1').get();
 if(!row||!Number.isSafeInteger(row.generation)||row.generation<0)throw Error('invalid_stop_state');
 return {stopped:row.stopped===1,generation:row.generation}},isExecutionStopped(){return db.prepare('SELECT stopped FROM execution_stop WHERE id=1').get().stopped===1},put(c,payload){const key=scope(c);const json=JSON.stringify(payload);if(typeof json!=='string'||Buffer.byteLength(json)>1048576||payload?.kind==='order-intake')throw Error('invalid_payload');return tx(()=>{const row=db.prepare('SELECT payload FROM records WHERE tenant=? AND ord=? AND run=?').get(...key);if(row&&JSON.parse(row.payload)?.kind==='order-intake')throw Error('INTAKE_RECORD_PROTECTED');db.prepare('INSERT INTO records VALUES(?,?,?,?) ON CONFLICT(tenant,ord,run) DO UPDATE SET payload=excluded.payload').run(...key,json)});},get(c){const row=db.prepare('SELECT payload FROM records WHERE tenant=? AND ord=? AND run=?').get(...scope(c));return row?JSON.parse(row.payload):null},reserve(c,token,req,limits){const [tenant,ord,run]=scope(c);if(!id(token)||!req||!limits||![req.requests,req.bytes,req.costCents,limits.requests,limits.bytes,limits.active].every(count)||req.costCents!==0||req.freeVerified!==true) return false;return tx(()=>{if(db.prepare('SELECT stopped FROM execution_stop WHERE id=1').get().stopped===1)return false;if(db.prepare('SELECT 1 FROM reservations WHERE tenant=? AND token=?').get(tenant,token))return false;const s=db.prepare('SELECT coalesce(sum(requests),0) AS requests,coalesce(sum(bytes),0) AS bytes,coalesce(sum(active),0) AS active FROM reservations').get();if(s.active>=limits.active||req.requests>limits.requests-s.requests||req.bytes>limits.bytes-s.bytes)return false;db.prepare('INSERT INTO reservations(tenant,token,requests,bytes,active,ord,run) VALUES(?,?,?,?,1,?,?)').run(tenant,token,req.requests,req.bytes,ord,run);return true})},release(c,token){const [tenant,ord,run]=scope(c);if(!id(token))throw Error('invalid_token');return db.prepare('UPDATE reservations SET active=0 WHERE tenant=? AND token=? AND ord=? AND run=? AND active=1').run(tenant,token,ord,run).changes===1},reconcileLegacy({tenantId,token,actor,reason,confirmedStopped}={}){if(![tenantId,token,actor].every(id)||confirmedStopped!==true||typeof reason!=='string'||reason.trim().length<10||reason.length>500)throw Error('invalid_reconciliation');return tx(()=>{const changed=db.prepare('UPDATE reservations SET active=0 WHERE tenant=? AND token=? AND ord IS NULL AND run IS NULL AND active=1').run(tenantId,token).changes;if(changed!==1)return false;db.prepare('INSERT INTO reservation_reconciliation VALUES(?,?,?,?,?)').run(tenantId,token,actor,reason,new Date().toISOString());return true;})},importArchive(lines,policy){const rows=require('./qbe-common-crawl.cjs').importIndex(lines,policy);return tx(()=>{let inserted=0;const stmt=db.prepare('INSERT OR IGNORE INTO archive_observations VALUES(?,?,?,?,?)');for(const r of rows)inserted+=Number(stmt.run(r.domain,r.indexId,r.snapshot,r.digest,r.sourceUrl).changes);return {received:rows.length,inserted,duplicates:rows.length-inserted};})},importSource(kind,rows,policy){const observations=kind==='http-archive'?require('./qbe-http-archive.cjs').importHttpArchive(rows,policy):kind==='directory'?require('./qbe-directory-import.cjs').importDirectory(rows,policy):null;if(!observations)throw Error('QBE_UNKNOWN_SOURCE');return tx(()=>{let inserted=0;const stmt=db.prepare('INSERT OR IGNORE INTO source_observations VALUES(?,?,?)');for(const r of observations)inserted+=Number(stmt.run(r.domain,kind+':'+(r.sourceId||r.source),r.snapshot||'undated').changes);return {received:observations.length,inserted,duplicates:observations.length-inserted};})},sourceCount(){return db.prepare('SELECT count(*) AS n FROM source_observations').get().n},resolveOnboardingException(c,index,actor){
 const key=scope(c);if(!count(index)||!id(actor))throw Error('invalid_resolution');
 return tx(()=>{
  const row=db.prepare('SELECT payload FROM onboarding_results WHERE tenant=? AND ord=? AND run=?').get(...key);
  const exception=row&&JSON.parse(row.payload).exceptions?.[index];
  if(!exception)throw Error('unknown_exception');
  if(exception.code==='business_rule_confirmation_required')throw Error('explicit_rule_confirmation_required');
  return db.prepare('INSERT OR IGNORE INTO onboarding_resolutions VALUES(?,?,?,?,?,?)').run(...key,index,actor,new Date().toISOString()).changes===1;
 });
},confirmFixtureRule(c,index,actor,authorizationDigest,ruleDigest){
 const key=scope(c);
 if(!count(index)||!id(actor)||!/^[a-f0-9]{64}$/.test(authorizationDigest||'')||!/^[a-f0-9]{64}$/.test(ruleDigest||''))throw Error('invalid_rule_confirmation');
 return tx(()=>{
  const row=db.prepare('SELECT payload FROM onboarding_results WHERE tenant=? AND ord=? AND run=?').get(...key);
  const review=row&&JSON.parse(row.payload),exception=review?.exceptions?.[index];
  if(!review||review.state!=='operator_review_required'||review.authorizationDigest!==authorizationDigest||
   exception?.code!=='business_rule_confirmation_required'||exception.ruleDigest!==ruleDigest)throw Error('rule_confirmation_mismatch');
  return db.prepare('INSERT OR IGNORE INTO onboarding_resolutions VALUES(?,?,?,?,?,?)').run(...key,index,actor,new Date().toISOString()).changes===1;
 });
},getFixtureRuleConfirmations(c){
 const key=scope(c);return tx(()=>{
  const row=db.prepare('SELECT payload FROM onboarding_results WHERE tenant=? AND ord=? AND run=?').get(...key);
  if(!row)throw Error('unknown_onboarding');
  const review=JSON.parse(row.payload);
  return db.prepare('SELECT exception_index,actor,recorded_at FROM onboarding_resolutions WHERE tenant=? AND ord=? AND run=? ORDER BY exception_index')
   .all(...key).flatMap(r=>{
    const rule=review.exceptions[r.exception_index];
    return rule?.code==='business_rule_confirmation_required'?[{index:r.exception_index,actor:r.actor,recordedAt:r.recorded_at,
     authorizationDigest:review.authorizationDigest,ruleDigest:rule.ruleDigest,reference:rule.reference,revision:rule.revision,field:rule.field}]:[];
   });
 });
},pendingOnboardingExceptions(c){
 const key=scope(c);return tx(()=>{
  const row=db.prepare('SELECT payload FROM onboarding_results WHERE tenant=? AND ord=? AND run=?').get(...key);
  if(!row)throw Error('unknown_onboarding');
  const resolved=new Set(db.prepare('SELECT exception_index FROM onboarding_resolutions WHERE tenant=? AND ord=? AND run=?').all(...key).map(r=>r.exception_index));
  return JSON.parse(row.payload).exceptions.map((e,index)=>({...e,index})).filter(e=>!resolved.has(e.index));
 });
},saveOnboardingResult(c,result){const key=scope(c);if(!result||result.liveAuthorized!==false||result.executionAuthorized!==false||result.state!=='operator_review_required')throw Error('invalid_onboarding_result');const payload=JSON.stringify(result);if(Buffer.byteLength(payload)>65536)throw Error('invalid_onboarding_result');return tx(()=>{const prior=db.prepare('SELECT payload FROM onboarding_results WHERE tenant=? AND ord=? AND run=?').get(...key);if(prior){if(prior.payload!==payload)throw Error('onboarding_result_collision');return false;}db.prepare('INSERT INTO onboarding_results VALUES(?,?,?,?)').run(...key,payload);return true;})},getOnboardingResult(c){const row=db.prepare('SELECT payload FROM onboarding_results WHERE tenant=? AND ord=? AND run=?').get(...scope(c));return row?JSON.parse(row.payload):null},getFixturePaymentStatus(c){const [tenant,ord]=scope(c);const row=db.prepare('SELECT state FROM fixture_orders WHERE tenant=? AND ord=?').get(tenant,ord);if(!row)throw Error('unknown_order');const orders=db.prepare('SELECT count(*) AS n FROM fixture_payment_events WHERE tenant=? AND ord=?').get(tenant,ord).n;return {state:row.state,orders,realPayment:false};},createFixtureOrder(c){const [tenant,ord]=scope(c);return db.prepare("INSERT OR IGNORE INTO fixture_orders VALUES(?,?,'draft')").run(tenant,ord).changes===1},advanceFixtureOrder(c,next){const [tenant,ord]=scope(c);if(next==='fixture-paid')throw Error('signed_event_required');return tx(()=>{const row=db.prepare('SELECT state FROM fixture_orders WHERE tenant=? AND ord=?').get(tenant,ord);if(!row)throw Error('unknown_order');const result=require('./qbe-order-fixture.cjs').advanceOrder(row.state,next);db.prepare('UPDATE fixture_orders SET state=? WHERE tenant=? AND ord=?').run(next,tenant,ord);return result;})},applyFixturePayment(c,raw,signature,key){const [tenant,ord]=scope(c);const event=require('./qbe-order-fixture.cjs').verifyFixtureEvent(raw,signature,key);if(event.orderId!==ord)throw Error('order_mismatch');return tx(()=>{const prior=db.prepare('SELECT ord FROM fixture_payment_events WHERE tenant=? AND event_id=?').get(tenant,event.eventId);if(prior){if(prior.ord!==ord)throw Error('event_collision');return false;}const changed=db.prepare("UPDATE fixture_orders SET state='fixture-paid' WHERE tenant=? AND ord=? AND state='reviewed'").run(tenant,ord).changes;if(changed!==1)throw Error('invalid_order_state');db.prepare('INSERT INTO fixture_payment_events VALUES(?,?,?)').run(tenant,event.eventId,ord);return true;})},saveOfferDraft(c,input){const key=scope(c);const draft=require('./qbe-offer-draft.cjs').prepareOffer(input);const payload=JSON.stringify(draft);return tx(()=>{const prior=db.prepare('SELECT payload FROM offer_drafts WHERE tenant=? AND ord=? AND run=? AND request_id=?').get(...key,draft.requestId);if(prior){if(prior.payload!==payload)throw Error('offer_draft_collision');return false;}db.prepare('INSERT INTO offer_drafts VALUES(?,?,?,?,?)').run(...key,draft.requestId,payload);return true;})},getOfferDraft(c,requestId){if(!id(requestId))throw Error('invalid_request');const row=db.prepare('SELECT payload FROM offer_drafts WHERE tenant=? AND ord=? AND run=? AND request_id=?').get(...scope(c),requestId);return row?JSON.parse(row.payload):null},createLead(c,leadId){const [tenant]=scope(c);if(!id(leadId))throw Error('invalid_lead');return db.prepare("INSERT OR IGNORE INTO leads VALUES(?,?,'discovered')").run(tenant,leadId).changes===1},advanceLead(c,leadId,next){const [tenant]=scope(c);if(!id(leadId))throw Error('invalid_lead');return tx(()=>{const row=db.prepare('SELECT state FROM leads WHERE tenant=? AND lead_id=?').get(tenant,leadId);if(!row)throw Error('unknown_lead');const result=require('./qbe-lead-lifecycle.cjs').transitionLead(row.state,next);db.prepare('UPDATE leads SET state=? WHERE tenant=? AND lead_id=?').run(result.state,tenant,leadId);return result;})},recordConsent(c,{subject,eventId,action}={}){const [tenant]=scope(c);if(!/^[a-f0-9]{64}$/.test(subject||'')||!id(eventId)||!['grant','withdraw'].includes(action))throw Error('invalid_consent');return tx(()=>{const changed=db.prepare('INSERT OR IGNORE INTO consent_events VALUES(?,?,?,?,?)').run(tenant,subject,eventId,action,new Date().toISOString()).changes;if(changed!==1){const prior=db.prepare('SELECT subject,action FROM consent_events WHERE tenant=? AND event_id=?').get(tenant,eventId);if(prior.subject!==subject||prior.action!==action)throw Error('consent_event_collision');return false;}if(action==='withdraw')db.prepare('INSERT OR IGNORE INTO suppression VALUES(?,?)').run(tenant,subject);return true;})},contactEligibility(c,subject,country){const [tenant]=scope(c);if(typeof subject!=='string'||!/^[a-f0-9]{64}$/.test(subject))throw Error('invalid_subject');return tx(()=>{const suppressed=!!db.prepare('SELECT 1 FROM suppression WHERE tenant=? AND subject=?').get(tenant,subject);const consent=!!db.prepare("SELECT 1 FROM consent_events WHERE tenant=? AND subject=? AND action='grant'").get(tenant,subject);return require('./qbe-lead-policy.cjs').contactEligibility({country,suppressed,consent});})},isSuppressed(c,subject){const [tenant]=scope(c);if(!/^[a-f0-9]{64}$/.test(subject||''))throw Error('invalid_subject');return !!db.prepare('SELECT 1 FROM suppression WHERE tenant=? AND subject=?').get(tenant,subject)},putFixtureEvidence(c,rows){const key=scope(c);if(!Array.isArray(rows)||rows.length>10000)throw Error('invalid_evidence');return tx(()=>{const now=new Date().toISOString();db.prepare('DELETE FROM fixture_evidence WHERE expires_at<=?').run(now);const stmt=db.prepare('INSERT OR IGNORE INTO fixture_evidence VALUES(?,?,?,?,?,?)');let inserted=0;for(const r of rows){if(!r||r.tenantId!==key[0]||r.orderId!==key[1]||r.runId!==key[2]||!/^[a-f0-9]{64}$/.test(r.evidenceId)||typeof r.expiresAt!=='string'||new Date(r.expiresAt).toISOString()!==r.expiresAt||r.expiresAt<=now)throw Error('invalid_evidence');const payload=JSON.stringify(r);if(Buffer.byteLength(payload)>8192)throw Error('invalid_evidence');inserted+=Number(stmt.run(...key,r.evidenceId,r.expiresAt,payload).changes);}return inserted;})},getFixtureEvidence(c){const key=scope(c);return tx(()=>{const now=new Date().toISOString();db.prepare('DELETE FROM fixture_evidence WHERE expires_at<=?').run(now);return db.prepare('SELECT payload FROM fixture_evidence WHERE tenant=? AND ord=? AND run=? ORDER BY evidence_id').all(...key).map(r=>JSON.parse(r.payload));})},archiveCandidates(asOf){const {archiveCandidate}=require('./qbe-discovery-quality.cjs');return db.prepare('SELECT domain,snapshot,index_id,digest FROM archive_observations ORDER BY domain,snapshot,index_id,digest').all().map(r=>({...archiveCandidate('https://'+r.domain,r.snapshot.slice(0,4)+'-'+r.snapshot.slice(4,6)+'-'+r.snapshot.slice(6,8),asOf),indexId:r.index_id,digest:r.digest}));},archiveCount(){return db.prepare('SELECT count(*) AS n FROM archive_observations').get().n},close(){db.close()}};
 storePaths.set(store,path);return store;
}
module.exports={openStore,assertStorePath,SCHEMA_VERSION};
