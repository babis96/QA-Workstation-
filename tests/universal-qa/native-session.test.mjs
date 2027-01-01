import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { createHash } from 'node:crypto';
import { checkNativeSession,validateNativeConfig } from '../../lib/universal-qa/native-session.mjs';
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/rZkAAAAASUVORK5CYII=','base64');
const sha=createHash('sha256').update(png).digest('hex');
test('native read-only adapter binds the local Appium session and detects changes',async()=>{
  const seen=[];let mismatch=false;
  const server=createServer(async(req,res)=>{
    seen.push([req.method,req.url]);res.setHeader('content-type','application/json');
    let value;
    if(req.url==='/session/session1/appium/capabilities'&&req.method==='GET'){
      value={capabilities:{platformName:'Android','appium:automationName':'UiAutomator2',
        'appium:udid':mismatch?'other':'device1','appium:appPackage':'com.example.app'}};
    }else if(req.url==='/session/session1/elements'&&req.method==='POST'){
      let body='';for await(const chunk of req)body+=chunk;
      const x=JSON.parse(body);assert.equal(x.using,'accessibility id');
      value=x.value==='Submit'?[{'element-6066-11e4-a52e-4f735466cecf':'e1'}]:[];
    }else if(req.url==='/session/session1/screenshot'&&req.method==='GET')value=png.toString('base64');
    else{res.writeHead(404);return res.end();}
    res.end(JSON.stringify({value}));
  });
  server.listen(0,'127.0.0.1');await once(server,'listening');
  try{
    const c={endpoint:'http://127.0.0.1:'+server.address().port,sessionId:'session1',platform:'Android',
      automationName:'UiAutomator2',deviceId:'device1',appId:'com.example.app',
      approval:{approver:'owner',reference:'approval-1',approvedAt:Date.now()-1000,expiresAt:Date.now()+60000},
      limits:{maxBytes:10000,timeoutMs:5000},screenshotSha256:sha,
      checks:[{id:'submit',locator:{using:'accessibility id',value:'Submit'},expectedCount:1}]};
    const r=await checkNativeSession(c);
    assert.equal(r.status,'PASS');assert.equal(r.usage.requests,3);
    assert.ok(!JSON.stringify(r).includes('device1'));assert.ok(!JSON.stringify(r).includes('Submit'));
    c.checks[0].expectedCount=2;assert.equal((await checkNativeSession(c)).status,'FAIL');
    mismatch=true;const n=seen.length;
    await assert.rejects(checkNativeSession(c),/SESSION_MISMATCH/);
    assert.equal(seen.length,n+1);
    assert.throws(()=>validateNativeConfig({...c,endpoint:'http://localhost:4723'}),/NATIVE_ENDPOINT/);
    assert.throws(()=>validateNativeConfig({...c,approval:{...c.approval,expiresAt:0}}),/NATIVE_APPROVAL/);
    assert.throws(()=>validateNativeConfig({...c,checks:[{...c.checks[0],locator:{using:'xpath',value:'//*'}}]}),/NATIVE_CHECK/);
  }finally{await new Promise(r=>server.close(r));}
});
