import test from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {auditAccessibility} from '../lib/competitive-accessibility.mjs';
for(const faulty of [false,true]){
 test('Chromium axe and keyboard '+(faulty?'faulty':'clean'),async()=>{
 const b=await chromium.launch();
 try{const c=await b.newContext({serviceWorkers:'block'});await c.route('**/*',r=>r.abort());const p=await c.newPage();
 await p.setContent('<html lang="en"><head><title>Fixture</title></head><body><main><h1>Checkout</h1>'+(faulty?'':'<label for="email">Email</label>')+'<input id="email" type="email"><button id="next">Next</button></main>'+(faulty?'<script>document.getElementById("email").addEventListener("keydown",e=>{if(e.key==="Tab")e.preventDefault()})</script>':'')+'</body></html>');
 const r=await auditAccessibility(p,{expectedFocus:['email','next']});assert.equal(r.complianceCertified,false);assert.equal(r.violations.some(v=>v.id==='label'),faulty);assert.deepEqual(r.keyboard.map(k=>k.status),faulty?['passed','failed']:['passed','passed']);assert.ok(r.manualReview.length);
 }finally{await b.close();}
 });
}
