import {defineConfig,devices} from '@playwright/test';
const name=process.env.ASTER_ARENA_BROWSER||'chromium';
if(!['chromium','firefox','webkit'].includes(name))throw Error('Invalid browser');
const workers=Number(process.env.ASTER_NATIVE_WORKERS||2);
if(!Number.isInteger(workers)||workers<1||workers>4)throw Error('Native workers must be 1–4');
export default defineConfig({
  testDir:'./tests',testMatch:process.env.ASTER_NATIVE_EXTENDED==='1'
    ?/(smoke|pages|pricing|accessibility|responsive|api|journey-a11y|performance|weight|crawl|seo|login)\.spec\.ts$/
    :/(smoke|pages|pricing|accessibility|responsive|api|journey-a11y)\.spec\.ts$/,
  fullyParallel:true,workers,retries:0,timeout:60000,
  reporter:[['./scripts/aster-native-reporter.mjs']],
  outputDir:process.env.ASTER_NATIVE_TEMP+'/artifacts',
  use:{serviceWorkers:'block',trace:'off',video:'off',screenshot:'off',
    ...(process.env.ASTER_ARENA_STORAGE_STATE?{storageState:process.env.ASTER_ARENA_STORAGE_STATE}:{})},
  projects:[{name:'desktop',use:{...(name==='chromium'?devices['Desktop Chrome']:name==='firefox'?devices['Desktop Firefox']:devices['Desktop Safari']),
    ...(name==='chromium'&&process.env.ASTER_CHROMIUM_PATH?{launchOptions:{executablePath:process.env.ASTER_CHROMIUM_PATH}}:{})}}]
});
