# QA Autopilot

Ξ‘Ο…Ο„ΟΞΌΞ±Ο„ΞΏΟ‚ Ξ­Ξ»ΞµΞ³Ο‡ΞΏΟ‚ Ο€ΞΏΞΉΟΟ„Ξ·Ο„Ξ±Ο‚ Ξ³ΞΉΞ± eShop ΞΊΞ±ΞΉ ΞΉΟƒΟ„ΞΏΟƒΞµΞ»Ξ―Ξ΄ΞµΟ‚. Ξ¤ΟΞ­Ο‡ΞµΞΉ ΞΌΟΞ½ΞΏΟ‚ Ο„ΞΏΟ…, ΞΊΟΞ±Ο„Ξ¬ ΞΉΟƒΟ„ΞΏΟΞΉΞΊΟ ΞΊΞ±ΞΉ Ξ΄Ξ·ΞΌΞΏΟƒΞΉΞµΟΞµΞΉ dashboard.

## Ξ¤ΞΉ ΞµΞ»Ξ­Ξ³Ο‡ΞµΞΉ
- **smoke**: Ξ±ΟΟ‡ΞΉΞΊΞ®, ΟƒΟΞ½Ξ΄ΞµΟƒΞΌΞΏΞΉ, ΞµΞΉΞΊΟΞ½ΞµΟ‚, Ξ±Ξ½Ξ±Ξ¶Ξ®Ο„Ξ·ΟƒΞ·, Ο€ΟΞΏΟΟΞ½ β†’ ΞΊΞ±Ξ»Ξ¬ΞΈΞΉ
- **crawl**: Ξ±Ξ½Ξ―Ο‡Ξ½ΞµΟ…ΟƒΞ· ΟΞ»ΞΏΟ… Ο„ΞΏΟ… site (BFS, ΞΌΞ­Ο‡ΟΞΉ `crawl.max` ΟƒΞµΞ»Ξ―Ξ΄ΞµΟ‚) ΞΌΞµ Ξ­Ξ»ΞµΞ³Ο‡ΞΏ ΞΊΞ¬ΞΈΞµ ΟƒΞµΞ»Ξ―Ξ΄Ξ±Ο‚
- **checkout**: Ο†Ο„Ξ¬Ξ½ΞµΞΉ ΞΌΞ­Ο‡ΟΞΉ Ο„Ξ· Ο†ΟΟΞΌΞ±, Ξ΄ΞµΞ½ Ο…Ο€ΞΏΞ²Ξ¬Ξ»Ξ»ΞµΞΉ Ο€ΞΏΟ„Ξ­ Ο€Ξ±ΟΞ±Ξ³Ξ³ΞµΞ»Ξ―Ξ±
- **api**: endpoints Ο€ΞΏΟ… ΞΏΟΞ―Ξ¶ΞµΞΉΟ‚ ΟƒΟ„ΞΏ `sites.json` (ΞΌΟΞ½ΞΏ GET/HEAD): status, Ο‡ΟΟΞ½ΞΏΟ‚, Ο€ΞµΞ΄Ξ―Ξ± JSON
- **seo**, **accessibility** (axe-core), **performance** (LCP, CLS, TTFB), **security** (Ο€Ξ±ΞΈΞ·Ο„ΞΉΞΊΞΏΞ― Ξ­Ξ»ΞµΞ³Ο‡ΞΏΞΉ), **responsive**
ΞΞ»Ξ± ΟƒΞµ desktop ΞΊΞ±ΞΉ ΟƒΞµ ΞΊΞΉΞ½Ξ·Ο„Ο (Pixel 7). ΞΞΉ 401/403/429 ΞΌΞµΟ„ΟΞ¬Ξ½Ξµ Ο‰Ο‚ Ο€ΟΞΏΞµΞΉΞ΄ΞΏΟ€ΞΏΞ―Ξ·ΟƒΞ· ΞΊΞ±ΞΉ ΟΟ‡ΞΉ Ο‰Ο‚ Ξ±Ο€ΞΏΟ„Ο…Ο‡Ξ―Ξ±.

## Ξ΅ΟΞΈΞΌΞΉΟƒΞ· (`sites.json`)
```json
{ "sites": [
  { "name": "myshop", "baseURL": "https://myshop.gr",
    "product": ".product-card a", "addToCart": "#add",
    "crawl": { "max": 40 },
    "api": [ { "path": "/api/products", "status": 200, "maxMs": 1500, "json": ["data"] } ],
    "skip": ["security"],
    "thresholds": { "lcp": 3000 } }
] }
```

## Ξ‘Ο€ΞΏΟ„ΞµΞ»Ξ­ΟƒΞΌΞ±Ο„Ξ±
- **Dashboard** (GitHub Pages, Ξ±Ο€Ο Ο„ΞΏΞ½ Ο†Ξ¬ΞΊΞµΞ»ΞΏ `docs`): Ο€ΞΏΟƒΞΏΟƒΟ„Ο ΞµΟ€ΞΉΟ„Ο…Ο‡Ξ―Ξ±Ο‚, Ο„Ξ¬ΟƒΞ· Ο„Ξ±Ο‡ΟΟ„Ξ·Ο„Ξ±Ο‚, Ξ±Ο€ΞΏΟ„Ο…Ο‡Ξ―ΞµΟ‚, ΞµΟ€Ξ±Ξ½Ξ±Ξ»Ξ±ΞΌΞ²Ξ±Ξ½ΟΞΌΞµΞ½Ξ± Ο€ΟΞΏΞ²Ξ»Ξ®ΞΌΞ±Ο„Ξ±. Ξ¤ΞΏ ΞΉΟƒΟ„ΞΏΟΞΉΞΊΟ Ξ±Ο€ΞΏΞΈΞ·ΞΊΞµΟΞµΟ„Ξ±ΞΉ ΟƒΟ„ΞΏ `docs/history.json`.
- **Issue** ΞΌΞµ ΞµΟ„ΞΉΞΊΞ­Ο„Ξ± `qa-autopilot`: Ξ­Ξ½Ξ± Ξ±Ξ½ΞΏΞΉΟ‡Ο„Ο, ΞΊΞ±ΞΉ ΞΏΞΉ ΞµΟ€ΟΞΌΞµΞ½ΞµΟ‚ Ξ±Ο€ΞΏΟ„Ο…Ο‡Ξ―ΞµΟ‚ Ο€ΟΞΏΟƒΟ„Ξ―ΞΈΞµΞ½Ο„Ξ±ΞΉ Ο‰Ο‚ ΟƒΟ‡ΟΞ»ΞΉΞ±.
- **Ξ•ΞΉΞ΄ΞΏΟ€ΞΏΞΉΞ®ΟƒΞµΞΉΟ‚** (Ο€ΟΞΏΞ±ΞΉΟΞµΟ„ΞΉΞΊΞ¬, secrets ΟƒΟ„ΞΏ repo): `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`, Ξ® `DISCORD_WEBHOOK`.
- **Ξ‘Ξ½Ξ¬Ξ»Ο…ΟƒΞ· ΞΌΞµ Claude** (Ο€ΟΞΏΞ±ΞΉΟΞµΟ„ΞΉΞΊΞ¬): secret `ANTHROPIC_API_KEY`. ΞΟ‡ΞµΞΉ ΞΊΟΟƒΟ„ΞΏΟ‚ API ΞΊΞ±ΞΉ ΟƒΟ„Ξ­Ξ»Ξ½ΞµΞΉ ΞΌΟΞ½ΞΏ Ο„Ξ± ΞΌΞ·Ξ½ΟΞΌΞ±Ο„Ξ± ΟƒΟ†Ξ¬Ξ»ΞΌΞ±Ο„ΞΏΟ‚.

