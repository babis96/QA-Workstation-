'use strict';
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const {timingSafeEqual}=require('node:crypto');
const {prepareIntake}=require('./qbe-intake-preparation.cjs');
const {firstClientOffer,invoiceMetadataDraft}=require('./first-client-commercial.cjs');
const validId=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
function createIntakeServer({store,scope,token,expiresAt}){
 if(!store||!scope||Object.keys(scope).sort().join(',')!=='orderId,runId,tenantId'||
  !['tenantId','orderId','runId'].every(k=>validId(scope[k]))||
  typeof token!=='string'||!/^[a-f0-9]{64}$/.test(token)||!Number.isSafeInteger(expiresAt))
  throw Error('INTAKE_SESSION_INVALID');
 const expected=Buffer.from('Bearer '+token);
 const files={'/':['qbe-intake.html','text/html; charset=utf-8'],'/qbe-intake.js':['qbe-intake.js','text/javascript; charset=utf-8']};
 const server=http.createServer(async(req,res)=>{
  const reply=(status,value)=>{
   res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});
   res.end(JSON.stringify(value));
  };
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'");
  const address=server.address(),host='127.0.0.1:'+address?.port,origin='http://'+host;
  if(req.headers.host!==host||req.headers.origin&&req.headers.origin!==origin)return reply(403,{error:'ORIGIN_DENIED'});
  if(req.method==='GET'&&Object.hasOwn(files,req.url)){
   const [file,type]=files[req.url];
   try{const bytes=fs.readFileSync(path.join(__dirname,'..','ui',file));res.writeHead(200,{'Content-Type':type});return res.end(bytes);}
   catch{return reply(500,{error:'VIEW_UNAVAILABLE'});}
  }
  const supplied=Buffer.from(req.headers.authorization||'');
  if(Date.now()>=expiresAt||supplied.length!==expected.length||!timingSafeEqual(supplied,expected))
   return reply(401,{error:'SESSION_REQUIRED'});
  if(req.url==='/api/intake'&&req.method==='GET'){
   try{return reply(200,store.getIntakeStatus(scope));}catch{return reply(500,{error:'INTAKE_READ_FAILED'});}
  }
  const routes={'/api/offers/first-client':'POST','/api/intake/prepare':'POST','/api/intake':'PUT','/api/intake/accept':'POST','/api/intake/revoke':'POST'};
  if(!Object.hasOwn(routes,req.url)||req.method!==routes[req.url])return reply(404,{error:'NOT_FOUND'});
  if(req.headers.origin!==origin||req.headers['content-type']?.split(';')[0]!=='application/json')
   return reply(403,{error:'JSON_ORIGIN_REQUIRED'});
  if(Number(req.headers['content-length']||0)>65536)return reply(413,{error:'BODY_TOO_LARGE'});
  let body;
  try{
   const chunks=[];let size=0;
   for await(const chunk of req){size+=chunk.length;if(size>65536)return reply(413,{error:'BODY_TOO_LARGE'});chunks.push(chunk);}
   body=JSON.parse(Buffer.concat(chunks).toString('utf8'));
  }catch{return reply(400,{error:'INVALID_JSON'});}
  try{
   if(req.url==='/api/offers/first-client'){
    if(!body||Object.keys(body).sort().join(',')!=='details,expectedRevision,mobile'||
       !Number.isSafeInteger(body.expectedRevision)||body.expectedRevision<0||body.expectedRevision>=100)
     throw Error('INTAKE_INVALID');
    const revision=store.getIntakeStatus(scope).draft?.revision??0;
    if(revision!==body.expectedRevision)throw Error('INTAKE_REVISION_CONFLICT');
    const offer=firstClientOffer({details:body.details,revision:revision+1,requestId:scope.orderId,mobile:body.mobile});
    return reply(200,{offer,invoice:invoiceMetadataDraft(offer)});
   }
   if(req.url==='/api/intake/prepare'){
    if(!body||Object.keys(body).sort().join(',')!=='details,expectedRevision'||
       !Number.isSafeInteger(body.expectedRevision)||body.expectedRevision<0||body.expectedRevision>=100)
     throw Error('INTAKE_INVALID');
    const revision=store.getIntakeStatus(scope).draft?.revision??0;
    if(revision!==body.expectedRevision)throw Error('INTAKE_REVISION_CONFLICT');
    return reply(200,prepareIntake(body.details,revision+1));
   }
   if(req.url==='/api/intake'){
    if(!body||Object.keys(body).sort().join(',')!=='details,expectedRevision')throw Error('INTAKE_INVALID');
    return reply(200,{draft:store.saveIntakeDraft(scope,body.details,body.expectedRevision)});
   }
   if(req.url==='/api/intake/accept'){
    if(!body||Object.keys(body).sort().join(',')!=='domainProof,domainSource,representative'||
     typeof body.domainSource!=='string'||!/^[A-Za-z0-9+/]+={0,2}$/.test(body.domainSource))throw Error('INTAKE_INVALID');
    const event=store.acceptIntake(scope,{...body,domainSource:Buffer.from(body.domainSource,'base64')});
    return reply(200,{event});
   }
   if(!body||Object.keys(body).join(',')!=='proof')throw Error('INTAKE_INVALID');
   return reply(200,{event:store.revokeIntake(scope,body.proof)});
  }catch(e){
   const code=/^[A-Z_]+$/.test(e.message)?e.message:'INTAKE_INVALID';
   return reply(code==='INTAKE_REVISION_CONFLICT'?409:400,{error:code});
  }
 });
 server.requestTimeout=15000;
 return server;
}
module.exports={createIntakeServer};
