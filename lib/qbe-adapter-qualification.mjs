// Fixed owned DOM corpus. It performs no clicks or network requests.
import {chromium,firefox,webkit} from 'playwright';
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
const require=createRequire(import.meta.url);
const {adapterCandidate,capabilities}=require('./qbe-adapter-sdk.cjs');
const engines={chromium,firefox,webkit};
const sha=x=>createHash('sha256').update(x).digest('hex');
function corpus(index){
 const capability=capabilities[index%capabilities.length],ambiguous=index%5===0;
 // The reference marker is unavailable to the SDK selector grammar.
 const nodes=capabilities.map(c=>'<button data-qa="'+c+'" id="control-'+c+'" data-reference="'+
  (c===capability?'target':'other')+'">'+c+'</button>').join('');
 const duplicate=ambiguous?'<button data-qa="'+capability+'" data-reference="ambiguous">'+capability+'</button>':'';
 return {capability,ambiguous,html:'<!doctype html><html lang="en"><title>Owned adapter fixture</title><main>'+nodes+duplicate+'</main></html>'};
}
export async function qualifyOwnedAdapter(manifest,{engine='chromium'}={}){
 const candidate=adapterCandidate(manifest);
 if(!Object.hasOwn(engines,engine))throw Error('ADAPTER_SDK_ENGINE_INVALID');
 const browser=await engines[engine].launch({headless:true});let context;
 let recoverable=0,recovered=0,ambiguous=0,blocked=0,wrong=0,actions=0,changedOutcomes=0;
 const observations=[];
 try{
  context=await browser.newContext({serviceWorkers:'block'});
  await context.route('**/*',route=>route.abort('blockedbyclient'));
  const page=await context.newPage();
  for(let i=0;i<100;i++){
   const sample=corpus(i);
   await page.setContent(sample.html,{waitUntil:'load'});
   const before=sha(await page.content());
   const found=page.locator(candidate.selectors[sample.capability]);
   const count=await found.count();
   const matches=count===1&&await found.isVisible()&&await found.isEnabled()&&
    await found.getAttribute('data-reference')==='target';
   if(sample.ambiguous){ambiguous++;if(count!==1)blocked++;else wrong++;}
   else{recoverable++;if(matches)recovered++;else if(count===1)wrong++;}
   if(sha(await page.content())!==before)changedOutcomes++;
   observations.push({sample:i,capability:sample.capability,ambiguous:sample.ambiguous,count,matches});
  }
 }finally{try{if(context)await context.close();}finally{await browser.close();}}
 const report={candidateDigest:candidate.digest,total:100,recoverable,recovered,ambiguous,blocked,wrong,actions,
  changedOutcomes,engine,scope:'owned-synthetic-dom',observationsSha256:sha(JSON.stringify(observations)),
  independentlyCertified:false,active:false};
 return report;
}