## Ξ ΞΏΟ Ο„ΟΞ­Ο‡ΞµΞΉ
- GitHub Actions: ΟƒΞµ ΞΊΞ¬ΞΈΞµ push, ΞΊΞ¬ΞΈΞµ Ξ²ΟΞ¬Ξ΄Ο… 03:00, ΞΊΞ±ΞΉ Ο‡ΞµΞΉΟΞΏΞΊΞ―Ξ½Ξ·Ο„Ξ± ΞΌΞµ ΞµΟ€ΞΉΞ»ΞΏΞ³Ξ® URL.
- Docker: `docker build -t qa . && docker run --rm -e SITE_URL=https://example.com qa`
- Ξ¤ΞΏΟ€ΞΉΞΊΞ¬: `npm install && npx playwright install chromium firefox webkit && npx playwright test`

## Ξ£Ξ·ΞΌΞ±Ξ½Ο„ΞΉΞΊΟ
- ΞΞ»ΞµΞ³Ο‡Ξµ ΞΌΟΞ½ΞΏ sites Ο€ΞΏΟ… Ξ±Ξ½Ξ®ΞΊΞΏΟ…Ξ½ ΟƒΞµ ΞµΟƒΞ­Ξ½Ξ± Ξ® ΟƒΞµ Ο€ΞµΞ»Ξ¬Ο„Ξ· Ο€ΞΏΟ… ΟƒΞΏΟ… Ξ­Ο‡ΞµΞΉ Ξ΄ΟΟƒΞµΞΉ Ξ¬Ξ΄ΞµΞΉΞ±.
- Ξ£Ξµ Ξ΄Ξ·ΞΌΟΟƒΞΉΞΏ repo Ο„ΞΏ dashboard ΞΊΞ±ΞΉ Ο„Ξ± issues ΞµΞ―Ξ½Ξ±ΞΉ ΞΏΟΞ±Ο„Ξ¬ ΟƒΞµ ΟΞ»ΞΏΟ…Ο‚. Ξ“ΞΉΞ± Ο€ΞµΞ»Ξ¬Ο„ΞµΟ‚ Ο‡ΟΞ·ΟƒΞΉΞΌΞΏΟ€ΞΏΞ―Ξ·ΟƒΞµ ΞΉΞ΄ΞΉΟ‰Ο„ΞΉΞΊΟ repo.

## Ξ•Ο€Ξ―Ο€ΞµΞ΄ΞΏ 2
- **ΞΟ€Ο„ΞΉΞΊΟΟ‚ Ξ­Ξ»ΞµΞ³Ο‡ΞΏΟ‚ (`visual`)**: ΟƒΟ…Ξ³ΞΊΟΞ―Ξ½ΞµΞΉ ΟƒΟ„ΞΉΞ³ΞΌΞΉΟΟ„Ο…Ο€Ξ± ΞΌΞµ Β«Ξ²Ξ¬ΟƒΞ·Β» Ο€ΞΏΟ… Ξ±Ο€ΞΏΞΈΞ·ΞΊΞµΟΞµΟ„Ξ±ΞΉ ΟƒΟ„ΞΏ repo. Ξ— Ο€ΟΟΟ„Ξ· Ο†ΞΏΟΞ¬ Ξ΄Ξ·ΞΌΞΉΞΏΟ…ΟΞ³ΞµΞ― Ο„Ξ· Ξ²Ξ¬ΟƒΞ·. Ξ£ΞΊΟΟ€ΞΉΞΌΞ· Ξ±Ξ»Ξ»Ξ±Ξ³Ξ® ΞµΞ³ΞΊΟΞ―Ξ½ΞµΟ„Ξ±ΞΉ Ξ±Ο€Ο Actions β†’ Run workflow ΞΌΞµ `update_baselines`. Ξ΅ΟΞΈΞΌΞΉΟƒΞ·: `"visual": { "paths": ["/", "/cart"], "mask": [".banner"], "tolerance": 0.02 }`.
- **Ξ£ΟΞ½Ξ΄ΞµΟƒΞ· Ο‡ΟΞ®ΟƒΟ„Ξ· (`login`)**: ΞΏΟΞ―Ξ¶ΞµΟ„Ξ±ΞΉ ΟƒΟ„ΞΏ `sites.json` (`"login": { "path": "/login", "user": "#email", "pass": "#password", "submit": "button[type=submit]", "success": "#logout", "negative": false }`). Ξ¤Ξ± ΟƒΟ„ΞΏΞΉΟ‡ΞµΞ―Ξ± ΞΌΟ€Ξ±Ξ―Ξ½ΞΏΟ…Ξ½ ΞΞΞΞ Ο‰Ο‚ secrets `QA_USER` ΞΊΞ±ΞΉ `QA_PASS` (Ξ® `QA_USER_<ΞΞΞΞΞ‘>`), Ο€ΞΏΟ„Ξ­ ΟƒΟ„ΞΏΞ½ ΞΊΟΞ΄ΞΉΞΊΞ±. Ξ§ΟΞ·ΟƒΞΉΞΌΞΏΟ€ΞΏΞ―Ξ·ΟƒΞµ ΞµΞΉΞ΄ΞΉΞΊΟ Ξ»ΞΏΞ³Ξ±ΟΞΉΞ±ΟƒΞΌΟ Ξ΄ΞΏΞΊΞΉΞΌΟΞ½.
- **ΞΞ­ΞµΟ‚ Ξ±Ο€ΞΏΟ„Ο…Ο‡Ξ―ΞµΟ‚**: Ο„ΞΏ dashboard ΞΎΞµΟ‡Ο‰ΟΞ―Ξ¶ΞµΞΉ ΟΟƒΞµΟ‚ ΞµΞ―Ξ½Ξ±ΞΉ ΞΞ•Ξ•Ξ£ Ξ±Ο€Ο Ο„ΞΏ Ο€ΟΞΏΞ·Ξ³ΞΏΟΞΌΞµΞ½ΞΏ Ο„ΟΞ­ΞΎΞΉΞΌΞΏ ΞΊΞ±ΞΉ Ξ΄ΞµΞ―Ο‡Ξ½ΞµΞΉ Ο€ΟΟƒΞµΟ‚ Ξ΄ΞΉΞΏΟΞΈΟΞΈΞ·ΞΊΞ±Ξ½. ΞΞΉ ΞµΞΉΞ΄ΞΏΟ€ΞΏΞΉΞ®ΟƒΞµΞΉΟ‚ ΟƒΟ„Ξ­Ξ»Ξ½ΞΏΞ½Ο„Ξ±ΞΉ ΞΌΟΞ½ΞΏ Ξ³ΞΉΞ± Ξ½Ξ­ΞµΟ‚.
- **Ξ‘Ξ½Ξ±Ο†ΞΏΟΞ¬ PDF**: `docs/report.pdf`, Ξ­Ο„ΞΏΞΉΞΌΞΏ Ξ³ΞΉΞ± Ξ±Ο€ΞΏΟƒΟ„ΞΏΞ»Ξ® ΟƒΞµ Ο€ΞµΞ»Ξ¬Ο„Ξ· (ΟƒΟΞ½Ξ΄ΞµΟƒΞΌΞΏΟ‚ ΟƒΟ„ΞΏ dashboard).
- **Ξ‘Ο…Ο„ΟΞΌΞ±Ο„ΞΏ ΞΊΞ»ΞµΞ―ΟƒΞΉΞΌΞΏ issue** ΟΟ„Ξ±Ξ½ Ο€ΞµΟΞ¬ΟƒΞΏΟ…Ξ½ ΟΞ»ΞΏΞΉ ΞΏΞΉ Ξ­Ξ»ΞµΞ³Ο‡ΞΏΞΉ.

## Ξ ΟΟΟ„Ξ· Ο€Ξ±ΟΞ¬Ξ΄ΞΏΟƒΞ· ΟƒΞµ Ο€ΞµΞ»Ξ¬Ο„Ξ·

