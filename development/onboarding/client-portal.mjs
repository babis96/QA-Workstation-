import {portalHtml} from './portal-ui.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {createServer} from 'node:http';
import {randomBytes,createHash,createHmac} from 'node:crypto';
const valid=s=>typeof s==='string'&&/^[a-z0-9-]{1,64}$/.test(s);
const digest=s=>createHash('sha256').update(s).digest('hex');
export async function startClientPortal({tenants,storageDir,sessionMs=3600000,pdfProvider,auditKey,auditAnchorPath}){
 if(!Array.isArray(tenants)||!tenants.length||tenants.some(t=>!valid(t))||new Set(tenants).size!==tenants.length)throw Error('invalid tenants');
 const sessions=new Map(),stores=new Map(tenants.map(t=>[t,{runs:new Map(),reports:new Map()}]));
 if(!Number.isSafeInteger(sessionMs)||sessionMs<1)throw Error('invalid session lifetime');
 const file=storageDir?path.join(storageDir,'portal-state.json'):null;
 if(file){fs.mkdirSync(storageDir,{recursive:true,mode:0o700});if(fs.existsSync(file)){const saved=JSON.parse(fs.readFileSync(file,'utf8'));if(JSON.stringify(saved.tenants)!==JSON.stringify(tenants))throw Error('tenant configuration mismatch');for(const t of tenants){stores.set(t,{runs:new Map(saved.stores[t].runs),reports:new Map(saved.stores[t].reports)});}}}
 if(auditAnchorPath&&(!file||!auditKey||path.resolve(auditAnchorPath)===path.resolve(file)))throw Error('invalid audit anchor configuration');
 const audit=[];
 const key=auditKey||null;
 if(key!==null&&(!Buffer.isBuffer(key)||key.length<32))throw Error('invalid audit key');
 const seal=(entry,previous)=>createHmac('sha256',key).update(JSON.stringify([previous,entry])).digest('hex');

 if(file&&fs.existsSync(file))audit.push(...JSON.parse(fs.readFileSync(file,'utf8')).audit);
 if(key){let previous='genesis';for(const item of audit){const {mac,...entry}=item;if(mac!==seal(entry,previous))throw Error('audit integrity failure');previous=mac;}}
 const anchor=()=>({count:audit.length,head:audit.at(-1)?.mac||'genesis'});
 if(auditAnchorPath){const hasState=fs.existsSync(file),hasAnchor=fs.existsSync(auditAnchorPath);if(hasState!==hasAnchor)throw Error('audit anchor missing');if(hasAnchor){const saved=JSON.parse(fs.readFileSync(auditAnchorPath,'utf8'));const expected=anchor();if(saved.count!==expected.count||saved.head!==expected.head)throw Error('audit anchor mismatch');}}
 function record(entry){audit.push(key?{...entry,mac:seal(entry,audit.at(-1)?.mac||'genesis')}:entry);}
 function persist(){if(!file)return;const tmp=file+'.'+randomBytes(8).toString('hex');fs.writeFileSync(tmp,JSON.stringify({tenants,stores:Object.fromEntries([...stores].map(([t,s])=>[t,{runs:[...s.runs],reports:[...s.reports]}])),audit}),{mode:0o600,flag:'wx'});fs.renameSync(tmp,file);if(auditAnchorPath){const a=auditAnchorPath+'.'+randomBytes(8).toString('hex');fs.writeFileSync(a,JSON.stringify(anchor()),{mode:0o600,flag:'wx'});fs.renameSync(a,auditAnchorPath);}}
 const credentials={};
 for(const tenant of tenants){credentials[tenant]={};for(const role of ['viewer','approver','operator']){const token=randomBytes(32).toString('hex');sessions.set(digest(token),{tenant,role,expires:Date.now()+sessionMs});credentials[tenant][role]=token;}}
 const server=createServer(async(req,res)=>{
 const send=(status,value)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'"});res.end(JSON.stringify(value));};
 const origin='http://127.0.0.1:'+req.socket.localPort;
 if(req.headers.host!==origin.slice(7)||req.headers.origin&&req.headers.origin!==origin)return send(403,{error:'forbidden'});
 if(req.method==='GET'&&req.url==='/'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",'X-Content-Type-Options':'nosniff'});return res.end(portalHtml.html);}
 if(req.method==='GET'&&['/portal.js','/portal.css'].includes(req.url)){res.writeHead(200,{'Content-Type':req.url.endsWith('.js')?'text/javascript':'text/css','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});return res.end(req.url.endsWith('.js')?portalHtml.js:portalHtml.css);}
 const match=/^Bearer ([a-f0-9]{64})$/.exec(req.headers.authorization||'');
 const actor=match&&sessions.get(digest(match[1]));
 if(!actor||actor.expires<=Date.now())return send(401,{error:'unauthorized'});
 if(req.method==='POST'&&req.url==='/session/revoke'&&req.headers.origin===origin){sessions.delete(digest(match[1]));record({tenant:actor.tenant,role:actor.role,event:'session-revoked',at:new Date().toISOString()});persist();return send(200,{revoked:true});}
 if(req.method==='GET'&&req.url==='/session'){return send(200,{tenant:actor.tenant,role:actor.role,expires:actor.expires,reports:[...stores.get(actor.tenant).reports.values()].map(r=>({id:r.id,summary:r.summary,hasPdf:!!r.pdf}))});}
 const pdfRoute=/^\/tenants\/([a-z0-9-]{1,64})\/reports\/([a-z0-9-]{1,64})\/pdf$/.exec(req.url);
 if(req.method==='GET'&&pdfRoute){const [,tenant,id]=pdfRoute;if(tenant!==actor.tenant)return send(404,{error:'not found'});const report=stores.get(tenant).reports.get(id);if(!report?.pdf)return send(404,{error:'not found'});const bytes=Buffer.from(report.pdf,'base64');res.writeHead(200,{'Content-Type':'application/pdf','Content-Disposition':'attachment; filename="report.pdf"','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"});return res.end(bytes);}
 const route=/^\/tenants\/([a-z0-9-]{1,64})\/(runs|reports)\/([a-z0-9-]{1,64})(?:\/(approve|publish))?$/.exec(req.url);
 if(!route||route[1]!==actor.tenant)return send(404,{error:'not found'});
 const [,tenant,kind,id,action]=route,store=stores.get(tenant);
 if(req.method==='GET'&&!action){const value=(kind==='runs'?store.runs:store.reports).get(id);return value?send(200,kind==='reports'?{id:value.id,scope:value.scope,summary:value.summary,hasPdf:!!value.pdf}:value):send(404,{error:'not found'});}
 if(req.method!=='POST'||kind!=='runs'||req.headers.origin!==origin||req.headers['content-type']!=='application/json')return send(403,{error:'forbidden'});
 const role=action==='approve'?'approver':'operator';
 if(actor.role!==role)return send(403,{error:'forbidden'});
 try{
 let body='';for await(const chunk of req){body+=chunk;if(Buffer.byteLength(body)>16384)return send(413,{error:'too large'});}
 if(actor.expires<=Date.now()||!sessions.has(digest(match[1])))return send(401,{error:'unauthorized'});
 const input=JSON.parse(body);
 if(!input||input.mode!=='synthetic')return send(400,{error:'synthetic only'});
 const run=store.runs.get(id);
 if(!action){if(run)return send(409,{error:'conflict'});store.runs.set(id,{id,state:'pending',mode:'synthetic'});record({tenant,role:actor.role,event:'created',id,at:new Date().toISOString()});persist();return send(201,store.runs.get(id));}
 if(!run)return send(404,{error:'not found'});
 if(action==='approve'&&run.state==='pending'){run.state='approved';record({tenant,role:actor.role,event:'approved',id,at:new Date().toISOString()});persist();return send(200,run);}
 if(action==='publish'&&run.state==='approved'&&typeof input.summary==='string'&&input.summary.length<=4096){const bytes=pdfProvider?pdfProvider(tenant,id):null;if(bytes!==null&&(!Buffer.isBuffer(bytes)||bytes.length>10485760||bytes.subarray(0,5).toString()!=='%PDF-'))return send(400,{error:'invalid PDF'});store.reports.set(id,{id,scope:'synthetic',summary:input.summary,pdf:bytes?.toString('base64')});run.state='published';record({tenant,role:actor.role,event:'published',id,at:new Date().toISOString()});persist();return send(201,run);}
 return send(409,{error:'invalid transition'});
 }catch{return send(400,{error:'invalid request'});}
 });
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
 return {origin:'http://127.0.0.1:'+server.address().port,credentials,close:()=>new Promise((resolve,reject)=>server.close(e=>e?reject(e):resolve()))};
}
