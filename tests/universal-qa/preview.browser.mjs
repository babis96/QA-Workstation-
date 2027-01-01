import test from 'node:test';
import assert from 'node:assert/strict';
import { startPreview } from '../../scripts/uqa-preview.mjs';
const pw=await import(process.env.PLAYWRIGHT_MODULE||'playwright');

test('local preview runs web, API, quality, forms and CRUD cases with protected endpoints',async()=>{
  const app=await startPreview();
  let browser;
  try{
    const denied=await fetch(app.url+'/api/run',{method:'POST',headers:{'content-type':'application/json'},body:'{}'});
    assert.equal(denied.status,403);
    browser=await pw.chromium.launch({executablePath:process.env.CHROMIUM_BIN||undefined,args:['--no-sandbox']});
    const page=await browser.newPage({viewport:{width:390,height:844}});
    try{
      await page.goto(app.url);
      await page.locator('#rows .row').first().waitFor();
      await page.click('#run');
      await page.getByText('PASS 2 · FAIL 1').waitFor();
      assert.equal(await page.locator('#results tr').count(),3);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      await page.selectOption('#profile','api');
      await page.click('#run');
      await page.getByText('PASS 1',{exact:true}).waitFor();
      await page.locator('#rows input').fill('404');
      await page.click('#run');
      await page.getByText('FAIL 1',{exact:true}).waitFor();
      await page.selectOption('#profile','quality');
      await page.click('#run');
      await page.getByText('PASS 2',{exact:true}).waitFor();
      await page.selectOption('#profile','forms');
      await page.click('#run');
      await page.getByText('PASS 1',{exact:true}).waitFor();
      await page.selectOption('#profile','crud');
      await page.click('#run');
      await page.getByText('PASS 5',{exact:true}).waitFor();
      await page.locator('#rows .row').first().locator('[data-field="role"]').selectOption('viewer');
      await page.click('#run');
      await page.getByText('FAIL 4',{exact:false}).waitFor();
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
    } finally {await page.close();}
  }finally{await browser?.close();await app.close();}
});
