import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {chromium} from 'playwright';
import {collectFixtureFindings} from '../lib/qbe-fixture-findings.mjs';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';

test('fixture browser skips query-bearing links without probing another resource',{timeout:60000},async()=>{
 const hits=[];
 const server=createServer((req,res)=>{
  hits.push([req.method,req.url]);
  if(req.url==='/')return res.end('<!doctype html><title>Fixture</title><a href="/ok">OK</a><a href="/dead">Dead</a><a href="/query?variant=42">Variant</a>');
  if(req.url==='/dead'||req.url==='/query'){res.statusCode=404;return res.end();}
  return res.end('ok');
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 let browser;
 try{
  browser=await chromium.launch();
  const context=await browser.newContext({serviceWorkers:'block',viewport:{width:800,height:600}});
  await installFixtureBrowserGuard(context,origin,{requests:20,bytes:100000});
  const page=await context.newPage();
  await page.goto(origin);
  const findings=await collectFixtureFindings(page,origin);
  assert.deepEqual(findings,[{rule:'broken-link',target:'/dead',status:404}]);
  assert.ok(hits.some(([method,url])=>method==='HEAD'&&url==='/ok'));
  assert.ok(hits.some(([method,url])=>method==='HEAD'&&url==='/dead'));
  assert.ok(hits.every(([method,url])=>method!=='HEAD'||!url.startsWith('/query')));
 }finally{
  await browser?.close();
  await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});
 }
});

test('fixture browser detects clean and faulty overflow and image alternatives',{timeout:60000},async()=>{
 const server=createServer((req,res)=>{
  if(req.url==='/missing'){res.statusCode=404;return res.end();}
  if(req.url==='/faulty')return res.end('<!doctype html><title>Faulty</title><main style="width:3000px">Fault</main><img src="/missing">');
  return res.end('<!doctype html><title>Clean</title><main>Clean</main>');
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 let browser;
 try{
  browser=await chromium.launch();
  const context=await browser.newContext({serviceWorkers:'block',viewport:{width:800,height:600}});
  await installFixtureBrowserGuard(context,origin,{requests:20,bytes:100000});
  const page=await context.newPage();
  await page.goto(origin+'/');
  assert.deepEqual(await collectFixtureFindings(page,origin),[]);
  await page.goto(origin+'/faulty');
  const results=await collectFixtureFindings(page,origin);
  assert.deepEqual(results.map(item=>item.rule).sort(),['broken-image','horizontal-overflow','missing-alt']);
 }finally{
  await browser?.close();
  await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});
 }
});
