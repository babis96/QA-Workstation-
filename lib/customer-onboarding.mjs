import {DatabaseSync} from 'node:sqlite';
import {createHash,randomBytes,timingSafeEqual} from 'node:crypto';
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const require=createRequire(import.meta.url);
const {assertPrivatePath}=require('./qbe-private-path.cjs');
const {draftIntake}=require('./qbe-intake.cjs');
const {firstClientOffer,invoiceMetadataDraft}=require('./first-client-commercial.cjs');
const {issueDomainChallenge,verifyDomainChallenge}=require('./qbe-domain-control.cjs');
const {verifyAcceptance,signingBytes}=require('./qbe-intake-consent.cjs');
const {SELECTORS}=await import('../scripts/preflight.mjs');
import {createInvitation,redeemInvitation,hashToken,checkSession} from './onboarding/invitations.mjs';
import {createEngagement,createDefaultPermission,createDecision} from './onboarding/models.mjs';
import {buildRuleQuestionnaire,projectRuleProfile} from './product-business-rules.mjs';
export const RULE_FIELDS=['taxMode','taxBps','taxShipping','shippingEnabled','freeShippingEnabled','shippingMinor',
 'freeShippingThresholdMinor','thresholdBasis','couponsEnabled','couponOrder','rounding'];
export const sha=v=>createHash('sha256').update(v).digest('hex');
export const random=()=>randomBytes(32).toString('hex');
export const equal=(a,b)=>typeof a==='string'&&typeof b==='string'&&timingSafeEqual(Buffer.from(sha(a)),Buffer.from(sha(b)));
const fail=(code,status=400)=>{const e=Error(code);e.status=status;throw e;};
const plain=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const keys=(v,allowed)=>plain(v)&&Object.keys(v).every(k=>allowed.includes(k));
const str=(v,n=160)=>typeof v==='string'&&v.length<=n&&!/[\x00-\x1f\x7f]/.test(v);
export function email(v){
 if(typeof v!=='string'||v.length>254||!/^[A-Za-z0-9.!#$%&'*+/=?^_\x60{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?\.[A-Za-z]{2,63}$/.test(v)||/[\r\n]/.test(v))fail('INVALID_EMAIL');
 return v.toLowerCase();
}
export function privateRoot(dir){
 if(!dir||!path.isAbsolute(dir))fail('PRIVATE_ROOT_REQUIRED',500);
 dir=assertPrivatePath(dir);
 fs.mkdirSync(dir,{recursive:true,mode:0o700});
 const s=fs.lstatSync(dir);
 if(!s.isDirectory()||fs.realpathSync(dir)!==dir||(process.platform!=='win32'&&
  ((s.mode&0o077)!==0||(typeof process.getuid==='function'&&s.uid!==process.getuid()))))fail('PRIVATE_ROOT_INVALID',500);
 return dir;
}
export function openOnboarding(dir,{origin='http://127.0.0.1:8080'}={}){
 dir=privateRoot(dir);
 const file=assertPrivatePath(path.join(dir,'onboarding.sqlite'));
 if(fs.existsSync(file)){
  const s=fs.lstatSync(file);
  if(!s.isFile()||s.nlink!==1||(process.platform!=='win32'&&((s.mode&0o077)!==0||
   (typeof process.getuid==='function'&&s.uid!==process.getuid()))))fail('PRIVATE_DB_INVALID',500);
 }
 const mask=process.umask(0o077);
 let db;try{db=new DatabaseSync(file);}finally{process.umask(mask);}
 db.exec('PRAGMA busy_timeout=5000; PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA secure_delete=ON;');
 db.exec(
 'CREATE TABLE IF NOT EXISTS tokens(hash TEXT PRIMARY KEY,email TEXT NOT NULL,expires INTEGER NOT NULL,record TEXT NOT NULL,kind TEXT NOT NULL);'+
 'CREATE TABLE IF NOT EXISTS sessions(hash TEXT PRIMARY KEY,role TEXT NOT NULL,subject TEXT NOT NULL,expires INTEGER NOT NULL,idle INTEGER NOT NULL);'+
 'CREATE TABLE IF NOT EXISTS mail(id TEXT PRIMARY KEY,recipient TEXT NOT NULL,body TEXT NOT NULL,attempts INTEGER NOT NULL DEFAULT 0,next INTEGER NOT NULL,lease INTEGER NOT NULL DEFAULT 0);'+
 'CREATE TABLE IF NOT EXISTS rate(key TEXT PRIMARY KEY,count INTEGER NOT NULL,until INTEGER NOT NULL);'+
 'CREATE TABLE IF NOT EXISTS apps(id TEXT PRIMARY KEY,owner TEXT NOT NULL,version INTEGER NOT NULL,record TEXT NOT NULL,updated INTEGER NOT NULL);'+
 'CREATE TABLE IF NOT EXISTS job_errors(app TEXT NOT NULL,stage TEXT NOT NULL,code TEXT NOT NULL,at INTEGER NOT NULL,PRIMARY KEY(app,stage));'+
 'CREATE TABLE IF NOT EXISTS dns_attempts(app TEXT PRIMARY KEY,at INTEGER NOT NULL);'+
 'CREATE TABLE IF NOT EXISTS consent_history(app TEXT NOT NULL,revision INTEGER NOT NULL,record TEXT NOT NULL,PRIMARY KEY(app,revision));'+
 'CREATE TABLE IF NOT EXISTS events(seq INTEGER PRIMARY KEY AUTOINCREMENT,app TEXT NOT NULL,kind TEXT NOT NULL,at INTEGER NOT NULL,digest TEXT);'
 );
 const run=(s,...a)=>db.prepare(s).run(...a);
 const get=(s,...a)=>db.prepare(s).get(...a);
 const all=(s,...a)=>db.prepare(s).all(...a);
 function tx(fn){db.exec('BEGIN IMMEDIATE');try{const v=fn();db.exec('COMMIT');return v;}catch(e){db.exec('ROLLBACK');throw e;}}
 function event(id,kind,digest=null){run('INSERT INTO events(app,kind,at,digest) VALUES(?,?,?,?)',id,kind,Date.now(),digest);}
 function rate(key,max,ms,now=Date.now()){
  return tx(()=>{const r=get('SELECT * FROM rate WHERE key=?',sha(key));
   if(!r||r.until<=now){run('INSERT OR REPLACE INTO rate VALUES(?,?,?)',sha(key),1,now+ms);return true;}
   if(r.count>=max)return false;
   run('UPDATE rate SET count=count+1 WHERE key=?',sha(key));return true;});
 }
 function notify(address,id,message){
  run('INSERT INTO mail(id,recipient,body,next) VALUES(?,?,?,?)',random(),address,
   'QA Workstation onboarding: '+message+'\nApplication: '+id+'\nOpen '+origin+' to view your private status.\n',Date.now());
 }
 function loginRequest(address,origin,now=Date.now()){
  address=email(address);
  if(!rate('mail:'+address,1,60000,now))return;
  const {rawToken:token,record}=createInvitation({tenantId:'qa-onboarding',
   engagementId:'account-'+sha(address).slice(0,16),recipient:address,ttlMs:1800000,nowMs:now});
  tx(()=>{run("DELETE FROM tokens WHERE email=? AND kind='login'",address);
   
   run('INSERT INTO tokens VALUES(?,?,?,?,?)',hashToken(token),address,now+1800000,JSON.stringify(record),'login');
   const body='Open your private QA Workstation onboarding link within 30 minutes:\n'+origin+'/#verify='+token+'\nIf you did not request this, ignore this message.\n';
   run('INSERT INTO mail(id,recipient,body,next) VALUES(?,?,?,?)',random(),address,body,now);
  });
 }
 function session(role,subject,now=Date.now()){
  const token=random();run('INSERT INTO sessions VALUES(?,?,?,?,?)',sha(token),role,subject,now+86400000,now+1200000);return token;
 }
 function consume(token,now=Date.now()){
  if(typeof token!=='string'||!/^[A-Za-z0-9_-]{43}$/.test(token))fail('LINK_INVALID',401);
  return tx(()=>{const r=get('SELECT * FROM tokens WHERE hash=?',sha(token));
   if(!r||r.expires<=now)fail('LINK_INVALID',401);
   const redeemed=redeemInvitation([JSON.parse(r.record)],token,{nowMs:now});
   if(!redeemed.ok)fail('LINK_INVALID',401);
   run('DELETE FROM tokens WHERE hash=?',hashToken(token));
   if(r.kind==='colleague')return session('colleague',JSON.stringify({email:r.email,
    appId:redeemed.session.engagementId,field:redeemed.session.scopedQuestionId,scopeHash:JSON.parse(r.record).scopeHash}),now);
   return session('client',r.email,now);});
 }
 function auth(token,now=Date.now()){
  if(typeof token!=='string'||!/^[a-f0-9]{64}$/.test(token))return null;
  const r=get('SELECT * FROM sessions WHERE hash=? AND expires>?',sha(token),now);
  if(!r)return null;
  const checked=checkSession({idleExpiresAt:new Date(r.idle).toISOString()},{nowMs:now});
  if(!checked.ok){run('DELETE FROM sessions WHERE hash=?',sha(token));return null;}
  run('UPDATE sessions SET idle=? WHERE hash=?',Math.min(r.expires,Date.parse(checked.session.idleExpiresAt)),sha(token));
  return {role:r.role,subject:r.subject};
 }
 function logout(token){if(typeof token==='string')run('DELETE FROM sessions WHERE hash=?',sha(token));}
 function load(id,actor){
  if(typeof id!=='string'||!/^qa-[a-f0-9]{16}$/.test(id))fail('NOT_FOUND',404);
  const r=get('SELECT * FROM apps WHERE id=?',id);
  if(!r||(!actor||actor.role!=='operator'&&r.owner!==actor.subject))fail('NOT_FOUND',404);
  return {id:r.id,owner:r.owner,version:r.version,...JSON.parse(r.record)};
 }
 function write(a,kind){
  const {id,owner,version,...record}=a;
  const result=run('UPDATE apps SET version=version+1,record=?,updated=? WHERE id=? AND version=?',JSON.stringify(record),Date.now(),id,version);
  if(result.changes!==1)fail('VERSION_CONFLICT',409);
  a.version++;event(id,kind,a.digest||null);return a;
 }
 function inviteColleague(id,actor,version,field,address){
  if(actor?.role!=='client')fail('FORBIDDEN',403);
  address=email(address);
  if(!RULE_FIELDS.includes(field))fail('INVALID_QUESTION');
  const a=load(id,actor);
  if(a.state!=='draft'||a.version!==version)fail('VERSION_CONFLICT',409);
  if(!rate('invite-app:'+id,10,86400000)||!rate('invite-email:'+address,5,86400000))fail('RATE_LIMIT',429);
  return tx(()=>{
   for(const row of all("SELECT hash,record FROM tokens WHERE kind='colleague'")){
    const r=JSON.parse(row.record);
    if(r.engagementId===id&&r.scopedQuestionId===field)run('DELETE FROM tokens WHERE hash=?',row.hash);
   }
   const {rawToken,record}=createInvitation({tenantId:'qa-onboarding',engagementId:id,role:'colleague',
    recipient:address,scopedQuestionId:field});
   record.scopeHash=questionScope(a.data,field);
   run('INSERT INTO tokens VALUES(?,?,?,?,?)',hashToken(rawToken),address,Date.parse(record.expiresAt),JSON.stringify(record),'colleague');
   const body='You were invited to answer one QA Workstation business rule question ('+field+').\n'+
    origin+'/#verify='+rawToken+'\nThis single-use link expires in 48 hours. Other application details are not shared.\n';
   run('INSERT INTO mail(id,recipient,body,next) VALUES(?,?,?,?)',random(),address,body,Date.now());
   event(id,'colleague_invited');return true;
  });
 }
 function colleagueQuestion(actor){
  if(actor?.role!=='colleague')fail('FORBIDDEN',403);
  const c=JSON.parse(actor.subject);
  const row=get('SELECT version,record FROM apps WHERE id=?',c.appId);
  if(!row||JSON.parse(row.record).state!=='draft'||!RULE_FIELDS.includes(c.field)||
   questionScope(JSON.parse(row.record).data,c.field)!==c.scopeHash)
   fail('QUESTION_EXPIRED',409);
  return {field:c.field,company:JSON.parse(row.record).data.company,domain:JSON.parse(row.record).data.domain};
 }
 function answerColleague(actor,value){
  const q=colleagueQuestion(actor),c=JSON.parse(actor.subject);
  const row=get('SELECT owner FROM apps WHERE id=?',c.appId);
  const owner={role:'client',subject:row.owner},a=load(c.appId,owner);
  const answers={...a.data.rules,[q.field]:value};
  try{buildRuleQuestionnaire({tenantId:'qa-onboarding',orderId:a.id},[],{currency:'EUR',precision:2,...answers});}
  catch{fail('INVALID_BUSINESS_RULES');}
  const result=save(a.id,owner,a.version,{...a.data,rules:answers});
  notify(a.owner,a.id,'A colleague answered a scoped business rule question. Reload your draft to see the answer.');
  event(a.id,'colleague_answered');return {version:result.version};
 }
 function create(actor){
  if(actor?.role!=='client')fail('FORBIDDEN',403);
  const id='qa-'+random().slice(0,16),record={state:'draft',revision:0,data:{},digest:null};
  tx(()=>{run('INSERT INTO apps VALUES(?,?,?,?,?)',id,actor.subject,1,JSON.stringify(record),Date.now());event(id,'created');});
  return load(id,actor);
 }
 function history(id,actor){
  load(id,actor);
  return all('SELECT kind,at,digest FROM events WHERE app=? ORDER BY seq DESC LIMIT 100',id);
 }
 function list(actor){
  if(!actor||!['client','operator'].includes(actor.role))fail('UNAUTHORIZED',401);
  const rows=actor.role==='operator'?all('SELECT * FROM apps ORDER BY updated DESC LIMIT 200'):
   all('SELECT * FROM apps WHERE owner=? ORDER BY updated DESC LIMIT 200',actor.subject);
  return rows.map(r=>({id:r.id,version:r.version,state:JSON.parse(r.record).state,
   company:JSON.parse(r.record).data?.company||'',updated:r.updated}));
 }
 function save(id,actor,version,data){
  if(actor?.role!=='client')fail('FORBIDDEN',403);
  const d=normalize(data,false);
  return tx(()=>{const a=load(id,actor);
   if(a.version!==version)fail('VERSION_CONFLICT',409);
   if(!['draft','awaiting_dns','awaiting_review'].includes(a.state))fail('REOPEN_REQUIRED',409);
   if(a.state==='draft'&&JSON.stringify(a.data)===JSON.stringify(d))return a;
   const next={state:'draft',revision:a.revision+1,data:d,digest:null};
   for(const k of Object.keys(a))if(!['id','owner','version'].includes(k))delete a[k];
   Object.assign(a,next);return write(a,'draft_saved');});
 }
 function submit(id,actor,version,signer){
  if(actor?.role!=='client')fail('FORBIDDEN',403);
  return tx(()=>{const a=load(id,actor);if(a.version!==version)fail('VERSION_CONFLICT',409);
   if(a.state!=='draft')fail('DRAFT_REQUIRED',409);
   const d=normalize(a.data,true),draft=makeDraft(d,a.revision);
   const offer=firstClientOffer({requestId:a.id,revision:a.revision,details:{domain:d.domain,
    urls:d.paths.map(p=>new URL(p,d.domain).href),skus:d.skus,journeys:d.journeys.map(j=>j.id),
    language:d.language,currency:'EUR',environment:'staging',retests:d.retests,
    ...(d.secretReference?{secretReference:d.secretReference}:{})}});
   if(offer.intakeDigest!==draft.digest)fail('OFFER_SCOPE_MISMATCH');
   const questionnaire=rulesFor(d,a.id);
   const ruleProfile=projectRuleProfile(questionnaire,a.revision);
   const permission=createDefaultPermission({actor:a.owner,allowedOrigin:d.domain,
    expiresAt:permissionExpiry(d.permissionUntil),profile:'public-read-only'});
   permission.maxPages=d.paths.length;
   const engagement=createEngagement({tenantId:'qa-onboarding',engagementId:a.id,storeName:d.company,
    targetUrl:d.domain,environment:'staging',locale:d.language});
   const decision=createDecision({actor:a.owner,role:'owner',action:'scope-attested',version:a.revision});
   const digest=sha(JSON.stringify({data:d,draftDigest:draft.digest,offerDigest:offer.digest,owner:a.owner,ruleProfileDigest:ruleProfile.digest}));
   const scope=scopeFor(a),challenge=issueDomainChallenge({scope,draft,signerId:signer.id,privateKey:signer.privateKey,ttlMs:86400000});
   Object.assign(a,{data:d,draft,offer,digest,challenge,permission,engagement,decision,ruleProfile,state:'awaiting_dns',
    consent:{kind:'email_session_attestation',email:a.owner,at:Date.now(),digest,
     authority:true,privateStaging:true,scopeAndExclusions:true}});
   notify(a.owner,a.id,'Scope submitted. Add the DNS TXT record shown in the portal to verify your staging domain.');
   return write(a,'scope_submitted');});
 }
 async function verifyDns(id,actor,signer,resolver){
  const a=load(id,actor);
  if(!['awaiting_dns','intake_complete','ready_for_configuration'].includes(a.state))fail('DNS_STATE_INVALID',409);
  const previous=a.state;
  if(Date.parse(a.permission?.expiresAt||'')<=Date.now())fail('PERMISSION_EXPIRED',409);
  if(a.challenge.payload.expiresAt<=Date.now()){
   if(previous!=='awaiting_dns')fail('REOPEN_REQUIRED',409);
   const challenge=issueDomainChallenge({scope:scopeFor(a),draft:a.draft,signerId:signer.id,privateKey:signer.privateKey,ttlMs:86400000});
   tx(()=>{a.challenge=challenge;a.state='awaiting_dns';delete a.domainProof;delete a.domainSource;write(a,'challenge_renewed');});
   return a;
  }
  let proof;
  try{proof=await verifyDomainChallenge({scope:scopeFor(a),draft:a.draft,signerId:signer.id,privateKey:signer.privateKey,challenge:a.challenge,resolver});}
  catch(e){if(['DOMAIN_DNS_UNAVAILABLE','DOMAIN_DNS_CHALLENGE_MISSING'].includes(e.message))fail(e.message,409);throw e;}
  return tx(()=>{a.domainProof=proof.domainProof;a.domainSource=proof.domainSource.toString('base64');
   a.state=previous==='awaiting_dns'?'intake_export_pending':previous;return write(a,'domain_verified');});
 }
 function approve(id,actor,version,selectors,review){
  if(actor?.role!=='operator')fail('FORBIDDEN',403);
  return tx(()=>{const a=load(id,actor);
   if(a.version!==version)fail('VERSION_CONFLICT',409);
   if(Date.parse(a.permission?.expiresAt||'')<=Date.now())fail('PERMISSION_EXPIRED',409);
   if(a.state!=='intake_complete'||!a.domainProof||a.domainProof.payload.expiresAt<=Date.now()||
    a.consent?.digest!==a.digest)fail('FRESH_DOMAIN_AND_CONSENT_REQUIRED',409);
   validateSelectors(selectors,a.data.journeys);
   if(review?.selectorsReviewed!==true||review?.businessReviewed!==true)fail('TECHNICAL_REVIEW_REQUIRED');
   Object.assign(a,{selectors,approval:{actor:'operator',at:Date.now(),digest:a.digest,
    selectorsDigest:sha(JSON.stringify(selectors)),selectorsReviewed:true,businessReviewed:true},state:'export_pending'});
   return write(a,'operator_approved');});
 }
 function markExport(id,version){
  return tx(()=>{const a=load(id,{role:'operator'});if(Date.parse(a.permission?.expiresAt||'')<=Date.now())fail('PERMISSION_EXPIRED',409);
   if(a.version!==version||!['intake_export_pending','export_pending'].includes(a.state))fail('VERSION_CONFLICT',409);
   a.state=a.state==='intake_export_pending'?'intake_complete':'ready_for_configuration';
   notify(a.owner,a.id,a.state==='intake_complete'?'Your onboarding intake is complete.':'Your technical configuration is prepared.');
   return write(a,'private_bundle_published');});
 }
 function reopen(id,actor,version){
  return tx(()=>{const a=load(id,actor);if(a.version!==version)fail('VERSION_CONFLICT',409);
   if(actor?.role!=='operator'&&!(actor?.role==='client'&&['awaiting_dns','intake_complete','expired','revoked'].includes(a.state)))fail('FORBIDDEN',403);
   if(!['awaiting_dns','intake_export_pending','intake_complete','export_pending','ready_for_configuration','certified','expired','revoked'].includes(a.state))fail('INVALID_STATE',409);
   for(const k of ['draft','digest','challenge','domainProof','domainSource','consent','approval','selectors','certification','permission','engagement','decision','ruleProfile','revocation'])delete a[k];
   a.data.authority=false;a.data.privateStaging=false;a.data.scopeAndExclusions=false;
   a.state='draft';return write(a,'reopened');});
 }
 function revoke(id,actor,version){
  if(!actor||!['client','operator'].includes(actor.role))fail('FORBIDDEN',403);
  return tx(()=>{const a=load(id,actor);if(a.version!==version)fail('VERSION_CONFLICT',409);
   if(!['awaiting_dns','intake_export_pending','intake_complete','export_pending','ready_for_configuration','certified'].includes(a.state))
    fail('INVALID_STATE',409);
   a.state='revoked';if(a.permission){a.permission.status='REVOKED';a.permission.revokedAt=new Date().toISOString();}
   a.revocation=createDecision({actor:actor.subject,role:actor.role,action:'scope-revoked',version:a.revision});
   notify(a.owner,a.id,'The onboarding permission was revoked. No execution is authorized.');
   return write(a,'permission_revoked');});
 }
 function expireDue(now=Date.now()){
  const rows=all("SELECT id FROM apps WHERE json_extract(record,'$.permission.expiresAt')<=? AND json_extract(record,'$.state') IN ('awaiting_dns','intake_export_pending','intake_complete','export_pending','ready_for_configuration','certified') LIMIT 100",new Date(now).toISOString());
  for(const row of rows)tx(()=>{const a=load(row.id,{role:'operator'});a.state='expired';write(a,'permission_expired');});
 }
 function archive(id,actor,version){
  if(actor?.role!=='operator')fail('FORBIDDEN',403);
  return tx(()=>{const a=load(id,actor);if(a.version!==version)fail('VERSION_CONFLICT',409);
   if(a.state==='archived')fail('INVALID_STATE',409);
   a.state='archived';a.archivedAt=Date.now();a.purgeAt=a.archivedAt+30*86400000;
   notify(a.owner,a.id,'Your application was archived. Its private onboarding files are scheduled for deletion after 30 days.');
   return write(a,'archived');});
 }
 function archivedDue(now=Date.now()){
  return all("SELECT id FROM apps WHERE json_extract(record,'$.state')='archived' AND json_extract(record,'$.purgeAt')<=? LIMIT 20",now).map(r=>r.id);
 }
 function purge(id,version,now=Date.now()){
  return tx(()=>{const a=load(id,{role:'operator'});
   if(a.version!==version||a.state!=='archived'||a.purgeAt>now)fail('PURGE_NOT_ALLOWED',409);
   run('DELETE FROM mail WHERE body LIKE ?','%Application: '+id+'%');
   run('DELETE FROM job_errors WHERE app=?',id);run('DELETE FROM dns_attempts WHERE app=?',id);
   run('DELETE FROM consent_history WHERE app=?',id);
   run('DELETE FROM events WHERE app=?',id);run('DELETE FROM apps WHERE id=?',id);
  });
 }
 function certify(id,actor,version,representative){
  if(actor?.role!=='operator')fail('FORBIDDEN',403);
  return tx(()=>{const a=load(id,actor);if(a.version!==version)fail('VERSION_CONFLICT',409);
   if(Date.parse(a.permission?.expiresAt||'')<=Date.now())fail('PERMISSION_EXPIRED',409);
   if(a.state!=='ready_for_configuration'||!a.domainProof)fail('INVALID_STATE',409);
   const result=verifyAcceptance(scopeFor(a),a.draft,{representative,domainProof:a.domainProof,domainSource:Buffer.from(a.domainSource,'base64'),scopeDigest:a.digest});
   const record={version:1,at:result.at,scope:scopeFor(a),owner:a.owner,data:a.data,
    digest:a.digest,draft:a.draft,offer:a.offer,ruleProfile:a.ruleProfile,
    domainSource:a.domainSource,proofs:{domain:a.domainProof,representative}};
   run('INSERT INTO consent_history(app,revision,record) VALUES(?,?,?)',a.id,a.revision,JSON.stringify(record));
   a.certification=result;a.state='certified';return write(a,'independent_certification');});
 }
 function claimMail(now=Date.now()){
  return tx(()=>{const r=get('SELECT * FROM mail WHERE attempts<8 AND next<=? AND lease<=? ORDER BY next LIMIT 1',now,now);
   if(!r)return null;run('UPDATE mail SET lease=? WHERE id=?',now+60000,r.id);return r;});
 }
 function finishMail(id,ok,attempts,now=Date.now()){
  if(ok)run('DELETE FROM mail WHERE id=?',id);
  else run('UPDATE mail SET attempts=?,next=?,lease=0 WHERE id=?',attempts+1,now+Math.min(3600000,15000*2**Math.min(attempts,8)),id);
 }
 function pendingStates(state){
  return all("SELECT a.id FROM apps a LEFT JOIN dns_attempts d ON d.app=a.id WHERE json_extract(a.record,'$.state')=? ORDER BY COALESCE(d.at,0),a.updated LIMIT 20",state).map(r=>r.id);
 }
 function dnsAttempt(id,now=Date.now()){run('INSERT OR REPLACE INTO dns_attempts VALUES(?,?)',id,now);}
 function retryMail(){
  return tx(()=>{let retried=0;
   for(const m of all('SELECT * FROM mail WHERE attempts>=8 LIMIT 100')){
    if(!validMail(m)){run('DELETE FROM mail WHERE id=?',m.id);continue;}
    run('UPDATE mail SET attempts=0,next=?,lease=0 WHERE id=?',Date.now(),m.id);retried++;
   }return retried;});
 }
 function jobError(id,stage,code){
  run('INSERT OR REPLACE INTO job_errors VALUES(?,?,?,?)',id,stage,/^[A-Z][A-Z0-9_]{2,100}$/.test(code)?code:'JOB_FAILED',Date.now());
 }
 function clearJobError(id,stage){run('DELETE FROM job_errors WHERE app=? AND stage=?',id,stage);}
 function jobErrors(){return all('SELECT * FROM job_errors ORDER BY at DESC LIMIT 100');}
 function mailHealth(){return get('SELECT count(*) AS pending,coalesce(sum(attempts>=8),0) AS failed FROM mail');}
 function validMail(m,now=Date.now()){
  const token=m.body.match(/\/#verify=([A-Za-z0-9_-]{43})/);
  return !token||!!get('SELECT 1 FROM tokens WHERE hash=? AND expires>?',sha(token[1]),now);
 }
 function cleanup(now=Date.now()){
  tx(()=>{run('DELETE FROM tokens WHERE expires<=?',now);run('DELETE FROM sessions WHERE expires<=?',now);
   run('DELETE FROM rate WHERE until<=?',now);
   for(const m of all("SELECT * FROM mail WHERE body LIKE '%/#verify=%' AND attempts>=8 LIMIT 1000"))
    if(!validMail(m,now))run('DELETE FROM mail WHERE id=?',m.id);});
 }
 return {db,close:()=>db.close(),rate,loginRequest,session,consume,auth,logout,load,history,list,create,save,submit,verifyDns,approve,
  markExport,reopen,revoke,inviteColleague,colleagueQuestion,answerColleague,expireDue,archive,archivedDue,purge,certify,claimMail,finishMail,pendingStates,dnsAttempt,jobError,clearJobError,jobErrors,retryMail,mailHealth,validMail,cleanup};
}
function domainOrigin(raw,strict){
 let u;try{u=new URL(raw);}catch{if(strict)fail('INVALID_DOMAIN');return str(raw,300)?raw:'';}
 if(u.protocol!=='https:'||u.username||u.password||u.port||u.search||u.hash||u.pathname!=='/'||
  !u.hostname.includes('.')||/^\d+\.\d+\.\d+\.\d+$/.test(u.hostname)||u.hostname.includes(':')){
  if(strict)fail('INVALID_DOMAIN');return str(raw,300)?raw:'';
 }
 return u.origin;
}
function normalize(input,strict){
 if(!keys(input,['company','contact','role','domain','paths','skus','journeys','language','retests','timezone','access','secretReference',
  'authority','privateStaging','scopeAndExclusions','permissionUntil','rules']))fail('INVALID_FIELDS');
 const text=(v,n=160)=>str(v,n)?v.trim():'';
 const lines=(v,max)=>Array.isArray(v)&&v.length<=max&&v.every(x=>str(x,300))?[...new Set(v.map(x=>x.trim()).filter(Boolean))]:[];
 const d={company:text(input.company),contact:text(input.contact),role:text(input.role),
  domain:domainOrigin(text(input.domain,300),strict),paths:lines(input.paths,30),skus:lines(input.skus,5),
  journeys:[],language:['el','en'].includes(input.language)?input.language:'el',
  retests:input.retests===0?0:1,timezone:text(input.timezone,80)||'UTC',
  access:['public-staging','test-account'].includes(input.access)?input.access:'public-staging',
  secretReference:text(input.secretReference,72),
  permissionUntil:text(input.permissionUntil,10),
  rules:plain(input.rules)&&Object.keys(input.rules).every(k=>RULE_FIELDS.includes(k))?{...input.rules}:{},
  authority:input.authority===true,privateStaging:input.privateStaging===true,scopeAndExclusions:input.scopeAndExclusions===true};
 if(Array.isArray(input.journeys)&&input.journeys.length<=3){
  d.journeys=input.journeys.map(j=>{
   if(!keys(j,['id','path','sku','variant','quantity','subtotal']))fail('INVALID_JOURNEY');
   return {id:text(j.id,64),path:text(j.path,300),sku:text(j.sku,64),variant:text(j.variant,80),
    quantity:Number.isSafeInteger(j.quantity)?j.quantity:0,subtotal:text(j.subtotal,20)};
  });
 }
 try{buildRuleQuestionnaire({tenantId:'qa-onboarding',orderId:'validation'},[],
  {currency:'EUR',precision:2,...d.rules});}catch{fail('INVALID_BUSINESS_RULES');}
 if(!strict)return d;
 if(d.journeys.length!==1||d.retests!==1)fail('FIRST_CLIENT_SCOPE_UNSUPPORTED');
 permissionExpiry(d.permissionUntil);
 rulesFor(d,'validation');
 if(!d.company||!d.contact||!d.role||!d.domain||!d.authority||!d.privateStaging||!d.scopeAndExclusions||
  !d.paths.length||!d.skus.length||!d.journeys.length||
  !['public-staging','test-account'].includes(input.access)||!['el','en'].includes(input.language)||
  ![0,1].includes(input.retests))fail('REQUIRED_FIELDS');
 try{new Intl.DateTimeFormat('en',{timeZone:d.timezone}).format();}catch{fail('INVALID_TIMEZONE');}
 if(d.access==='test-account'&&!/^secret:[a-z0-9_-]{1,64}$/.test(d.secretReference))fail('SECRET_REFERENCE_REQUIRED');
 if(d.secretReference&&!/^secret:[a-z0-9_-]{1,64}$/.test(d.secretReference))fail('INVALID_SECRET_REFERENCE');
 const validPath=s=>{
  if(!s.startsWith('/')||s.startsWith('//')||/[?#\\\x00-\x20]/.test(s))return false;
  try{return new URL(s,d.domain).origin===d.domain;}catch{return false;}
 };
 if(!d.paths.every(validPath)||!d.skus.every(s=>/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(s)))fail('INVALID_SCOPE');
 if(new Set(d.journeys.map(j=>j.id)).size!==d.journeys.length||d.journeys.some(j=>
  !/^[a-z0-9][a-z0-9_-]{0,63}$/.test(j.id)||!validPath(j.path)||!d.paths.includes(j.path)||
  !d.skus.includes(j.sku)||!j.variant||!Number.isSafeInteger(j.quantity)||j.quantity<1||j.quantity>100||
  !/^(0|[1-9]\d{0,6})\.\d{2}$/.test(j.subtotal)))fail('INVALID_JOURNEY');
 return d;
}
function questionScope(d,field){
 return sha(JSON.stringify({company:d.company||'',domain:d.domain||'',field,value:d.rules?.[field]??null}));
}
function permissionExpiry(date){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date||''))fail('INVALID_PERMISSION_EXPIRY');
 const ms=Date.parse(date+'T23:59:59Z');
 if(!Number.isFinite(ms)||new Date(ms).toISOString().slice(0,10)!==date||
  ms<=Date.now()||ms>Date.now()+31*86400000)fail('INVALID_PERMISSION_EXPIRY');
 return new Date(ms).toISOString();
}
function rulesFor(d,id){
 let q;try{q=buildRuleQuestionnaire({tenantId:'qa-onboarding',orderId:id},[],
  {currency:'EUR',precision:2,...d.rules});}catch{fail('INVALID_BUSINESS_RULES');}
 if(Object.keys(q.questions).length||(d.rules.shippingEnabled===true&&typeof d.rules.freeShippingEnabled!=='boolean'))fail('INCOMPLETE_BUSINESS_RULES');
 return q;
}
function makeDraft(d,revision){
 try{return draftIntake({domain:d.domain,urls:d.paths.map(p=>new URL(p,d.domain).href),skus:d.skus,
  journeys:d.journeys.map(j=>j.id),language:d.language,currency:'EUR',environment:'staging',retests:d.retests,
  ...(d.secretReference?{secretReference:d.secretReference}:{})},revision);}
 catch{fail('CONTRACT_VALIDATION_FAILED');}
}
export function scopeFor(a){return {tenantId:'qa-onboarding',orderId:a.id,runId:'r'+a.revision};}
export function validateSelectors(s,journeys){
 if(!plain(s)||Object.keys(s).length!==journeys.length)fail('SELECTORS_REQUIRED');
 for(const j of journeys){
  const v=s[j.id];
  if(!plain(v)||Object.keys(v).sort().join(',')!==[...SELECTORS].sort().join(',')||
   SELECTORS.some(k=>!str(v[k],500)||!v[k].trim()||/\bTODO\b|[\r\n]/i.test(v[k])))fail('SELECTORS_REQUIRED');
 }
}
export function proofRequest(a){
 if(!a.domainProof||!a.draft)fail('PROOF_UNAVAILABLE',409);
 return {scope:scopeFor(a),draft:a.draft,domainProof:a.domainProof,domainSource:a.domainSource,
  scopeDigest:a.digest,
  representativeSourceSha256:sha(signingBytes({domainProof:a.domainProof.payload,scopeDigest:a.digest}))};
}
export function exportFiles(a){
 if(!a.approval||a.approval.digest!==a.digest)fail('APPROVAL_REQUIRED',409);
 validateSelectors(a.selectors,a.data.journeys);
 const d=a.data,date=new Date(a.consent.at).toISOString().slice(0,10),revision='v'+a.revision;
 const sites={sites:[{name:a.id+' (staging)',baseURL:d.domain,checkoutScope:{clientId:a.id,environment:'staging',revision,
  journeys:d.journeys.map(j=>({...j,required:true,currency:'EUR',approvedOn:date,selectors:a.selectors[j.id]}))}}]};
 const pilot={clientId:a.id,environment:'staging',revision,consent:{customerConsented:true,privateStaging:true},
  agreedJourneys:d.journeys.map(j=>j.id),completedJourneys:[],blockedJourneys:[],findings:[],
  timeline:{agreedAt:new Date(a.consent.at).toISOString(),deliveredAt:null},retest:null,ownerExplainedOutOfCoverage:null};
 const receipt={version:1,id:a.id,revision:a.revision,digest:a.digest,draft:a.draft,consent:a.consent,
  approval:a.approval,domainProof:a.domainProof,domainSource:a.domainSource,ruleProfile:a.ruleProfile,permission:a.permission,
  offer:a.offer,invoiceDraft:invoiceMetadataDraft(a.offer),
  executionAuthorized:false,independentCertification:'pending'};
 return {'sites.json':sites,'pilot.json':pilot,'onboarding-receipt.json':receipt};
}


export function intakeFile(a){
 if(!a.draft||a.consent?.digest!==a.digest||!a.domainProof)fail('INTAKE_EVIDENCE_REQUIRED',409);
 return {version:1,id:a.id,revision:a.revision,digest:a.digest,data:a.data,
  draft:a.draft,offer:a.offer,invoiceDraft:invoiceMetadataDraft(a.offer),consent:a.consent,scope:scopeFor(a),domainProof:a.domainProof,domainSource:a.domainSource,
  permission:a.permission,engagement:a.engagement,decision:a.decision,ruleProfile:a.ruleProfile,
  executionAuthorized:false,independentCertification:'pending'};
}
