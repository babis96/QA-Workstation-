import { lookup } from 'node:dns/promises';
import { request as httpsRequest } from 'node:https';
import { isIPv4 } from 'node:net';
import { createHash } from 'node:crypto';
import { assertAdmission,digest,exactPath,freeze,identifier } from './contracts.mjs';
import { validateShape } from './api.mjs';
import { readBearer,stagingOrigin } from './rest-authorization.mjs';
import { observation,summarize } from './results.mjs';

// Conservatively reject private, reserved, documentation and multicast IPv4 ranges.
export function publicIPv4(address){
  if(!isIPv4(address))return false;
  const [a,b,c]=address.split('.').map(Number);
  return !(a===0||a===10||a===127||a>=224||a===100&&b>=64&&b<=127||
    a===169&&b===254||a===172&&b>=16&&b<=31||a===192&&(b===168||b===0||b===88&&c===99)||
    a===198&&(b===18||b===19||b===51&&c===100)||a===203&&b===0&&c===113);
}
function abortable(p,signal){
  if(signal.aborted)return Promise.reject(Error('UQA_REST_STOPPED'));
  return new Promise((resolve,reject)=>{
    const stop=()=>reject(Error('UQA_REST_STOPPED'));
    signal.addEventListener('abort',stop,{once:true});
    p.then(resolve,reject).finally(()=>signal.removeEventListener('abort',stop));
  });
}
// Dependencies are injectable for offline transport tests. The workspace always uses the defaults.
export async function requestPinnedRest({origin,path,credential=null,maxBytes,signal,accept='application/json'},deps={}){
  const u=stagingOrigin(origin);exactPath(path);
  const addresses=await abortable((deps.lookup||lookup)(u.hostname,{family:4,all:true,verbatim:true}),signal);
  if(!addresses.length||addresses.some(x=>x.family!==4||!publicIPv4(x.address)))throw Error('UQA_REST_DNS_DENIED');
  const pinned=addresses[0].address,req=(deps.request||httpsRequest);
  if(!['application/json','text/html','application/xml'].includes(accept)||!Number.isSafeInteger(maxBytes)||maxBytes<1||maxBytes>5000000||
    typeof path!=='string'||!path.startsWith('/')||path.startsWith('//')||/[?#%\\\u0000-\u0020]/.test(path))
    throw Error('UQA_REST_REQUEST');
  return new Promise((resolve,reject)=>{
    const request=req({protocol:'https:',hostname:u.hostname,port:443,servername:u.hostname,
      path,method:'GET',agent:false,family:4,autoSelectFamily:false,rejectUnauthorized:true,signal,
      lookup:(_host,options,cb)=>options?.all?cb(null,[{address:pinned,family:4}]):cb(null,pinned,4),
      headers:{accept,'accept-encoding':'identity',...(credential?{authorization:'Bearer '+credential}:{})}
    },async response=>{
      try{
        const status=response.statusCode;
        if(!Number.isInteger(status)||status<100||status>=600||status>=300&&status<400||
          [401,403,429].includes(status)||response.headers['content-encoding']&&
          response.headers['content-encoding']!=='identity'){
          response.destroy();throw Error('UQA_REST_RESPONSE_BLOCKED');
        }
        const length=Number(response.headers['content-length']);
        if(Number.isFinite(length)&&length>maxBytes){response.destroy();throw Error('UQA_REST_BYTE_LIMIT');}
        let bytes=0;const chunks=[];
        for await(const chunk of response){
          bytes+=chunk.length;
          if(bytes>maxBytes){response.destroy();throw Error('UQA_REST_BYTE_LIMIT');}
          chunks.push(Buffer.from(chunk));
        }
        const type=String(response.headers['content-type']||'');
        const charset=type.match(/;\s*charset\s*=\s*["']?([^;"'\s]+)/i)?.[1]?.toLowerCase()||null;
        resolve({status,bytes,body:Buffer.concat(chunks),contentType:type.split(';')[0].trim().toLowerCase(),charset});
      }catch(e){reject(e);}
    });
    request.once('error',reject);request.end();
  });
}

export async function executeAuthorizedRest({plan,grant,run,authorization,reserve,isStopped=()=>false},deps={}){
  identifier(run);
  if(grant.environment!=='staging'||authorization.purpose!=='api'||digest(grant)!==digest(authorization.grant)||
    typeof reserve!=='function'||plan.cases.some(c=>!c.executable||c.capability!=='rest'))
    throw Error('UQA_REST_SCOPE');
  const {maxBytes,timeoutMs}=authorization.limits;
  const credential=authorization.credentialFile===null?null:readBearer(authorization.credentialFile);
  const results=[],evidence=[],cache=new Map();
  const controller=new AbortController(),timeout=AbortSignal.timeout(timeoutMs);
  const signal=AbortSignal.any([controller.signal,timeout]);
  const poll=setInterval(()=>{try{if(isStopped())controller.abort();}catch{controller.abort();}},250);poll.unref();
  let bytes=0,requests=0,byteBudgetExhausted=false;
  try{
    for(const c of plan.cases){
      let response=cache.get(c.path),failure;
      if(!response){
        try{
          if(isStopped()||signal.aborted)throw Error('UQA_REST_STOPPED');
          assertAdmission(plan,grant,{url:grant.origin+c.path,action:'read'});
          if(byteBudgetExhausted||bytes>=maxBytes)throw Error('UQA_REST_BYTE_LIMIT');
          reserve(c.path);requests++;
          let r;
          try{r=await requestPinnedRest({origin:grant.origin,path:c.path,credential,maxBytes:maxBytes-bytes,signal},deps);}
          catch(e){byteBudgetExhausted=true;throw e;}
          bytes+=r.bytes;
          let parsed=null,validJson=false;
          if(r.contentType==='application/json'||r.contentType.endsWith('+json')){
            try{parsed=JSON.parse(r.body.toString('utf8'));validJson=true;}catch{}
          }
          const schemaValid=c.scenario?.schema?validJson&&validateShape(parsed,c.scenario.schema).valid:null;
          const receipt={path:c.path,status:r.status,bytes:r.bytes,validJson,schemaValid,
            bodyDigest:createHash('sha256').update(r.body).digest('hex')};
          const id='ev-'+digest(receipt);evidence.push({...receipt,id});
          response={status:r.status,schemaMismatches:schemaValid===true?0:1,evidence:id};
        }catch(e){failure=/^UQA_[A-Z0-9_]+$/.test(e.message)?e.message:'UQA_REST_TRANSPORT';response={failure};}
        cache.set(c.path,response);
      }
      failure=failure||response.failure;
      for(const [step,s] of c.steps.entries()){
        const base={tenant:grant.tenant,project:grant.project,run,caseId:c.id,step,expected:s.expected,comparator:s.compare};
        results.push(failure?observation({...base,state:'blocked',reason:failure}):
          observation({...base,actual:response[s.target],evidence:[response.evidence]}));
      }
    }
    return freeze({results,evidence,summary:summarize(results),usage:{requests,bytes,byteBudgetExhausted},
      limitations:['Authorized staging GET requests only; redirects are blocked.','Response bodies are not retained.']});
  }finally{clearInterval(poll);}
}