Ξ£Ξµ ΞΉΞ΄ΞΉΟ‰Ο„ΞΉΞΊΟ checkout, ΟΟΞΈΞΌΞΉΟƒΞµ Ξ­Ξ½Ξ± site ΟƒΟ„ΞΏ `sites.json`, Ο„ΞΉΟ‚ ΟƒΟ…ΞΌΟ†Ο‰Ξ½Ξ·ΞΌΞ­Ξ½ΞµΟ‚ ΟƒΞµΞ»Ξ―Ξ΄ΞµΟ‚ ΞΊΞ±ΞΉ Ο„ΞΏ Ο„ΞµΞ»ΞµΟ…Ο„Ξ±Ξ―ΞΏ ΞµΟ€ΞΉΟ„ΟΞµΟ€ΟΞΌΞµΞ½ΞΏ Ξ²Ξ®ΞΌΞ± checkout. Ξ•ΞΊΟ„Ξ­Ξ»ΞµΟƒΞµ `npm test` ΞΊΞ±ΞΉ ΞµΞΎΞ­Ο„Ξ±ΟƒΞµ Ο„Ξ± ΞµΟ…ΟΞ®ΞΌΞ±Ο„Ξ± ΟƒΟ„ΞΏ Playwright report. Ξ“ΞΉΞ± Ξ±Ξ½ΞµΞΎΞ¬ΟΟ„Ξ·Ο„ΞΏ HTML ΞΊΞ±ΞΉ PDF Ο„Ξ·Ο‚ Ξ―Ξ΄ΞΉΞ±Ο‚ ΞµΞΊΟ„Ξ­Ξ»ΞµΟƒΞ·Ο‚:

```sh
npm run client-report -- results.json "ΟΞ½ΞΏΞΌΞ± ΟΟ€Ο‰Ο‚ ΟƒΟ„ΞΏ sites.json" first-delivery
```

Ξ Ο†Ξ¬ΞΊΞµΞ»ΞΏΟ‚ Ο€Ξ±ΟΞ¬Ξ΄ΞΏΟƒΞ·Ο‚ Ο€ΟΞ­Ο€ΞµΞΉ Ξ½Ξ± ΞµΞ―Ξ½Ξ±ΞΉ Ξ½Ξ­ΞΏΟ‚. Ξ ΞµΟΞΉΞ­Ο‡ΞµΞΉ ΞΌΟΞ½ΞΏ index.html ΞΊΞ±ΞΉ report.pdf. Ξ¤ΞΏ ΞµΟΞ³Ξ±Ξ»ΞµΞ―ΞΏ ΞµΞ»Ξ­Ξ³Ο‡ΞµΞΉ Ο„ΞΏ ΟΞ½ΞΏΞΌΞ± Ο„ΞΏΟ… site ΟƒΞµ ΟΞ»ΞµΟ‚ Ο„ΞΉΟ‚ Ο€ΞµΟΞΉΟ€Ο„ΟΟƒΞµΞΉΟ‚ ΞΊΞ±ΞΉ Ξ±Ο€ΞΏΟΟΞ―Ο€Ο„ΞµΞΉ ΞΊΞµΞ½Ξ¬ Ξ® ΞΌΞΉΞΊΟ„Ξ¬ Ξ±Ο€ΞΏΟ„ΞµΞ»Ξ­ΟƒΞΌΞ±Ο„Ξ±. Ξ— ΞµΞΎΞ±Ξ³Ο‰Ξ³Ξ® Ξ»ΞµΞΉΟ„ΞΏΟ…ΟΞ³ΞµΞ― Ο„ΞΏΟ€ΞΉΞΊΞ¬ Ο‡Ο‰ΟΞ―Ο‚ GitHub Pages Ξ® ΞΊΞΏΞΉΞ½Ο ΞΉΟƒΟ„ΞΏΟΞΉΞΊΟ. Ξ ΟΞΉΞ½ Ο€Ξ±ΟΞ±Ξ΄ΟΟƒΞµΞΉΟ‚ Ξ­Ξ»ΞµΞ³ΞΎΞµ Ο„Ξ± ΞΌΞ·Ξ½ΟΞΌΞ±Ο„Ξ± ΟƒΟ†Ξ¬Ξ»ΞΌΞ±Ο„ΞΏΟ‚ Ξ³ΞΉΞ± Ο€ΟΞΏΟƒΟ‰Ο€ΞΉΞΊΞ¬ ΟƒΟ„ΞΏΞΉΟ‡ΞµΞ―Ξ±. Ξ— ΞµΞΎΞΏΞΌΞΏΞ―Ο‰ΟƒΞ· ΞΊΞΉΞ½Ξ·Ο„ΞΏΟ, ΞΏΞΉ Ο€Ξ±ΟΞ±Ξ»ΞµΞ―ΟΞµΞΉΟ‚ ΞΊΞ±ΞΉ Ξ· ΞΊΞ¬Ξ»Ο…ΟΞ· ΞΌΞ­Ο‡ΟΞΉ Ο„Ξ· Ο†ΟΟΞΌΞ± checkout Ξ±Ξ½Ξ±Ξ³ΟΞ¬Ο†ΞΏΞ½Ο„Ξ±ΞΉ ΟƒΟ„ΞΏ ΟƒΟ…ΞΌΟ†Ο‰Ξ½Ξ·ΞΌΞ­Ξ½ΞΏ Ο€ΞµΞ΄Ξ―ΞΏ ΞµΟΞ³Ξ±ΟƒΞ―Ξ±Ο‚. Ξ“ΞΉΞ± Ο„ΞΏΞ½ Ο€ΟΟΟ„ΞΏ Ξ­Ξ»ΞµΞ³Ο‡ΞΏ ΟƒΟ…ΞΌΟ†Ο‰Ξ½Ξ®ΟƒΟ„Ξµ URL, Ο€ΞµΟΞΉΞ²Ξ¬Ξ»Ξ»ΞΏΞ½, ΞµΟ€ΞΉΟ„ΟΞµΟ€ΟΞΌΞµΞ½ΞµΟ‚ ΞµΞ½Ξ­ΟΞ³ΞµΞΉΞµΟ‚ ΞΊΞ±ΞΉ Ο„ΟΟΟ€ΞΏ ΞµΟ€Ξ±Ξ½ΞµΞ»Ξ­Ξ³Ο‡ΞΏΟ….

## Ξ£Ο…ΞΌΟ†Ο‰Ξ½Ξ·ΞΌΞ­Ξ½Ξ· Ξ΄ΞΉΞ±Ξ΄ΟΞΏΞΌΞ® checkout (Ξ¤Ξ’-001β€“005)

Ξ£Ο„ΞΏ Ξ±Ξ½Ο„ΞΉΞΊΞµΞ―ΞΌΞµΞ½ΞΏ Ο„ΞΏΟ… site ΟƒΟ„ΞΏ `sites.json` Ο€ΟΟΟƒΞΈΞµΟƒΞµ `checkoutScope`. Ξ Ξ±ΟΞ¬Ξ΄ΞµΞΉΞ³ΞΌΞ± Ξ³ΞΉΞ± Ξ΄ΞΏΞΊΞΉΞΌΞ±ΟƒΟ„ΞΉΞΊΟ ΞΊΞ±Ο„Ξ¬ΟƒΟ„Ξ·ΞΌΞ± (Ο€ΟΞΏΟƒΞ¬ΟΞΌΞΏΟƒΞµ Ο„ΞΏΟ…Ο‚ selectors ΟƒΟ„ΞΏ Ο€ΟΞ±Ξ³ΞΌΞ±Ο„ΞΉΞΊΟ DOM):

