import test from 'node:test';
import assert from 'node:assert/strict';
import { openEngineProjection } from '../../lib/universal-qa/engine-projection.mjs';
const col=(type,nullable=false,path)=>({type,nullable,...(path?{path}:{})});
const tables={items:{key:['id'],columns:{id:col('text'),amount:col('decimal'),active:col('boolean')}}};
test('SQL projections bind values and constrain identifiers for each dialect',async()=>{
  for(const engine of ['postgres','mysql','mssql']){
    const calls=[],rows=[{id:'a',amount:'12.50',active:1},{id:'b',amount:'1.00',active:0}];
    const client={
      async query(sql,args){calls.push([sql,args]);return {rows};},
      async execute(sql,args){calls.push([sql,args]);return [rows];},
      request(){const args=[];return {input(k,v){args.push([k,v]);return this;},
        async query(sql){calls.push([sql,args]);return {recordset:rows};}};}
    };
    assert.throws(()=>openEngineProjection({engine,client,tables}),/AUTHORITY/);
    const db=openEngineProjection({engine,client,tables,readOnlyIdentityConfirmed:true});
    const result=await db.select({table:'items',where:{id:"a' OR 1=1"},limit:1});
    assert.equal(result.truncated,true);assert.equal(result.rows[0].active,true);
    assert.equal(result.rows[0].amount,'12.50');
    assert.ok(!calls[0][0].includes("a' OR"));assert.match(calls[0][0],/^SELECT /);
    assert.equal(engine==='mssql'?calls[0][1][0][1]:calls[0][1][0],"a' OR 1=1");
    await assert.rejects(db.select({table:'items;DELETE'}),/QUERY/);
    await assert.rejects(db.select({table:'items',fields:['id;DROP']}),/QUERY/);
  }
});
test('document projections preserve absent, null and nested values and reject unsafe filters',async()=>{
  const docs=[{_id:{_bsontype:'ObjectId',toHexString:()=> 'a'.repeat(24)},profile:{name:'A'},note:null},
    {_id:{_bsontype:'ObjectId',toHexString:()=> 'b'.repeat(24)},profile:{name:'B'}}];
  let query,projection;
  const client={collection(name){assert.equal(name,'items');return {find(filter,options){
    query=filter;projection=options.projection;return {sort(){return this;},limit(){return this;},async toArray(){return docs;}};
  }};}};
  const db=openEngineProjection({engine:'mongodb',client,readOnlyIdentityConfirmed:true,
    bsonFactories:{objectId:s=>({id:s})},tables:{items:{key:['id'],columns:{
      id:col('objectId',false,'_id'),name:col('text',false,'profile.name'),note:col('text',true)}}}});
  const r=await db.select({table:'items',where:{id:'a'.repeat(24),note:null}});
  assert.equal(r.rows[0].note,null);assert.equal(Object.hasOwn(r.rows[1],'note'),false);
  assert.deepEqual(query,{_id:{id:'a'.repeat(24)},note:{$type:10}});
  assert.equal(projection['profile.name'],1);
  await assert.rejects(db.select({table:'items',where:{$where:'bad'}}),/QUERY/);
});
