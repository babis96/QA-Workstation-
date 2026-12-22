import test from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {verifySelectorCandidate} from '../lib/onboarding/selector-verification.mjs';
test('selector confidence distinguishes unique, ambiguous, hidden and incompatible candidates',async()=>{
 const browser=await chromium.launch();
 try{
 const context=await browser.newContext({offline:true,serviceWorkers:'block'});
 const page=await context.newPage();
 await page.setContent('<input id="search" type="search"><button class="add">Add</button><button class="add">Add</button><button id="hidden" hidden>Checkout</button><button id="disabled" disabled>Checkout</button><div id="wrong">Cart</div>');
 for(const [field,selector,confidence] of [['search','#search','unique_visible_candidate'],['add','.add','ambiguous'],['checkout','#hidden','hidden'],['checkout','#disabled','review_required'],['cart','#wrong','review_required'],['cart','#missing','missing']]){
 const result=await verifySelectorCandidate(page,field,selector);
 assert.equal(result.confidence,confidence);assert.equal(result.executionAuthorized,false);
 }
 }finally{await browser.close();}
});
