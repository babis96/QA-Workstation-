import test from 'node:test';
import assert from 'node:assert/strict';
import { visualDiff, decodePng } from '../../lib/universal-qa/visual.mjs';
const pw=await import(process.env.PLAYWRIGHT_MODULE||'playwright');

test('real screenshot comparison detects a changed control and accepts a clean control',async()=>{
  const browser=await pw.chromium.launch({executablePath:process.env.CHROMIUM_BIN||undefined,args:['--no-sandbox']});
  try{
    const page=await browser.newPage({viewport:{width:640,height:480},deviceScaleFactor:1});
    await page.setContent('<style>body{background:white}button{background:#08775f;color:white;width:160px;height:40px;border:0}</style><button>Continue</button>');
    const baseline=await page.screenshot();
    const control=await page.screenshot();
    assert.equal(visualDiff(baseline,control).changed,0);
    await page.locator('button').evaluate(el=>{el.style.background='#bb2222';el.style.marginLeft='30px';});
    const after=await page.screenshot(),diff=visualDiff(baseline,after);
    assert.ok(diff.changed>500);assert.ok(diff.ratio<0.2);assert.ok(diff.bounds.width>100);
    assert.equal(decodePng(diff.heatmap).width,640);
    await page.setViewportSize({width:600,height:480});
    const resized=await page.screenshot();
    assert.throws(()=>visualDiff(baseline,after.subarray(0,20)),/PNG/);
    assert.throws(()=>visualDiff(baseline,resized),/DIMENSIONS/);
    await page.close();
  }finally{await browser.close();}
});
