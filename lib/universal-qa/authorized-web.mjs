import { createHash } from 'node:crypto';
import { assertAdmission,digest,freeze,identifier } from './contracts.mjs';
import { readBearer } from './rest-authorization.mjs';
import { requestPinnedRest } from './authorized-rest.mjs';
import { observation,summarize } from './results.mjs';

// Parse inert HTML in an offline browser context. Scripts, frames and assets are never run or fetched.
export async function inspectHtmlSource(browser,html,signal){
  if(!browser||signal.aborted)throw Error('UQA_DOCUMENT_STOPPED');
  const context=await browser.newContext({javaScriptEnabled:false,offline:true,serviceWorkers:'block',acceptDownloads:false});
  try{
    await context.route('**/*',route=>route.abort('blockedbyclient'));
    if(context.routeWebSocket)await context.routeWebSocket('**/*',socket=>socket.close());
    const page=await context.newPage();
    let stop;
    const aborted=new Promise((_,reject)=>{
      stop=()=>reject(Error('UQA_DOCUMENT_STOPPED'));
      if(signal.aborted)stop();else signal.addEventListener('abort',stop,{once:true});
    });
    let result;
    try{result=await Promise.race([
      page.evaluate(source=>{
        const doc=new DOMParser().parseFromString(source,'text/html');
        const count=s=>doc.querySelectorAll(s).length;
        return {titlePresent:!!doc.querySelector('title')?.textContent?.trim(),
          langPresent:!!doc.documentElement?.getAttribute('lang')?.trim(),
          mainCount:count('main,[role="main"]'),h1Count:count('h1'),
          missingImageAlt:count('img:not([alt])'),formCount:count('form')};
      },html),aborted]);}
    finally{signal.removeEventListener('abort',stop);}
    if(signal.aborted)throw Error('UQA_DOCUMENT_STOPPED');
    return result;
  }finally{await context.close();}
}

export async function executeAuthorizedWeb({plan,grant,run,authorization,reserve,browser,isStopped=()=>false},deps={}){
  identifier(run);
  if(!browser||grant.environment!=='staging'||authorization.purpose!=='web-source'||
    digest(grant)!==digest(authorization.grant)||typeof reserve!=='function'||
    plan.cases.some(c=>!c.executable||c.capability!=='source-document'))throw Error('UQA_DOCUMENT_SCOPE');
  const {maxBytes,timeoutMs}=authorization.limits;
  const credential=authorization.credentialFile===null?null:readBearer(authorization.credentialFile);
  const controller=new AbortController(),signal=AbortSignal.any([controller.signal,AbortSignal.timeout(timeoutMs)]);
  const poll=setInterval(()=>{try{if(isStopped())controller.abort();}catch{controller.abort();}},250);poll.unref();
  const results=[],evidence=[];let bytes=0,requests=0,byteBudgetExhausted=false;
  try{
    for(const c of plan.cases){
      let response,failure;
      try{
        if(isStopped()||signal.aborted)throw Error('UQA_DOCUMENT_STOPPED');
        assertAdmission(plan,grant,{url:grant.origin+c.path,action:'read'});
        if(byteBudgetExhausted||bytes>=maxBytes)throw Error('UQA_REST_BYTE_LIMIT');
        reserve(c.path);requests++;
        let r;
        try{r=await requestPinnedRest({origin:grant.origin,path:c.path,credential,maxBytes:maxBytes-bytes,
          signal,accept:'text/html'},deps);}catch(e){byteBudgetExhausted=true;throw e;}
        bytes+=r.bytes;
        if(r.contentType!=='text/html'||r.charset&&!['utf-8','utf8'].includes(r.charset))throw Error('UQA_DOCUMENT_CONTENT_TYPE');
        let html;try{html=new TextDecoder('utf-8',{fatal:true}).decode(r.body);}catch{throw Error('UQA_DOCUMENT_ENCODING');}
        const metrics=await inspectHtmlSource(browser,html,signal);
        if(isStopped()||signal.aborted)throw Error('UQA_DOCUMENT_STOPPED');
        const receipt={path:c.path,status:r.status,bytes:r.bytes,metrics,bodyDigest:createHash('sha256').update(r.body).digest('hex')};
        const id='ev-'+digest(receipt);evidence.push({...receipt,id});
        response={status:r.status,...metrics,evidence:id};
      }catch(e){failure=/^UQA_[A-Z0-9_]+$/.test(e.message)?e.message:'UQA_DOCUMENT_ERROR';}
      for(const [step,s] of c.steps.entries()){
        const base={tenant:grant.tenant,project:grant.project,run,caseId:c.id,step,expected:s.expected,comparator:s.compare};
        results.push(failure?observation({...base,state:'blocked',reason:failure}):
          observation({...base,actual:response[s.target],evidence:[response.evidence]}));
      }
    }
    return freeze({results,evidence,summary:summarize(results),usage:{requests,bytes,byteBudgetExhausted},
      limitations:['Authorized staging HTML source only; scripts and resources are not executed.',
        'Static structure checks do not certify accessibility, interaction, performance or rendered content.']});
  }finally{clearInterval(poll);}
}
