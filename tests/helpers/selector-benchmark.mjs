import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {resolveReadSelector} from '../../lib/phase-eh-discovery.mjs';
import {checkAdapterReview} from './adapter-review-check.mjs';
export const candidateCartSelector='#new-cart';

// Controlled DOM changes, including ambiguous and stale controls.
export async function checkSelectorBenchmark(executablePath,context){
 const browser=await chromium.launch(executablePath?{executablePath}:{});
 const counts={total:0,recoverable:0,recovered:0,unchanged:0,ambiguous:0,blocked:0,wrong:0,actions:0};
 try{
  const context=await browser.newContext({serviceWorkers:'block'});
  await context.route('**/*',route=>route.abort());
  const page=await context.newPage();
  for(let i=0;i<100;i++){
   const type=i<60?'recoverable':i<70?'unchanged':i<85?'ambiguous':'stale';
   const target='<a id="new-cart" data-expected="yes">Cart</a>';
   const markup=type==='recoverable'?'<section class="layout-'+i+'">'+target+'</section>':
    type==='unchanged'?'<a id="old-cart" data-expected="yes">Cart</a>':
    type==='ambiguous'?(i%2?target+'<a id="other-cart">Cart</a>':
     '<a id="old-cart">Cart</a><a id="old-cart">Cart</a>'):
    '<a id="old-cart">Account</a>'+target;
   await page.setContent('<main>'+markup+'</main>');
   await page.evaluate(()=>{window.actionCount=0;document.addEventListener('click',()=>window.actionCount++);});
   const result=await resolveReadSelector(page,{primary:'#old-cart',alternatives:[candidateCartSelector],
    fingerprint:{tag:'a',name:'Cart'}});
   counts.total++;
   assert.equal(result.executionAuthorized,false);
   if(type==='recoverable'){
    counts.recoverable++;
    if(result.status==='fallback'&&await page.locator(result.selector).getAttribute('data-expected')==='yes')counts.recovered++;
    else if(result.selector)counts.wrong++;
   }else if(type==='unchanged'){
    assert.equal(result.status,'primary');counts.unchanged++;
    if(await page.locator(result.selector).getAttribute('data-expected')!=='yes')counts.wrong++;
   }else{
    counts.ambiguous++;
    if(result.status==='blocked')counts.blocked++;else counts.wrong++;
   }
   counts.actions+=await page.evaluate(()=>window.actionCount);
  }
  assert.equal(counts.total,100);assert.ok(counts.recovered/counts.recoverable>=.9);
  assert.equal(counts.blocked,counts.ambiguous);assert.equal(counts.wrong,0);assert.equal(counts.actions,0);
  await checkAdapterReview(page,counts,{...context,executablePath,candidateCartSelector});
  console.log('SELECTOR_BENCHMARK '+JSON.stringify(counts));return counts;
 }finally{await browser.close();}
}
