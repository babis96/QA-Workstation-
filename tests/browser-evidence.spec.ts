import {test,expect} from '@playwright/test';
import {recordBrowserEvidence} from './browser-evidence';

test.use({video:'off',screenshot:'off',trace:'off'});

test('runtime annotation binds the actual browser and viewport',async({browser,page},info)=>{
 await page.setContent('<title>Local browser evidence fixture</title><main>Fixture</main>');
 recordBrowserEvidence(browser,page,info);
 const annotation=info.annotations.find(a=>a.type==='browser-evidence');
 expect(annotation).toBeTruthy();
 const value=JSON.parse(annotation!.description!);
 expect(value.engine).toBe(browser.browserType().name());
 expect(value.version).toBe(browser.version());
 expect(value.viewport).toEqual(page.viewportSize());
 expect(value.context).toBe(info.project.use.isMobile?'mobile-emulation':
  info.project.use.isMobile===false?'desktop-context':'unknown');
});
