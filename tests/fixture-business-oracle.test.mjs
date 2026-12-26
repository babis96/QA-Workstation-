import test from 'node:test';
import assert from 'node:assert/strict';
import {validateFixtureOracle,requireFixtureObservations} from '../lib/fixture-business-oracle.mjs';
const business={oracleRef:'cart-quote-v1',expected:{totalMinor:2400,stock:5},
 uiSelectors:{totalMinor:'#total',stock:'#stock'},apiPath:'/api/quote'};
test('only pinned nonempty oracle contracts can authorize business assertions',()=>{
 assert.equal(validateFixtureOracle(business).revision,1);
 for(const bad of [{...business,oracleRef:'unknown'},{...business,expected:{}},
  {...business,expected:{...business.expected,totalMinor:0}},
  {...business,expected:{...business.expected,unknown:1}},
  {...business,uiSelectors:{totalMinor:'#total'}},{...business,apiPath:'/other'}])
  assert.throws(()=>validateFixtureOracle(bad),/BUSINESS_ORACLE/);
});
test('both sources and both repetitions must provide every approved field',()=>{
 const observations=['ui','api'].flatMap(source=>[0,1].map(n=>({source,captureId:source+'-'+n,
  values:{totalMinor:2400,stock:5}})));
 requireFixtureObservations(business,observations);
 assert.throws(()=>requireFixtureObservations(business,observations.slice(1)),/INCOMPLETE/);
 const missing=structuredClone(observations);delete missing[0].values.stock;
 assert.throws(()=>requireFixtureObservations(business,missing),/INCOMPLETE/);
 // An explicitly observed null is a value to compare, never a successful match.
 const absent=structuredClone(observations);absent[0].values.stock=null;
 requireFixtureObservations(business,absent);
});
