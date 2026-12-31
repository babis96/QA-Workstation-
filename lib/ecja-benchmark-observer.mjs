// The observer receives approved expectations and opaque case IDs only.
import {compareFinancial} from './competitive-finance.mjs';
import {BENCHMARK_FIELDS} from './ecja-benchmark-contract.mjs';
const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
function scope(value){
 const u=new URL(value);
 if(u.protocol!=='http:'||u.hostname!=='127.0.0.1'||!u.port||u.username||u.password||u.pathname!=='/'||u.search||u.hash)
  throw Error('BENCHMARK_SCOPE_INVALID');
 return u.origin;
}
export async function observeBlindCase(browser,origin,input){
 const base=scope(origin);
 if(!input||!uuid.test(input.id)||!input.expected||
  JSON.stringify(Object.keys(input.expected).sort())!==JSON.stringify([...BENCHMARK_FIELDS].sort()))
  throw Error('BENCHMARK_INPUT_INVALID');
 const context=await browser.newContext({serviceWorkers:'block'});let page;
 try{
  await context.route('**/*',route=>{
   const request=route.request(),u=new URL(request.url());
   return request.method()==='GET'&&u.origin===base&&u.pathname==='/case/'+input.id&&!u.search?
    route.continue():route.abort('blockedbyclient');
  });
  page=await context.newPage();
  const response=await page.goto(base+'/case/'+input.id,{waitUntil:'load',timeout:15000});
  if(response?.status()!==200)throw Error('BENCHMARK_UI_UNAVAILABLE');
  const outputs=await page.locator('output[data-field]').evaluateAll(nodes=>nodes.map(n=>[n.dataset.field,n.textContent]));
  const ui={};
  for(const [field,value] of outputs){
   if(!BENCHMARK_FIELDS.includes(field)||Object.hasOwn(ui,field))throw Error('BENCHMARK_UI_INVALID');
   ui[field]=JSON.parse(value);
  }
  const apiResponse=await fetch(base+'/api/case/'+input.id,{redirect:'error',signal:AbortSignal.timeout(10000)});
  if(apiResponse.status!==200)throw Error('BENCHMARK_API_UNAVAILABLE');
  const api=await apiResponse.json();
  for(const values of [ui,api])
   if(!values||JSON.stringify(Object.keys(values).sort())!==JSON.stringify([...BENCHMARK_FIELDS].sort()))
    throw Error('BENCHMARK_FIELDS_INCOMPLETE');
  const mismatches=compareFinancial(input.expected,ui,api).map(x=>x.source+':'+x.field);
  for(const field of ['quantity','sku','stock'])
   for(const [source,values] of [['ui',ui],['api',api]])
    if(values[field]!==input.expected[field])mismatches.push(source+':'+field);
  return {id:input.id,status:'observed',findings:mismatches.sort()};
 }catch{
  return {id:input.id,status:'incomplete',findings:[]};
 }finally{await context.close();}
}
