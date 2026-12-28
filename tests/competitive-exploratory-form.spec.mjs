import {test,expect} from '@playwright/test';
import {mountExploratoryForm} from '../lib/competitive-exploratory-form.mjs';
import fs from 'node:fs';
import {createServer} from 'node:http';
test('standalone exploratory form validates failure impact and persists valid record',async({page})=>{
 expect(()=>mountExploratoryForm(null,{})).toThrow('EXPLORATORY_SAVE_REQUIRED');
 const server=createServer((req,res)=>{
 if(req.url==='/'){res.setHeader('content-type','text/html');return res.end('<main></main><script type="module">import {mountExploratoryForm} from "/competitive-exploratory-form.mjs";window.records=[];mountExploratoryForm(document.querySelector("main"),{save:async r=>window.records.push(r)});</script>');}
 if(!/^\/competitive-[a-z-]+\.mjs$/.test(req.url)){res.writeHead(404);return res.end();}
 res.setHeader('content-type','text/javascript');res.end(fs.readFileSync(new URL('../lib'+req.url,import.meta.url)));
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try{
 await page.goto('http://127.0.0.1:'+server.address().port);
 await page.locator('[name=status]').selectOption('failed');
 await page.locator('[name=steps]').fill('Open cart\nInspect total');
 await page.locator('[name=expected]').fill('Correct total');
 await page.locator('[name=actual]').fill('Wrong total');
 await expect(page.locator('[name=impact]')).toBeVisible();
 await page.getByRole('button',{name:'Save exploratory record'}).click();
 expect(await page.evaluate(()=>window.records.length)).toBe(0);
 await page.locator('[name=impact]').fill('Incorrect charge');
 await page.getByRole('button',{name:'Save exploratory record'}).click();
 await expect(page.getByRole('status')).toHaveText('Record saved');
 expect(await page.evaluate(()=>window.records.length)).toBe(1);
 }finally{await new Promise(r=>{server.close(r);server.closeAllConnections();});}
});
