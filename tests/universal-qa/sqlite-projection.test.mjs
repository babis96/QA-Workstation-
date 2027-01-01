import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync,chmodSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { openReadOnlyProjection,reconcileSnapshots,checkReferences } from '../../lib/universal-qa/sqlite-projection.mjs';

test('private SQLite projections are typed, ordered, bounded and allowlisted',()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-data-')),file=join(dir,'copy.sqlite');
  const db=new DatabaseSync(file);
  db.exec(`CREATE TABLE items(id TEXT PRIMARY KEY,amount TEXT,number INTEGER,active INTEGER,note TEXT);
    INSERT INTO items VALUES('b','12.50',9223372036854775807,1,NULL),('a','1.00',2,0,'hello');
    CREATE VIEW hidden AS SELECT * FROM items;`);db.close();chmodSync(file,0o600);
  const c=(type,nullable=false)=>({type,nullable});
  const projection=openReadOnlyProjection({file,tables:{items:{key:['id'],columns:{
    id:c('text'),amount:c('decimal'),number:c('int64'),active:c('boolean'),note:c('text',true)}},
    hidden:{key:['id'],columns:{id:c('text')}}}});
  try{
    const first=projection.select({table:'items',limit:1});
    assert.equal(first.truncated,true);assert.equal(first.rows[0].id,'a');assert.equal(first.rows[0].active,false);
    const second=projection.select({table:'items',where:{id:'b'}});
    assert.equal(second.rows[0].number,'9223372036854775807');assert.equal(second.rows[0].amount,'12.50');
    assert.equal(second.rows[0].note,null);
    assert.throws(()=>projection.select({table:'items;DELETE'}),/DATA_QUERY/);
    assert.throws(()=>projection.select({table:'items',where:{'id OR 1=1':'a'}}),/DATA_QUERY/);
    assert.throws(()=>projection.select({table:'hidden'}),/DATA_TABLE/);
    assert.equal(projection.select({table:'items',where:{id:"a' OR 1=1 --"}}).rows.length,0);
  }finally{projection.close();rmSync(dir,{recursive:true,force:true});}
});

test('migration comparison distinguishes duplicates, missing keys, null and exact decimals',()=>{
  const r=reconcileSnapshots([{id:'a',n:'1.00',x:null},{id:'b',n:'2.00'}],
    [{id:'a',n:'1.0'},{id:'a',n:'1.0'},{id:'c',n:'3.00'}],{key:['id'],fields:['n','x']});
  assert.equal(r.valid,false);
  assert.deepEqual(r.issues.map(x=>x.kind),['duplicate_key','field_changed','field_changed','missing_after','added_after']);
  assert.deepEqual(checkReferences([{parent:'a'},{parent:'b'},{parent:null}],[{id:'a'}],
    {foreignKey:'parent',targetKey:'id'}).missing,[1,2]);
});
