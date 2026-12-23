import {spawnSync} from 'node:child_process';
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
 const rows=await inventory(page);
 assert.deepEqual(rows,[
 {selector:'#q',tag:'input',label:'Search'},
 {selector:'#cart',tag:'button',label:'Cart'},
 {selector:'#product',tag:'a',label:'Product'},
 {selector:'#checkout',tag:'button',label:'Checkout'}]);
 const result=spawnSync('python3',['development/onboarding/pipeline.py'],{input:JSON.stringify(rows),encoding:'utf8',timeout:10000});
 assert.equal(result.status,0,result.stderr);
 const report=JSON.parse(result.stdout);
 assert.deepEqual(report.inventory,rows.map(({selector,tag})=>({selector,tag})));
 assert.deepEqual(report.groups,{search:[],product:[],cart:[],checkout:[],unknown:['#q','#cart','#product','#checkout']});
 assert.equal(report.ready,false);
 } finally {await browser.close();}
});

import {inspectPlatform,detectPlatform} from './platform-adapters.mjs';
test('four platform fingerprints in real Chromium; unknown and ambiguous fail closed',async()=>{
 const browser=await chromium.launch({headless:true});
 try {
 const page=await browser.newPage({serviceWorkers:'block'});
 await page.route('**/*',r=>r.abort());
 for(const [platform,markers] of Object.entries({woocommerce:['woocommerce','wc-ajax'],shopify:['cdn.shopify.com','shopify-section'],prestashop:['prestashop','/modules/ps_'],magento:['mage/cookies','Magento_Ui']})){
 await page.setContent('<div class="'+markers.join(' ')+'"></div>');
 assert.equal((await inspectPlatform(page)).platform,platform);
 }
 assert.equal(detectPlatform(['woocommerce']).platform,'unknown');
 assert.equal(detectPlatform(['woocommerce','wc-ajax','cdn.shopify.com','shopify-section']).ambiguous,true);
 assert.throws(()=>detectPlatform([null]),TypeError);
 } finally {await browser.close();}
});

import {planReadOnlyOperations} from './api-contract.mjs';
test('OpenAPI planning excludes writes, authentication and unresolved parameters',()=>{
 const report=planReadOnlyOperations({openapi:'3.0.3',paths:{'/products':{get:{},post:{}},'/private':{get:{security:[{token:[]}]}},'/products/{id}':{get:{}},'/search':{get:{parameters:[{required:true}]}},'/health':{head:{}}}});
 assert.deepEqual(report.planned,[{path:'/products',method:'GET'},{path:'/health',method:'HEAD'}]);
 assert.deepEqual(report.excluded.map(x=>x.reason),['method-not-read-only','authentication-review','unresolved-path-parameter','parameter-review']);
 assert.throws(()=>planReadOnlyOperations({openapi:'3.0.3',paths:{'//external':{get:{}}}}),TypeError);
});