```json
{
  "checkoutScope": {
    "clientId": "shop-01",
    "environment": "staging",
    "revision": "v1",
    "journeys": [
      {
        "id": "guest-checkout",
        "required": true,
        "path": "/shop",
        "sku": "T42",
        "variant": "M",
        "quantity": 2,
        "subtotal": "24.00",
        "currency": "EUR",
        "approvedOn": "2026-12-18",
        "selectors": {
          "search": "#search",
          "product": "#product",
          "variant": "#variant",
          "quantity": "#quantity",
          "add": "#add",
          "cart": "#cart",
          "sku": "#sku",
          "cartVariant": "#cartVariant",
          "cartQuantity": "#cartQuantity",
          "subtotal": "#subtotal",
          "currency": "#currency",
          "checkout": "#checkout",
          "form": "#form"
        }
      }
    ]
  }
}
```
Ξ— Ξ΄ΞΉΞ±Ξ΄ΟΞΏΞΌΞ® Ξ±Ξ½Ξ±Ξ¶Ξ·Ο„Ξ¬ ΞΌΞµ Enter, ΞµΟ€ΞΉΞ»Ξ­Ξ³ΞµΞΉ Ο€Ξ±ΟΞ±Ξ»Ξ»Ξ±Ξ³Ξ® ΟƒΞµ select ΞΊΞ±ΞΉ Ο€ΞΏΟƒΟΟ„Ξ·Ο„Ξ± ΟƒΞµ input, Ο€ΟΞΏΟƒΞΈΞ­Ο„ΞµΞΉ ΟƒΟ„ΞΏ ΞΊΞ±Ξ»Ξ¬ΞΈΞΉ ΞΊΞ±ΞΉ Ξ΄ΞΉΞ±Ξ²Ξ¬Ξ¶ΞµΞΉ Ο„ΞΉΟ‚ ΞΏΟΞ±Ο„Ξ­Ο‚ Ο„ΞΉΞΌΞ­Ο‚ Ο„Ξ·Ο‚ ΟƒΟ…Ξ³ΞΊΞµΞΊΟΞΉΞΌΞ­Ξ½Ξ·Ο‚ Ξ³ΟΞ±ΞΌΞΌΞ®Ο‚. Ξ¤ΞΏ Ο…Ο€ΞΏΟƒΟΞ½ΞΏΞ»ΞΏ Ξ΄Ξ·Ξ»ΟΞ½ΞµΟ„Ξ±ΞΉ ΟΟ€Ο‰Ο‚ Ο€ΟΞ­Ο€ΞµΞΉ Ξ½Ξ± ΞµΞΌΟ†Ξ±Ξ½Ξ―Ξ¶ΞµΟ„Ξ±ΞΉ ΟƒΟ„Ξ·Ξ½ ΞΏΞΈΟΞ½Ξ·. Ξ— Ξ΄ΞΏΞΊΞΉΞΌΞ® ΟƒΟ„Ξ±ΞΌΞ±Ο„Ξ¬ ΟƒΟ„Ξ·Ξ½ ΞΏΟΞ±Ο„Ξ® Ο†ΟΟΞΌΞ± checkout. Ξ“ΞΉΞ± ΞµΞΎΞ±Ξ―ΟΞµΟƒΞ· Ξ΄Ξ®Ξ»Ο‰ΟƒΞµ required=false. Ξ”ΞΉΞ±Ο„Ξ®ΟΞ·ΟƒΞµ ΟƒΟ„Ξ±ΞΈΞµΟΞ¬ clientId, environment ΞΊΞ±ΞΉ id ΞΊΞ±ΞΉ Ξ±ΟΞΎΞ·ΟƒΞµ Ο„ΞΏ revision ΟΟ„Ξ±Ξ½ Ξ±Ξ»Ξ»Ξ¬Ξ¶ΞµΞΉ Ξ· Ξ±Ξ½Ξ¬ΞΈΞµΟƒΞ·. Ξ“ΞΉΞ± ΞµΞΎΞ±Ο„ΞΏΞΌΞΉΞΊΞµΟ…ΞΌΞ­Ξ½ΞΏ Ξ­Ξ»ΞµΞ³Ο‡ΞΏ Ο‡ΟΞ·ΟƒΞΉΞΌΞΏΟ€ΞΏΞ―Ξ·ΟƒΞµ Ο„ΞΏ Ο€ΟΞΏΟ†Ξ―Ξ», Ο‡Ο‰ΟΞ―Ο‚ SITE_URL override.

## Ξ§ΞµΞΉΟΞΏΞΊΞ―Ξ½Ξ·Ο„Ξ± ΞµΟ…ΟΞ®ΞΌΞ±Ο„Ξ± ΞΊΞ±ΞΉ PDF Ο€Ξ±ΟΞ¬Ξ΄ΞΏΟƒΞ·Ο‚

Ξ†Ξ½ΞΏΞΉΞΎΞµ Ο„ΞΏ HTML ΞΌΞ―Ξ±Ο‚ ΞµΞΊΟ„Ξ­Ξ»ΞµΟƒΞ·Ο‚ Ξ³ΞΉΞ± Ξ­Ξ½Ξ± site ΞΊΞ±ΞΉ ΞµΟ€Ξ―Ξ»ΞµΞΎΞµ **ΞΞ±Ο„Ξ±Ο‡ΟΟΞΉΟƒΞ· Ο‡ΞµΞΉΟΞΏΞΊΞ―Ξ½Ξ·Ο„ΞΏΟ… ΞµΟ…ΟΞ®ΞΌΞ±Ο„ΞΏΟ‚**. Ξ£Ο…ΞΌΟ€Ξ»Ξ®ΟΟ‰ΟƒΞµ Ο„Ξ―Ο„Ξ»ΞΏ, Ξ²Ξ®ΞΌΞ±Ο„Ξ±, Ξ±Ξ½Ξ±ΞΌΞµΞ½ΟΞΌΞµΞ½ΞΏ, Ο€ΟΞ±Ξ³ΞΌΞ±Ο„ΞΉΞΊΟ ΞΊΞ±ΞΉ ΞµΟ€Ξ―Ο€Ο„Ο‰ΟƒΞ·. Ξ¤ΞΏ Ο€ΟΞΏΞ±ΞΉΟΞµΟ„ΞΉΞΊΟ screenshot Ξ±Ο€ΞΏΞΈΞ·ΞΊΞµΟΞµΟ„Ξ±ΞΉ ΞΌΞ­ΟƒΞ± ΟƒΟ„Ξ·Ξ½ Ξ±Ξ½Ξ±Ο†ΞΏΟΞ¬. Ξ¤Ξ± ΞµΟ…ΟΞ®ΞΌΞ±Ο„Ξ± ΞΌΞ­Ξ½ΞΏΟ…Ξ½ ΟƒΟ„ΞΏΞ½ ΟƒΟ…Ξ³ΞΊΞµΞΊΟΞΉΞΌΞ­Ξ½ΞΏ browser ΞΊΞ±ΞΉ ΟƒΟ„Ξ·Ξ½ Ξ―Ξ΄ΞΉΞ± ΞµΞΊΟ„Ξ­Ξ»ΞµΟƒΞ·. Ξ“ΞΉΞ± Ξ¬ΞΌΞµΟƒΞΏ PDF Ο‡ΟΞ·ΟƒΞΉΞΌΞΏΟ€ΞΏΞ―Ξ·ΟƒΞµ **Ξ•ΞΊΟ„ΟΟ€Ο‰ΟƒΞ· / PDF**. Ξ“ΞΉΞ± Ο†ΞΏΟΞ·Ο„Ξ® Ο€Ξ±ΟΞ¬Ξ΄ΞΏΟƒΞ· ΞΊΞ±Ο„Ξ­Ξ²Ξ±ΟƒΞµ Ο„ΞΉΟ‚ ΟƒΞ·ΞΌΞµΞΉΟΟƒΞµΞΉΟ‚ ΞΊΞ±ΞΉ ΞµΞΊΟ„Ξ­Ξ»ΞµΟƒΞµ:

```sh
npm run client-report -- results.json "ΟΞ½ΞΏΞΌΞ± ΟΟ€Ο‰Ο‚ ΟƒΟ„ΞΏ sites.json" delivery-with-review manual-qa.json
```

