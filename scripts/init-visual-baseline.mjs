import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
const cfgPath = process.argv[2];
if (!cfgPath || !fs.existsSync(cfgPath)) { console.error('Usage: node scripts/init-visual-baseline.mjs <client-config.json>'); process.exit(1); }
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
const outDir = path.join(path.dirname(cfgPath), 'visual-baseline');
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await page.goto(cfg.baseUrl, { waitUntil: 'networkidle', timeout: 30000 });
const file = path.join(outDir, 'desktop-home.png');
await page.screenshot({ path: file, fullPage: true });
await browser.close();
console.log('Baseline saved:', file);
