import {defineConfig,devices} from '@playwright/test';
const browsers=(process.env.ASTER_ARENA_BROWSER||'chromium').split(',');
if(browsers.length!==1)throw Error('Use a fresh campaign for each browser run');
if(browsers.some(x=>!['chromium','firefox','webkit'].includes(x)))throw Error('Invalid browser');
export default defineConfig({
  testDir:'./tests',testMatch:'aster-arena.spec.ts',fullyParallel:true,workers:2,retries:0,timeout:60000,
  reporter:[['./scripts/aster-arena-reporter.mjs']],
  outputDir:process.env.ASTER_ARENA_OUTPUT+'.artifacts',
  use:{serviceWorkers:'block',trace:'off',screenshot:'off',video:'off',
    ...(process.env.ASTER_ARENA_STORAGE_STATE?{storageState:process.env.ASTER_ARENA_STORAGE_STATE}:{})},
  projects:browsers.map(name=>({name,use:{...(name==='chromium'?devices['Desktop Chrome']:name==='firefox'?devices['Desktop Firefox']:devices['Desktop Safari']),
    ...(name==='chromium'&&process.env.ASTER_CHROMIUM_PATH?{launchOptions:{executablePath:process.env.ASTER_CHROMIUM_PATH}}:{})}}))
});
