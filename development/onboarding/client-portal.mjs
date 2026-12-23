import {createServer} from 'node:http';
import {randomBytes,createHash} from 'node:crypto';
const valid=s=>typeof s==='string'&&/^[a-z0-9-]{1,64}$/.test(s);
const digest=s=>createHash('sha256').update(s).digest('hex');
export async function startClientPortal({tenants}){
 if(!Array.isArray(tenants)||!tenants.length||tenants.some(t=>!valid(t))||new Set(tenants).size!==tenants.length)throw Error('invalid tenants');
 const sessions=new Map(),stores=new Map(tenants.map(t=>[t,{runs:new Map(),reports:new Map()}]));
 const credentials={};
 for(const tenant of tenants){credentials[tenant]={};for(const role of ['viewer','approver','operator']){const token=randomBytes(32).toString('hex');sessions.set(digest(token),{tenant,role});credentials[tenant][role]=token;}}
 const server=createServer(async(req,res)=>{
 const send=(status,value)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'"});res.end(JSON.stringify(value));};
 const origin='http://127.0.0.1:'+req.socket.localPort;
 if(req.headers.host!==origin.slice(7)||req.headers.origin&&req.headers.origin!==origin)return send(403,{error:'forbidden'});
 const match=/^Bearer ([a-f0-9]{64})$/.exec(req.headers.authorization||'');
 const actor=match&&sessions.get(digest(match[1]));
 if(!actor)return send(401,{error:'unauthorized'});
 const route=/^\/tenants\/([a-z0-9-]{1,64})\/(runs|reports)\/([a-z0-9-]{1,64})(?:\/(approve|publish))?$/.exec(req.url);
 if(!route||route[1]!==actor.tenant)return send(404,{error:'not found'});
 const [,tenant,kind,id,action]=route,store=stores.get(tenant);
 if(req.method==='GET'&&!action){const value=(kind==='runs'?store.runs:store.reports).get(id);return value?send(200,value):send(404,{error:'not found'});}
 if(req.method!=='POST'||kind!=='runs'||req.headers.origin!==origin||req.headers['content-type']!=='application/json')return send(403,{error:'forbidden'});
 const role=action==='approve'?'approver':'operator';
 if(actor.role!==role)return send(403,{error:'forbidden'});
 try{
 let body='';for await(const chunk of req){body+=chunk;if(Buffer.byteLength(body)>16384)return send(413,{error:'too large'});}
 const input=JSON.parse(body);
 if(!input||input.mode!=='synthetic')return send(400,{error:'synthetic only'});
 const run=store.runs.get(id);
 if(!action){if(run)return send(409,{error:'conflict'});store.runs.set(id,{id,state:'pending',mode:'synthetic'});return send(201,store.runs.get(id));}
 if(!run)return send(404,{error:'not found'});
 if(action==='approve'&&run.state==='pending'){run.state='approved';return send(200,run);}
 if(action==='publish'&&run.state==='approved'&&typeof input.summary==='string'&&input.summary.length<=4096){store.reports.set(id,{id,scope:'synthetic',summary:input.summary});run.state='published';return send(201,run);}
 return send(409,{error:'invalid transition'});
 }catch{return send(400,{error:'invalid request'});}
 });
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
 return {origin:'http://127.0.0.1:'+server.address().port,credentials,close:()=>new Promise((resolve,reject)=>server.close(e=>e?reject(e):resolve()))};
}
