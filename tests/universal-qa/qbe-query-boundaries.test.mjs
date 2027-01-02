import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {collectFixtureFindings} from '../../lib/qbe-fixture-findings.mjs';

function fixture(links,statuses={}){
  const requests=[];
  const page={url:()=> 'http://127.0.0.1:8123/home',
    evaluate:async (fn,url)=>{
      if(url===undefined)return {links,overflow:false,missingAlt:0};
      requests.push(url);
      return statuses[url]??200;
    }};
  return {page,requests};
}
const origin='http://127.0.0.1:8123';
test('QBE fixture keeps query resources distinct and redacts query values in findings',async()=>{
  const {page,requests}=fixture([
    {kind:'link',url:origin+'/item?id=secret-a#first'},
    {kind:'link',url:origin+'/item?id=secret-a#second'},
    {kind:'link',url:origin+'/item?id=secret-b'},
    {kind:'image',url:'http://127.0.0.1:8124/item?id=other'},
    {kind:'link',url:'https://example.invalid/item?id=other'}
  ],{[origin+'/item?id=secret-a']:404,[origin+'/item?id=secret-b']:410});
  const findings=await collectFixtureFindings(page,origin);
  assert.deepEqual(requests,[origin+'/item?id=secret-a',origin+'/item?id=secret-b']);
  assert.deepEqual(findings.map(f=>f.status),[404,410]);
  assert.equal(findings[0].target,'/item [query-sha256:'+createHash('sha256').update('?id=secret-a').digest('hex')+']');
  assert.ok(!JSON.stringify(findings).includes('secret-'));
});
test('QBE fixture stops on denial and respects the request limit',async()=>{
  const links=['a','b','c'].map(x=>({kind:'link',url:origin+'/'+x+'?id=1'}));
  const denied=fixture(links,{[origin+'/a?id=1']:403});
  assert.deepEqual(await collectFixtureFindings(denied.page,origin),[]);
  assert.equal(denied.requests.length,1);
  const bounded=fixture(links);
  await collectFixtureFindings(bounded.page,origin,{maxLinks:1});
  assert.equal(bounded.requests.length,1);
});
