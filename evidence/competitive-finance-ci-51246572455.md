# CI evidence
Run 51246572455; job 158295479157.

```text
2026-12-23T04:24:17.5434811Z # Subtest: missing approval never reports coverage
2026-12-23T04:24:17.5441750Z ok 1 - missing approval never reports coverage
2026-12-23T04:24:17.5456397Z # Subtest: approved scope retains missing requirements
2026-12-23T04:24:17.5457771Z ok 2 - approved scope retains missing requirements
2026-12-23T04:24:17.5461979Z # Subtest: wrong run fails closed
2026-12-23T04:24:17.5462793Z ok 3 - wrong run fails closed
2026-12-23T04:24:17.5466191Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:24:17.5467317Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:24:17.5470882Z # Subtest: out of scope fails closed
2026-12-23T04:24:17.5471766Z ok 5 - out of scope fails closed
2026-12-23T04:24:17.5522540Z # tests 5
2026-12-23T04:24:17.5524109Z # pass 5
2026-12-23T04:24:17.5524849Z # fail 0
2026-12-23T04:24:31.2607241Z # Subtest: Chromium renders approved coverage
2026-12-23T04:24:31.2613870Z ok 1 - Chromium renders approved coverage
2026-12-23T04:24:31.4158579Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:24:31.4159220Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:24:31.4306485Z # tests 2
2026-12-23T04:24:31.4307418Z # pass 2
2026-12-23T04:24:31.4307679Z # fail 0
2026-12-23T04:24:33.1066676Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:24:33.1072171Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:24:34.4907203Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:24:34.4907898Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:24:34.5994559Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:24:34.5995085Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:24:34.6944656Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:24:34.6945191Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:24:34.7959464Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:24:34.7960385Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:24:34.9505274Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:24:34.9505826Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:24:35.0495188Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:24:35.0495771Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:24:35.1530423Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:24:35.1537542Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:24:35.2835365Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:24:35.2835878Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:24:35.3987166Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:24:35.3987740Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:24:35.5227326Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:24:35.5227883Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:24:35.6424471Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:24:35.6425011Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:24:35.7684567Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:24:35.7685453Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:24:35.7687578Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:24:35.7688288Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:24:35.7690406Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:24:35.7690968Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:24:35.7692185Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:24:35.7692562Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:24:35.7693665Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:24:35.7694147Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:24:35.7695509Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:24:35.7695951Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:24:35.7697016Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:24:35.7697397Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:24:37.7663485Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:24:37.7664028Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:24:39.7280686Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:24:39.7281566Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:24:39.7282870Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:24:39.7283531Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:24:41.6511264Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:24:41.6511838Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:24:43.5658592Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:24:43.5659432Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:24:45.4833981Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:24:45.4834528Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:24:47.3816298Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:24:47.3817052Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:24:49.2927976Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:24:49.2928573Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:24:49.2936066Z # Subtest: financial threshold boundaries after discount
2026-12-23T04:24:49.2936609Z ok 28 - financial threshold boundaries after discount
2026-12-23T04:24:49.2937809Z # Subtest: integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:24:49.2938246Z ok 29 - integer tax rounding, quantity, coupon and UI/API discrepancy
2026-12-23T04:24:49.2939578Z # Subtest: financial invalid amounts and simulated refund boundaries
2026-12-23T04:24:49.2940134Z ok 30 - financial invalid amounts and simulated refund boundaries
2026-12-23T04:24:49.2940835Z # Subtest: financial policy changes shipping and tax explicitly
2026-12-23T04:24:49.2941078Z ok 31 - financial policy changes shipping and tax explicitly
2026-12-23T04:24:49.4466781Z # Subtest: guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:24:49.4467891Z ok 32 - guarded Chromium financial UI and API fixture detects injected mismatch
2026-12-23T04:24:49.4629566Z # tests 32
2026-12-23T04:24:49.4649346Z # pass 32
2026-12-23T04:24:49.4649466Z # fail 0
```
Synthetic local fixtures only.
