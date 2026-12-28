# CI evidence
Run 51246485039; job 158295192769.

```text
2026-12-23T04:23:46.2023736Z # Subtest: missing approval never reports coverage
2026-12-23T04:23:46.2033786Z ok 1 - missing approval never reports coverage
2026-12-23T04:23:46.2038396Z # Subtest: approved scope retains missing requirements
2026-12-23T04:23:46.2040910Z ok 2 - approved scope retains missing requirements
2026-12-23T04:23:46.2045299Z # Subtest: wrong run fails closed
2026-12-23T04:23:46.2048356Z ok 3 - wrong run fails closed
2026-12-23T04:23:46.2052020Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:23:46.2060608Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:23:46.2063256Z # Subtest: out of scope fails closed
2026-12-23T04:23:46.2064544Z ok 5 - out of scope fails closed
2026-12-23T04:23:46.2130840Z # tests 5
2026-12-23T04:23:46.2131816Z # pass 5
2026-12-23T04:23:46.2132217Z # fail 0
2026-12-23T04:24:07.9013462Z # Subtest: Chromium renders approved coverage
2026-12-23T04:24:07.9022451Z ok 1 - Chromium renders approved coverage
2026-12-23T04:24:08.0872845Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:24:08.0874299Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:24:08.1040436Z # tests 2
2026-12-23T04:24:08.1051604Z # pass 2
2026-12-23T04:24:08.1052050Z # fail 0
2026-12-23T04:24:10.4438793Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:24:10.4445653Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:24:12.6056263Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:24:12.6058043Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:24:12.9208634Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:24:12.9209814Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:24:13.0597138Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:24:13.0597985Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:24:13.1899329Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:24:13.1900613Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:24:13.3171730Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:24:13.3172911Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:24:13.4488557Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:24:13.4489806Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:24:13.5987887Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:24:13.5990505Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:24:13.7814839Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:24:13.7816313Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:24:13.9481640Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:24:13.9483224Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:24:14.1174493Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:24:14.1175469Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:24:14.2954190Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:24:14.2955861Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:24:14.4850390Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:24:14.4851959Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:24:14.4855679Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:24:14.4856962Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:24:14.4860701Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:24:14.4861837Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:24:14.4865801Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:24:14.4866667Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:24:14.4869354Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:24:14.4870681Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:24:14.4873821Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:24:14.4876420Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:24:14.4879729Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:24:14.4880640Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:24:17.0151932Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:24:17.0153028Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:24:19.5078800Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:24:19.5080106Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:24:19.5085007Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:24:19.5086205Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:24:21.9851637Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:24:21.9853115Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:24:24.4741980Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:24:24.4742944Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:24:26.9753850Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:24:26.9755003Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:24:29.5094453Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:24:29.5095643Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:24:31.9928045Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:24:31.9940411Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:24:31.9943372Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:24:31.9944195Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:24:31.9946751Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:24:31.9947573Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:24:31.9950713Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:24:31.9951653Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:24:31.9954238Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:24:31.9955054Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T04:24:32.2038176Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:24:32.2042356Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:24:32.2253483Z # tests 32
2026-12-23T04:24:32.2254286Z # pass 32
2026-12-23T04:24:32.2254749Z # fail 0
```
Synthetic local fixtures only.
