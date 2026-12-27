import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {createWooReadonlyAdapter,normalizeWooScope,projectWooProduct} from '../lib/woocommerce-store-readonly.mjs';
const product={id:17,sku:'QA-SHARED',type:'simple',has_options:false,is_in_stock:true,is_purchasable:true,
 prices:{currency_code:'EUR',currency_minor_unit:2,price:'1234',regular_price:'1234'}};
async function server(t,handler){
 const s=createServer(handler);
 await new Promise(resolve=>s.listen(0,'127.0.0.1',resolve));
 t.after(()=>new Promise(resolve=>{s.closeAllConnections();s.close(resolve);}));
 return 'http://127.0.0.1:'+s.address().port;
}
function scope(origin,limits={requests:5,bytes:10000,durationMs:30000}){
 return {tenantId:'tenant_a',orderId:'order_a',runId:'run_a',origin,
  products:[{id:17,sku:'QA-SHARED'}],expiresAt:Date.now()+60000,limits};
}
test('only canonical loopback origins and explicit bounded scope are admitted',()=>{
 const s=scope('http://127.0.0.1:12345');
 assert.equal(normalizeWooScope(s).products[0].id,17);
 for(const origin of ['https://127.0.0.1:12345','http://localhost:12345','http://127.0.0.1:12345/',
  'http://127.0.0.1:12345/path','http://user@127.0.0.1:12345','http://example.com:12345'])
  assert.throws(()=>normalizeWooScope({...s,origin}),/WC_ORIGIN_DENIED/);
 assert.throws(()=>normalizeWooScope({...s,products:[...s.products,...s.products]}),/SCOPE_INVALID/);
 assert.throws(()=>normalizeWooScope({...s,expiresAt:Date.now()-1}),/SCOPE_INVALID/);
 assert.throws(()=>normalizeWooScope({...s,limits:{requests:0,bytes:10,durationMs:10}}),/LIMITS_INVALID/);
});
test('a scoped read uses one GET and returns only projected values and actual byte digests',async t=>{
 let requests=0;
 const origin=await server(t,(req,res)=>{
  requests++;assert.equal(req.method,'GET');assert.equal(req.url,'/wp-json/wc/store/v1/products/17');
  res.setHeader('content-type','application/json; charset=utf-8');
  res.end(JSON.stringify({...product,description:'<p>unexported</p>'}));
 });
 const a=createWooReadonlyAdapter(scope(origin));
 await assert.rejects(a.readProduct(18),/PRODUCT_NOT_IN_SCOPE/);
 const result=await a.readProduct(17);
 assert.equal(requests,1);assert.equal(result.product.priceMinor,1234);
 assert.equal(result.product.currency,'EUR');assert.equal(result.product.description,undefined);
 assert.match(result.bodySha256,/^[a-f0-9]{64}$/);assert.match(result.scopeDigest,/^[a-f0-9]{64}$/);
 assert.deepEqual(result.scope,{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'});
 assert.ok(a.usage().bytes>0);
});
test('redirects, unsupported products and malformed responses fail closed',async t=>{
 let mode='redirect',requests=0;
 const origin=await server(t,(req,res)=>{
  requests++;
  if(mode==='redirect'){res.writeHead(302,{location:'/other'});res.end();return;}
  if(mode==='missing'){res.writeHead(404);res.end();return;}
  if(mode==='html'){res.writeHead(200,{'content-type':'text/html'});res.end('<html/>');return;}
  res.writeHead(200,{'content-type':'application/json'});
  res.end(mode==='invalid'?'not-json':JSON.stringify({...product,sku:'WRONG'}));
 });
 const a=createWooReadonlyAdapter(scope(origin));
 await assert.rejects(a.readProduct(17),/REDIRECT_DENIED/);
 mode='missing';await assert.rejects(a.readProduct(17),/PRODUCT_UNAVAILABLE/);
 mode='html';await assert.rejects(a.readProduct(17),/CONTENT_TYPE/);
 mode='invalid';await assert.rejects(a.readProduct(17),/INVALID_RESPONSE/);
 mode='wrong';await assert.rejects(a.readProduct(17),/PRODUCT_UNSUPPORTED/);
 assert.equal(requests,5);
 assert.throws(()=>projectWooProduct({...product,type:'variable'},{id:17,sku:'QA-SHARED'}),/PRODUCT_UNSUPPORTED/);
});
test('byte and request budgets stop further requests and explicit stop aborts admission',async t=>{
 let calls=0;
 const origin=await server(t,(_,res)=>{calls++;res.writeHead(200,{'content-type':'application/json'});res.end(JSON.stringify(product));});
 const tiny=createWooReadonlyAdapter(scope(origin,{requests:2,bytes:10,durationMs:30000}));
 await assert.rejects(tiny.readProduct(17),/BYTE_LIMIT/);
 await assert.rejects(tiny.readProduct(17),/STOPPED/);
 const one=createWooReadonlyAdapter(scope(origin,{requests:1,bytes:10000,durationMs:30000}));
 await one.readProduct(17);await assert.rejects(one.readProduct(17),/REQUEST_LIMIT/);
 const stopped=createWooReadonlyAdapter(scope(origin));stopped.stop();
 await assert.rejects(stopped.readProduct(17),/STOPPED/);
 assert.equal(calls,2);
});
test('explicit stop cancels a pending response',async t=>{
 let entered;
 const received=new Promise(resolve=>{entered=resolve;});
 const origin=await server(t,()=>entered());
 const a=createWooReadonlyAdapter(scope(origin)),pending=a.readProduct(17);
 await received;a.stop();
 await assert.rejects(pending,/STOPPED/);
});

test('the private CLI binds scope and refuses to replace an evidence file',async t=>{
 const {default:fs}=await import('node:fs');
 const {default:os}=await import('node:os');
 const {default:path}=await import('node:path');
 const {execFile}=await import('node:child_process');
 const {promisify}=await import('node:util');
 const {fileURLToPath}=await import('node:url');
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-woo-cli-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const origin=await server(t,(_,res)=>{
  res.writeHead(200,{'content-type':'application/json'});res.end(JSON.stringify(product));
 });
 const input=path.join(root,'scope.json'),out=path.join(root,'evidence.json');
 fs.writeFileSync(input,JSON.stringify(scope(origin)),{mode:0o600});
 const cli=fileURLToPath(new URL('../scripts/inspect-woocommerce-store.mjs',import.meta.url));
 let proxyRequests=0;
 const proxy=await server(t,(_,res)=>{proxyRequests++;res.writeHead(502);res.end();});
 const env={...process.env,HTTP_PROXY:proxy,http_proxy:proxy,NO_PROXY:'',no_proxy:'',NODE_USE_ENV_PROXY:'1'};
 const exec=promisify(execFile),r=await exec(process.execPath,[cli,input,out],{timeout:20000,env});
 assert.match(r.stdout,/evidence saved/);assert.equal(proxyRequests,0);
 const original=fs.readFileSync(out,'utf8'),evidence=JSON.parse(original);
 assert.equal(evidence.products[0].product.priceMinor,1234);
 assert.equal(fs.statSync(out).mode&0o077,0);
 await assert.rejects(exec(process.execPath,[cli,input,out],{timeout:20000}));
 assert.equal(fs.readFileSync(out,'utf8'),original);
});