Ξ¤ΞΏ HTML ΞΊΞ±ΞΉ Ο„ΞΏ PDF Ο„Ξ·Ο‚ Ο€Ξ±ΟΞ¬Ξ΄ΞΏΟƒΞ·Ο‚ Ο€ΞµΟΞΉΞ»Ξ±ΞΌΞ²Ξ¬Ξ½ΞΏΟ…Ξ½ Ο„Ξ± Ο‡ΞµΞΉΟΞΏΞΊΞ―Ξ½Ξ·Ο„Ξ± ΞΊΞ±ΞΉ Ο„Ξ± Ξ±Ο…Ο„ΟΞΌΞ±Ο„Ξ± ΞµΟ…ΟΞ®ΞΌΞ±Ο„Ξ±. Ξ§ΟΞ·ΟƒΞΉΞΌΞΏΟ€ΞΏΞ―Ξ·ΟƒΞµ Ο„ΞΏ Ξ±ΟΟ‡ΞΉΞΊΟ results.json, ΞΊΞ±ΞΈΟΟ‚ Ο„ΞΏ Ξ±ΟΟ‡ΞµΞ―ΞΏ ΟƒΞ·ΞΌΞµΞΉΟΟƒΞµΟ‰Ξ½ ΟƒΟ…Ξ½Ξ΄Ξ­ΞµΟ„Ξ±ΞΉ ΞΌΞµ Ο„ΞΏΞ½ Ο€ΞµΞ»Ξ¬Ο„Ξ· ΞΊΞ±ΞΉ Ο„ΞΏ Ξ±Ο€ΞΏΟ„ΟΟ€Ο‰ΞΌΞ± Ο„Ξ·Ο‚ ΟƒΟ…Ξ³ΞΊΞµΞΊΟΞΉΞΌΞ­Ξ½Ξ·Ο‚ ΞµΞΊΟ„Ξ­Ξ»ΞµΟƒΞ·Ο‚.

## Cross-browser checkout ΞΊΞ±ΞΉ Ο€ΟΟΞΏΞ΄ΞΏΟ‚ eShop

Ξ— Ξ―Ξ΄ΞΉΞ± checkout.spec.ts ΞµΞΊΟ„ΞµΞ»ΞµΞ―Ο„Ξ±ΞΉ ΟƒΞµ Chromium desktop, Chromium ΞΌΞµ ΞµΞΎΞΏΞΌΞΏΞ―Ο‰ΟƒΞ· Pixel 7, Firefox desktop ΞΊΞ±ΞΉ WebKit desktop. Ξ¤Ξ± Ο€ΟΟΟƒΞΈΞµΟ„Ξ± projects Ο€ΞµΟΞΉΞΏΟΞ―Ξ¶ΞΏΞ½Ο„Ξ±ΞΉ ΟƒΟ„ΞΏ checkout. Ξ“ΞΉΞ± Ο„ΞΏΟ€ΞΉΞΊΞ® ΞµΟ€Ξ±Ξ»Ξ®ΞΈΞµΟ…ΟƒΞ·: `npx playwright install --with-deps chromium firefox webkit` ΞΊΞ±ΞΉ `node scripts/check-checkout.mjs` ΞΌΞµ Ξ΄ΞΉΞ±ΞΈΞ­ΟƒΞΉΞΌΞ± pdftotext ΞΊΞ±ΞΉ pdfimages.

Ξ ΞµΟƒΟ‰Ο„ΞµΟΞΉΞΊΟΟ‚ Ξ΄ΞµΞ―ΞΊΟ„Ξ·Ο‚ eShop ΞΌΞµΟ„ΟΞ¬ ΞΉΟƒΟΞ²Ξ±ΟΞ± Ο„Ξ± 14 ΞΏΟΟΟƒΞ·ΞΌΞ± Ο„ΞΏΟ… ΟƒΟ‡ΞµΞ΄Ξ―ΞΏΟ… 001β€“013 ΞΊΞ±ΞΉ 015, ΟƒΟ…Ξ½ Ο„Ξ·Ξ½ ΞµΟ€Ξ±Ξ»Ξ®ΞΈΞµΟ…ΟƒΞ· cross-browser. Ξ¤ΞΏ 014 Ξ±Ο†ΞΏΟΞ¬ Ο†ΟΟΞΌΞµΟ‚ CRM. ΞΞµΟΞΉΞΊΞ® Ο€Ξ±ΟΞ¬Ξ΄ΞΏΟƒΞ· Ξ΄ΞµΞ½ Ξ»Ξ±ΞΌΞ²Ξ¬Ξ½ΞµΞΉ Ξ²Ξ±ΞΈΞΌΟ. Ξ— ΞΊΞ±Ο„Ξ¬ΟƒΟ„Ξ±ΟƒΞ· Ο„Ο‰Ξ½ ΞΏΟΞΏΟƒΞ®ΞΌΟ‰Ξ½ Ξ±Ξ½Ξ±ΞΈΞµΟ‰ΟΞµΞ―Ο„Ξ±ΞΉ ΟƒΟ„ΞΏ dashboard.mjs ΟΟ„Ξ±Ξ½ Ο…Ο€Ξ¬ΟΟ‡ΞµΞΉ Ξ±Ο€ΟΞ΄ΞµΞΉΞΎΞ· Ξ±Ο€ΞΏΞ΄ΞΏΟ‡Ξ®Ο‚. Ξ¤ΞΏ Ο€ΞΏΟƒΞΏΟƒΟ„Ο ΞµΟ€ΞΉΟ„Ο…Ο‡Ξ―Ξ±Ο‚ Ο„Ξ·Ο‚ ΞΊΞ¬ΞΈΞµ ΞµΞΊΟ„Ξ­Ξ»ΞµΟƒΞ·Ο‚ Ο…Ο€ΞΏΞ»ΞΏΞ³Ξ―Ξ¶ΞµΟ„Ξ±ΞΉ Ξ±Ξ½ΞµΞΎΞ¬ΟΟ„Ξ·Ο„Ξ±.

## Ξ¤Ξ’-010 Β· Ξ£ΟΞ³ΞΊΟΞΉΟƒΞ· Ο„ΞΉΞΌΞΏΞ»ΟΞ³Ξ·ΟƒΞ·Ο‚ UI ΞΊΞ±ΞΉ API

Ξ ΟΞΏΞ±ΞΉΟΞµΟ„ΞΉΞΊΟ `pricing` Ξ±Ξ½Ξ¬ site. Ξ¤ΞΏ `rule` Ο€ΞµΟΞΉΞ³ΟΞ¬Ο†ΞµΞΉ Ο„ΞΏ ΟƒΟ…ΞΌΟ†Ο‰Ξ½Ξ·ΞΌΞ­Ξ½ΞΏ ΞΊΞ±ΞΈΞµΟƒΟ„ΟΟ‚ Ξ¦Ξ Ξ‘/Ξ±Ο€ΞΏΟƒΟ„ΞΏΞ»Ξ®Ο‚. ΞΞ¬ΞΈΞµ ΟƒΟ„ΞΏΞΉΟ‡ΞµΞ―ΞΏ Ο„ΞΏΟ… `cases` Ξ΄Ξ·Ξ»ΟΞ½ΞµΞΉ id, sku, quantity, coupon, page, api ΞΊΞ±ΞΉ ΞµΞ³ΞΊΞµΞΊΟΞΉΞΌΞ­Ξ½ΞµΟ‚ Ο„ΞΉΞΌΞ­Ο‚ `expected` ΟƒΞµ Ξ±ΞΊΞ­ΟΞ±ΞΉΞ± Ξ»ΞµΟ€Ο„Ξ¬ EUR Ξ³ΞΉΞ± subtotal, discount (ΞΈΞµΟ„ΞΉΞΊΟ Ο€ΞΏΟƒΟ), net, vat, shipping ΞΊΞ±ΞΉ total. ΞΞΉ `selectors` ΞΌΞµ Ο„Ξ± Ξ―Ξ΄ΞΉΞ± Ξ­ΞΎΞΉ ΞΏΞ½ΟΞΌΞ±Ο„Ξ± ΞµΞ½Ο„ΞΏΟ€Ξ―Ξ¶ΞΏΟ…Ξ½ Ο„Ξ± ΞΏΟΞ±Ο„Ξ¬ Ο€ΞΏΟƒΞ¬ (Ξ΄ΟΞΏ Ξ΄ΞµΞΊΞ±Ξ΄ΞΉΞΊΞ¬, Ο„ΞµΞ»ΞµΞ―Ξ± Ξ® ΞΊΟΞΌΞΌΞ±, Ο‡Ο‰ΟΞ―Ο‚ Ξ΄ΞΉΞ±Ο‡Ο‰ΟΞΉΟƒΟ„ΞΉΞΊΞ¬ Ο‡ΞΉΞ»ΞΉΞ¬Ξ΄Ο‰Ξ½). Ξ¤Ξ± quantity, coupon ΞΊΞ±ΞΉ apply Ο‡ΞµΞΉΟΞ―Ξ¶ΞΏΞ½Ο„Ξ±ΞΉ Ο„Ξ· Ο†ΟΟΞΌΞ± ΞΊΞ±ΞΉ Ο„ΞΏ ready Ο€ΟΞ­Ο€ΞµΞΉ Ξ½Ξ± Ξ³Ξ―Ξ½ΞµΟ„Ξ±ΞΉ ΞΏΟΞ±Ο„Ο ΞΌΟΞ»ΞΉΟ‚ ΞµΟ†Ξ±ΟΞΌΞΏΟƒΟ„ΞµΞ― Ξ· Ξ½Ξ­Ξ± Ο„ΞΉΞΌΞΏΞ»ΟΞ³Ξ·ΟƒΞ·. Ξ¤ΞΏ GET API Ξ»Ξ±ΞΌΞ²Ξ¬Ξ½ΞµΞΉ sku, quantity ΞΊΞ±ΞΉ coupon ΞΊΞ±ΞΉ ΞµΟ€ΞΉΟƒΟ„ΟΞ­Ο†ΞµΞΉ currency=EUR ΞΊΞ±ΞΉ Ο„Ξ± Ξ­ΞΎΞΉ Ο€ΞΏΟƒΞ¬ ΟƒΞµ Ξ»ΞµΟ€Ο„Ξ¬. Ξ ΟΞΏΟƒΞ±ΟΞΌΟΟƒΟ„Ξµ Ο„Ξ± Ξ΄ΞµΞ΄ΞΏΞΌΞ­Ξ½Ξ± ΟƒΟ„ΞΏ ΞµΞ³ΞΊΞµΞΊΟΞΉΞΌΞ­Ξ½ΞΏ Ο€ΟΞΏΟ†Ξ―Ξ» ΞΊΞ¬ΞΈΞµ ΞΊΞ±Ο„Ξ±ΟƒΟ„Ξ®ΞΌΞ±Ο„ΞΏΟ‚.

