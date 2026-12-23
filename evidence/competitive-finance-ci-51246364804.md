# CI evidence
Run 51246364804; job 158294802712.

```text
2026-12-23T04:22:58.2074930Z # Subtest: missing approval never reports coverage
2026-12-23T04:22:58.2094756Z ok 1 - missing approval never reports coverage
2026-12-23T04:22:58.2103227Z # Subtest: approved scope retains missing requirements
2026-12-23T04:22:58.2105578Z ok 2 - approved scope retains missing requirements
2026-12-23T04:22:58.2111387Z # Subtest: wrong run fails closed
2026-12-23T04:22:58.2112540Z ok 3 - wrong run fails closed
2026-12-23T04:22:58.2118955Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:22:58.2120336Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:22:58.2126152Z # Subtest: out of scope fails closed
2026-12-23T04:22:58.2127683Z ok 5 - out of scope fails closed
2026-12-23T04:22:58.2153541Z # tests 5
2026-12-23T04:22:58.2155795Z # pass 5
2026-12-23T04:22:58.2156643Z # fail 0
2026-12-23T04:23:15.3170427Z # Subtest: Chromium renders approved coverage
2026-12-23T04:23:15.3176255Z ok 1 - Chromium renders approved coverage
2026-12-23T04:23:15.4743748Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:23:15.4748296Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:23:15.4868704Z # tests 2
2026-12-23T04:23:15.4869646Z # pass 2
2026-12-23T04:23:15.4870009Z # fail 0
2026-12-23T04:23:17.4746891Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:23:17.4752453Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:23:19.0919092Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:23:19.0919981Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:23:19.2184200Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:23:19.2184934Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:23:19.3169513Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:23:19.3170117Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:23:19.4206100Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:23:19.4206753Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:23:19.5168278Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:23:19.5169079Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:23:19.6166685Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:23:19.6167514Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:23:19.9329842Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:23:19.9331035Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:23:20.4045258Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:23:20.4046309Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:23:20.9046117Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:23:20.9047171Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:23:21.0329849Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:23:21.0330768Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:23:21.1640211Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:23:21.1641421Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:23:21.3037462Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:23:21.3038880Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:23:21.3041986Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:23:21.3043066Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:23:21.3046413Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:23:21.3047182Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:23:21.3049891Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:23:21.3050687Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:23:21.3053619Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:23:21.3054558Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:23:21.3057377Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:23:21.3058485Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:23:21.3061200Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:23:21.3061963Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:23:23.4341463Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:23:23.4343291Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:23:25.6690256Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:23:25.6691632Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:23:25.6694630Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:23:25.6695708Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:23:27.8125392Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:23:27.8126329Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:23:29.9633881Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:23:29.9634968Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:23:32.1419478Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:23:32.1420403Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:23:34.3055820Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:23:34.3056668Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:23:36.4544993Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:23:36.4546062Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:23:36.4549092Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:23:36.4549946Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:23:36.4552766Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:23:36.4553903Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:23:36.4556949Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:23:36.4557842Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:23:36.4696913Z # tests 30
2026-12-23T04:23:36.4697645Z # pass 30
2026-12-23T04:23:36.4697963Z # fail 0
```
Synthetic local fixtures only.
