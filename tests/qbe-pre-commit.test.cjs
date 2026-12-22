const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {execFileSync,spawnSync}=require('node:child_process');
test('staged private data blocked in real git index',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qbe-git-'));
 const guard=path.resolve('scripts/qbe-pre-commit.cjs');
 const git=(...args)=>execFileSync('git',args,{cwd:root,stdio:'ignore'});
 const check=()=>spawnSync(process.execPath,[guard],{cwd:root,encoding:'utf8'});
 try{
  git('init');fs.writeFileSync(path.join(root,'README.md'),'synthetic');git('add','README.md');assert.equal(check().status,0);
  for(const name of ['client.sqlite','.env','clients/evidence.png','engagements/private/report.pdf']){
   const file=path.join(root,name);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,'synthetic');git('add','--',name);
   assert.equal(check().status,1);assert.match(check().stderr,/QBE_PRIVATE_STAGED/);git('rm','--cached','--',name);
  }
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});

test('credential scanning detects staged and committed disguised content',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qbe-content-'));
 const guard=path.resolve('scripts/qbe-pre-commit.cjs');
 const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
 const check=(...args)=>spawnSync(process.execPath,[guard,...args],{cwd:root,encoding:'utf8'});
 try{
  git('init');git('config','user.email','fixture@invalid.test');git('config','user.name','Fixture');
  git('commit','--allow-empty','-m','base');const base=git('rev-parse','HEAD');
  fs.writeFileSync(path.join(root,'notes.txt'),'gh'+'p_'+'a'.repeat(36));git('add','notes.txt');
  assert.match(check().stderr,/QBE_CREDENTIAL_SIGNATURE_BLOCKED/);
  git('commit','-m','synthetic negative fixture');
  const result=check('--ci',base,'HEAD');assert.equal(result.status,1);assert.match(result.stderr,/QBE_CREDENTIAL_SIGNATURE_BLOCKED/);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
