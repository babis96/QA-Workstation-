import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {renderCheckedPdfVisuals,checkedVisualMetadata} from '../lib/verified-pdf-visuals.mjs';
import {checkDeliveryVisual} from '../lib/phase-eh-visual.mjs';
import {checkPremiumPdf} from '../scripts/check-premium-pdf.mjs';
import {fixturePdf} from './helpers/fixture-pdf.mjs';

test('visual rendering rejects private PDF text and unmarked fixtures',()=>{
 assert.throws(()=>renderCheckedPdfVisuals(fixturePdf('SYNTHETIC DEMO password=CANARY')),/PRIVACY/);
 assert.throws(()=>renderCheckedPdfVisuals(fixturePdf('Unmarked document'),{synthetic:true}),/SYNTHETIC_REQUIRED/);
 assert.throws(()=>renderCheckedPdfVisuals(fixturePdf('SYNTHETIC DEMO'),{dpi:600}),/DPI_INVALID/);
});
test('visual output cannot target a shared directory or replace existing files',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-visual-boundary-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const file=path.join(root,'report.pdf'),shared=path.join(root,'shared'),existing=path.join(root,'existing');
 fs.writeFileSync(file,fixturePdf('SYNTHETIC DEMO'),{mode:0o600});
 fs.mkdirSync(shared,{mode:0o755});fs.chmodSync(shared,0o755);fs.mkdirSync(existing,{mode:0o700});
 assert.throws(()=>checkDeliveryVisual(file,'en',path.join(shared,'out')));
 assert.throws(()=>checkPremiumPdf(file,'en',{visualDirectory:path.join(shared,'out')}));
 assert.throws(()=>checkDeliveryVisual(file,'en',existing),/OUTPUT_EXISTS/);
 assert.deepEqual(fs.readdirSync(shared),[]);
 assert.deepEqual(fs.readdirSync(existing),[]);
});
test('visual metadata has a closed numeric schema',()=>{
 const meta={lang:'en',pages:1,words:10,results:[{page:1,width:900,height:1200,inkRatio:0.1}]};
 assert.deepEqual(JSON.parse(checkedVisualMetadata(Buffer.from(JSON.stringify(meta)),'en',1)),meta);
 for(const patch of [{extra:'CANARY'},{words:'CANARY'},{results:[{...meta.results[0],note:'CANARY'}]},
  {results:[{...meta.results[0],inkRatio:2}]}])
  assert.throws(()=>checkedVisualMetadata(Buffer.from(JSON.stringify({...meta,...patch})),'en',1),/METADATA_INVALID/);
});
