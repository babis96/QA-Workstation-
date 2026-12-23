2026-12-23T04:36:07.9593912Z # Subtest: missing approval never reports coverage
2026-12-23T04:36:07.9601029Z # Subtest: approved scope retains missing requirements
2026-12-23T04:36:07.9611786Z # Subtest: wrong run fails closed
2026-12-23T04:36:07.9618062Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:36:07.9624021Z # Subtest: out of scope fails closed
2026-12-23T04:36:07.9661962Z # tests 5
2026-12-23T04:36:07.9663412Z # pass 5
2026-12-23T04:36:07.9663890Z # fail 0
2026-12-23T04:36:23.9489196Z # Subtest: Chromium renders approved coverage
2026-12-23T04:36:24.1917315Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:36:24.1924849Z # Subtest: financial report rejects foreign site
2026-12-23T04:36:25.4891906Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:36:25.4898372Z # Subtest: client-report stages financial PDF and rejects foreign observations without publication
2026-12-23T04:36:25.5057565Z # tests 5
2026-12-23T04:36:25.5057959Z # pass 5
2026-12-23T04:36:25.5065477Z # fail 0
2026-12-23T04:36:28.6437034Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:36:30.0288972Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:36:30.1430127Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:36:30.2500883Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:36:30.3508039Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:36:30.4535342Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:36:30.5611961Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:36:30.6610524Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:36:30.7949639Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:36:30.9125453Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:36:31.0427128Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:36:31.1699552Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:36:31.3084292Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:36:31.3086438Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:36:31.3088292Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:36:31.3090205Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:36:31.3091796Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:36:31.3094006Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:36:31.3096212Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:36:33.0424741Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:36:34.9890983Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:36:34.9894418Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:36:36.9490312Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:36:38.8938823Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:36:40.8679892Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:36:42.8348999Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:36:45.2948529Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:36:45.2957690Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:36:45.2960427Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:36:45.2963192Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:36:45.2966076Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:36:45.8611680Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:36:45.8787482Z # tests 32
2026-12-23T04:36:45.8787855Z # pass 32
2026-12-23T04:36:45.8788039Z # fail 0
2026-12-23T04:36:46.5258424Z # Subtest: planned payment fixture completes exactly once without real payment
2026-12-23T04:36:46.5276539Z # Subtest: payment fixture rejects tampering, expired events and wrong order
2026-12-23T04:36:46.5278281Z # Subtest: timeout before commit permits safe retry
2026-12-23T04:36:46.5280234Z # Subtest: timeout after commit recovers without duplicate order
2026-12-23T04:36:46.5281891Z # Subtest: decline and cancellation never create orders
2026-12-23T04:36:46.5283525Z # Subtest: lost acknowledgement recovery survives SQLite reopen and replay
2026-12-23T04:36:46.9993121Z # Subtest: Chromium loopback payment recovery uses persistent signed ledger
2026-12-23T04:36:47.0155328Z # tests 7
2026-12-23T04:36:47.0155681Z # pass 7
2026-12-23T04:36:47.0155840Z # fail 0
2026-12-23T04:36:49.2321625Z   16 passed (1.8s)
2026-12-23T04:36:55.0686974Z     Error: API-TYPE price
2026-12-23T04:36:55.0691936Z     Error: API-VALUE price
2026-12-23T04:36:55.0701435Z     Error: API-CONTENT-TYPE
2026-12-23T04:36:55.0708630Z     Error: API-HEADER X-Stock-Version
2026-12-23T04:36:55.0714534Z     Error: API-STATUS
2026-12-23T04:36:55.0720032Z     Error: API-JSON-PARSE
2026-12-23T04:36:55.0725765Z     Error: API-STATUS
2026-12-23T04:36:55.0731050Z     Error: PAYMENT-ORDER-COUNT
2026-12-23T04:36:55.0735029Z     test-results/sandbox-Sandbox-Demo-·-sandbox-PAYMENT-duplicate-desktop/test-failed-1.png
2026-12-23T04:36:55.0739425Z     Error: CRM-RECEIPT-MISSING
2026-12-23T04:36:55.0743633Z     test-results/sandbox-Sandbox-Demo-·-sandbox-CRM-RECEIPT-desktop/test-failed-1.png
2026-12-23T04:36:55.0747545Z   8 failed
2026-12-23T04:36:55.0750888Z   8 passed (5.2s)
2026-12-23T04:36:57.3770168Z     Error: API-VALUE items
2026-12-23T04:36:57.3790441Z   1 failed
2026-12-23T04:36:57.3791287Z   15 passed (2.0s)