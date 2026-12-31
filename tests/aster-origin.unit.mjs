import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {scopedHeaders,allowedDestination}=require('../lib/aster-origin-http.cjs');
const {privateEmptySitemap}=require('../lib/http-checks.cjs');
test('only an explicitly private crawler policy permits an empty sitemap',()=>{
  const xml='<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>';
  assert.equal(privateEmptySitemap('User-agent: *\nDisallow: /',xml),true);
  assert.equal(privateEmptySitemap('User-agent: ExampleBot\nDisallow: /',xml),false);
  assert.equal(privateEmptySitemap('User-agent: *\nDisallow: /\nAllow: /shop',xml),false);
  assert.equal(privateEmptySitemap('User-agent: *\nDisallow: /','<html></html>'),false);
});
test('origin HTTP probes restrict cookies to the approved origin, path and validity',()=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'aster-cookie-test-')),file=path.join(dir,'state.json');
  const oldOrigin=process.env.ASTER_NATIVE_ORIGIN,oldState=process.env.ASTER_ARENA_STORAGE_STATE;
  try{
    const origin='https://aster-qa-eshop-lab.anast-stathopoulos.chatgpt.site';
    const base={domain:new URL(origin).hostname,path:'/',secure:true,expires:-1};
    fs.writeFileSync(file,JSON.stringify({cookies:[{...base,name:'session',value:'synthetic'},
      {...base,name:'other',value:'wrong',domain:'example.com'},
      {...base,name:'expired',value:'wrong',expires:1},
      {...base,name:'private',value:'wrong',path:'/other'},
      {...base,name:'injected',value:'bad\r\nheader'}]}),{mode:0o600});
    process.env.ASTER_NATIVE_ORIGIN=origin;process.env.ASTER_ARENA_STORAGE_STATE=file;
    assert.deepEqual(scopedHeaders(origin+'/arena'),{cookie:'session=synthetic'});
    assert.equal(allowedDestination('https://example.com/'),false);
    assert.throws(()=>scopedHeaders('https://example.com/'));
  }finally{
    if(oldOrigin===undefined)delete process.env.ASTER_NATIVE_ORIGIN;else process.env.ASTER_NATIVE_ORIGIN=oldOrigin;
    if(oldState===undefined)delete process.env.ASTER_ARENA_STORAGE_STATE;else process.env.ASTER_ARENA_STORAGE_STATE=oldState;
    fs.rmSync(dir,{recursive:true,force:true});
  }
});