Ξ¤ΞΏ scripts/check-pricing.mjs Ο€ΞµΟΞΉΞ­Ο‡ΞµΞΉ Ο€Ξ»Ξ®ΟΞµΟ‚ Ο€ΟΞΏΟ†Ξ―Ξ» ΞΏΞΊΟ„Ο Ο€ΞµΟΞΉΟ€Ο„ΟΟƒΞµΟ‰Ξ½ ΞΊΞ±ΞΉ ΞµΞΊΟ„ΞµΞ»ΞµΞ― Ξ΄ΟΞΏ Ξ³ΟΟΞΏΟ…Ο‚ ΟƒΞµ Ο„Ξ­ΟƒΟƒΞµΟΞ± Ο€ΟΞΏΟ†Ξ―Ξ» browser. Ξ Ξ¦Ξ Ξ‘ 24% ΞΊΞ±ΞΉ ΞΏΞΉ Ο…Ο€ΟΞ»ΞΏΞΉΟ€ΞΏΞΉ ΞΊΞ±Ξ½ΟΞ½ΞµΟ‚ Ξ±Ο€ΞΏΟ„ΞµΞ»ΞΏΟΞ½ Ο€Ξ±ΟΞ±Ξ΄ΞΏΟ‡Ξ­Ο‚ Ο„ΞΏΟ… fixture.

- **Ξ ΟΞΏΟƒΞ²Ξ±ΟƒΞΉΞΌΟΟ„Ξ·Ο„Ξ± Ξ΄ΞΉΞ±Ξ΄ΟΞΏΞΌΟΞ½ (Ξ¤Ξ’-011, `journey-a11y`)**: Ο„Ξ± Ξ²Ξ±ΟƒΞΉΞΊΞ¬ ΞΊΞΏΟ…ΞΌΟ€ΞΉΞ¬ Ξ΄ΞµΞ½ ΞΊΞ±Ξ»ΟΟ€Ο„ΞΏΞ½Ο„Ξ±ΞΉ, Ξ· Ο†ΟΟΞΌΞ± checkout Ξ΄ΞΏΟ…Ξ»ΞµΟΞµΞΉ ΞΌΞµ Ο€Ξ»Ξ·ΞΊΟ„ΟΞΏΞ»ΟΞ³ΞΉΞΏ ΞΌΞµ ΞΏΟΞ±Ο„Ο focus ΞΊΞ±ΞΉ Ο„Ξ± Ο€ΞµΞ΄Ξ―Ξ± Ξ­Ο‡ΞΏΟ…Ξ½ ΟΞ½ΞΏΞΌΞ±. Ξ”ΞµΞ½ Ο…Ο€ΞΏΞ²Ξ¬Ξ»Ξ»ΞµΞΉ Ο€ΞΏΟ„Ξ­ Ο†ΟΟΞΌΞ±.

Ξ¤ΞΏ `scripts/check-journey-a11y.mjs` Ξ±Ο€ΞΏΞ΄ΞµΞΉΞΊΞ½ΟΞµΞΉ ΟΟ„ΞΉ ΞΏΞΉ Ξ­Ξ»ΞµΞ³Ο‡ΞΏΞΉ Ξ¤Ξ’-011 ΞΊΞ±ΞΉ Ξ¤Ξ’-012 Ο€ΞΉΞ¬Ξ½ΞΏΟ…Ξ½ ΞµΞ»ΞµΞ³Ο‡ΟΞΌΞµΞ½ΞµΟ‚ Ξ²Ξ»Ξ¬Ξ²ΞµΟ‚ (ΞΊΞ¬Ξ»Ο…ΞΌΞΌΞ± ΞΌΟΞ½ΞΏ ΟƒΟ„ΞΏ ΞΊΞΉΞ½Ξ·Ο„Ο, Ο€Ξ±Ξ³Ξ―Ξ΄Ξ± Ο€Ξ»Ξ·ΞΊΟ„ΟΞΏΞ»ΞΏΞ³Ξ―ΞΏΟ…, Ξ­Ξ»Ξ»ΞµΞΉΟΞ· focus ΞΊΞ±ΞΉ ΞµΟ„ΞΉΞΊΞµΟ„ΟΞ½, ΞΌΟΞ½ΞΉΞΌΞ· ΞΊΞ±ΞΈΟ…ΟƒΟ„Ξ­ΟΞ·ΟƒΞ·) ΞΊΞ±ΞΉ Ξ΄ΞµΞ½ Ξ±Ο€ΞΏΟ„Ο…Ξ³Ο‡Ξ¬Ξ½ΞΏΟ…Ξ½ Ξ±Ο€Ο ΞΌΞ―Ξ± Ξ±ΟΞ³Ξ® Ο†ΟΟΟ„Ο‰ΟƒΞ·. Ξ¤ΟΞ­Ο‡ΞµΞΉ ΟƒΞµ ΞΊΞ¬ΞΈΞµ pull request ΞΊΞ±ΞΉ Ο‡ΞµΞΉΟΞΏΞΊΞ―Ξ½Ξ·Ο„Ξ± Ξ±Ο€Ο Actions β†’ Client report regression.


### Deliveries and privacy (TB-005β€“009)

Client exports are staged in a private directory on the destination filesystem, checked, and atomically published with `receipt.json` (SHA-256 of input and files). Existing packages are never overwritten by another exporter. If a process is killed, inspect and remove its `.qa-lock` and private `.qa-export-*` staging directory only after confirming the process ended. Use a uniquely named report per client/environment; mixed checkout scopes are rejected. Screenshot publication requires an explicit approval checkbox. Review/redact evidence before handing it to the client. The public workflow accepts only the existing demo shop, does not use customer credentials or paid AI, and must not be used for client data. Private customer runs are local or in a private repository; delete temporary reports and raw evidence according to the agreed retention policy. Paid triage is off unless explicitly enabled locally with `QA_ENABLE_PAID_TRIAGE=1`.

