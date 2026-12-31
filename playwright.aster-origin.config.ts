import {defineConfig} from '@playwright/test';
export default defineConfig({
  testDir:'./tests',
  testMatch:process.env.ASTER_PASSIVE_EXPOSURE==='1'?/(http|exposure)\.spec\.ts$/:/http\.spec\.ts$/,
  workers:1,retries:0,timeout:120000,
  reporter:[['./scripts/aster-origin-reporter.mjs']],
  outputDir:process.env.ASTER_ORIGIN_TEMP+'/artifacts',
  projects:[{name:'desktop'}],
  use:{trace:'off',video:'off',screenshot:'off'}
});
