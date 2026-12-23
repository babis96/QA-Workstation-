import http from 'node:http';
import {validateResponse,resolveLocalSchema} from './response-schema.mjs';
import {planReadOnlyOperations} from './api-contract.mjs';
export async function executeSandbox(spec,origin){
 const base=new URL(origin);
 if(base.protocol!=='http:'||base.hostname!=='127.0.0.1'||!base.port||base.username||base.password||base.pathname!=='/'||base.search||base.hash) throw new Error('explicit loopback sandbox required');
 const {planned,excluded}=planReadOnlyOperations(spec);
 if(planned.length>50) throw new Error('operation budget exceeded');
 const results=[];
 for(const op of planned){
 const url=new URL(op.path,base);
 if(url.origin!==base.origin) throw new Error('origin mismatch');
 const result=await new Promise(resolve=>{
 const start=performance.now();
 const req=http.request(url,{method:op.method,agent:false},res=>{
 let bytes=0; const chunks=[];
 res.on('data',chunk=>{bytes+=chunk.length;if(bytes>1048576) req.destroy(new Error('response budget exceeded')); else chunks.push(chunk);});
 res.on('error',e=>resolve({status:null,error:e.message}));
 res.on('end',()=>{
 const response=spec.paths[op.path][op.method.toLowerCase()].responses;
 const declared=response?.[String(res.statusCode)]??response?.default;
 const schema=declared?.content?.['application/json']?.schema;
 let findings=[];
 if(response&&!declared) findings.push({path:''unexpected-status'});
 if(schema&&op.method!=='HEAD'){
 try{findings.push(...validateResponse(JSON.parse(Buffer.concat(chunks).toString('utf8')),resolveLocalSchema(schema,spec)));}
 catch{findings.push({path:'
 });
 const timer=setTimeout(()=>req.destroy(new Error('timeout')),3000);
 req.on('close',()=>clearTimeout(timer));
 req.on('error',e=>resolve({status:null,error:e.message,pass:false}));
 req.end();
 });
 results.push({...op,...result});
 }
 return {results,excluded};
}
,code:'invalid-json-or-schema'});}
 }
 resolve({status:res.statusCode,bytes,elapsedMs:performance.now()-start,findings,pass:res.statusCode>=200&&res.statusCode<300&&findings.length===0});
 });
 });
 const timer=setTimeout(()=>req.destroy(new Error('timeout')),3000);
 req.on('close',()=>clearTimeout(timer));
 req.on('error',e=>resolve({status:null,error:e.message,pass:false}));
 req.end();
 });
 results.push({...op,...result});
 }
 return {results,excluded};
}
,code:'unexpected-status'});
 if(schema&&op.method!=='HEAD'){
 try{findings.push(...validateResponse(JSON.parse(Buffer.concat(chunks).toString('utf8')),resolveLocalSchema(schema,spec)));}
 catch{findings.push({path:''invalid-json-or-schema'});}
 }
 resolve({status:res.statusCode,bytes,elapsedMs:performance.now()-start,findings,pass:res.statusCode>=200&&res.statusCode<300&&findings.length===0});
 });
 });
 const timer=setTimeout(()=>req.destroy(new Error('timeout')),3000);
 req.on('close',()=>clearTimeout(timer));
 req.on('error',e=>resolve({status:null,error:e.message,pass:false}));
 req.end();
 });
 results.push({...op,...result});
 }
 return {results,excluded};
}
,code:'invalid-json-or-schema'});}
 }
 resolve({status:res.statusCode,bytes,elapsedMs:performance.now()-start,findings,pass:res.statusCode>=200&&res.statusCode<300&&findings.length===0});
 });
 });
 const timer=setTimeout(()=>req.destroy(new Error('timeout')),3000);
 req.on('close',()=>clearTimeout(timer));
 req.on('error',e=>resolve({status:null,error:e.message,pass:false}));
 req.end();
 });
 results.push({...op,...result});
 }
 return {results,excluded};
}