### Read-only API and loopback sandbox (TB-013/014)

API contracts support expected status, headers, JSON field types and exact values, and latency. GET/HEAD only, approved origin only, no redirect following. `node scripts/check-sandbox.mjs` tests a real local HTTP service and Chromium with success, decline, cancellation, duplicate submit, order total/currency and CRM receipt. It deliberately injects wrong API types, duplicate orders, and a false CRM thank-you response. The sandbox contract is expressly restricted to approved `http://127.0.0.1` targets; no live payment or messages. A real external payment/CRM test provider and actual customer pilot are not certified by these fixtures.


### Technical acceptance and release readiness

See [QA_WORKSTATION_ACCEPTANCE.md](design/QA_WORKSTATION_ACCEPTANCE.md) for the verified technical gates and the exact GitHub Actions evidence. The eShop roadmap now distinguishes fixture-based technical certification (14/15 milestones) from a real customer pilot (TB-015). The local CRM and API extension is separately verified. Manual findings can link a failure from the same run; the exporter rejects unknown references. Validation-focus tests are limited to explicitly approved loopback fixtures, and product-level latency is tested separately from homepage performance. Real customer evidence belongs in a private environment, not this public demo workflow.

## Ξ ΞΉΞ»ΟΟ„ΞΏΟ‚ Ο€ΞµΞ»Ξ¬Ο„Ξ· (Ξ¤Ξ’-015)

Ξ¤ΞΏ `design/QA_PILOT_PROTOCOL.md` ΞΏΟΞ―Ξ¶ΞµΞΉ ΟƒΟ…Ξ½Ξ±Ξ―Ξ½ΞµΟƒΞ·, ΟΞΏΞ® ΞΊΞ±ΞΉ Ο€ΟΞ»Ξ· Ξ±Ο€ΞΏΞ΄ΞΏΟ‡Ξ®Ο‚. Ξ£Ο…ΞΌΟ€Ξ»Ξ®ΟΟ‰ΟƒΞµ Ο„ΞΏ `pilot/pilot.json` (Ξ±Ο€Ο Ο„ΞΏ `pilot/pilot.template.json`) ΞΊΞ±ΞΉ Ο„ΟΞ­ΞΎΞµ `node scripts/pilot-metrics.mjs pilot/pilot.json`. Ξ¤ΞΏ `node scripts/check-pilot.mjs` Ξ±Ο€ΞΏΞ΄ΞµΞΉΞΊΞ½ΟΞµΞΉ ΟΟ„ΞΉ Ξ· Ο€ΟΞ»Ξ· Ξ΄ΞµΞ½ Ο€ΞµΟΞ½Ξ¬ Ο‡Ο‰ΟΞ―Ο‚ Ο€ΟΞ±Ξ³ΞΌΞ±Ο„ΞΉΞΊΞ¬ ΟƒΟ„ΞΏΞΉΟ‡ΞµΞ―Ξ±. Ξ”ΞµΞ½ Ξ±Ξ»Ξ»Ξ¬Ξ¶ΞµΞΉ Ο„ΞΏ 14/15 Ο„ΞΏΟ… dashboard.


## Ξ‘Ξ½Ξ¬ΞΈΞµΟƒΞ· Ο€ΞµΞ»Ξ¬Ο„Ξ·

`npm run new-engagement -- --client shop-01 --url https://staging.shop.gr --env staging` Ξ΄Ξ·ΞΌΞΉΞΏΟ…ΟΞ³ΞµΞ― ΞΉΞ΄ΞΉΟ‰Ο„ΞΉΞΊΟ Ο†Ξ¬ΞΊΞµΞ»ΞΏ ΟƒΟ„ΞΏ `clients/` (ΞµΞΊΟ„ΟΟ‚ git). Ξ¤ΞΏ `npm run preflight -- clients/<Ο†Ξ¬ΞΊΞµΞ»ΞΏΟ‚> --online` ΞµΞ»Ξ­Ξ³Ο‡ΞµΞΉ ΞµΟ„ΞΏΞΉΞΌΟΟ„Ξ·Ο„Ξ± Ο€ΟΞΉΞ½ Ο„ΞΏ Ο„ΟΞ­ΞΎΞΉΞΌΞΏ, ΞΊΞ±ΞΉ Ξ· ΞµΞΊΟ„Ξ­Ξ»ΞµΟƒΞ· Ξ³Ξ―Ξ½ΞµΟ„Ξ±ΞΉ ΞΌΞµ `QA_SITES`. ΞΞ΄Ξ·Ξ³ΟΟ‚: `design/QA_ENGAGEMENT_RUNBOOK.md`.

## Ξ‘Ξ½Ξ±ΞΊΞ¬Ξ»Ο…ΟΞ· selectors ΟƒΞµ ΞΉΞ΄ΞΉΟ‰Ο„ΞΉΞΊΟ repository

`bash ~/qa-add.sh https://shop.gr` ΞΎΞµΞΊΞΉΞ½Ξ¬ Ο„ΞΏ workflow **discover**, Ο€ΞΏΟ… Ξ±Ξ½Ξ±ΞΊΞ±Ξ»ΟΟ€Ο„ΞµΞΉ ΞΌΟΞ½ΞΏ Ο„ΞΏΟ… Ο„Ξ± selectors (Ξ±Ξ½Ξ±Ξ¶Ξ®Ο„Ξ·ΟƒΞ·, Ο€ΟΞΏΟΟΞ½, ΞΊΞ±Ξ»Ξ¬ΞΈΞΉ, checkout), ΞΌΞµ ΞµΞ½ΞµΟΞ³Ο `apply` Ο€ΟΞΏΟƒΞΈΞ­Ο„ΞµΞΉ Ο„ΞΏ site ΟƒΟ„ΞΏ `sites.json` Ξ³ΞΉΞ± Ο„ΞΏ QA. Ξ”ΞµΞ½ Ο€Ξ±Ο„Ξ¬ Ο€ΞΏΟ„Ξ­ Β«Ξ±Ξ³ΞΏΟΞ¬Β». Ξ‘Ξ½ Ο„ΞΏ site Ξ­Ο‡ΞµΞΉ bot protection, Ο„ΞΏ Ξ΄Ξ·Ξ»ΟΞ½ΞµΞΉ ΞΊΞ±ΞΉ ΟƒΟ„Ξ±ΞΌΞ±Ο„Ξ¬.


## Ξ•Ο€ΞΉΟ€Ξ»Ξ­ΞΏΞ½ Ξ­Ξ»ΞµΞ³Ο‡ΞΏΞΉ

Suites `http`, `content`, `forms`, `privacy`, `a11y-pages`, `weight`, `nojs` (ΞΊΞ±ΞΉ opt-in `exposure`, `external`) Ξ³ΞΉΞ± ΞΊΞµΟ†Ξ±Ξ»Ξ―Ξ΄ΞµΟ‚ ΞΊΞ±ΞΉ Ξ±Ξ½Ξ±ΞΊΞ±Ο„ΞµΟ…ΞΈΟΞ½ΟƒΞµΞΉΟ‚, 404/soft-404, robots ΞΊΞ±ΞΉ sitemap, TLS, placeholders ΞΊΞ±ΞΉ ΞΊΟ‰Ξ΄ΞΉΞΊΞΏΟ€ΞΏΞ―Ξ·ΟƒΞ·, JSON-LD Ο€ΟΞΏΟΟΞ½Ο„ΞΏΟ‚, Ο†ΟΟΞΌΞµΟ‚, trackers Ο€ΟΞΉΞ½ Ξ±Ο€Ο ΟƒΟ…Ξ½Ξ±Ξ―Ξ½ΞµΟƒΞ·, Ο€ΟΞΏΟƒΞ²Ξ±ΟƒΞΉΞΌΟΟ„Ξ·Ο„Ξ± ΟƒΞµ Ο€ΞΏΞ»Ξ»Ξ­Ο‚ ΟƒΞµΞ»Ξ―Ξ΄ΞµΟ‚ ΞΊΞ±ΞΉ Ξ²Ξ¬ΟΞΏΟ‚ ΟƒΞµΞ»Ξ―Ξ΄Ξ±Ο‚. ΞΞΉ Ο€ΟΞΏΞµΞΉΞ΄ΞΏΟ€ΞΏΞΉΞ®ΟƒΞµΞΉΟ‚ Ξ΄ΞµΞ½ Ξ±Ο€ΞΏΟ„Ο…Ξ³Ο‡Ξ¬Ξ½ΞΏΟ…Ξ½ ΞµΞΊΟ„ΟΟ‚ Ξ±Ξ½ Ο„ΞΏ suite ΞΌΟ€ΞµΞΉ ΟƒΟ„ΞΏ `strict`. Ξ›ΞµΟ€Ο„ΞΏΞΌΞ­ΟΞµΞΉΞµΟ‚ ΞΊΞ±ΞΉ ΟΟ…ΞΈΞΌΞ―ΟƒΞµΞΉΟ‚: `design/QA_EXTRA_CHECKS.md`.

