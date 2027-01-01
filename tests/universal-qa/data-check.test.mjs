import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync,writeFileSync,rmSync,chmodSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { checkPrivateSnapshots } from '../../lib/universal-qa/data-check.mjs';

test('private data reconciliation reports aggregate issues and rejects incomplete snapshots',()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-data-check-'));
  try{
    function db(name,amount){
      const file=join(dir,name),d=new DatabaseSync(file);
      d.exec('CREATE TABLE orders(id INTEGER PRIMARY KEY,amount INTEGER,email TEXT)');
      d.prepare('INSERT INTO orders VALUES(?,?,?)').run(1,amount,'private@example.com');
      d.close();chmodSync(file,0o600);return file;
    }
    const before=db('before.sqlite',100),after=db('after.sqlite',101);
    const tables={orders:{key:['id'],columns:{id:{type:'integer',nullable:false},amount:{type:'integer',nullable:false},
      email:{type:'text',nullable:false}}}};
    const side=file=>({file,tables,table:'orders',fields:['id','amount'],where:{},limit:10});
    const config={before:side(before),after:side(after),key:['id'],fields:['amount']};
    const result=checkPrivateSnapshots(config);
    assert.equal(result.status,'FAIL');assert.equal(result.issues.field_changed,1);
    assert.ok(!JSON.stringify(result).includes('private@example.com'));
    config.after.file=before;assert.equal(checkPrivateSnapshots(config).status,'PASS');
    config.before.limit=1;config.after.limit=1;
    const d=new DatabaseSync(before);d.prepare('INSERT INTO orders VALUES(?,?,?)').run(2,100,'other@example.com');d.close();
    assert.equal(checkPrivateSnapshots(config).status,'INCONCLUSIVE');
    const file=join(dir,'config.json');writeFileSync(file,JSON.stringify(config),{mode:0o600});
    const cli=new URL('../../scripts/uqa-data-check.mjs',import.meta.url).pathname;
    const run=spawnSync(process.execPath,[cli,'--config',file],{encoding:'utf8'});
    assert.equal(run.status,2);assert.equal(JSON.parse(run.stdout).status,'INCONCLUSIVE');
    assert.ok(!run.stdout.includes('@example.com'));
  }finally{rmSync(dir,{recursive:true,force:true});}
});
