import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createDashboardDraft,readDashboardPlan,readDashboardHistory} from '../lib/dashboard-client-records.mjs';

// Minimal DOM harness for application event and HTTP integration. The separate
// Chromium test covers actual browser rendering and native form behavior.
class TestNode{
 constructor(tag='#text',text=''){this.tag=tag;this.text=text;this.children=[];this.events={};this.attrs={};this.dataset={};this.parent=null;this.value='';}
 append(...nodes){for(let n of nodes){if(!(n instanceof TestNode))n=new TestNode('#text',String(n));n.parent=this;this.children.push(n);}}
 replaceChildren(...nodes){for(const n of this.children)n.parent=null;this.children=[];this.text='';this.append(...nodes);}
 remove(){if(this.parent){this.parent.children=this.parent.children.filter(n=>n!==this);this.parent=null;}}
 set textContent(v){this.replaceChildren();this.text=String(v);}
 get textContent(){return this.text+this.children.map(n=>n.textContent).join('');}
 get isConnected(){return this.tag==='#root'||!!this.parent?.isConnected;}
 setAttribute(k,v){this.attrs[k]=String(v);}
 addEventListener(k,fn){(this.events[k]??=[]).push(fn);}
 async fire(k){for(const fn of this.events[k]||[])await fn({preventDefault(){},target:this});}
 showModal(){this.open=true;}
 close(){this.open=false;void this.fire('close');}
}
function dom(){
 const root=new TestNode('#root'),ids={};
 const names=['page-title','connection','refresh','language','updated','notice','view','dialog','dialog-form','dialog-title','dialog-body','dialog-error','dialog-submit','dialog-cancel','dialog-close'];
 for(const name of names){ids[name]=new TestNode(name);root.append(ids[name]);}
 const nav=['overview','clients','runs','findings','reports'].map(page=>{const n=new TestNode('button');n.dataset.page=page;root.append(n);return n;});
 return {root,ids,nav,document:{documentElement:{},body:root,getElementById:id=>ids[id],
  createElement:tag=>new TestNode(tag),createTextNode:text=>new TestNode('#text',String(text)),
  querySelectorAll:selector=>selector==='[data-page]'?nav:[]}};
}
function find(root,fn){if(fn(root))return root;for(const child of root.children){const found=find(child,fn);if(found)return found;}return null;}
async function until(fn){for(let i=0;i<200;i++){const value=fn();if(value)return value;await new Promise(r=>setTimeout(r,15));}throw Error('UI condition not reached');}

test('operator UI loads real API data and edits private plans and manual results',{timeout:15000},async t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-ui-')),eng=path.join(root,'private');
 fs.mkdirSync(eng,{mode:0o700});
 createDashboardDraft(eng,{slug:'alpha',name:'Alpha Shop',baseUrl:'http://127.0.0.1/'});
 const savedEnv=process.env.QA_ENG_DIR;process.env.QA_ENG_DIR=eng;
 const {server}=await import('../dashboard/server.mjs');
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin='http://127.0.0.1:'+server.address().port, d=dom(),original={};
 const set=(key,value)=>{original[key]=Object.getOwnPropertyDescriptor(globalThis,key);Object.defineProperty(globalThis,key,{value,writable:true,configurable:true});};
 const realFetch=globalThis.fetch,realInterval=globalThis.setInterval;
 set('Node',TestNode);set('document',d.document);set('window',{addEventListener(){},open(){}});
 set('location',{hash:''});set('history',{pushState(_a,_b,hash){globalThis.location.hash=hash;}});
 const store=new Map([['qa-operator-locale','en']]);
 set('localStorage',{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)});
 set('fetch',(url,opts={})=>realFetch(new URL(url,origin),{...opts,headers:{...(opts.method&&opts.method!=='GET'?{origin}:{}),...opts.headers}}));set('setInterval',()=>0);
 t.after(async()=>{
  for(const [key,descriptor] of Object.entries(original))if(descriptor)Object.defineProperty(globalThis,key,descriptor);else delete globalThis[key];
  server.closeAllConnections();await new Promise(r=>server.close(r));
  if(savedEnv===undefined)delete process.env.QA_ENG_DIR;else process.env.QA_ENG_DIR=savedEnv;
  fs.rmSync(root,{recursive:true,force:true});
 });
 await import('../dashboard/operator.mjs');
 globalThis.setInterval=realInterval;
 await until(()=>d.ids.view.textContent.includes('Alpha Shop'));
 const button=(root,label)=>find(root,n=>n.tag==='button'&&n.textContent===label);
 await d.nav[1].fire('click');
 await (await until(()=>button(d.ids.view,'Alpha Shop'))).fire('click');
 await (await until(()=>button(d.ids.view,'Test plan'))).fire('click');
 await (await until(()=>button(d.ids.view,'Edit plan'))).fire('click');
 await (await until(()=>button(d.ids['dialog-body'],'Add check'))).fire('click');
 const inputs=[];(function visit(n){if(n.tag==='input')inputs.push(n);for(const c of n.children)visit(c);})(d.ids['dialog-body']);
 assert.equal(inputs.length,2);inputs[0].value='CHECK-001';inputs[1].value='Review cart';
 await d.ids['dialog-form'].fire('submit');
 assert.equal(readDashboardPlan(eng,'alpha').checks[0].title,'Review cart');
 await (await until(()=>button(d.ids.view,'Manual QA'))).fire('click');
 await (await until(()=>button(d.ids.view,'Record manual QA'))).fire('click');
 const fields=[];(function visit(n){if(n.tag==='input')fields.push(n);for(const c of n.children)visit(c);})(d.ids['dialog-body']);
 fields[0].value='CHECK-001';
 const select=find(d.ids['dialog-body'],n=>n.tag==='select');select.value='PASS';
 await d.ids['dialog-form'].fire('submit');
 assert.equal(readDashboardHistory(eng,'alpha')[0].id,'CHECK-001');
 await d.nav[3].fire('click');assert.match(d.ids.view.textContent,/All findings/);
 await d.nav[2].fire('click');await until(()=>d.ids.view.textContent.includes('Schedule preview'));
 await d.nav[4].fire('click');assert.match(d.ids.view.textContent,/Report library/);
});
