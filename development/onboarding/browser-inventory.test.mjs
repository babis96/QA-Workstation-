import {test} from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {inventory} from './browser-inventory.mjs';
test('real browser inventory without external requests',async()=>{
 const browser=await chromium.launch({headless:true});
 try {
 const page=await browser.newPage({serviceWorkers:'block'});
 await page.route('**/*',r=>r.abort());
 await page.setContent('<input id="q" aria-label="Search"><button id="cart">Cart</button><a id="product">Product</a><button>Unknown</button><button id="checkout">Checkout</button>');
 assert.deepEqual(await inventory(page),[
 {selector:'#q',tag:'input',label:'Search'},
 {selector:'#cart',tag:'button',label:'Cart'},
 {selector:'#product',tag:'a',label:'Product'},
 {selector:'#checkout',tag:'button',label:'Checkout'}]);
 } finally {await browser.close();}
});
