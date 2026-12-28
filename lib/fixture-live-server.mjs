import http from 'node:http';
import fs from 'node:fs';
import {timingSafeEqual} from 'node:crypto';

const assets={
 '/':['fixture-live.html','text/html; charset=utf-8'],
 '/fixture-live.js':['fixture-live.js','text/javascript; charset=utf-8']
};
export function createFixtureLiveServer({store,scope,token,onRestart=null}){
 if(!store||!scope||typeof token!=='string'||!/^[a-f0-9]{64}$/.test(token))throw Error('INVALID_LIVE_SESSION');
 const expected=Buffer.from('Bearer '+token);
 const server=http.createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'");
  const json=(status,data)=>{res.writeHead(status,{'content-type':'application/json; charset=utf-8'});res.end(JSON.stringify(data));};
  const address=server.address(),host='127.0.0.1:'+address?.port,origin='http://'+host;
  if(req.socket.remoteAddress!=='127.0.0.1'||req.headers.host!==host||req.headers.origin&&req.headers.origin!==origin)
   return json(403,{error:'LOCAL_ORIGIN_REQUIRED'});
  if(req.method==='GET'&&Object.hasOwn(assets,req.url)){
   const [file,type]=assets[req.url];
   try{const bytes=fs.readFileSync(new URL('../ui/'+file,import.meta.url));res.writeHead(200,{'content-type':type});return res.end(bytes);}
   catch{return json(500,{error:'VIEW_UNAVAILABLE'});}
  }
  const supplied=Buffer.from(req.headers.authorization||'');
  if(supplied.length!==expected.length||!timingSafeEqual(supplied,expected))return json(401,{error:'SESSION_REQUIRED'});
  if(req.method==='GET'&&req.url==='/api/progress'){
   try{const progress=store.getFixtureProgress(scope);return json(200,{progress,recovery:store.getFixtureRecovery(scope),restartAvailable:!!onRestart&&['stopped','failed'].includes(progress?.state)});}catch{return json(500,{error:'PROGRESS_READ_FAILED'});}
  }
  if(req.method==='POST'&&['/api/stop','/api/restart','/api/recover'].includes(req.url)){
   if(req.headers.origin!==origin||req.headers['content-type']?.split(';')[0]!=='application/json')
    return json(403,{error:'SAME_ORIGIN_JSON_REQUIRED'});
   let body='';try{for await(const chunk of req){body+=chunk;if(body.length>128)return json(413,{error:'BODY_TOO_LARGE'});}
    if(req.url==='/api/recover'){
     let input;try{input=JSON.parse(body);}catch{return json(400,{error:'INVALID_RECOVERY'});}
     if(!input||Object.keys(input).join(',')!=='fingerprint'||typeof input.fingerprint!=='string'||
      !/^[a-f0-9]{64}$/.test(input.fingerprint))return json(400,{error:'INVALID_RECOVERY'});
     try{return json(200,{recovered:store.recoverFixtureProgress(scope,input.fingerprint)});}
     catch{return json(409,{error:'RECOVERY_NOT_AVAILABLE_OR_CHANGED'});}
    }
    if(body!=='{}')return json(400,{error:'INVALID_STOP'});
    if(req.url==='/api/restart'){
     const progress=store.getFixtureProgress(scope);
     if(!onRestart||!['stopped','failed'].includes(progress?.state))return json(409,{error:'RESTART_NOT_AVAILABLE'});
     try{return json(200,{url:await onRestart()});}catch{return json(409,{error:'RESTART_FAILED'});}
    }
    return json(200,{stopped:store.stopFixtureProgress(scope)});
   }catch{return json(409,{error:'STOP_FAILED'});}
  }
  return json(404,{error:'NOT_FOUND'});
 });
 server.requestTimeout=10000;
 return server;
}
