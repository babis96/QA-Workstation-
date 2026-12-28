// Run only the local synthetic financial contracts. No external URL is accepted.
import {chromium,firefox,webkit} from 'playwright';
import {financialCases,financialCase} from '../fixtures/ecja-financial-cases.mjs';
import {startFinancialFixture,readFinancialUi,verifyFinancialEvidence} from '../lib/ecja-financial-lab.mjs';

const args=process.argv.slice(2),options={caseId:null,engine:null};
for(let i=0;i<args.length;i+=2){
 const key=args[i],value=args[i+1];
 if(!value||!['--case','--engine'].includes(key))throw Error('Usage: --case ECJA-T049 --engine chromium');
 const target=key==='--case'?'caseId':'engine';
 if(options[target]!==null)throw Error('DUPLICATE_OPTION');
 options[target]=value;
}
const engines={chromium,firefox,webkit};
if(options.engine!==null&&!Object.hasOwn(engines,options.engine))throw Error('FINANCIAL_ENGINE_UNKNOWN');
const cases=options.caseId?[financialCase(options.caseId)]:financialCases();
const selected=options.engine?[options.engine]:Object.keys(engines);
const results=[];
for(const name of selected){
 const executablePath=name==='chromium'?process.env.QA_EH_CHROMIUM:undefined;
 const browser=await engines[name].launch(executablePath?{executablePath}:{});
 try{
  for(const item of cases)for(const [index] of item.variants.entries()){
   const fixture=await startFinancialFixture(item.id,index);
   try{
    const context=await browser.newContext({serviceWorkers:'block'});
    try{
     await context.route('**/*',route=>{
      const url=new URL(route.request().url());
      return url.origin===fixture.origin&&url.pathname==='/quote'&&!url.search?route.continue():route.abort();
     });
     const page=await context.newPage(),response=await page.goto(fixture.origin+'/quote');
     if(response?.status()!==200)throw Error('FINANCIAL_UI_UNAVAILABLE');
     const ui=await readFinancialUi(page);
     const apiResponse=await context.request.get(fixture.origin+'/api/quote',{maxRedirects:0});
     if(apiResponse.status()!==200)throw Error('FINANCIAL_API_UNAVAILABLE');
     const api=await apiResponse.json();
     const proof=verifyFinancialEvidence(item.id,index,{sessionId:fixture.sessionId,ui,api});
     results.push({...proof,engine:name,status:'passed'});
    }finally{await context.close();}
   }finally{await fixture.close();}
  }
 }finally{await browser.close();}
}
process.stdout.write(JSON.stringify({scope:'local-synthetic-only',results},null,2)+'\n');
