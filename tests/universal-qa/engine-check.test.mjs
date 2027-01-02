import test from 'node:test';
import assert from 'node:assert/strict';
import { checkEngineSnapshots,connectReadOnlyEngine } from '../../lib/universal-qa/engine-check.mjs';
const col=type=>({type,nullable:false});
const side={engine:'postgres',connectionEnv:'UQA_DB_A',expectedHost:'db.example.com',
  readOnlyIdentityConfirmed:true,tables:{items:{key:['id'],columns:{id:col('text'),amount:col('decimal')}}},
  table:'items',fields:['id','amount'],where:{},limit:10};
test('explicit connection checks host and authority before loading a driver',async()=>{
  let loaded=false;
  const options={environment:{UQA_DB_A:'postgres://reader:secret@wrong.example.com/db'},load:async()=>{loaded=true;}};
  await assert.rejects(connectReadOnlyEngine(side,options),/CONNECTION/);assert.equal(loaded,false);
  await assert.rejects(connectReadOnlyEngine({...side,readOnlyIdentityConfirmed:false},options),/AUTHORITY/);
});
test('read-only engine comparisons close connections and report differences without values',async()=>{
  const calls=[];
  class Client{
    constructor(config){this.config=config;calls.push(['open',config.ssl]);}
    async connect(){}
    async query(sql,args){calls.push(['query',sql,args]);return {rows:[{id:'one',amount:
      this.config.connectionString.includes('/before')?'1.00':'2.00'}]};}
    async end(){calls.push(['close']);}
  }
  const opts={environment:{UQA_DB_A:'postgres://reader:secret@db.example.com/before',
    UQA_DB_B:'postgres://reader:secret@db.example.com/after'},load:async name=>{
      assert.equal(name,'pg');return {Client};
    }};
  const result=await checkEngineSnapshots({before:side,after:{...side,connectionEnv:'UQA_DB_B'},
    key:['id'],fields:['amount']},opts);
  assert.equal(result.status,'FAIL');assert.deepEqual(result.issues,{field_changed:1});
  assert.equal(JSON.stringify(result).includes('secret'),false);
  assert.equal(calls.filter(c=>c[0]==='close').length,2);
  assert.deepEqual(calls[0][1],{rejectUnauthorized:true});
});
