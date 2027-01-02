import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createExploration,changeExploration,explorationElapsed,explorationDraft,accessibilityProgress } from '../../lib/universal-qa/exploration.mjs';
import { createKeyFile,loadKey,issueToken } from '../../lib/universal-qa/auth.mjs';
import { openWorkspaceStore } from '../../lib/universal-qa/workspace-store.mjs';
import { startWorkspaceServer } from '../../lib/universal-qa/workspace-server.mjs';
const input={id:'session1',kind:'accessibility',build:'b1',charter:'Keyboard review',minutes:1};
const note={check:'keyboard-navigation',expected:'Tab reaches submit',observed:'Submit unreachable',outcome:'fail',severity:'high'};
test('timed exploratory session records manual outcomes without certifying unperformed checks',()=>{
  let v=createExploration(input,{author:'operator',now:1000});
  assert.equal(accessibilityProgress(v)[0].outcome,'unverified');
  const change=(action,now,n)=>v=changeExploration(v,{action,now,note:n,actor:'operator'});
  change('note',2000,note);assert.equal(accessibilityProgress(v)[0].outcome,'fail');
  change('pause',3000);assert.equal(explorationElapsed(v,10000),2000);
  change('resume',11000);assert.equal(explorationElapsed(v,12000),3000);
  assert.throws(()=>changeExploration(v,{action:'note',note,actor:'other',now:12000}),/OWNER/);
  assert.throws(()=>change('note',70000,note),/NOTE/);
  change('finish',13000);assert.equal(explorationElapsed(v,90000),4000);
  assert.throws(()=>change('resume',14000),/STATE/);
  assert.equal(explorationDraft(v,0,'defect').state,'draft');
  assert.throws(()=>explorationDraft(v,0,'regression',{}),/SCENARIO/);
  const tampered=structuredClone(v);tampered.notes[0].observed='Changed';
  assert.throws(()=>explorationDraft(tampered,0,'defect'),/CHANGED/);
});
test('workspace persists scoped exploration revisions and exposes controlled HTTP drafts',async()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-explore-'));let store,app;
  try{
    const keyFile=join(dir,'key.bin');createKeyFile(keyFile);const key=loadKey(keyFile);
    const token=(role,project='project')=>issueToken(key,{role,subject:role,tenant:'tenant',project});
    store=openWorkspaceStore({file:join(dir,'workspace.sqlite'),key});
    app=await startWorkspaceServer({stateDir:dir,port:0,fixturePort:0});
    const call=async(role,path,body)=>{
      const r=await fetch(app.url+path,{method:body===undefined?'GET':'POST',
        headers:{authorization:'Bearer '+token(role),...(body===undefined?{}:{'content-type':'application/json'})},
        ...(body===undefined?{}:{body:JSON.stringify(body)})});return {status:r.status,body:await r.json()};
    };
    assert.equal((await call('reviewer','/v1/explorations',input)).status,401);
    let r=await call('operator','/v1/explorations',input);assert.equal(r.status,200);
    assert.equal((await call('operator','/v1/explorations/session1/note',{revision:1,note})).status,200);
    assert.equal((await call('operator','/v1/explorations/session1/finish',{revision:1})).status,409);
    assert.equal((await call('operator','/v1/explorations/session1/finish',{revision:2})).status,200);
    r=await call('operator','/v1/explorations/session1/draft',{revision:3,index:0,kind:'defect'});
    assert.equal(r.body.observed,note.observed);
    assert.equal(store.listExplorations(token('operator','other')).length,0);
    assert.ok(store.verifyAudit(token('owner')).events>=4);
    store.offboard(token('owner'),'tenant/project');
    assert.throws(()=>store.getExploration(token('operator'),'session1'),/AUTH_DENIED/);
  }finally{await app?.close();store?.close();rmSync(dir,{recursive:true,force:true});}
});
