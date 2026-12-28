import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {captureMaskedFixture} from '../../lib/fixture-screenshot.mjs';
export async function checkCapturePrivacy(executablePath){
 const browser=await chromium.launch(executablePath?{executablePath}:{});
 try{
  const page=await browser.newPage({viewport:{width:800,height:600}});
  await page.setContent('<style>body{margin:0;font:20px sans-serif}input,[data-private]{display:block;width:250px;height:40px;box-sizing:border-box}</style><h1>Public order</h1><input value="private one"><div data-private>secret one</div>');
  const before=await captureMaskedFixture(page);
  await page.locator('input').evaluate(el=>el.value='completely different private input');
  await page.locator('[data-private]').evaluate(el=>el.textContent='changed confidential information');
  const after=await captureMaskedFixture(page);
  assert.ok(after.equals(before),'Private text must not affect the screenshot');
  await page.locator('h1').evaluate(el=>el.textContent='Changed public order');
  assert.ok(!(await captureMaskedFixture(page)).equals(before),'Public changes must remain visible');
 }finally{await browser.close();}
}
