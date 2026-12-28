const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const {spawnSync}=require('node:child_process');
test('client report refuses public worktree destination before staging',()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-export-'));
 try{
  fs.mkdirSync(path.join(root,'.git'));
  const dest=path.join(root,'delivery');
  const r=spawnSync(process.execPath,['scripts/client-report.mjs','missing.json','Synthetic',dest],{encoding:'utf8'});
  assert.equal(r.status,1);
  assert.match(r.stderr,/QBE_PRIVATE_GIT_WORKTREE_BLOCKED/);
  assert.ok(!(r.stdout+r.stderr).includes(root));
  assert.deepEqual(fs.readdirSync(root),['.git']);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
test('client report rejects redirected input without disclosing private paths',()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-private-canary-'));
 try{
  const scope=path.join(root,'scope.json'),policy=path.join(root,'policy.json'),
   input=path.join(root,'input.json'),target=path.join(root,'delivery'),real=path.join(root,'real.json');
  fs.writeFileSync(scope,JSON.stringify({urls:['/cart'],currency:'EUR'}));
  fs.writeFileSync(policy,JSON.stringify({scope:{tenantId:'fixture',orderId:'order',runId:'run'},
   testScopePath:scope,storePath:path.join(root,'store.sqlite')}));
  fs.writeFileSync(real,'{}');fs.symlinkSync(real,input);
  const r=spawnSync(process.execPath,['scripts/client-report.mjs',input,'Synthetic',target],
   {encoding:'utf8',env:{...process.env,QBE_LOCAL_POLICY:policy,QBE_PUBLISH_APPROVED:'0',QBE_RECOVER_DELIVERY:'0'}});
  assert.equal(r.status,1);assert.ok(!(r.stdout+r.stderr).includes(root));
  assert.equal(fs.existsSync(target),false);assert.equal(fs.existsSync(target+'.pending'),false);
  assert.equal(fs.existsSync(target+'.qa-lock'),false);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
