'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

async function screen(fetch){
 const nodes=new Map();let poll;
 const element=id=>{
  if(!nodes.has(id))nodes.set(id,{textContent:'',children:[],disabled:false,hidden:false,
   replaceChildren(...children){this.children=children;},append(child){this.children.push(child);}});
  return nodes.get(id);
 };
 const source=fs.readFileSync('ui/fixture-live.js','utf8');
 const context={document:{getElementById:element,createElement:()=>({
  children:[],append(child){this.children.push(child);}
 })},location:{hash:'',pathname:'/'},history:{replaceState(){}},
 sessionStorage:{getItem:()=>'',setItem(){}},URLSearchParams,fetch,confirm:()=>true,
 setInterval(fn){poll=fn;}};
 await vm.runInNewContext('(async()=>{'+source+'})()',context);
 return {element,poll:()=>poll()};
}
const progress={state:'running',total:3,completed:3,percent:100,
 updatedAt:'2026-12-27T12:00:00Z',reason:null,events:[
  {caseId:'cart',engine:'chromium',viewport:{width:1280,height:720},status:'expected',outcomeKind:'passed',reason:'EXPECTED_OBSERVATIONS'},
  {caseId:'cart',engine:'firefox',viewport:{width:1280,height:720},status:'unexpected',outcomeKind:'product-failure',reason:'PRODUCT_MISMATCH'},
  {caseId:'cart',engine:'webkit',viewport:{width:1280,height:720},status:'skipped',outcomeKind:'runner-error',reason:'ENGINE_UNAVAILABLE'}
 ]};
const response=p=>({ok:true,json:async()=>({progress:p,recovery:null,restartAvailable:p?.state==='failed'})});
test('live screen separates failures and skipped steps and clears stale data',async()=>{
 let next=response({...progress,state:'failed',reason:'WORKER_LOST'});
 const ui=await screen(async()=>next);
 assert.match(ui.element('summary').textContent,/Επιτυχίες 1.*Αποκλίσεις 1.*Χωρίς έλεγχο 1/);
 assert.match(ui.element('reason').textContent,/WORKER_LOST/);
 assert.match(ui.element('updated').textContent,/Τελευταία ενημέρωση/);
 assert.equal(ui.element('events').children.length,3);
 assert.equal(ui.element('events').children[2].children[4].textContent,'Σφάλμα εκτέλεσης');
 next=response(null);await ui.poll();
 assert.equal(ui.element('bar').value,0);assert.equal(ui.element('events').children.length,0);
 assert.equal(ui.element('reason').textContent,'');assert.equal(ui.element('stop').disabled,true);
});
test('late polling cannot overwrite a newer stop result',async()=>{
 let reads=0,release;
 const delayed=new Promise(resolve=>{release=resolve;});
 const ui=await screen(async url=>{
  if(url==='/api/stop')return {ok:true,json:async()=>({stopped:true})};
  reads++;
  if(reads===1)return response(progress);
  if(reads===2)return delayed;
  return response({...progress,state:'stopped',reason:'OPERATOR_STOP'});
 });
 const old=ui.poll();
 await ui.element('stop').onclick();
 assert.match(ui.element('status').textContent,/Διακόπηκε/);
 release(response(progress));await old;
 assert.match(ui.element('status').textContent,/Διακόπηκε/);
 assert.equal(ui.element('stop').disabled,true);
});
