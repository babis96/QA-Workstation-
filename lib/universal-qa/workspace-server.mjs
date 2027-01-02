import { createServer } from 'node:http';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { join,resolve } from 'node:path';
import { Worker } from 'node:worker_threads';
import { privateFile } from './private-files.mjs';
import { loadKey } from './auth.mjs';
import { openWorkspaceStore } from './workspace-store.mjs';
import { compilePlan,profileFor } from './contracts.mjs';
import { workspaceDrivers } from './workspace-runner.mjs';
import { startOwnedFixture,fixturePaths } from './owned-fixture.mjs';
import { capabilities,marketCatalog,searchQueries } from './market.mjs';
import { workflowExample } from './workflow-examples.mjs';
import { graphqlPlanExample } from './graphql-example.mjs';
import { eventPlanExample } from './event-example.mjs';
import { aiPlanExample } from './ai-example.mjs';
import { prospectsCsv } from './market-import.mjs';
import { reportCsv,reportHtml,reportPdf } from './report-export.mjs';
import { businessExample } from './business-example.mjs';
import { dataExample } from './data-example.mjs';
import { identityExample } from './identity-example.mjs';
import { localizationExample } from './localization-example.mjs';
import { draftOpenApiReads } from './openapi-draft.mjs';
import { draftPostmanReads } from './postman-draft.mjs';

const nativeId=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
function bearer(req){
  const h=req.headers.authorization;
  if(typeof h!=='string'||!/^Bearer [A-Za-z0-9_.-]+$/.test(h))throw Error('UQA_AUTH_DENIED');
  return h.slice(7);
}
async function body(req){
  if(!req.headers['content-type']?.toLowerCase().startsWith('application/json'))throw Error('UQA_JSON_REQUIRED');
  if(Number(req.headers['content-length']||0)>1048576)throw Error('UQA_REQUEST_LIMIT');
  let size=0;const chunks=[];
  for await(const chunk of req){size+=chunk.length;if(size>1048576)throw Error('UQA_REQUEST_LIMIT');chunks.push(chunk);}
  try{return JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{throw Error('UQA_JSON_REQUIRED');}
}
function send(res,status,value){
  res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store'});
  res.end(JSON.stringify(value));
}
function errorResponse(res,e){
  if(res.headersSent){res.end();return;}
  const code=/^UQA_[A-Z0-9_]+$/.test(e?.message||'')?e.message:'UQA_REQUEST_FAILED';
  const status=code==='UQA_AUTH_DENIED'?401:code.endsWith('_NOT_FOUND')?404:
    code.includes('CONFLICT')||code.includes('RUN_STATE')?409:code.includes('DENIED')?403:400;
  send(res,status,{error:code});
}
async function closeServer(server){
  if(server.listening)await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});
}

