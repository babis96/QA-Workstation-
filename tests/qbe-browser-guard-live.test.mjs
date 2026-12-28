import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {chromium} from 'playwright';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';

async function server(handler) {
  const s=createServer(handler);
  await new Promise((resolve,reject)=>{s.once('error',reject);s.listen(0,'127.0.0.1',resolve);});
  return {url:'http://127.0.0.1:'+s.address().port,close:()=>new Promise(resolve=>{s.close(resolve);s.closeAllConnections();})};
}
test('real Chromium blocks cross-origin, POST, redirects and excess concurrent requests', {timeout:60000}, async t=>{
  let foreignHits=0;
  const foreign=await server((req,res)=>{foreignHits++;res.end('foreign');});
  t.after(()=>foreign.close());
  const hits=[];
  const local=await server((req,res)=>{
    hits.push(req.method+' '+req.url);
    if(req.url==='/redirect'){res.writeHead(302,{Location:foreign.url});res.end();return;}
    res.writeHead(200,{'Content-Type':'text/html'});res.end('<html><body>fixture</body></html>');
  });
  t.after(()=>local.close());
  const browser=await chromium.launch();
  try {
    const context=await browser.newContext({serviceWorkers:'block'});
    await installFixtureBrowserGuard(context,local.url,{requests:3});
    const page=await context.newPage();
    await page.goto(local.url);
    const results=await page.evaluate(async foreign=>{
      const attempt=(url,options)=>fetch(url,options).then(()=>true,()=>false);
      return [await attempt(foreign),await attempt('/post',{method:'POST'}),await attempt('/redirect'),...await Promise.all([attempt('/a'),attempt('/b'),attempt('/c')])];
    },foreign.url);
    assert.deepEqual(results.slice(0,3),[false,false,false]);
    assert.equal(results.slice(3).filter(Boolean).length,1);
    assert.equal(foreignHits,0);
    assert.equal(hits.length,3);
    assert.ok(hits.every(hit=>hit.startsWith('GET ')));
  } finally {await browser.close();}
});
