# CI evidence
Run 51246160121; job 158294135889.

```text
2026-12-23T04:21:57.9409434Z # Subtest: missing approval never reports coverage
2026-12-23T04:21:57.9411380Z ok 1 - missing approval never reports coverage
2026-12-23T04:21:57.9413949Z # Subtest: approved scope retains missing requirements
2026-12-23T04:21:57.9414600Z ok 2 - approved scope retains missing requirements
2026-12-23T04:21:57.9419036Z # Subtest: wrong run fails closed
2026-12-23T04:21:57.9419846Z ok 3 - wrong run fails closed
2026-12-23T04:21:57.9422567Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:21:57.9423133Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:21:57.9425462Z # Subtest: out of scope fails closed
2026-12-23T04:21:57.9425972Z ok 5 - out of scope fails closed
2026-12-23T04:21:57.9469987Z # tests 5
2026-12-23T04:21:57.9471177Z # pass 5
2026-12-23T04:21:57.9471610Z # fail 0
2026-12-23T04:22:33.1604333Z # Subtest: Chromium renders approved coverage
2026-12-23T04:22:33.1608008Z ok 1 - Chromium renders approved coverage
2026-12-23T04:22:33.3061867Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:22:33.3063510Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:22:33.3169988Z # tests 2
2026-12-23T04:22:33.3171330Z # pass 2
2026-12-23T04:22:33.3171624Z # fail 0
2026-12-23T04:22:35.1649130Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:22:35.1655643Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:22:36.6441540Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:22:36.6442524Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:22:36.7571996Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:22:36.7572656Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:22:36.8539552Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:22:36.8540240Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:22:36.9431470Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:22:36.9432077Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:22:37.0239113Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:22:37.0239605Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:22:37.1132531Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:22:37.1132985Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:22:37.2034749Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:22:37.2035432Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:22:37.3141797Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:22:37.3145157Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:22:37.4216142Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:22:37.4216838Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:22:37.5279926Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:22:37.5281751Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:22:37.6435041Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:22:37.6435767Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:22:37.7594057Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:22:37.7595084Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:22:37.7597727Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:22:37.7598530Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:22:37.7601510Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:22:37.7602218Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:22:37.7604521Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:22:37.7605159Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:22:37.7607516Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:22:37.7608222Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:22:37.7611664Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:22:37.7612564Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:22:37.7614510Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:22:37.7615007Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:22:39.6623932Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:22:39.6624796Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:22:41.6540611Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:22:41.6541518Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:22:41.6543276Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:22:41.6544085Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:22:41.6677247Z # tests 22
2026-12-23T04:22:41.6677747Z # pass 22
2026-12-23T04:22:41.6677953Z # fail 0
```
Synthetic local fixtures only.
