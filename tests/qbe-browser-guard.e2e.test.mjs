import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {chromium} from 'playwright';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
async function serve(handler) {
 const server=createServer(handler);
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve)});
 return {server,url:'http://127.0.0.1:'+server.address().port};
}
test('real Chromium blocks cross-origin, mutation and redirect requests', {timeout:60000}, async()=>{
 let foreignHits=0, mutations=0, allowed=0;
 const foreign=await serve((req,res)=>{foreignHits++;res.end('foreign')});
 let local,browser;
 try {
  local=await serve((req,res)=>{
   if(req.method!=='GET') mutations++;
   if(req.url==='/redirect'){res.writeHead(302,{Location:foreign.url});res.end();return}
   if(req.url==='/allowed') allowed++;
   res.end('ok');
  });
  browser=await chromium.launch();
  const context=await browser.newContext({serviceWorkers:'block'});
  await installFixtureBrowserGuard(context,local.url);
  const page=await context.newPage();
  await page.goto(local.url);
  const results=await page.evaluate(async ({local,foreign})=>{
   const probe=async (url,options)=>{try{return (await fetch(url,options)).ok}catch{return false}};
   return [await probe(local+'/allowed'),await probe(foreign),await probe(local,{method:'POST'}),await probe(local+'/redirect')];
  },{local:local.url,foreign:foreign.url});
  assert.deepEqual(results,[true,false,false,false]);
  assert.equal(allowed,1);assert.equal(foreignHits,0);assert.equal(mutations,0);
 } finally {
  try {await browser?.close()} finally {
   for(const item of [local,foreign]) if(item) await new Promise(resolve=>item.server.close(resolve));
  }
 }
});
