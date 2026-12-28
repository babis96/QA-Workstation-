const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const {assertPrivatePath}=require('../lib/qbe-private-path.cjs');
const {openStore}=require('../lib/qbe-store.cjs');
test('private storage rejects git worktree and symlink paths before writing',()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-private-'));
 try{
  const repo=path.join(root,'repo');fs.mkdirSync(repo);fs.writeFileSync(path.join(repo,'.git'),'gitdir: elsewhere');
  const target=path.join(repo,'new','db.sqlite');
  assert.throws(()=>openStore(target),/QBE_PRIVATE_GIT_WORKTREE_BLOCKED/);
  assert.equal(fs.existsSync(path.dirname(target)),false);
  assert.throws(()=>assertPrivatePath('relative.sqlite'),/ABSOLUTE/);
  if(process.platform!=='win32'){
   const alias=path.join(root,'alias');fs.symlinkSync(repo,alias,'dir');
   assert.throws(()=>openStore(path.join(alias,'db.sqlite')),/SYMLINK/);
  }
  const store=openStore(path.join(root,'private','db.sqlite'));
  try{store.put({tenantId:'a',orderId:'o',runId:'r'},{synthetic:true});assert.equal(store.get({tenantId:'b',orderId:'o',runId:'r'}),null);}
  finally{store.close();}
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
