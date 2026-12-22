# L04 Marketplace sales kit — 2026-12-22
Draft only. No publication or paid promotion authorized.
## Market evidence
Public advertised prices, not completed sales or representative averages. Observed 2026-12-22; listings may change.
- Upwork functional QA: $25/60/250, 1/2/5 days, 3/5/10 pages. https://www.upwork.com/services/product/development-it-manual-and-functional-tester-for-your-website-and-find-bugs-before-launch-2120217077866454424
- Fiverr ecommerce QA: $25, five key pages, three days. https://www.fiverr.com/morgan_gittens/qa-test-your-ecommerce-website-for-bugs-checkout-and-usability
- Fiverr Shopify QA: $30, desktop/mobile, two days, one revision. https://www.fiverr.com/filippestrikov/test-your-shopify-store-and-find-bugs-before-launch
- Upwork checkout UX specialist: $350/550/950, 5/7/12 days. Adjacent UX service, not equivalent functional QA. https://www.upwork.com/services/product/development-it-a-ux-audit-of-your-checkout-flow-with-a-prioritised-fix-list-2106045385932896161
- Upwork CRO audit: $49/590/1190; entry tier product page review, not checkout audit. https://www.upwork.com/services/product/design-an-ecommerce-ux-and-cro-audit-to-fix-your-product-pages-and-checkout-2126036504343631055
Upwork fee 0–15% per contract: https://support.upwork.com/hc/en-us/articles/211062538-Learn-about-the-Freelancer-Service-Fee
Fiverr 20% per Upwork's comparison (secondary source): https://www.upwork.com/resources/upwork-vs-fiverr
## Proposed USD marketplace packages
Pilot $49: one SKU/variant, one guest journey, desktop Chromium, PDF, two business days after approved intake. Standard $99: same journey desktop and emulated mobile, human-reviewed evidence, PDF/HTML, one confirmed-finding retest within seven days if fixes available; three business days. Advanced $199: same bounded journey across Chromium, Firefox, WebKit and mobile emulation, agreed quantity/price/coupon cases only when supported by preflight, one retest; five business days. Advanced is quote-only until operator rehearsal confirms capacity. No real-device claims. No live orders or payment. No guaranteed bugs. All packages private authorized staging only. Scope changes separately quoted. Net before taxes/costs at Fiverr 80%: $39.20/$79.20/$159.20; Upwork worst case 85%: $41.65/$84.15/$169.15. Target $25/hour after platform fee before other costs: Fiverr maximum active time 94/190/382 minutes; subtract direct costs first. Actual time unknown. No paid Connects or ads without approval.
## Upwork Project Catalog draft
Title: I will test your ecommerce cart and checkout and deliver an actionable QA report
Overview: Launching a store or changing your checkout? I combine structured browser automation with manual review to check an agreed shopping journey on your authorized staging environment. You receive a prioritized report with reproducible findings, expected versus actual behavior, screenshots where appropriate, and clear coverage limitations. I test product selection, cart and checkout up to the agreed safe stopping point. No live purchases, security certification or promise of finding defects. Please message me to confirm scope before ordering.
Profile headline: eCommerce QA Engineer | Checkout Testing | Playwright & Bug Reports
Profile summary: I help teams identify reproducible functional issues before release. My workflow combines browser automation, manual verification and clear reporting. I have prior support and QA engineering experience; my portfolio demonstrates a synthetic checkout audit, not a paying client engagement.
## Fiverr gig draft
Title: I will QA test your ecommerce cart and checkout for functional bugs
Search tags: ecommerce testing, website testing, software testing, checkout testing, bug report
Description: Need confidence before your next store release? I will test an agreed guest shopping journey on authorized private staging and deliver a clear QA report. Findings include reproduction steps, expected and actual behavior, severity and screenshots where appropriate. Select the package matching your browser coverage. Contact me before ordering to confirm access, test data and safe stopping point. No real purchases or live payment tests. A clean audit is a valid outcome.
FAQ: Shopify/WooCommerce/custom? Subject to staging access and preflight; no universal compatibility promise. Real phones? Emulation only unless separately agreed. Fix bugs? Report and retest, not development. No bugs? Coverage and results still delivered. Credentials? Use approved secure exchange, never public messages. Production? Not included.
## Portfolio
Use synthetic report from exact HEAD 2edf71679570463dc61cc4fa5514959b1e60232b, CI https://github.com/babis96/QA-Workstation-/actions/runs/51085107570 artifact 17556599438 (expires 2026-12-29). Seven-page demo, 17 injected automated failures and one manual finding; not client results. Caption: Synthetic eCommerce checkout QA case study — demonstrates cross-browser evidence, prioritization and reproducible reporting. Never claim revenue uplift or customer testimonial. Before publication export durable sanitized PDF and 3 screenshots: summary, evidence, coverage; inspect for secrets and label synthetic. Binary portfolio assets not included in this commit.
## Communication templates
Proposal: Hi [name], I can test your agreed checkout journey on private staging and deliver a prioritized report with reproducible evidence. Could you confirm the platform, staging access, expected cart totals and safe stopping point? I can quote a fixed scope after confirming these. My portfolio is a synthetic demonstration of the reporting workflow.
Intake: Please confirm you own or are authorized to approve testing, staging URL, allowed origins, test window, SKU/variant/quantity, expected currency/tax/shipping/discount, browser scope, test account needs and recipient. Do not send passwords in chat. We will agree secure access and stop before order/payment.
Blocked: Testing is paused because [reason]. No unsafe action was taken. Please confirm [specific missing item] before resuming.
Delivery: Your report is ready. It documents [executed scope], [confirmed findings], and [excluded/blocked checks]. Please review priorities and let me know when fixes are ready for the included retest, if applicable.
Retest: I verified [finding IDs] on [revision/date]. Results: [fixed/still reproducible/blocked]. Other scope was not retested unless agreed.
## Operating checklist
1. Qualify inquiry and confirm platform rules, funding and written scope.
2. Follow QA_LAUNCH_INTAKE.md and QA_ENGAGEMENT_RUNBOOK.md; preflight must pass; no production or unsafe writes.
3. Record active operator minutes separately from runner duration; review evidence and privacy; deliver through platform-approved private channel.
4. Record gross, actual fee, direct costs, time, refund/rework and feedback. Keep customer data out of public repo.
5. First three paid jobs: evaluate scope/time and adjust pricing; do not infer demand from advertised listings.
## Publication gate
Owner approval of price, capacity, tax/invoicing and platform terms; actual rehearsal time; durable sanitized portfolio; no paid promotion. L03 synthetic PASS, L02 operator timing pending, L04 draft only, TB015 external acceptance pending. No claims of actual sales.
