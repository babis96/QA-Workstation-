import { inspectHtmlSource as inspectSourceStructure } from '../../lib/universal-qa/authorized-web.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { Readable } from 'node:stream';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { executeAuthorizedWeb,inspectHtmlSource } from '../../lib/universal-qa/authorized-web.mjs';
import { buildReport } from '../../lib/universal-qa/evidence.mjs';
const pw=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const html='<!doctype html><html lang="en"><title>Private title</title><main><h1>Hi</h1><img alt=""><img src="https://blocked.invalid/pixel"><form></form></main><script>throw new Error("never run")</script></html>';
const grant={id:'g',tenant:'tenant',project:'project',build:'b',origin:'https://staging.example.com',
  paths:['/home'],actions:['read'],environment:'staging',revision:1,expiresAt:Date.now()+600000,revoked:false,costCents:0};
function plan(){return compilePlan({profile:profileFor('website'),grant,cases:[{id:'home',path:'/home',
  capability:'source-document',steps:[['status',200],['titlePresent',true],['mainCount',1],['h1Count',1],
    ['missingImageAlt',0],['langPresent',true],['formCount',1]].map(([target,expected])=>
    ({action:'read',target,compare:'equals',expected}))}]});}
function mock(contentType='text/html; charset=utf-8'){
  return {lookup:async()=>[{address:'93.184.216.34',family:4}],request(options,cb){
    assert.equal(options.headers.accept,'text/html');
    const req=new EventEmitter();req.end=()=>queueMicrotask(()=>{
      const res=Readable.from([Buffer.from(html)]);res.statusCode=200;res.headers={'content-type':contentType};cb(res);
    });return req;
  }};
}
test('authorized HTML source checks use an offline inert browser and retain no source text',async()=>{
  const browser=await pw.chromium.launch({executablePath:process.env.CHROMIUM_BIN||undefined,args:['--no-sandbox']});
  try{
    const p=plan(),authorization={purpose:'web-source',grant:p.grant,credentialFile:null,
      limits:{maxBytes:10000,timeoutMs:10000,maxRequests:1}},reserved=[];
    const out=await executeAuthorizedWeb({plan:p,grant:p.grant,run:'run',authorization,
      reserve:path=>reserved.push(path),browser},mock());
    assert.deepEqual(reserved,['/home']);assert.equal(out.summary.counts.PASS,6);assert.equal(out.summary.counts.FAIL,1);
    assert.equal(out.evidence[0].metrics.missingImageAlt,1);
    assert.ok(!JSON.stringify(out).includes('Private title'));
    assert.equal(buildReport({plan:p,run:'run',output:out}).report.environment,'staging');
    const wrong=await executeAuthorizedWeb({plan:p,grant:p.grant,run:'run2',authorization,
      reserve:()=>{},browser},mock('application/json'));
    assert.equal(wrong.summary.counts.BLOCKED,7);
    await assert.rejects(executeAuthorizedWeb({plan:p,grant:p.grant,run:'run3',
      authorization:{...authorization,purpose:'api'},reserve:()=>{},browser},mock()),/DOCUMENT_SCOPE/);
    const ac=new AbortController();ac.abort();
    await assert.rejects(inspectHtmlSource(browser,html,ac.signal),/DOCUMENT_STOPPED/);
  }finally{await browser.close();}
});

test('offline HTML inspection detects structural issues without executing scripts',async()=>{
  const browser=await pw.chromium.launch({executablePath:process.env.CHROMIUM_BIN||undefined,args:['--no-sandbox']});
  try{
    const html='<!doctype html><html lang="en"><title>Sample</title><meta name="viewport" content="width=device-width">'+
      '<main><h1>Title</h1><h3>Details</h3><div id="dup"></div><div id="dup"></div>'+
      '<label>Named <input></label><input><input type="hidden"><a href="#missing"></a>'+
      '<a href="#dup">Jump</a><img src="https://example.test/image"></main>'+
      '<script>document.title="changed"</script></html>';
    const r=await inspectSourceStructure(browser,html,AbortSignal.timeout(5000));
    assert.equal(r.titlePresent,true);assert.equal(r.viewportPresent,true);
    assert.equal(r.duplicateIds,1);assert.equal(r.missingFieldLabels,1);
    assert.equal(r.brokenFragmentLinks,1);assert.equal(r.emptyLinks,1);
    assert.equal(r.headingLevelSkips,1);assert.equal(r.missingImageAlt,1);
    const stopped=new AbortController();stopped.abort();
    await assert.rejects(inspectHtmlSource(browser,html,stopped.signal),/STOPPED/);
  }finally{await browser.close();}
});
