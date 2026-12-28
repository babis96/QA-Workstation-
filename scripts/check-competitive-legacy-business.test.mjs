import test from 'node:test';
import assert from 'node:assert/strict';
import feed from '../lib/feed.cjs';
import readiness from '../lib/readiness.cjs';
import kpi from '../lib/service-kpi.cjs';
import findings from '../lib/findings.cjs';
test('feed sale price currency and availability discrepancies',()=>{
 const [item]=feed.parseFeed('<item><g:id>a</g:id><g:price>20 EUR</g:price><g:sale_price>10 EUR</g:sale_price><g:availability>in stock</g:availability></item>');
 const page=feed.pageOffer('<script type="application/ld+json">{"@type":"Product","offers":{"price":10,"priceCurrency":"EUR","availability":"InStock"}}</script>');
 assert.deepEqual(feed.compareItem(item,page).errors,[]);
 assert.equal(feed.compareItem(item,{...page,price:{cents:2000},currency:'USD',availability:'out_of_stock'}).errors.length,3);
 assert.match(feed.compareItem(item,null,404).errors[0],/FEED-LINK-404/);
});
test('readiness blocks maintenance foreign redirects and access challenges',()=>{
 assert.equal(readiness.classifyReadiness({status:200,body:'<h1>Shop</h1>'}).runnable,true);
 assert.equal(readiness.classifyReadiness({status:503}).state,'maintenance');
 assert.equal(readiness.classifyReadiness({status:403}).state,'blocked');
 assert.equal(readiness.classifyReadiness({status:302,origin:'https://example.invalid',location:'https://other.invalid'}).state,'misconfigured');
});
test('service economics calculates synthetic overage and SLA without external actions',()=>{
 const r=kpi.evaluateServiceEconomics({includedRuns:1,runs:[{costUsd:1,minutes:2,passed:true},{costUsd:2,minutes:3,passed:false}]});
 assert.equal(r.totalCostUsd,4.5);assert.equal(r.totalMinutes,5);assert.equal(r.overageRuns,1);assert.equal(r.actualSlaPct,50);assert.equal(r.slaMet,false);
});
test('findings require comparable clean evidence before fixed verdict',()=>{
 const old={id:'a',projects:['chromium','firefox'],severity:'high',title:'fixture'};
 const partial=new Map([['a',new Map([['chromium',true]])]]);
 assert.equal(findings.compare([old],[],partial).pending.length,1);
 const full=new Map([['a',new Map([['chromium',true],['firefox',true]])]]);
 assert.equal(findings.compare([old],[],full).fixed.length,1);
 assert.equal(findings.verdict({curr:[],cov:[{state:'covered'}],pending:[old]}).verdict,'incomplete');
 assert.equal(findings.verdict({curr:[old],cov:[]}).verdict,'no-go');
});
