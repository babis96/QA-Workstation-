import { DatabaseSync } from 'node:sqlite';
import { createHash,randomBytes,randomUUID,timingSafeEqual } from 'node:crypto';
import { privateFile } from './private-files.mjs';
import { verifyToken } from './auth.mjs';
import { assertAdmission,digest,identifier,profileFor,documentTargets } from './contracts.mjs';
import { assertFixtureTarget } from '../qbe-execution-gateway.mjs';
import { createEngagement,transitionEngagement,assertEngagementCurrent } from './managed-engagement.mjs';
import { buildReport } from './evidence.mjs';
import { assessProspect,demonstratedClaims,normalizeProspect,marketCatalog,buildScopedOffer } from './market.mjs';
import { compareReports } from './report-export.mjs';
import { prepareProspectImport } from './market-import.mjs';
import { studioVersion,verifyStudioVersion } from './studio-library.mjs';
import { visualBytes,visualContext,visualProposal,reviewVisual,compareVisual } from './visual-library.mjs';
import { requirementVersion,verifyRequirement,requirementCoverage } from './requirements-catalog.mjs';
import { restAuthorization,publicRestAuthorization } from './rest-authorization.mjs';
import { createExploration,verifyExploration,changeExploration,explorationDraft,explorationElapsed,accessibilityProgress } from './exploration.mjs';
import { selectorProposal,verifySelectorProposal,selectorDraft } from './selector-review.mjs';

const hash=s=>createHash('sha256').update(s).digest('hex');
const validHash=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const positive=n=>Number.isSafeInteger(n)&&n>0;
const json=JSON.stringify;
const parse=s=>s===null?null:JSON.parse(s);
const schema=`
CREATE TABLE IF NOT EXISTS plans(
 tenant TEXT,project TEXT,digest TEXT,payload TEXT NOT NULL,author TEXT NOT NULL,
 PRIMARY KEY(tenant,project,digest));
CREATE TABLE IF NOT EXISTS plan_retention(
 tenant TEXT,project TEXT,digest TEXT,expires INTEGER NOT NULL,PRIMARY KEY(tenant,project,digest));
CREATE TABLE IF NOT EXISTS runs(
 tenant TEXT,project TEXT,id TEXT,plan TEXT NOT NULL,state TEXT NOT NULL,rev INTEGER NOT NULL,
 author TEXT NOT NULL,retention INTEGER NOT NULL,lease_hash TEXT,lease_owner TEXT,lease_until INTEGER,
 runner TEXT,report TEXT,report_digest TEXT,expires INTEGER,reviewer TEXT,
 PRIMARY KEY(tenant,project,id));
CREATE TABLE IF NOT EXISTS evidence(
 tenant TEXT,project TEXT,run TEXT,id TEXT,source_digest TEXT NOT NULL,
 content TEXT,content_digest TEXT NOT NULL,expires INTEGER NOT NULL,
 PRIMARY KEY(tenant,project,run,id));
CREATE TABLE IF NOT EXISTS deliveries(
 tenant TEXT,project TEXT,id TEXT,run TEXT NOT NULL,recipient TEXT NOT NULL,
 report_digest TEXT NOT NULL,expires INTEGER NOT NULL,revoked INTEGER NOT NULL DEFAULT 0,
 PRIMARY KEY(tenant,project,id));
CREATE TABLE IF NOT EXISTS rest_grants(
 tenant TEXT,project TEXT,id TEXT,payload TEXT NOT NULL,PRIMARY KEY(tenant,project,id));
CREATE TABLE IF NOT EXISTS rest_calls(
 tenant TEXT,project TEXT,grant_id TEXT,run TEXT,path TEXT,at INTEGER NOT NULL,
 PRIMARY KEY(tenant,project,grant_id,run,path));
CREATE TABLE IF NOT EXISTS revoked_tokens(
 tenant TEXT,project TEXT,jti TEXT,PRIMARY KEY(tenant,project,jti));
CREATE TABLE IF NOT EXISTS revoked_grants(
 tenant TEXT,project TEXT,id TEXT,PRIMARY KEY(tenant,project,id));
CREATE TABLE IF NOT EXISTS prospects(
 tenant TEXT,project TEXT,id TEXT,rev INTEGER NOT NULL,payload TEXT NOT NULL,
 PRIMARY KEY(tenant,project,id));
CREATE TABLE IF NOT EXISTS engagements(
 tenant TEXT,project TEXT,id TEXT,rev INTEGER NOT NULL,payload TEXT NOT NULL,PRIMARY KEY(tenant,project,id));
CREATE TABLE IF NOT EXISTS visual_baselines(
 tenant TEXT,project TEXT,id TEXT,rev INTEGER,payload TEXT NOT NULL,png BLOB NOT NULL,
 author TEXT NOT NULL,state TEXT NOT NULL,reviewer TEXT,created INTEGER NOT NULL,
 PRIMARY KEY(tenant,project,id,rev));
CREATE TABLE IF NOT EXISTS visual_comparisons(
 tenant TEXT,project TEXT,id TEXT,receipt TEXT NOT NULL,current_png BLOB NOT NULL,expires INTEGER NOT NULL,
 PRIMARY KEY(tenant,project,id));
CREATE TABLE IF NOT EXISTS requirements(
 tenant TEXT,project TEXT,id TEXT,rev INTEGER,payload TEXT NOT NULL,created INTEGER NOT NULL,
 PRIMARY KEY(tenant,project,id,rev));
CREATE TABLE IF NOT EXISTS studio_versions(
 tenant TEXT,project TEXT,id TEXT,rev INTEGER,payload TEXT NOT NULL,state TEXT NOT NULL,
 reviewer TEXT,created INTEGER NOT NULL,reviewed INTEGER,PRIMARY KEY(tenant,project,id,rev));
CREATE TABLE IF NOT EXISTS exploration_versions(
 tenant TEXT,project TEXT,id TEXT,rev INTEGER,payload TEXT NOT NULL,PRIMARY KEY(tenant,project,id,rev));
CREATE TABLE IF NOT EXISTS selector_proposals(
 tenant TEXT,project TEXT,id TEXT,payload TEXT NOT NULL,state TEXT NOT NULL,reviewer TEXT,
 PRIMARY KEY(tenant,project,id));
CREATE TABLE IF NOT EXISTS disabled(
 tenant TEXT,project TEXT,PRIMARY KEY(tenant,project));
CREATE TABLE IF NOT EXISTS audit(
 tenant TEXT,project TEXT,seq INTEGER,at INTEGER NOT NULL,actor TEXT NOT NULL,
 event TEXT NOT NULL,details TEXT NOT NULL,previous TEXT NOT NULL,hash TEXT NOT NULL,
 PRIMARY KEY(tenant,project,seq));
PRAGMA user_version=7;`;

