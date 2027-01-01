import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { importOpenApi, validateShape, executeLocalApi } from '../../lib/universal-qa/api.mjs';
import { compilePlan, profileFor } from '../../lib/universal-qa/contracts.mjs';

test('OpenAPI import is offline and blocks mutations, references and unbound parameters', () => {
  const spec={openapi:'3.1.0',paths:{
    '/items':{get:{operationId:'listItems',responses:{200:{description:'ok'}}},post:{responses:{201:{}}}},
    '/items/{id}':{get:{responses:{200:{}}}},
    '/ref':{get:{$ref:'https://example.test/remote'}},
    '/query':{get:{parameters:[{name:'q'}],responses:{200:{}}}}
  }};
  const r=importOpenApi(spec);
  assert.deepEqual(r.operations.map(o=>o.id),['listItems']);
  assert.equal(r.blocked.length,4);
  assert.throws(()=>importOpenApi({openapi:'2.0',paths:{}}),/OPENAPI/);
});
test('shape validation distinguishes missing, null, type, bounds and unsupported schemas', () => {
  const schema={type:'object',required:['amount','currency'],additionalProperties:false,properties:{
    amount:{type:'integer',minimum:0},currency:{type:'string',enum:['EUR']}}};
  assert.equal(validateShape({amount:1250,currency:'EUR'},schema).valid,true);
  const bad=validateShape({amount:null,currency:'USD',extra:true},schema);
  assert.deepEqual(bad.errors,['$/amount:type','$/currency:enum','$/extra:additional']);
  assert.equal(validateShape({},schema).errors.length,2);
  assert.throws(()=>validateShape({},{$ref:'https://example.test/schema'}),/SCHEMA/);
  assert.throws(()=>validateShape({},{type:'object',properties:{x:{type:'string',pattern:'.*'}}}),/UNSUPPORTED/);
});
test('local API executes bounded reads, compares responses and refuses redirects', async () => {
  const seen=[];
  const server=createServer((req,res)=>{
    seen.push([req.method,req.url]);res.setHeader('content-type','application/json');
    if(req.url==='/redirect'){res.writeHead(302,{location:'https://example.test/'});return res.end();}
    if(req.url==='/large')return res.end(JSON.stringify('x'.repeat(2000)));
    res.end(JSON.stringify({amount:1250,currency:'EUR'}));
  });
  server.listen(0,'127.0.0.1');await once(server,'listening');
  try {
    const origin='http://127.0.0.1:'+server.address().port,paths=['/items','/redirect','/large'];
    const grant={id:'g',tenant:'t',project:'p',build:'b',origin,paths,actions:['read'],environment:'fixture',
      revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0};
    const cases=paths.map((path,i)=>({id:'c'+i,path,capability:'rest',steps:[
      {action:'read',target:'status',compare:'equals',expected:200},
      {action:'read',target:'body',compare:'equals',expected:{amount:1250,currency:'EUR'}}
    ]}));
    const plan=compilePlan({profile:profileFor('api'),grant,cases});
    const r=await executeLocalApi({plan,grant,run:'r',maxBytes:1000});
    assert.equal(r.summary.counts.PASS,2);assert.equal(r.summary.counts.BLOCKED,4);
    assert.deepEqual(seen,[['GET','/items'],['GET','/redirect'],['GET','/large']]);
    assert.equal((await executeLocalApi({plan,grant,run:'r2',maxRequests:1})).summary.counts.BLOCKED,4);
    await assert.rejects(executeLocalApi({plan,grant:{...grant,origin:'https://example.test'},run:'r'}),/EXTERNAL/);
  } finally { await new Promise(resolve=>server.close(resolve)); }
});