## Ξ‘Ο…Ο„ΟΞΌΞ±Ο„Ξ· Ξ±Ξ½Ξ±ΞΊΞ¬Ξ»Ο…ΟΞ· selectors (ΞΉΞ΄ΞΉΟ‰Ο„ΞΉΞΊΞ¬)
ΞΞ­ΟƒΞ± ΟƒΞµ Ξ±Ξ½Ξ¬ΞΈΞµΟƒΞ· (ΞΉΞ΄ΞΉΟ‰Ο„ΞΉΞΊΟ repo Ξ® Ο„ΞΏΟ€ΞΉΞΊΞ¬, ΞΌΞµ ΞΊΞ±Ο„Ξ±Ξ³ΞµΞ³ΟΞ±ΞΌΞΌΞ­Ξ½Ξ· ΟƒΟ…Ξ½Ξ±Ξ―Ξ½ΞµΟƒΞ· ΟƒΟ„ΞΏ `pilot.json`): `node scripts/discover-site.mjs https://staging.shop.gr --engagement clients/<Ο€ΞµΞ»Ξ¬Ο„Ξ·Ο‚>-<Ο€ΞµΟΞΉΞ²Ξ¬Ξ»Ξ»ΞΏΞ½>`. Ξ‘Ξ½ΞΏΞ―Ξ³ΞµΞΉ Ο„ΞΏ site ΞΌΟΞ½ΞΏ Ξ³ΞΉΞ± Ξ±Ξ½Ξ¬Ξ³Ξ½Ο‰ΟƒΞ· (Ξ΄ΞµΞ½ Ο€Ξ±Ο„Ξ¬ Ξ±Ξ³ΞΏΟΞ¬), Ξ²ΟΞ―ΟƒΞΊΞµΞΉ Ξ±Ξ½Ξ±Ξ¶Ξ®Ο„Ξ·ΟƒΞ·, Ο€ΟΞΏΟΟΞ½, Ο€ΟΞΏΟƒΞΈΞ®ΞΊΞ·, ΞΊΞ±Ξ»Ξ¬ΞΈΞΉ ΞΊΞ±ΞΉ checkout, ΞΊΞ±ΞΉ Ξ³ΞµΞΌΞ―Ξ¶ΞµΞΉ **ΞΌΟΞ½ΞΏ Ο„Ξ± Ο€ΞµΞ΄Ξ―Ξ± Ο€ΞΏΟ… ΞµΞ―Ξ½Ξ±ΞΉ Ξ±ΞΊΟΞΌΞ± TODO** ΟƒΟ„ΞΏ `sites.json` Ο„Ξ·Ο‚ Ξ±Ξ½Ξ¬ΞΈΞµΟƒΞ·Ο‚. SKU, Ο€Ξ±ΟΞ±Ξ»Ξ»Ξ±Ξ³Ξ®, Ο€ΞΏΟƒΞ¬, Ξ·ΞΌΞµΟΞΏΞΌΞ·Ξ½Ξ―Ξ± Ξ­Ξ³ΞΊΟΞΉΟƒΞ·Ο‚ ΞΊΞ±ΞΉ Ο„Ξ± Ο…Ο€ΟΞ»ΞΏΞΉΟ€Ξ± selectors ΞΌΞ­Ξ½ΞΏΟ…Ξ½ Ξ³ΞΉΞ± Ξ±Ξ½ΞΈΟΟΟ€ΞΉΞ½Ξ· ΞµΟ€ΞΉΞ²ΞµΞ²Ξ±Ξ―Ο‰ΟƒΞ·. Ξ”ΞµΞ½ Ξ±Ξ³Ξ³Ξ―Ξ¶ΞµΞΉ Ο€ΞΏΟ„Ξ­ Ο„ΞΏ Ξ΄Ξ·ΞΌΟΟƒΞΉΞΏ `sites.json`. Ξ§Ο‰ΟΞ―Ο‚ `--engagement` Ξ΄ΞΏΟ…Ξ»ΞµΟΞµΞΉ ΞΌΟΞ½ΞΏ ΟƒΞµ loopback (fixture).

## Ξ•ΟΞ³Ξ±Ξ»ΞµΞ―Ξ± Ξ»ΞµΞΉΟ„ΞΏΟ…ΟΞ³Ξ―Ξ±Ο‚

Ξ•ΟΞ³Ξ±Ξ»ΞµΞ―Ξ± Ξ³ΟΞ±ΞΌΞΌΞ®Ο‚ ΞµΞ½Ο„ΞΏΞ»ΟΞ½ Ξ³ΞΉΞ± ΟƒΟ„Ξ±ΞΈΞµΟΟΟ„Ξ·Ο„Ξ± ΞµΞ»Ξ­Ξ³Ο‡Ο‰Ξ½, Ο€ΟΞΏΞ­Ξ»ΞµΞ³Ο‡ΞΏ ΞµΞΊΟ„Ξ­Ξ»ΞµΟƒΞ·Ο‚, ΟƒΟΞ³ΞΊΟΞΉΟƒΞ· ΞµΞΊΞ΄ΟΟƒΞµΟ‰Ξ½ ΞΌΞµ Ο€ΟΟΟ„Ξ±ΟƒΞ· go/no-go, ΞµΞΉΞ΄ΞΏΟ€ΞΏΞΉΞ®ΟƒΞµΞΉΟ‚, Ξ΄ΞΉΞ±Ξ³ΟΞ±Ο†Ξ® Ο„ΞµΞΊΞΌΞ·ΟΞ―Ο‰Ξ½, ΟƒΞ¬ΟΟ‰ΟƒΞ· ΞΌΟ…ΟƒΟ„ΞΉΞΊΟΞ½ ΞΊΞ±ΞΉ Ξ­Ξ»ΞµΞ³Ο‡ΞΏ feed Ο€ΟΞΏΟΟΞ½Ο„Ο‰Ξ½: `design/QA_OPERATIONS.md`. Ξ¤ΞΉ ΞΊΞ±Ξ»ΟΟ€Ο„ΞµΞΉ ΞΊΞ±ΞΉ Ο„ΞΉ Ξ΄ΞµΞ½ ΞΊΞ±Ξ»ΟΟ€Ο„ΞµΞΉ Ο„ΞΏ ΞµΟΞ³Ξ±Ξ»ΞµΞ―ΞΏ: `design/QA_COVERAGE_MAP.md`.

<!-- QA-WORKSTATION-TB-036-039 -->
## Operational Gates & Trust Pipeline (TB-036 - TB-039)

- `npm run check:ops:contracts`: Contract and sanity verification for all 23 `lib/*.cjs` modules.
- `npm run check:fault-injection`: Synthetic fault-injection checks for guards and closure rules.
- `npm run trust:snapshot`: Deterministic non-PII trust readiness snapshot.
- `npm run ops:pipeline`: End-to-end `GO`/`NO-GO` orchestrator wired into CI.
<!-- QA-WORKSTATION-TB-036-039 -->
