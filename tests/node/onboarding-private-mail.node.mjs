import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {sendMail} from '../../lib/onboarding-jobs.mjs';
const temp=()=>fs.mkdtempSync(path.join(os.tmpdir(),'qa-private-mail-'));

test('local mail spool and private configuration reject remote or public usage',async()=>{
 const root=temp(),dir=path.join(root,'private'),config=path.join(dir,'config.json');
 try{
  fs.mkdirSync(dir,{mode:0o700});
  const cli=(...args)=>spawnSync(process.execPath,['scripts/onboarding.mjs',...args],{encoding:'utf8',timeout:10000});
  const remote='https://shop.example.org',from='noreply@example.org',local='http://127.0.0.1:8080';
  assert.equal(cli('init',config,remote,from,'spool').status,1);
  assert.equal(fs.existsSync(config),false);
  assert.equal(cli('init',config,local,from,'spool').status,0);
  assert.equal(fs.statSync(config).mode&0o077,0);
  assert.equal(cli('init',config,local,from,'spool').status,1);
  const pub=cli('public-key',config);assert.equal(pub.status,0);assert.equal(JSON.parse(pub.stdout).role,'domain-verifier');
  const message={recipient:'synthetic@example.org',body:'Synthetic one-use link'};
  await assert.rejects(sendMail({transport:'spool',origin:remote,dataDir:dir,mailFrom:from},message),/SPOOL_LOCAL_ONLY/);
  await sendMail({transport:'spool',origin:local,dataDir:dir,mailFrom:from},message);
  const spool=path.join(dir,'mail-spool'),files=fs.readdirSync(spool);
  assert.equal(files.length,1);assert.equal(fs.statSync(path.join(spool,files[0])).mode&0o077,0);
  assert.match(fs.readFileSync(path.join(spool,files[0]),'utf8'),/Synthetic one-use link/);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
