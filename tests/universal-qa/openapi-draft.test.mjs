import test from 'node:test';
import assert from 'node:assert/strict';
import { draftOpenApiReads } from '../../lib/universal-qa/openapi-draft.mjs';

const spec={openapi:'3.1.0',components:{schemas:{Item:{type:'object',required:['id'],
  properties:{id:{type:'integer'}},additionalProperties:false}},
  parameters:{Id:{name:'id',in:'path',required:true,schema:{type:'integer',minimum:1}}},
  responses:{Item:{content:{'application/json':{schema:{$ref:'#/components/schemas/Item'}}}}}},
  paths:{'/items/{id}':{parameters:[{$ref:'#/components/parameters/Id'}],
    get:{responses:{200:{$ref:'#/components/responses/Item'}}},post:{responses:{201:{}}}}}};
const selection=(id,status=200)=>({path:'/items/{id}',parameters:{id},status});
test('offline OpenAPI drafts bind explicit paths and resolve local response schemas',()=>{
  const r=draftOpenApiReads(spec,[selection(2)],['/items/2']);
  assert.equal(r.blocked.length,0);assert.equal(r.cases[0].path,'/items/2');
  assert.equal(r.cases[0].scenario.schema.properties.id.type,'integer');
  assert.equal(r.cases[0].steps[1].target,'schemaMismatches');
});
test('unscoped, duplicate, external and malformed references never become executable drafts',()=>{
  const r=draftOpenApiReads(spec,[selection(2),selection(2),selection(-1),selection(3),selection('2/../x')],
    ['/items/2']);
  assert.equal(r.cases.length,1);assert.equal(r.blocked.length,4);
  const external=structuredClone(spec);
  external.components.schemas.Item.properties.id={$ref:'https://example.test/schema'};
  assert.equal(draftOpenApiReads(external,[selection(2)],['/items/2']).cases.length,0);
  const recursive=structuredClone(spec);recursive.components.schemas.Item.properties.id={$ref:'#/components/schemas/Item'};
  assert.equal(draftOpenApiReads(recursive,[selection(2)],['/items/2']).cases.length,0);
});
