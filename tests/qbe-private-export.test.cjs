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
  assert.deepEqual(fs.readdirSync(root),['.git']);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