// Local operator interface. Staging grants must be registered by the offline administrator.
export async function startWorkspaceServer({stateDir,port=4177,fixturePort=4178}={}){
  stateDir=resolve(stateDir||'.');
  if(![port,fixturePort].every(n=>Number.isInteger(n)&&n>=0&&n<=65535))throw Error('UQA_PORT');
  const keyFile=join(stateDir,'key.bin'),workspaceFile=join(stateDir,'workspace.sqlite'),
    schedulerFile=join(stateDir,'scheduler.sqlite');
  privateFile(keyFile);
  const key=loadKey(keyFile),store=openWorkspaceStore({file:workspaceFile,key});
  let fixture,origin,closing=false,exportsInFlight=0;
  const workers=new Map();
  const app=createServer(async(req,res)=>{
    res.setHeader('x-content-type-options','nosniff');
    res.setHeader('x-frame-options','DENY');
    res.setHeader('referrer-policy','no-referrer');
    res.setHeader('content-security-policy',"default-src 'self'; style-src 'self'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'");
    try{
      if(!origin||req.headers.host!==new URL(origin).host||
        (req.headers.origin&&req.headers.origin!==origin)||req.headers['sec-fetch-site']==='cross-site')
        return send(res,403,{error:'UQA_ORIGIN_DENIED'});
      const url=new URL(req.url,origin),path=url.pathname;
      if(req.method==='GET'&&['/','/ui.js','/ui.css'].includes(path)){
        const name=path==='/'?'workspace.html':path==='/ui.js'?'workspace-ui.js':'workspace.css';
        const bytes=await readFile(new URL('./'+name,import.meta.url));
        res.writeHead(200,{'content-type':path==='/'?'text/html; charset=utf-8':
          path==='/ui.js'?'text/javascript; charset=utf-8':'text/css; charset=utf-8','cache-control':'no-store'});
        return res.end(bytes);
      }
      const token=bearer(req),identity=store.identity(token);
      if(req.method==='GET'&&path==='/v1/info')
        return send(res,200,{identity,fixtureOrigin:fixture.origin,paths:fixturePaths,mode:'local-fixture'});
      let visualMatch;
      if(req.method==='GET'&&(visualMatch=path.match(/^\/v1\/visual\/comparisons\/(vc-[a-f0-9-]{36})$/)))
        return send(res,200,store.getVisualComparison(token,visualMatch[1]));
      if(req.method==='GET'&&path==='/v1/visual/baselines')return send(res,200,store.listVisual(token));
      if(req.method==='GET'&&(visualMatch=path.match(/^\/v1\/visual\/baselines\/([a-z0-9_-]+)\/([1-9]\d{0,3})$/)))
        return send(res,200,store.getVisual(token,visualMatch[1],Number(visualMatch[2])));
      if(req.method==='GET'&&path==='/v1/requirements')return send(res,200,store.listRequirements(token));
      if(req.method==='GET'&&path==='/v1/explorations')return send(res,200,store.listExplorations(token));
      if(req.method==='GET'&&path==='/v1/selectors')return send(res,200,store.listSelectors(token));
      let selectorMatch;
      if(req.method==='GET'&&(selectorMatch=path.match(/^\/v1\/selectors\/([a-z0-9_-]+)$/)))
        return send(res,200,store.getSelector(token,selectorMatch[1]));
      let explorationMatch;
      if(req.method==='GET'&&(explorationMatch=path.match(/^\/v1\/explorations\/([a-z0-9_-]+)$/)))
        return send(res,200,store.getExploration(token,explorationMatch[1]));
      if(req.method==='GET'&&path==='/v1/studio/versions')return send(res,200,store.listStudioVersions(token));
      let studioMatch;
      if(req.method==='GET'&&(studioMatch=path.match(/^\/v1\/studio\/versions\/([a-z0-9_-]+)\/([1-9]\d{0,3})$/)))
        return send(res,200,store.getStudioVersion(token,studioMatch[1],Number(studioMatch[2])));
      if(req.method==='GET'&&path==='/v1/runs')return send(res,200,store.listRuns(token));
      if(req.method==='GET'&&path==='/v1/market'){
        if(!['owner','operator'].includes(identity.role))throw Error('UQA_AUTH_DENIED');
        if(example[1]==='discovery')return send(res,200,{profile:'website',
          paths:['/site','/site/en','/site/el','/site/sitemap.xml'],actions:['validate'],driver:'discovery',
          cases:[{id:'discovery',path:'/site',capability:'site-discovery',
            steps:[{action:'validate',target:'discoveryMismatches',compare:'equals',expected:0}],
            scenario:{version:1,startPath:'/site',sitemaps:['/site/sitemap.xml'],maxPages:10,allowedPaths:['/site','/site/en','/site/el'],
              expectedPaths:['/site/en','/site/el']}}]});
        return send(res,200,{segments:marketCatalog,capabilities});
      }
      if(req.method==='GET'&&path==='/v1/rest-grants')return send(res,200,store.listRestGrants(token));
      if(req.method==='GET'&&path==='/v1/prospects')return send(res,200,store.listProspects(token));
      if(req.method==='GET'&&path==='/v1/market/sample'){
        if(!['owner','operator'].includes(identity.role))throw Error('UQA_AUTH_DENIED');
        const bytes=await readFile(new URL('../../docs/universal-qa/market/italy-public-research-20270101.json',import.meta.url));
        return send(res,200,JSON.parse(bytes.toString('utf8')));
      }
      if(req.method==='GET'&&path==='/v1/prospects/page'){
        const cursor=url.searchParams.get('cursor'),segment=url.searchParams.get('segment');
        return send(res,200,store.pageProspects(token,{cursor,segment}));
      }
      if(req.method==='GET'&&path==='/v1/market/export'){
        const segment=url.searchParams.get('segment'),rows=[];let cursor=null;
        do{
          const page=store.pageProspects(token,{cursor,segment});rows.push(...page.items);cursor=page.next;
          if(rows.length>=10000&&cursor)throw Error('UQA_MARKET_EXPORT_LIMIT');
        }while(cursor);
        const csv=prospectsCsv(rows);
        res.writeHead(200,{'content-type':'text/csv; charset=utf-8','content-disposition':'attachment; filename="qa-prospects.csv"','cache-control':'no-store'});
        return res.end(csv);
      }
      let example;
      if(req.method==='GET'&&(example=path.match(/^\/v1\/examples\/([a-z-]+)$/))){
        if(!['owner','operator'].includes(identity.role))throw Error('UQA_AUTH_DENIED');
        if(example[1]==='localization')return send(res,200,{profile:'website',paths:['/'],actions:['validate'],
          driver:'localization',cases:[{id:'locale',path:'/',capability:'localization',
            steps:[{action:'validate',target:'localeMismatches',compare:'equals',expected:0}],scenario:localizationExample()}]});
        if(example[1]==='stack')return send(res,200,{profile:'api',
          paths:['/stack/ui','/stack/ui-stale','/stack/api','/stack/api-stale','/stack/data'],actions:['read'],
          driver:'stack',cases:[{id:'layers',path:'/stack/ui',capability:'full-stack',
            steps:[{action:'read',target:'stackMismatches',compare:'equals',expected:0}],
            scenario:{version:1,recordId:'record1',uiPath:'/stack/ui',apiPath:'/stack/api',dataPath:'/stack/data',
              attempts:2,delayMs:100}}]});
        if(['account','roles'].includes(example[1])){
          const mode=example[1];
          return send(res,200,{profile:'saas',paths:['/records'],actions:['validate'],driver:'identity',
            cases:[{id:mode,path:'/records',capability:mode,
              steps:[{action:'validate',target:'identityMismatches',compare:'equals',expected:0}],scenario:identityExample(mode)}]});
        }
        if(example[1]==='responsive')return send(res,200,{profile:'website',paths:['/'],actions:['validate'],
          driver:'responsive',cases:[{id:'responsive',path:'/',capability:'responsive',
            steps:[{action:'validate',target:'responsiveMismatches',compare:'equals',expected:0}],
            scenario:{version:1,viewports:[{width:375,height:812,maxHorizontalOverflow:0,maxClippedControls:0},
              {width:768,height:1024,maxHorizontalOverflow:0,maxClippedControls:0},
              {width:1440,height:900,maxHorizontalOverflow:0,maxClippedControls:0}]}}]});
        if(example[1]==='data')return send(res,200,{profile:'api',paths:['/api/items'],actions:['validate'],
          driver:'data',cases:[{id:'data-layers',path:'/api/items',capability:'data-integrity',
            steps:[{action:'validate',target:'dataMismatches',compare:'equals',expected:0}],scenario:dataExample()}]});
        if(example[1]==='business')return send(res,200,{profile:'saas',paths:['/workflow'],actions:['validate'],
          driver:'business',cases:[{id:'rules',path:'/workflow',capability:'business-rules',
            steps:[{action:'validate',target:'businessMismatches',compare:'equals',expected:0}],scenario:businessExample()}]});
        return send(res,200,example[1]==='events'?eventPlanExample():
          example[1].startsWith('graphql')?graphqlPlanExample(example[1]):
          example[1].startsWith('ai')?aiPlanExample(example[1]):workflowExample(example[1]));
      }
      let m;
      if(req.method==='GET'&&(m=path.match(/^\/v1\/engagements\/([a-z0-9_-]+)$/)))
        return send(res,200,store.managedEngagement(token,m[1]));
      if(req.method==='GET'&&(m=path.match(/^\/v1\/prospects\/([a-z0-9_-]+)\/offer$/)))
        return send(res,200,store.scopedOffer(token,m[1]));
      if(req.method==='GET'&&(m=path.match(/^\/v1\/runs\/([a-z0-9_-]+)$/)))
        return send(res,200,store.getRun(token,m[1]));
      if(req.method==='GET'&&(m=path.match(/^\/v1\/runs\/([a-z0-9_-]+)\/evidence\/(ev-[a-f0-9]{64})$/)))
        return send(res,200,store.getEvidence(token,m[1],m[2],url.searchParams.get('delivery')));
      if(req.method==='GET'&&(m=path.match(/^\/v1\/deliveries\/(d-[a-f0-9-]+)$/)))
        return send(res,200,store.readDelivery(token,m[1]));
      if(req.method==='GET'&&path==='/v1/retests')
        return send(res,200,store.compareRuns(token,url.searchParams.get('before'),url.searchParams.get('after')));
      if(req.method==='GET'&&(m=path.match(/^\/v1\/deliveries\/(d-[a-f0-9-]+)\/export$/))){
        const format=url.searchParams.get('format'),language=url.searchParams.get('lang')||'el';
        if(!['html','csv','pdf'].includes(format)||!['el','en'].includes(language))throw Error('UQA_EXPORT_FORMAT');
        const {report}=store.readDelivery(token,m[1]);
        if(format==='pdf'&&exportsInFlight>=1)return send(res,409,{error:'UQA_EXPORT_BUSY'});
        let content;
        if(format==='pdf'){exportsInFlight++;try{content=await reportPdf(report,{language});}finally{exportsInFlight--;}}
        else content=format==='html'?reportHtml(report,{language}):reportCsv(report);
        res.writeHead(200,{'content-type':format==='pdf'?'application/pdf':format==='csv'?'text/csv; charset=utf-8':'text/html; charset=utf-8',
          'content-disposition':'attachment; filename="qa-'+m[1]+'.'+format+'"','cache-control':'no-store',
          'content-security-policy':"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'"});
        return res.end(content);
      }
      if(req.method!=='POST')return send(res,404,{error:'UQA_NOT_FOUND'});
      const b=await body(req);
      if(!b||typeof b!=='object'||Array.isArray(b))throw Error('UQA_JSON_REQUIRED');
      if(path==='/v1/plans'){
        if(!nativeId(identity.tenant)||!nativeId(identity.project)||!Array.isArray(b.grant?.paths))
          throw Error('UQA_PLAN_SCOPE');
        if(b.grant.environment==='fixture'){
          if(b.grant.origin!==fixture.origin||b.grant.paths.some(p=>!fixturePaths.includes(p)))throw Error('UQA_PLAN_SCOPE');
        }else if(b.grant.environment!=='staging')throw Error('UQA_PLAN_SCOPE');
        const plan=compilePlan({profile:profileFor(b.profile),grant:b.grant,cases:b.cases,
          matrix:b.matrix||['chromium'],costCents:b.costCents??0});
        return send(res,200,{planDigest:store.savePlan(token,plan),plan});
      }
      if(path==='/v1/visual/baselines')return send(res,200,store.proposeVisual(token,b.input,b.expectedRevision));
      if((visualMatch=path.match(/^\/v1\/visual\/baselines\/([a-z0-9_-]+)\/([1-9]\d{0,3})\/(approve|reject|compare)$/))){
        const [,id,rev,action]=visualMatch;
        return send(res,200,action==='compare'?store.compareVisual(token,id,Number(rev),b.input):
          store.reviewVisual(token,id,Number(rev),b.digest,action));
      }
      if(path==='/v1/requirements')return send(res,200,store.saveRequirement(token,b.input,b.expectedRevision));
      if(path==='/v1/explorations')return send(res,200,store.createExploration(token,b));
      if(path==='/v1/selectors')return send(res,200,store.proposeSelector(token,b));
      if((selectorMatch=path.match(/^\/v1\/selectors\/([a-z0-9_-]+)\/(approve|reject|draft|rollback)$/))){
        const [,id,action]=selectorMatch;
        return send(res,200,['draft','rollback'].includes(action)?store.draftSelector(token,id,action==='rollback'):
          store.reviewSelector(token,id,b.digest,action));
      }
      if((explorationMatch=path.match(/^\/v1\/explorations\/([a-z0-9_-]+)\/(note|pause|resume|finish|draft)$/))){
        const [,id,action]=explorationMatch;
        return send(res,200,action==='draft'?store.draftExploration(token,id,b.revision,b.index,b.kind,b.scenario):
          store.changeExploration(token,id,b.revision,action,b.note));
      }
      if(path==='/v1/requirements/trace')return send(res,200,store.requirementTrace(token,{release:b.release,build:b.build}));
      if(path==='/v1/studio/versions')return send(res,200,store.saveStudioVersion(token,b.input,b.expectedRevision));
      if((studioMatch=path.match(/^\/v1\/studio\/versions\/([a-z0-9_-]+)\/([1-9]\d{0,3})\/(submit|approve|reject)$/)))
        return send(res,200,store.transitionStudioVersion(token,studioMatch[1],Number(studioMatch[2]),b.digest,studioMatch[3]));
      if(path==='/v1/postman/draft'){
        if(!['owner','operator'].includes(identity.role))throw Error('UQA_AUTH_DENIED');
        const grant=store.listRestGrants(token).find(x=>x.grant.id===b.grantId&&x.purpose==='api')?.grant;
        if(!grant)throw Error('UQA_REST_GRANT_REQUIRED');
        return send(res,200,draftPostmanReads(b.collection,b.selections,grant));
      }
      if(path==='/v1/openapi/draft'){
        if(!['owner','operator'].includes(identity.role))throw Error('UQA_AUTH_DENIED');
        const grant=store.listRestGrants(token).find(x=>x.grant.id===b.grantId&&x.purpose==='api')?.grant;
        if(!grant)throw Error('UQA_REST_GRANT_REQUIRED');
        return send(res,200,draftOpenApiReads(b.spec,b.requests,grant.paths));
      }
      if(path==='/v1/engagements')return send(res,200,store.createManagedEngagement(token,b));
      if((m=path.match(/^\/v1\/engagements\/([a-z0-9_-]+)\/(issue|authorize|close|cancel|delete)$/)))
        return send(res,200,store.changeManagedEngagement(token,m[1],b.revision,m[2],b.input));
      if(path==='/v1/prospects')return send(res,200,store.saveProspect(token,b.prospect,b.revision));
      if(path==='/v1/market/import-preview')return send(res,200,store.previewProspectImport(token,b.records));
      if(path==='/v1/market/import')return send(res,200,store.importProspects(token,b.records));
      if(path==='/v1/market/search'){
        if(!['owner','operator'].includes(identity.role))throw Error('UQA_AUTH_DENIED');
        return send(res,200,{queries:searchQueries(b.segment,b.region||'')});
      }
      if(path==='/v1/runs'){
        if(!nativeId(b.id))throw Error('UQA_RUN_ID');
        return send(res,200,store.enqueue(token,{id:b.id,planDigest:b.planDigest,retentionMs:b.retentionMs}));
      }
      if((m=path.match(/^\/v1\/runs\/([a-z0-9_-]+)\/(execute|stop|quarantine|review|publish)$/))){
        const [,id,action]=m;
        if(action==='stop')return send(res,200,store.stop(token,id,b.revision));
        if(action==='quarantine')return send(res,200,store.quarantineExpired(token,id,b.revision));
        if(action==='review')return send(res,200,store.review(token,id,b.revision,b.reportDigest,b.decision));
        if(action==='publish')return send(res,200,store.publish(token,id,b.revision,b.recipient,b.expiresAt));
        if(identity.role!=='runner'||!workspaceDrivers.includes(b.driver)||closing)throw Error('UQA_AUTH_DENIED');
        const run=store.getRun(token,id);
        if(run.state!=='queued'||run.revision!==b.revision)throw Error('UQA_RUN_CONFLICT');
        const workerKey=identity.tenant+'/'+identity.project+'/'+id;
        if(workers.has(workerKey)||workers.size>=2)return send(res,409,{error:'UQA_WORKER_BUSY'});
        const worker=new Worker(new URL('./workspace-worker.mjs',import.meta.url),{execArgv:[],workerData:{
          stateDir,keyFile,workspaceFile,schedulerFile,identity,token,id,revision:b.revision,
          driver:b.driver,fixtureOrigin:fixture.origin}});
        workers.set(workerKey,worker);
        worker.on('error',()=>{});
        worker.on('exit',()=>workers.delete(workerKey));
        return send(res,202,{id,state:'starting'});
      }
      if(path==='/v1/tokens/revoke')return send(res,200,{revoked:store.revokeToken(token,b.jti)});
      if(path==='/v1/grants/revoke')return send(res,200,store.revokeGrant(token,b.id));
      if(path==='/v1/retention/purge')return send(res,200,store.purgeExpired(token));
      if((m=path.match(/^\/v1\/deliveries\/(d-[a-f0-9-]+)\/revoke$/)))
        return send(res,200,{revoked:store.revokeDelivery(token,m[1])});
      return send(res,404,{error:'UQA_NOT_FOUND'});
    }catch(error){errorResponse(res,error);}
  });
  try{
    fixture=await startOwnedFixture(fixturePort);
    app.listen(port,'127.0.0.1');await once(app,'listening');
    origin='http://127.0.0.1:'+app.address().port;
  }catch(e){await closeServer(app);await fixture?.close();store.close();throw e;}
  store.maintain();
  const maintenance=setInterval(()=>{try{store.maintain();}catch{console.error('UQA_RETENTION_MAINTENANCE_FAILED');}},60000);maintenance.unref();
  return {url:origin,fixtureOrigin:fixture.origin,async close(){
    closing=true;clearInterval(maintenance);await closeServer(app);
    // Allow active workers to finish. A crashed worker's lease must be quarantined.
    await Promise.all([...workers.values()].map(w=>new Promise(resolve=>{
      if(![...workers.values()].includes(w))return resolve();w.once('exit',resolve);
    })));
    await fixture.close();store.close();
  }};
}
