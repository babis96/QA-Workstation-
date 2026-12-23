# Functional browse CI
Run 51246015368; job 158293668116; commit 93d1e6e460cd1dadd63ab7a1a07e471cf5d1379a.

```
2026-12-23T04:20:43.9441197Z # Subtest: missing approval never reports coverage
2026-12-23T04:20:43.9443636Z ok 1 - missing approval never reports coverage
2026-12-23T04:20:43.9451424Z # Subtest: approved scope retains missing requirements
2026-12-23T04:20:43.9453598Z ok 2 - approved scope retains missing requirements
2026-12-23T04:20:43.9460353Z # Subtest: wrong run fails closed
2026-12-23T04:20:43.9461925Z ok 3 - wrong run fails closed
2026-12-23T04:20:43.9468784Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:20:43.9470858Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:20:43.9477138Z # Subtest: out of scope fails closed
2026-12-23T04:20:43.9478726Z ok 5 - out of scope fails closed
2026-12-23T04:20:43.9530575Z # tests 5
2026-12-23T04:20:43.9532507Z # pass 5
2026-12-23T04:20:43.9533195Z # fail 0
2026-12-23T04:21:00.2024466Z # Subtest: Chromium renders approved coverage
2026-12-23T04:21:00.2029956Z ok 1 - Chromium renders approved coverage
2026-12-23T04:21:00.6690617Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:21:00.6691473Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:21:00.6861130Z # tests 2
2026-12-23T04:21:00.6862309Z # pass 2
2026-12-23T04:21:00.6862718Z # fail 0
2026-12-23T04:21:02.6525243Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:21:02.6532986Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:21:04.2742930Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:21:04.2743875Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:21:04.3960087Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:21:04.3961740Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:21:04.5298801Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:21:04.5299418Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:21:04.6454276Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:21:04.6454831Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:21:04.7504530Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:21:04.7505262Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:21:05.1057246Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:21:05.1057798Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:21:05.8515577Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:21:05.8516383Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:21:06.5890188Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:21:06.5890813Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:21:06.7240238Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:21:06.7241460Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:21:06.8572301Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:21:06.8573022Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:21:06.9974659Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:21:06.9975952Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:21:07.1358086Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:21:07.1358994Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:21:07.1361975Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:21:07.1362951Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:21:07.1365747Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:21:07.1366810Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:21:07.1368986Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:21:07.1369890Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:21:07.1373550Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:21:07.1374448Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:21:07.1377124Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:21:07.1377944Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:21:07.1380588Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:21:07.1381389Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:21:09.2600551Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:21:09.2601687Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:21:11.4069063Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:21:11.4070069Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:21:11.4249219Z # tests 21
2026-12-23T04:21:11.4250007Z # pass 21
2026-12-23T04:21:11.4250222Z # fail 0
```
Local fixtures only.