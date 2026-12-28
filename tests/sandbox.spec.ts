import { test, expect } from '@playwright/test';
import { loadSites, off } from './helpers';

// Mutation tests deliberately permit ONLY a configured loopback origin.
// A real provider sandbox needs a separate reviewed adapter and test credentials.
export type SandboxContract = {
  approved: true;
  payment: {path:string; ledger:string; amount:number; currency:string};
  crm: {path:string; ledger:string};
};
for (const S of loadSites()) {
  const c=S.sandbox;
  if (!c || off(S,'sandbox')) continue;
  const origin=new URL(S.baseURL);
  if (c.approved !== true || origin.protocol !== 'http:' || origin.hostname !== '127.0.0.1' || origin.username || origin.password)
    throw Error('Sandbox mutations are allowed only on approved loopback HTTP fixtures');
  const route=(p:string,token:string)=>{
    const u=new URL(p,origin);
    if(u.origin!==origin.origin) throw Error('Sandbox endpoint outside loopback origin');
    u.searchParams.set('token',token); return u.href;
  };
  test.describe(`${S.name} · sandbox`,()=>{
    test.beforeEach(async ({},testInfo)=>{test.skip(testInfo.project.name!=='desktop','sandbox desktop only');});
    for(const outcome of ['success','declined','cancelled','duplicate'] as const) {
      test('PAYMENT-'+outcome,async({page,request})=>{
        const token=crypto.randomUUID();
        await page.route('**/*',r=>new URL(r.request().url()).origin===origin.origin?r.continue():r.abort());
        await page.goto(route(c.payment.path,token));
        await page.locator('#outcome').selectOption(outcome==='duplicate'?'success':outcome);
        await page.locator('#submit').click();
        await expect(page.locator('#status')).toHaveText(outcome==='duplicate'?'success':outcome);
        if(outcome==='duplicate') {
          const response=page.waitForResponse(r=>r.request().method()==='POST' && r.url().startsWith(origin.origin+'/'));
          await page.locator('#submit').click();
          await (await response).finished();
        }
        await expect(page.locator('#status')).toHaveText(outcome==='duplicate'?'success':outcome);
        const r=await request.get(route(c.payment.ledger,token),{maxRedirects:0});
        expect(r.status(),'PAYMENT-LEDGER-STATUS').toBe(200);
        const body=await r.json();
        const paid=outcome==='success'||outcome==='duplicate';
        expect(body.orders,'PAYMENT-ORDER-COUNT').toHaveLength(paid?1:0);
        if(paid) expect(body.orders[0],'PAYMENT-ORDER-AMOUNT').toMatchObject({amount:c.payment.amount,currency:c.payment.currency});
      });
    }
    for(const mode of ['timeout-before','timeout-after'] as const) {
      test('PAYMENT-'+mode,async({page,request})=>{
        const token=crypto.randomUUID();
        await page.route('**/*',r=>new URL(r.request().url()).origin===origin.origin?r.continue():r.abort());
        await page.goto(route(c.payment.path,token));
        await page.locator('#outcome').selectOption(mode);
        await page.locator('#submit').click();
        await expect(page.locator('#status')).toHaveText('timeout');
        const read=async()=>{const r=await request.get(route(c.payment.ledger,token),{maxRedirects:0});expect(r.status()).toBe(200);return (await r.json()).orders;};
        expect(await read()).toHaveLength(mode==='timeout-after'?1:0);
        await page.locator('#outcome').selectOption('success');
        await page.locator('#submit').click();
        await expect(page.locator('#status')).toHaveText('success');
        expect(await read()).toHaveLength(1);
      });
    }
    test('CRM-RECEIPT',async({page,request})=>{
      const token=crypto.randomUUID();
      await page.route('**/*',r=>new URL(r.request().url()).origin===origin.origin?r.continue():r.abort());
      await page.goto(route(c.crm.path,token));
      await page.locator('#email').fill('qa@example.invalid');
      await page.locator('#message').fill('Synthetic QA fixture message');
      await page.locator('#submit').click();
      await expect(page.locator('#status')).toHaveText('received');
      const r=await request.get(route(c.crm.ledger,token),{maxRedirects:0});
      expect(r.status(),'CRM-LEDGER-STATUS').toBe(200);
      const body=await r.json();
      expect(body.receipts,'CRM-RECEIPT-MISSING').toEqual([{email:'qa@example.invalid',message:'Synthetic QA fixture message'}]);
    });
  });
}