export function openWorkspaceStore({file,key,clock=Date.now}){
  if(!Buffer.isBuffer(key)||key.length<32||key.length>64)throw Error('UQA_AUTH_KEY');
  privateFile(file,{createParent:true,createFile:true});
  const db=new DatabaseSync(file);
  db.exec('PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL; PRAGMA secure_delete=ON;');
  const version=db.prepare('PRAGMA user_version').get().user_version;
  if(version>7){db.close();throw Error('UQA_STORE_VERSION');}
  db.exec(schema);
  // Existing local plans receive a bounded retention window on first upgrade.
  db.prepare('INSERT OR IGNORE INTO plan_retention SELECT tenant,project,digest,? FROM plans').run(clock()+86400000);
  const statement=sql=>db.prepare(sql);
  function tx(fn){
    db.exec('BEGIN IMMEDIATE');
    try{const value=fn();db.exec('COMMIT');return value;}
    catch(e){db.exec('ROLLBACK');throw e;}
  }
  function auth(token,allowed){
    const c=verifyToken(key,token,clock());
    if(!allowed.includes(c.role)||
      statement('SELECT 1 FROM disabled WHERE tenant=? AND project=?').get(c.tenant,c.project)||
      statement('SELECT 1 FROM revoked_tokens WHERE tenant=? AND project=? AND jti=?').get(c.tenant,c.project,c.jti))
      throw Error('UQA_AUTH_DENIED');
    return c;
  }
  const scope=c=>[c.tenant,c.project];
  function event(c,name,details={}){
    const prior=statement('SELECT seq,hash FROM audit WHERE tenant=? AND project=? ORDER BY seq DESC LIMIT 1').get(...scope(c));
    const entry={tenant:c.tenant,project:c.project,seq:(prior?.seq||0)+1,at:clock(),actor:c.subject,
      event:name,details,previous:prior?.hash||'0'.repeat(64)};
    statement('INSERT INTO audit VALUES(?,?,?,?,?,?,?,?,?)').run(...scope(c),entry.seq,entry.at,entry.actor,
      name,json(details),entry.previous,digest(entry));
  }
  function runRow(c,id){
    identifier(id);
    const r=statement('SELECT * FROM runs WHERE tenant=? AND project=? AND id=?').get(...scope(c),id);
    if(!r)throw Error('UQA_RUN_NOT_FOUND');return r;
  }
  function planRow(c,hash){
    if(!validHash(hash))throw Error('UQA_PLAN');
    const p=statement('SELECT payload FROM plans WHERE tenant=? AND project=? AND digest=?').get(...scope(c),hash);
    if(!p)throw Error('UQA_PLAN_NOT_FOUND');return parse(p.payload);
  }
  function restGrant(c,id){
    const row=statement('SELECT payload FROM rest_grants WHERE tenant=? AND project=? AND id=?').get(...scope(c),id);
    if(!row)throw Error('UQA_REST_GRANT_REQUIRED');return parse(row.payload);
  }
  function validatePlan(c,p){
    if(!p||p.schema!==1||p.grant?.tenant!==c.tenant||p.grant?.project!==c.project||
      !['fixture','staging'].includes(p.grant.environment)||p.costCents!==0)throw Error('UQA_PLAN_SCOPE');
    const {digest:hash,...body}=p;
    if(!validHash(hash)||hash!==digest(body))throw Error('UQA_PLAN_CHANGED');
    profileFor(p.profile.kind,p.profile.version);
    if(p.grant.environment==='fixture')assertFixtureTarget(p.grant.origin);
    else{
      const registered=restGrant(c,p.grant.id);
      const api=registered.purpose==='api',web=registered.purpose==='web-source';
      if(digest(registered.grant)!==digest(p.grant)||!(api||web)||
        (api?p.profile.kind!=='api':!['website','commerce','saas','cms','booking','helpdesk','lms'].includes(p.profile.kind))||
        p.cases.some(x=>!x.executable||!(api?['rest']:['source-document','site-discovery']).includes(x.capability)||x.steps.some(s=>s.action!=='read'||
          !(api?['status','schemaMismatches']:x.capability==='site-discovery'?['discoveryMismatches']:documentTargets).includes(s.target))))
        throw Error('UQA_REST_SCOPE');
    }
    if(statement('SELECT 1 FROM revoked_grants WHERE tenant=? AND project=? AND id=?')
      .get(...scope(c),p.grant.id))throw Error('UQA_GRANT_REVOKED');
    for(const item of p.cases){
      if(item.studioSource===undefined)continue;
      const v=item.studioSource;
      if(item.capability!=='studio'||!v||typeof v!=='object'||Array.isArray(v)||
        Object.keys(v).sort().join(',')!=='digest,id,revision'||
        typeof v.id!=='string'||!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(v.id)||
        !positive(v.revision)||v.revision>9999||!validHash(v.digest))throw Error('UQA_STUDIO_SOURCE');
      const row=statement('SELECT payload,state FROM studio_versions WHERE tenant=? AND project=? AND id=? AND rev=?')
        .get(...scope(c),v.id,v.revision);
      if(!row||row.state!=='approved')throw Error('UQA_STUDIO_SOURCE');
      const saved=verifyStudioVersion(parse(row.payload));
      if(saved.digest!==v.digest||digest(saved.scenario)!==digest(item.scenario))
        throw Error('UQA_STUDIO_SOURCE');
    }
    const executable=p.cases.filter(x=>x.executable);
    if(!executable.length)throw Error('UQA_PLAN_EMPTY');
    for(const item of executable)for(const step of item.steps)
      assertAdmission(p,p.grant,{url:p.grant.origin+item.path,action:step.action,now:clock()});
    return p;
  }
  function revision(r,expected){
    if(!Number.isSafeInteger(expected)||r.rev!==expected)throw Error('UQA_RUN_CONFLICT');
  }
  function lease(c,r,secret){
    if(r.state!=='running'||r.lease_owner!==c.subject||!positive(r.lease_until)||clock()>=r.lease_until||
      typeof secret!=='string'||!/^[a-f0-9]{64}$/.test(secret)||!r.lease_hash||
      !timingSafeEqual(Buffer.from(hash(secret),'hex'),Buffer.from(r.lease_hash,'hex')))
      throw Error('UQA_LEASE_DENIED');
    validatePlan(c,planRow(c,r.plan));
  }
  function purge(c,explicit=false){
    const now=clock();
    statement('DELETE FROM visual_comparisons WHERE tenant=? AND project=? AND expires<=?').run(...scope(c),now);
    const e=statement('UPDATE evidence SET content=NULL WHERE tenant=? AND project=? AND expires<=? AND content IS NOT NULL')
      .run(...scope(c),now).changes;
    const r=statement("UPDATE runs SET report=NULL,state='expired',rev=rev+1 WHERE tenant=? AND project=? AND expires<=? AND report IS NOT NULL")
      .run(...scope(c),now).changes;
    statement('UPDATE deliveries SET revoked=1 WHERE tenant=? AND project=? AND expires<=?').run(...scope(c),now);
    let plans=0,abandoned=0;
    for(const p of statement('SELECT digest FROM plan_retention WHERE tenant=? AND project=? AND expires<=?').all(...scope(c),now)){
      const retained=statement('SELECT 1 FROM runs WHERE tenant=? AND project=? AND plan=? AND report IS NOT NULL AND expires>?')
        .get(...scope(c),p.digest,now);
      if(retained)continue;
      abandoned+=Number(statement("UPDATE runs SET state='expired',rev=rev+1,lease_hash=NULL,lease_owner=NULL,lease_until=NULL WHERE tenant=? AND project=? AND plan=? AND state IN ('queued','running')")
        .run(...scope(c),p.digest).changes);
      plans+=Number(statement('DELETE FROM plans WHERE tenant=? AND project=? AND digest=?').run(...scope(c),p.digest).changes);
      statement('DELETE FROM plan_retention WHERE tenant=? AND project=? AND digest=?').run(...scope(c),p.digest);
    }
    if(explicit||e||r||plans||abandoned)event(c,'retention_purged',{evidence:e,runs:r,plans,abandoned});
    return {evidence:e,runs:r};
  }
  function publicRun(r){
    const visible=r.expires===null||clock()<r.expires;
    return {id:r.id,planDigest:r.plan,state:r.state,revision:r.rev,author:r.author,runner:r.runner,
      reviewer:r.reviewer,leaseUntil:r.lease_until,reportDigest:r.report_digest,expiresAt:r.expires,
      report:visible?parse(r.report):null};
  }
  function proofs(c,ids){
    const result=[];
    for(const id of ids){
      identifier(id);
      const r=statement('SELECT * FROM runs WHERE tenant=? AND project=? AND id=?').get(...scope(c),id);
      if(!r||!['approved','delivered'].includes(r.state)||!r.reviewer||!r.report||clock()>=r.expires)continue;
      const report=parse(r.report),plan=planRow(c,r.plan);
      // Prospect proofs currently describe only the controlled demonstration environment.
      if(report.environment!=='fixture')continue;
      if(digest(report)!==r.report_digest||report.cleanup!=='clean'||
        report.summary.counts.PASS<1||report.summary.counts.PASS!==report.summary.total)continue;
      const valid=report.results.every(row=>row.evidence.length&&row.evidence.every(eid=>{
        const e=statement('SELECT content,content_digest,expires FROM evidence WHERE tenant=? AND project=? AND run=? AND id=?')
          .get(...scope(c),id,eid);
        return e&&e.content&&clock()<e.expires&&digest(parse(e.content))===e.content_digest;
      }));
      if(valid)result.push({id,reportDigest:r.report_digest,expiresAt:r.expires,claims:demonstratedClaims(plan,report)});
    }
    return result;
  }
  function prospectView(c,row){
    const p=parse(row.payload),verified=proofs(c,p.proofRuns);
    return {...p,revision:row.rev,assessment:{...assessProspect(p,verified,clock()),
      unavailableProofRuns:p.proofRuns.filter(id=>!verified.some(v=>v.id===id))}};
  }
  return Object.freeze({
    identity(token){return tx(()=>{
      const c=auth(token,['owner','operator','runner','reviewer','recipient']);
      return {tenant:c.tenant,project:c.project,subject:c.subject,role:c.role,jti:c.jti,expiresAt:c.expiresAt};
    });},
    registerRestGrant(token,input){return tx(()=>{
      const c=auth(token,['owner']),registered=restAuthorization(input,c,clock()),id=registered.grant.id;
      if(statement('SELECT 1 FROM revoked_grants WHERE tenant=? AND project=? AND id=?').get(...scope(c),id))
        throw Error('UQA_GRANT_REVOKED');
      const old=statement('SELECT payload FROM rest_grants WHERE tenant=? AND project=? AND id=?').get(...scope(c),id);
      if(old){if(digest(parse(old.payload))!==digest(registered))throw Error('UQA_REST_GRANT_CONFLICT');
        return publicRestAuthorization(registered);}
      statement('INSERT INTO rest_grants VALUES(?,?,?,?)').run(...scope(c),id,json(registered));
      event(c,'rest_grant_registered',{grant:id,authorizationDigest:digest(registered),approval:registered.approval});
      return publicRestAuthorization(registered);
    });},
    listRestGrants(token){return tx(()=>{
      const c=auth(token,['owner','operator']);
      return statement('SELECT id,payload FROM rest_grants WHERE tenant=? AND project=?').all(...scope(c))
        .filter(r=>!statement('SELECT 1 FROM revoked_grants WHERE tenant=? AND project=? AND id=?').get(...scope(c),r.id))
        .map(r=>parse(r.payload)).filter(r=>r.grant.expiresAt>clock()).map(publicRestAuthorization);
    });},
    authorizedRestConfig(token,id,secret){return tx(()=>{
      const c=auth(token,['runner']),r=runRow(c,id);lease(c,r,secret);
      const p=planRow(c,r.plan);
      if(p.grant.environment!=='staging')throw Error('UQA_REST_SCOPE');
      return restGrant(c,p.grant.id);
    });},
    reserveRestRequest(token,id,secret,path){return tx(()=>{
      const c=auth(token,['runner']),r=runRow(c,id);lease(c,r,secret);
      const p=planRow(c,r.plan),g=p.grant;
      if(g.environment!=='staging'||!p.cases.some(x=>x.executable&&(
        ['rest','source-document'].includes(x.capability)&&x.path===path||
        x.capability==='site-discovery'&&[...x.scenario.allowedPaths,...x.scenario.sitemaps].includes(path))))
        throw Error('UQA_REST_SCOPE');
      const config=restGrant(c,g.id);
      const count=statement('SELECT COUNT(*) AS n FROM rest_calls WHERE tenant=? AND project=? AND grant_id=?')
        .get(...scope(c),g.id).n;
      if(count>=config.limits.maxRequests)throw Error('UQA_REST_BUDGET');
      const existing=statement('SELECT 1 FROM rest_calls WHERE tenant=? AND project=? AND grant_id=? AND run=? AND path=?')
        .get(...scope(c),g.id,id,path);
      if(existing)throw Error('UQA_REST_REPLAY');
      statement('INSERT INTO rest_calls VALUES(?,?,?,?,?,?)').run(...scope(c),g.id,id,path,clock());
      event(c,'rest_request_reserved',{grant:g.id,run:id,pathDigest:digest(path)});return true;
    });},
    proposeVisual(token,input,expectedRevision){return tx(()=>{
      const c=auth(token,['owner','operator']);identifier(input?.id);
      if(!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(input.id)||!input||Object.keys(input).sort().join(',')!=='context,id,png,policy')throw Error('UQA_VISUAL_INPUT');
      const old=statement('SELECT MAX(rev) AS rev FROM visual_baselines WHERE tenant=? AND project=? AND id=?')
        .get(...scope(c),input.id).rev||0;
      if(!Number.isSafeInteger(expectedRevision)||old!==expectedRevision)throw Error('UQA_VISUAL_CONFLICT');
      const png=visualBytes(input.png),context=visualContext(input.context,c);
      const proposal=visualProposal({png,context,revision:old+1,policy:input.policy});
      statement("INSERT INTO visual_baselines VALUES(?,?,?,?,?,?,?,'pending',NULL,?)")
        .run(...scope(c),input.id,old+1,json(proposal),png,c.subject,clock());
      event(c,'visual_proposed',{id:input.id,revision:old+1,digest:proposal.digest});
      return {id:input.id,revision:old+1,proposal,state:'pending'};
    });},
    getVisual(token,id,rev){return tx(()=>{
      const c=auth(token,['owner','operator','reviewer']);identifier(id);
      if(!positive(rev))throw Error('UQA_VISUAL_INPUT');
      const r=statement('SELECT * FROM visual_baselines WHERE tenant=? AND project=? AND id=? AND rev=?').get(...scope(c),id,rev);
      if(!r)throw Error('UQA_VISUAL_NOT_FOUND');
      const proposal=parse(r.payload),png=Buffer.from(r.png);
      if(hash(png)!==proposal.pngDigest)throw Error('UQA_VISUAL_CHANGED');
      return {id,revision:rev,proposal,png:png.toString('base64'),author:r.author,state:r.state,reviewer:r.reviewer};
    });},
    listVisual(token){return tx(()=>{
      const c=auth(token,['owner','operator','reviewer']);
      return statement('SELECT id,rev,payload,author,state,reviewer FROM visual_baselines WHERE tenant=? AND project=? ORDER BY created DESC,id,rev DESC LIMIT 200')
        .all(...scope(c)).map(r=>({id:r.id,revision:r.rev,proposal:parse(r.payload),author:r.author,state:r.state,reviewer:r.reviewer}));
    });},
    reviewVisual(token,id,rev,hash,decision){return tx(()=>{
      const c=auth(token,['reviewer']);identifier(id);
      if(!positive(rev)||!validHash(hash)||!['approve','reject'].includes(decision))throw Error('UQA_VISUAL_REVIEW');
      const r=statement('SELECT * FROM visual_baselines WHERE tenant=? AND project=? AND id=? AND rev=?').get(...scope(c),id,rev);
      if(!r||r.state!=='pending'||r.author===c.subject)throw Error('UQA_VISUAL_REVIEW');
      const proposal=parse(r.payload);
      if(proposal.digest!==hash)throw Error('UQA_VISUAL_REVIEW');
      reviewVisual(proposal,Buffer.from(r.png),{baselineDigest:hash,reviewer:c.subject});
      const state=decision==='approve'?'approved':'rejected';
      statement('UPDATE visual_baselines SET state=?,reviewer=? WHERE tenant=? AND project=? AND id=? AND rev=?')
        .run(state,c.subject,...scope(c),id,rev);
      event(c,'visual_'+decision,{id,revision:rev,digest:hash});return {id,revision:rev,state,reviewer:c.subject};
    });},
    getVisualComparison(token,id){return tx(()=>{
      const c=auth(token,['owner','operator','reviewer']);
      if(typeof id!=='string'||!/^vc-[a-f0-9-]{36}$/.test(id))throw Error('UQA_VISUAL_INPUT');
      const r=statement('SELECT * FROM visual_comparisons WHERE tenant=? AND project=? AND id=? AND expires>?')
        .get(...scope(c),id,clock());
      if(!r)throw Error('UQA_VISUAL_NOT_FOUND');
      const receipt=parse(r.receipt),png=Buffer.from(r.current_png);
      if(hash(png)!==receipt.currentDigest)throw Error('UQA_VISUAL_CHANGED');
      return {receipt,png:png.toString('base64')};
    });},
    compareVisual(token,id,rev,input){return tx(()=>{
      const c=auth(token,['owner','operator','reviewer']);identifier(id);
      if(!positive(rev)||!input||Object.keys(input).sort().join(',')!=='context,png')throw Error('UQA_VISUAL_INPUT');
      const r=statement('SELECT * FROM visual_baselines WHERE tenant=? AND project=? AND id=? AND rev=?').get(...scope(c),id,rev);
      if(!r||r.state!=='approved')throw Error('UQA_VISUAL_REVIEW');
      const proposal=parse(r.payload),current=visualBytes(input.png),context=visualContext(input.context,c);
      const output=compareVisual(proposal,Buffer.from(r.png),current,context);
      const receipt={id:'vc-'+randomUUID(),baselineId:id,revision:rev,baselineDigest:proposal.digest,
        currentDigest:hash(current),metrics:output.metrics,actor:c.subject,at:clock()};
      statement('INSERT INTO visual_comparisons VALUES(?,?,?,?,?,?)')
        .run(...scope(c),receipt.id,json(receipt),current,clock()+86400000);
      event(c,'visual_compared',{id:receipt.id,baseline:id,revision:rev,currentDigest:receipt.currentDigest});
      return {receipt,heatmap:output.heatmap,overlay:output.overlay};
    });},
    saveRequirement(token,input,expectedRevision){return tx(()=>{
      const c=auth(token,['owner','operator']);identifier(input?.id);
      const old=statement('SELECT MAX(rev) AS rev FROM requirements WHERE tenant=? AND project=? AND id=?')
        .get(...scope(c),input.id).rev||0;
      if(!Number.isSafeInteger(expectedRevision)||old!==expectedRevision)throw Error('UQA_REQUIREMENT_CONFLICT');
      const v=requirementVersion(input,old+1,c.subject);
      statement('INSERT INTO requirements VALUES(?,?,?,?,?,?)').run(...scope(c),v.id,v.revision,json(v),clock());
      event(c,'requirement_saved',{reference:v.reference,digest:v.digest});return v;
    });},
    listRequirements(token){return tx(()=>{
      const c=auth(token,['owner','operator','reviewer']);
      return statement('SELECT payload FROM requirements WHERE tenant=? AND project=? ORDER BY id,rev DESC LIMIT 2000')
        .all(...scope(c)).map(r=>verifyRequirement(parse(r.payload)));
    });},
    requirementTrace(token,selection){return tx(()=>{
      const c=auth(token,['owner','operator','reviewer']);
      const requirements=statement('SELECT payload FROM requirements WHERE tenant=? AND project=? ORDER BY id,rev DESC')
        .all(...scope(c)).map(r=>verifyRequirement(parse(r.payload)));
      const versions=statement("SELECT payload FROM studio_versions WHERE tenant=? AND project=? AND state='approved'")
        .all(...scope(c)).map(r=>({...verifyStudioVersion(parse(r.payload)),state:'approved'}));
      const runs=[];
      for(const row of statement('SELECT id,state,report,report_digest FROM runs WHERE tenant=? AND project=? AND report IS NOT NULL AND expires>? ORDER BY rowid DESC').all(...scope(c),clock())){
        const report=parse(row.report);
        if(digest(report)!==row.report_digest)throw Error('UQA_REPORT_CHANGED');
        for(const result of report.results)if(result.studioSource)
          runs.push({id:row.id,state:row.state,build:report.build,source:result.studioSource,verdict:result.verdict});
      }
      return requirementCoverage(requirements,versions,runs,selection);
    });},
    proposeSelector(token,input){return tx(()=>{
      const c=auth(token,['owner','operator']),s=input?.source;identifier(s?.id);
      if(!positive(s?.revision)||!validHash(s?.digest))throw Error('UQA_SELECTOR_SOURCE');
      const row=statement('SELECT payload,state FROM studio_versions WHERE tenant=? AND project=? AND id=? AND rev=?')
        .get(...scope(c),s.id,s.revision);
      if(!row||row.state!=='approved')throw Error('UQA_SELECTOR_SOURCE');
      const version=verifyStudioVersion(parse(row.payload));
      if(version.digest!==s.digest)throw Error('UQA_SELECTOR_SOURCE');
      const p=selectorProposal({version,index:input.index,identity:input.identity,builds:input.builds,target:input.target},
        {author:c.subject,now:clock()}),id='sp-'+randomUUID();
      statement("INSERT INTO selector_proposals VALUES(?,?,?,?,'submitted',NULL)").run(...scope(c),id,json(p));
      event(c,'selector_proposed',{id,digest:p.digest});return {id,...p,state:'submitted',reviewer:null};
    });},
    getSelector(token,id){return tx(()=>{
      const c=auth(token,['owner','operator','reviewer']);identifier(id);
      const r=statement('SELECT * FROM selector_proposals WHERE tenant=? AND project=? AND id=?').get(...scope(c),id);
      if(!r)throw Error('UQA_SELECTOR_NOT_FOUND');
      return {id,...verifySelectorProposal(parse(r.payload)),state:r.state,reviewer:r.reviewer};
    });},
    listSelectors(token){return tx(()=>{
      const c=auth(token,['owner','operator','reviewer']);
      return statement('SELECT * FROM selector_proposals WHERE tenant=? AND project=? ORDER BY rowid DESC LIMIT 200')
        .all(...scope(c)).map(r=>{const p=verifySelectorProposal(parse(r.payload));
          return {id:r.id,source:p.source,target:p.target,state:r.state,digest:p.digest};});
    });},
    reviewSelector(token,id,hash,action){return tx(()=>{
      const c=auth(token,['reviewer']);identifier(id);
      const r=statement('SELECT * FROM selector_proposals WHERE tenant=? AND project=? AND id=?').get(...scope(c),id);
      if(!r)throw Error('UQA_SELECTOR_NOT_FOUND');
      const p=verifySelectorProposal(parse(r.payload));
      if(!['approve','reject'].includes(action)||r.state!=='submitted'||p.digest!==hash||p.author===c.subject)
        throw Error('UQA_SELECTOR_REVIEW');
      const state=action==='approve'?'approved':'rejected';
      statement('UPDATE selector_proposals SET state=?,reviewer=? WHERE tenant=? AND project=? AND id=?')
        .run(state,c.subject,...scope(c),id);
      event(c,'selector_'+action,{id,digest:hash});return {id,...p,state,reviewer:c.subject};
    });},
    draftSelector(token,id,rollback=false){return tx(()=>{
      const c=auth(token,['owner','operator']);identifier(id);
      const r=statement('SELECT * FROM selector_proposals WHERE tenant=? AND project=? AND id=?').get(...scope(c),id);
      if(!r||r.state!=='approved'||typeof rollback!=='boolean')throw Error('UQA_SELECTOR_REVIEW');
      const p=verifySelectorProposal(parse(r.payload)),s=p.source;
      const v=statement('SELECT payload,state FROM studio_versions WHERE tenant=? AND project=? AND id=? AND rev=?')
        .get(...scope(c),s.id,s.revision);
      if(!v||v.state!=='approved')throw Error('UQA_SELECTOR_SOURCE');
      const draft=selectorDraft(p,verifyStudioVersion(parse(v.payload)),{rollback});
      event(c,'selector_draft',{id,rollback});return draft;
    });},
    createExploration(token,input){return tx(()=>{
      const c=auth(token,['owner','operator']),v=createExploration(input,{author:c.subject,now:clock()});
      if(statement('SELECT 1 FROM exploration_versions WHERE tenant=? AND project=? AND id=?')
        .get(...scope(c),v.id))throw Error('UQA_EXPLORATION_CONFLICT');
      statement('INSERT INTO exploration_versions VALUES(?,?,?,?,?)').run(...scope(c),v.id,v.revision,json(v));
      event(c,'exploration_started',{id:v.id,revision:v.revision,digest:v.digest});return v;
    });},
    getExploration(token,id){return tx(()=>{
      const c=auth(token,['owner','operator','reviewer']);identifier(id);
      const r=statement('SELECT payload FROM exploration_versions WHERE tenant=? AND project=? AND id=? ORDER BY rev DESC LIMIT 1')
        .get(...scope(c),id);
      if(!r)throw Error('UQA_EXPLORATION_NOT_FOUND');
      const v=verifyExploration(parse(r.payload));
      return {...v,elapsedMs:explorationElapsed(v,clock()),...(v.kind==='accessibility'?{progress:accessibilityProgress(v)}:{})};
    });},
    listExplorations(token){return tx(()=>{
      const c=auth(token,['owner','operator','reviewer']);
      return statement(`SELECT e.payload FROM exploration_versions e WHERE tenant=? AND project=?
        AND rev=(SELECT MAX(x.rev) FROM exploration_versions x WHERE x.tenant=e.tenant AND x.project=e.project AND x.id=e.id)
        ORDER BY e.rowid DESC LIMIT 200`).all(...scope(c)).map(r=>{
          const v=verifyExploration(parse(r.payload));
          return {id:v.id,revision:v.revision,kind:v.kind,build:v.build,state:v.state};
        });
    });},
    changeExploration(token,id,expectedRevision,action,note){return tx(()=>{
      const c=auth(token,['owner','operator']);identifier(id);
      const r=statement('SELECT payload FROM exploration_versions WHERE tenant=? AND project=? AND id=? ORDER BY rev DESC LIMIT 1')
        .get(...scope(c),id);
      if(!r)throw Error('UQA_EXPLORATION_NOT_FOUND');
      const old=verifyExploration(parse(r.payload));
      if(old.revision!==expectedRevision)throw Error('UQA_EXPLORATION_CONFLICT');
      const v=changeExploration(old,{action,note,actor:c.subject,now:clock()});
      statement('INSERT INTO exploration_versions VALUES(?,?,?,?,?)').run(...scope(c),id,v.revision,json(v));
      event(c,'exploration_'+action,{id,revision:v.revision,digest:v.digest});return v;
    });},
    draftExploration(token,id,expectedRevision,index,kind,scenario){return tx(()=>{
      const c=auth(token,['owner','operator']);identifier(id);
      const r=statement('SELECT payload FROM exploration_versions WHERE tenant=? AND project=? AND id=? ORDER BY rev DESC LIMIT 1')
        .get(...scope(c),id);
      if(!r)throw Error('UQA_EXPLORATION_NOT_FOUND');
      const v=verifyExploration(parse(r.payload));
      if(v.revision!==expectedRevision)throw Error('UQA_EXPLORATION_CONFLICT');
      const draft=explorationDraft(v,index,kind,scenario);
      event(c,'exploration_draft',{id,revision:v.revision,index,kind});return draft;
    });},
    saveStudioVersion(token,input,expectedRevision){return tx(()=>{
      const c=auth(token,['owner','operator']);identifier(input?.id);
      const old=statement('SELECT MAX(rev) AS rev FROM studio_versions WHERE tenant=? AND project=? AND id=?')
        .get(...scope(c),input.id).rev||0;
      if(!Number.isSafeInteger(expectedRevision)||old!==expectedRevision)throw Error('UQA_STUDIO_CONFLICT');
      const v=studioVersion(input,old+1,c.subject);
      statement("INSERT INTO studio_versions(tenant,project,id,rev,payload,state,created) VALUES(?,?,?,?,?,'draft',?)")
        .run(...scope(c),v.id,v.revision,json(v),clock());
      event(c,'studio_version_saved',{id:v.id,revision:v.revision,digest:v.digest});
      return {...v,state:'draft',reviewer:null};
    });},
    listStudioVersions(token){return tx(()=>{
      const c=auth(token,['owner','operator','reviewer']);
      return statement(`SELECT id,rev,payload,state,reviewer FROM studio_versions v
        WHERE tenant=? AND project=? ORDER BY created DESC,id,rev DESC LIMIT 200`).all(...scope(c)).map(r=>{
          const v=verifyStudioVersion(parse(r.payload));
          return {id:v.id,revision:v.revision,title:v.title,requirements:v.requirements,digest:v.digest,
            author:v.author,state:r.state,reviewer:r.reviewer};
        });
    });},
    getStudioVersion(token,id,rev){return tx(()=>{
      const c=auth(token,['owner','operator','reviewer']);identifier(id);
      if(!positive(rev))throw Error('UQA_STUDIO_VERSION');
      const r=statement('SELECT * FROM studio_versions WHERE tenant=? AND project=? AND id=? AND rev=?')
        .get(...scope(c),id,rev);
      if(!r)throw Error('UQA_STUDIO_NOT_FOUND');
      return {...verifyStudioVersion(parse(r.payload)),state:r.state,reviewer:r.reviewer};
    });},
    transitionStudioVersion(token,id,rev,hash,action){return tx(()=>{
      const c=auth(token,action==='submit'?['owner','operator']:['reviewer']);identifier(id);
      if(!positive(rev)||!validHash(hash)||!['submit','approve','reject'].includes(action))
        throw Error('UQA_STUDIO_REVIEW');
      const r=statement('SELECT * FROM studio_versions WHERE tenant=? AND project=? AND id=? AND rev=?')
        .get(...scope(c),id,rev);
      if(!r)throw Error('UQA_STUDIO_NOT_FOUND');
      const v=verifyStudioVersion(parse(r.payload));
      if(v.digest!==hash||action==='submit'&&(r.state!=='draft'||v.author!==c.subject)||
        action!=='submit'&&(r.state!=='submitted'||v.author===c.subject))throw Error('UQA_STUDIO_REVIEW');
      const state=action==='submit'?'submitted':action==='approve'?'approved':'rejected';
      statement('UPDATE studio_versions SET state=?,reviewer=?,reviewed=? WHERE tenant=? AND project=? AND id=? AND rev=?')
        .run(state,action==='submit'?null:c.subject,action==='submit'?null:clock(),...scope(c),id,rev);
      event(c,'studio_version_'+action,{id,revision:rev,digest:hash});
      return {...v,state,reviewer:action==='submit'?null:c.subject};
    });},
    savePlan(token,plan){return tx(()=>{
      const c=auth(token,['owner','operator']);validatePlan(c,plan);
      const old=statement('SELECT payload FROM plans WHERE tenant=? AND project=? AND digest=?').get(...scope(c),plan.digest);
      const payload=json(plan);
      if(old){if(old.payload!==payload)throw Error('UQA_PLAN_COLLISION');return plan.digest;}
      statement('INSERT INTO plans VALUES(?,?,?,?,?)').run(...scope(c),plan.digest,payload,c.subject);
      statement('INSERT INTO plan_retention VALUES(?,?,?,?)').run(...scope(c),plan.digest,clock()+86400000);
      event(c,'plan_saved',{planDigest:plan.digest});return plan.digest;
    });},
    enqueue(token,{id,planDigest,retentionMs=86400000}){return tx(()=>{
      const c=auth(token,['owner','operator']);identifier(id);
      if(!positive(retentionMs)||retentionMs<1000||retentionMs>2592000000)throw Error('UQA_RETENTION');
      validatePlan(c,planRow(c,planDigest));
      const old=statement('SELECT * FROM runs WHERE tenant=? AND project=? AND id=?').get(...scope(c),id);
      if(old){if(old.plan!==planDigest||old.retention!==retentionMs)throw Error('UQA_RUN_CONFLICT');return publicRun(old);}
      statement("INSERT INTO runs(tenant,project,id,plan,state,rev,author,retention) VALUES(?,?,?,?,'queued',1,?,?)")
        .run(...scope(c),id,planDigest,c.subject,retentionMs);
      event(c,'run_queued',{run:id,planDigest});return publicRun(runRow(c,id));
    });},
    executionMatrix(token,id,expectedRevision){return tx(()=>{
      const c=auth(token,['runner']),r=runRow(c,id);revision(r,expectedRevision);
      if(r.state!=='queued')throw Error('UQA_RUN_STATE');
      return validatePlan(c,planRow(c,r.plan)).matrix;
    });},
    claim(token,id,expectedRevision,leaseMs=60000){return tx(()=>{
      const c=auth(token,['runner']),r=runRow(c,id);revision(r,expectedRevision);
      if(r.state!=='queued'||!positive(leaseMs)||leaseMs<1000||leaseMs>300000)throw Error('UQA_LEASE_DENIED');
      const p=validatePlan(c,planRow(c,r.plan)),secret=randomBytes(32).toString('hex');
      const until=Math.min(clock()+leaseMs,p.grant.expiresAt);
      statement("UPDATE runs SET state='running',rev=rev+1,lease_hash=?,lease_owner=?,lease_until=?,runner=? WHERE tenant=? AND project=? AND id=?")
        .run(hash(secret),c.subject,until,c.subject,...scope(c),id);
      event(c,'run_claimed',{run:id,until});
      return {secret,revision:r.rev+1,leaseUntil:until,plan:p};
    });},
    checkLease(token,id,secret){return tx(()=>{
      const c=auth(token,['runner']),r=runRow(c,id);lease(c,r,secret);return true;
    });},
    renew(token,id,secret,leaseMs=60000){return tx(()=>{
      const c=auth(token,['runner']),r=runRow(c,id);lease(c,r,secret);
      if(!positive(leaseMs)||leaseMs<1000||leaseMs>300000)throw Error('UQA_LEASE_DENIED');
      const p=planRow(c,r.plan),until=Math.min(clock()+leaseMs,p.grant.expiresAt);
      statement('UPDATE runs SET lease_until=?,rev=rev+1 WHERE tenant=? AND project=? AND id=?').run(until,...scope(c),id);
      event(c,'lease_renewed',{run:id,until});return until;
    });},
    complete(token,id,secret,output){return tx(()=>{
      const c=auth(token,['runner']),r=runRow(c,id);lease(c,r,secret);
      const plan=planRow(c,r.plan),built=buildReport({plan,run:id,output}),expires=clock()+r.retention;
      const report=json(built.report);
      statement('UPDATE plan_retention SET expires=MAX(expires,?) WHERE tenant=? AND project=? AND digest=?')
        .run(expires,...scope(c),r.plan);
      if(Buffer.byteLength(report)>2097152||built.artifacts.length>500)throw Error('UQA_REPORT_LIMIT');
      for(const a of built.artifacts){
        const content=json(a.content);
        if(Buffer.byteLength(content)>65536)throw Error('UQA_EVIDENCE_LIMIT');
        statement('INSERT INTO evidence VALUES(?,?,?,?,?,?,?,?)').run(...scope(c),id,a.id,a.sourceDigest,content,a.contentDigest,expires);
      }
      const state=built.clean?'reconciled':'quarantined';
      statement('UPDATE runs SET state=?,rev=rev+1,lease_hash=NULL,lease_owner=NULL,lease_until=NULL,report=?,report_digest=?,expires=? WHERE tenant=? AND project=? AND id=?')
        .run(state,report,built.reportDigest,expires,...scope(c),id);
      event(c,'run_completed',{run:id,state,reportDigest:built.reportDigest});
      return publicRun(runRow(c,id));
    });},
    stop(token,id,expectedRevision){return tx(()=>{
      const c=auth(token,['owner','operator']),r=runRow(c,id);revision(r,expectedRevision);
      if(!['queued','running'].includes(r.state))throw Error('UQA_RUN_STATE');
      statement("UPDATE runs SET state='stopped',rev=rev+1,lease_hash=NULL,lease_owner=NULL,lease_until=NULL WHERE tenant=? AND project=? AND id=?")
        .run(...scope(c),id);
      event(c,'run_stopped',{run:id,prior:r.state});return publicRun(runRow(c,id));
    });},
    quarantineExpired(token,id,expectedRevision){return tx(()=>{
      const c=auth(token,['owner','operator']),r=runRow(c,id);revision(r,expectedRevision);
      if(r.state!=='running'||clock()<r.lease_until)throw Error('UQA_RUN_STATE');
      statement("UPDATE runs SET state='quarantined',rev=rev+1,lease_hash=NULL,lease_owner=NULL,lease_until=NULL WHERE tenant=? AND project=? AND id=?")
        .run(...scope(c),id);
      event(c,'run_quarantined',{run:id,reason:'lease_expired'});return publicRun(runRow(c,id));
    });},
    fail(token,id,secret){return tx(()=>{
      const c=auth(token,['runner']),r=runRow(c,id);lease(c,r,secret);
      statement("UPDATE runs SET state='quarantined',rev=rev+1,lease_hash=NULL,lease_owner=NULL,lease_until=NULL WHERE tenant=? AND project=? AND id=?")
        .run(...scope(c),id);
      event(c,'run_quarantined',{run:id,reason:'runner_failure'});return publicRun(runRow(c,id));
    });},
    rejectQueued(token,id,expectedRevision){return tx(()=>{
      const c=auth(token,['runner']),r=runRow(c,id);revision(r,expectedRevision);
      if(r.state!=='queued')throw Error('UQA_RUN_STATE');
      statement("UPDATE runs SET state='quarantined',rev=rev+1 WHERE tenant=? AND project=? AND id=?")
        .run(...scope(c),id);
      event(c,'run_quarantined',{run:id,reason:'worker_start_failed'});return publicRun(runRow(c,id));
    });},
    review(token,id,expectedRevision,reportDigest,decision){return tx(()=>{
      const c=auth(token,['reviewer']),r=runRow(c,id);revision(r,expectedRevision);
      if(r.state!=='reconciled'||!r.report||clock()>=r.expires||r.report_digest!==reportDigest||
        digest(parse(r.report))!==reportDigest||c.subject===r.author||c.subject===r.runner||
        !['approve','reject'].includes(decision))throw Error('UQA_REVIEW_DENIED');
      const state=decision==='approve'?'approved':'rejected';
      statement('UPDATE runs SET state=?,rev=rev+1,reviewer=? WHERE tenant=? AND project=? AND id=?').run(state,c.subject,...scope(c),id);
      event(c,'report_reviewed',{run:id,reportDigest,decision});return publicRun(runRow(c,id));
    });},
    publish(token,id,expectedRevision,recipient,expiresAt){return tx(()=>{
      const c=auth(token,['owner']),r=runRow(c,id);revision(r,expectedRevision);identifier(recipient);
      if(!['approved','delivered'].includes(r.state)||!r.report||clock()>=r.expires||
        !positive(expiresAt)||expiresAt<=clock()||expiresAt>r.expires||digest(parse(r.report))!==r.report_digest)
        throw Error('UQA_DELIVERY_DENIED');
      const delivery='d-'+randomUUID();
      statement('INSERT INTO deliveries VALUES(?,?,?,?,?,?,?,0)').run(...scope(c),delivery,id,recipient,r.report_digest,expiresAt);
      statement("UPDATE runs SET state='delivered',rev=rev+1 WHERE tenant=? AND project=? AND id=?").run(...scope(c),id);
      event(c,'delivery_published',{run:id,delivery,recipient,reportDigest:r.report_digest,expiresAt});
      return {id:delivery,run:id,reportDigest:r.report_digest,expiresAt};
    });},
    readDelivery(token,id){return tx(()=>{
      const c=auth(token,['recipient']);identifier(id);
      const d=statement('SELECT * FROM deliveries WHERE tenant=? AND project=? AND id=?').get(...scope(c),id);
      if(!d||d.revoked||d.recipient!==c.subject||clock()>=d.expires)throw Error('UQA_DELIVERY_DENIED');
      const r=runRow(c,d.run);
      if(r.state!=='delivered'||!r.report||clock()>=r.expires||r.report_digest!==d.report_digest||digest(parse(r.report))!==d.report_digest)
        throw Error('UQA_DELIVERY_DENIED');
      event(c,'delivery_read',{delivery:id});return {id,reportDigest:d.report_digest,report:parse(r.report)};
    });},
    revokeDelivery(token,id){return tx(()=>{
      const c=auth(token,['owner']);identifier(id);
      const result=statement('UPDATE deliveries SET revoked=1 WHERE tenant=? AND project=? AND id=? AND revoked=0').run(...scope(c),id);
      if(!result.changes)throw Error('UQA_DELIVERY_DENIED');
      event(c,'delivery_revoked',{delivery:id});return true;
    });},
    getRun(token,id){return tx(()=>{
      const c=auth(token,['owner','operator','runner','reviewer']);return publicRun(runRow(c,id));
    });},
    compareRuns(token,before,after){return tx(()=>{
      const c=auth(token,['owner','operator','reviewer']);
      const checked=id=>{
        const r=runRow(c,id);
        if(!['approved','delivered'].includes(r.state)||!r.report||clock()>=r.expires||
          digest(parse(r.report))!==r.report_digest)throw Error('UQA_RETEST_DENIED');
        return parse(r.report);
      };
      return compareReports(checked(before),checked(after));
    });},
    listRuns(token){return tx(()=>{
      const c=auth(token,['owner','operator','runner','reviewer']);
      return statement('SELECT * FROM runs WHERE tenant=? AND project=? ORDER BY rowid DESC LIMIT 100')
        .all(...scope(c)).map(r=>{const {report,...metadata}=publicRun(r);return metadata;});
    });},
    getEvidence(token,run,id,delivery=null){return tx(()=>{
      const c=auth(token,['owner','operator','runner','reviewer','recipient']);identifier(run);identifier(id);
      if(c.role==='recipient'){
        identifier(delivery);
        const d=statement('SELECT * FROM deliveries WHERE tenant=? AND project=? AND id=?').get(...scope(c),delivery);
        if(!d||d.run!==run||d.recipient!==c.subject||d.revoked||clock()>=d.expires)throw Error('UQA_EVIDENCE_DENIED');
      }
      const e=statement('SELECT * FROM evidence WHERE tenant=? AND project=? AND run=? AND id=?').get(...scope(c),run,id);
      if(!e||!e.content||clock()>=e.expires||digest(parse(e.content))!==e.content_digest)throw Error('UQA_EVIDENCE_DENIED');
      return {id:e.id,sourceDigest:e.source_digest,contentDigest:e.content_digest,content:parse(e.content)};
    });},
    revokeToken(token,jti){return tx(()=>{
      const c=auth(token,['owner']);identifier(jti);
      statement('INSERT OR IGNORE INTO revoked_tokens VALUES(?,?,?)').run(...scope(c),jti);
      event(c,'token_revoked',{jti});return true;
    });},
    revokeGrant(token,id){return tx(()=>{
      const c=auth(token,['owner']);identifier(id);
      const inserted=statement('INSERT OR IGNORE INTO revoked_grants VALUES(?,?,?)').run(...scope(c),id).changes;
      if(!inserted)return {runs:0};
      const plans=statement('SELECT digest,payload FROM plans WHERE tenant=? AND project=?').all(...scope(c))
        .filter(p=>parse(p.payload).grant.id===id);
      let affected=0;
      for(const p of plans){
        const rows=statement('SELECT id FROM runs WHERE tenant=? AND project=? AND plan=?').all(...scope(c),p.digest);
        affected+=Number(statement("UPDATE runs SET state='revoked',rev=rev+1,lease_hash=NULL,lease_owner=NULL,lease_until=NULL WHERE tenant=? AND project=? AND plan=?")
          .run(...scope(c),p.digest).changes);
        for(const r of rows)statement('UPDATE deliveries SET revoked=1 WHERE tenant=? AND project=? AND run=?').run(...scope(c),r.id);
      }
      event(c,'grant_revoked',{grant:id,runs:affected});return {runs:affected};
    });},
    previewProspectImport(token,input){return tx(()=>{
      const c=auth(token,['owner','operator']),records=prepareProspectImport(input,clock());
      return records.map(p=>({id:p.id,name:p.name,segment:p.segment,
        exists:!!statement('SELECT 1 FROM prospects WHERE tenant=? AND project=? AND id=?').get(...scope(c),p.id),
        assessment:assessProspect(p,[],clock())}));
    });},
    importProspects(token,input){return tx(()=>{
      const c=auth(token,['owner','operator']),records=prepareProspectImport(input,clock()),created=[],skipped=[];
      for(const p of records){
        const exists=statement('SELECT 1 FROM prospects WHERE tenant=? AND project=? AND id=?').get(...scope(c),p.id);
        if(exists){skipped.push(p.id);continue;}
        statement('INSERT INTO prospects VALUES(?,?,?,?,?)').run(...scope(c),p.id,1,json(p));created.push(p.id);
      }
      event(c,'prospects_imported',{created:created.length,skipped:skipped.length});
      return {created,skipped};
    });},
    saveProspect(token,input,expectedRevision){return tx(()=>{
      const c=auth(token,['owner','operator']),p=normalizeProspect(input,clock());
      const old=statement('SELECT * FROM prospects WHERE tenant=? AND project=? AND id=?').get(...scope(c),p.id);
      if(!Number.isSafeInteger(expectedRevision)||expectedRevision!==(old?.rev||0))throw Error('UQA_PROSPECT_CONFLICT');
      const rev=expectedRevision+1;
      statement('INSERT INTO prospects VALUES(?,?,?,?,?) ON CONFLICT(tenant,project,id) DO UPDATE SET rev=excluded.rev,payload=excluded.payload')
        .run(...scope(c),p.id,rev,json(p));
      event(c,'prospect_saved',{prospect:p.id,revision:rev});
      return prospectView(c,{payload:json(p),rev});
    });},
    createManagedEngagement(token,input){return tx(()=>{
      const c=auth(token,['owner','operator']);identifier(input?.prospectId);identifier(input?.id);
      const p=statement('SELECT * FROM prospects WHERE tenant=? AND project=? AND id=?').get(...scope(c),input.prospectId);
      if(!p)throw Error('UQA_PROSPECT_NOT_FOUND');
      const r=createEngagement(input,prospectView(c,p),clock());
      if(statement('SELECT 1 FROM engagements WHERE tenant=? AND project=? AND id=?').get(...scope(c),r.id))
        throw Error('UQA_ENGAGEMENT_CONFLICT');
      statement('INSERT INTO engagements VALUES(?,?,?,?,?)').run(...scope(c),r.id,r.revision,json(r));
      event(c,'engagement_created',{id:r.id,quoteDigest:r.quoteDigest});return r;
    });},
    managedEngagement(token,id){return tx(()=>{
      const c=auth(token,['owner','operator']);identifier(id);
      const row=statement('SELECT payload FROM engagements WHERE tenant=? AND project=? AND id=?').get(...scope(c),id);
      if(!row)throw Error('UQA_ENGAGEMENT_NOT_FOUND');
      const r=parse(row.payload),p=statement('SELECT * FROM prospects WHERE tenant=? AND project=? AND id=?').get(...scope(c),r.prospectId);
      let proofCurrent=true;try{assertEngagementCurrent(r,p?prospectView(c,p):null,clock());}catch{proofCurrent=false;}
      return {...r,proofCurrent,quoteExpired:clock()>=r.quoteExpiresAt,
        authorizationExpired:!!r.authorization&&clock()>=r.authorization.expiresAt};
    });},
    changeManagedEngagement(token,id,expectedRevision,action,input){return tx(()=>{
      const c=auth(token,['owner']);identifier(id);
      const row=statement('SELECT payload,rev FROM engagements WHERE tenant=? AND project=? AND id=?').get(...scope(c),id);
      if(!row)throw Error('UQA_ENGAGEMENT_NOT_FOUND');
      if(!Number.isSafeInteger(expectedRevision)||row.rev!==expectedRevision)throw Error('UQA_ENGAGEMENT_CONFLICT');
      const r=parse(row.payload);
      if(action==='delete'){
        if(!['closed','cancelled'].includes(r.state)||!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).length)
          throw Error('UQA_ENGAGEMENT_STATE');
        statement('DELETE FROM engagements WHERE tenant=? AND project=? AND id=?').run(...scope(c),id);
        event(c,'engagement_deleted',{id,quoteDigest:r.quoteDigest});return {deleted:true};
      }
      const p=statement('SELECT * FROM prospects WHERE tenant=? AND project=? AND id=?').get(...scope(c),r.prospectId);
      const next=transitionEngagement(r,action,input,{prospect:p?prospectView(c,p):null,now:clock()});
      statement('UPDATE engagements SET rev=?,payload=? WHERE tenant=? AND project=? AND id=?')
        .run(next.revision,json(next),...scope(c),id);
      event(c,'engagement_'+action,{id,quoteDigest:next.quoteDigest,revision:next.revision});
      return next;
    });},
    scopedOffer(token,id){return tx(()=>{
      const c=auth(token,['owner','operator']);identifier(id);
      const row=statement('SELECT * FROM prospects WHERE tenant=? AND project=? AND id=?').get(...scope(c),id);
      if(!row)throw Error('UQA_PROSPECT_NOT_FOUND');
      return buildScopedOffer(prospectView(c,row));
    });},
    pageProspects(token,{cursor=null,limit=200,segment=null}={}){return tx(()=>{
      const c=auth(token,['owner','operator']);
      if(!Number.isSafeInteger(limit)||limit<1||limit>200||
        cursor!==null&&(!/^[1-9]\d{0,14}$/.test(String(cursor))||!Number.isSafeInteger(Number(cursor)))||
        segment!==null&&!Object.hasOwn(marketCatalog,segment))throw Error('UQA_MARKET_PAGE');
      const rows=statement(`SELECT rowid AS position,* FROM prospects WHERE tenant=? AND project=?
        AND (? IS NULL OR rowid<?) AND (? IS NULL OR json_extract(payload,'$.segment')=?)
        ORDER BY rowid DESC LIMIT ?`).all(...scope(c),cursor===null?null:Number(cursor),
          cursor===null?null:Number(cursor),segment,segment,limit+1);
      const hasMore=rows.length>limit,selected=rows.slice(0,limit);
      return {items:selected.map(r=>prospectView(c,r)),next:hasMore?String(selected.at(-1).position):null};
    });},
    listProspects(token){return tx(()=>{
      const c=auth(token,['owner','operator']);
      return statement('SELECT * FROM prospects WHERE tenant=? AND project=? ORDER BY rowid DESC LIMIT 200')
        .all(...scope(c)).map(r=>prospectView(c,r));
    });},
    purgeExpired(token){return tx(()=>purge(auth(token,['owner']),true));},
    maintain(){return tx(()=>{
      const scopes=statement('SELECT tenant,project FROM plan_retention UNION SELECT tenant,project FROM runs UNION SELECT tenant,project FROM evidence UNION SELECT tenant,project FROM visual_comparisons').all();
      for(const s of scopes)purge({...s,subject:'retention-service'});
      return scopes.length;
    });},
    verifyAudit(token){return tx(()=>{
      const c=auth(token,['owner']);
      const rows=statement('SELECT * FROM audit WHERE tenant=? AND project=? ORDER BY seq').all(...scope(c));
      let previous='0'.repeat(64),seq=0;
      for(const r of rows){
        const entry={tenant:r.tenant,project:r.project,seq:r.seq,at:r.at,actor:r.actor,event:r.event,
          details:parse(r.details),previous:r.previous};
        if(r.seq!==++seq||r.previous!==previous||digest(entry)!==r.hash)throw Error('UQA_AUDIT_CHANGED');
        previous=r.hash;
      }
      return {events:seq,head:previous};
    });},
    offboard(token,confirmation){return tx(()=>{
      const c=auth(token,['owner']);
      if(confirmation!==c.tenant+'/'+c.project)throw Error('UQA_OFFBOARD_CONFIRMATION');
      for(const table of ['evidence','deliveries','runs','plans','plan_retention','studio_versions','exploration_versions','selector_proposals','requirements','visual_baselines','visual_comparisons','prospects','engagements','rest_calls','rest_grants','revoked_grants','revoked_tokens'])
        statement('DELETE FROM '+table+' WHERE tenant=? AND project=?').run(...scope(c));
      statement('INSERT INTO disabled VALUES(?,?)').run(...scope(c));
      event(c,'project_offboarded',{});return true;
    });},
    close(){db.close();}
  });
}
