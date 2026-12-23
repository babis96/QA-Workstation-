import test from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {inspectSelector} from '../lib/competitive-selectors.mjs';
const fingerprint={tag:'button',name:'Search',selector:'#old'};
for(const [html,status] of [['<button id="new">Search</button>','review-required'],['<button id="old">Search</button>','unchanged'],['<button id="new">Search</button><button id="other">Search</button>','blocked'],['<button id="old">Pay</button><button id="new">Search</button>','blocked'],['<button id="new" disabled>Search</button>','blocked']])test(status+' '+html,async()=>{const b=await chromium.launch();try{const p=await b.newPage();await p.route('**/*',r=>r.abort());await p.setContent(html);const r=await inspectSelector(p,fingerprint);assert.equal(r.status,status);assert.equal(r.executionAuthorized,false);if(status==='review-required')assert.equal(r.candidate,'#new');}finally{await b.close();}});
