# CI evidence
Run 51246262270; job 158294465445.

```text
2026-12-23T04:22:18.8976293Z # Subtest: missing approval never reports coverage
2026-12-23T04:22:18.8998582Z ok 1 - missing approval never reports coverage
2026-12-23T04:22:18.9000963Z # Subtest: approved scope retains missing requirements
2026-12-23T04:22:18.9001563Z ok 2 - approved scope retains missing requirements
2026-12-23T04:22:18.9003715Z # Subtest: wrong run fails closed
2026-12-23T04:22:18.9004387Z ok 3 - wrong run fails closed
2026-12-23T04:22:18.9006786Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:22:18.9007655Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:22:18.9010316Z # Subtest: out of scope fails closed
2026-12-23T04:22:18.9010948Z ok 5 - out of scope fails closed
2026-12-23T04:22:18.9058857Z # tests 5
2026-12-23T04:22:18.9059463Z # pass 5
2026-12-23T04:22:18.9059722Z # fail 0
2026-12-23T04:22:33.9183679Z # Subtest: Chromium renders approved coverage
2026-12-23T04:22:33.9188641Z ok 1 - Chromium renders approved coverage
2026-12-23T04:22:34.0633927Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:22:34.0634938Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:22:34.0784043Z # tests 2
2026-12-23T04:22:34.0784746Z # pass 2
2026-12-23T04:22:34.0784974Z # fail 0
2026-12-23T04:22:35.7918823Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:22:35.7923590Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:22:37.2485917Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:22:37.2487496Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:22:37.3731456Z # Subtest: Chromium adapter Shopify shopify-section
2026-12-23T04:22:37.3732117Z ok 3 - Chromium adapter Shopify shopify-section
2026-12-23T04:22:37.4889349Z # Subtest: Chromium adapter WooCommerce woocommerce
2026-12-23T04:22:37.4889844Z ok 4 - Chromium adapter WooCommerce woocommerce
2026-12-23T04:22:37.5943462Z # Subtest: Chromium adapter Magento Magento_Ui
2026-12-23T04:22:37.5943915Z ok 5 - Chromium adapter Magento Magento_Ui
2026-12-23T04:22:37.6967803Z # Subtest: Chromium adapter PrestaShop prestashop
2026-12-23T04:22:37.6969411Z ok 6 - Chromium adapter PrestaShop prestashop
2026-12-23T04:22:37.8188615Z # Subtest: Chromium adapter generic unknown
2026-12-23T04:22:37.8189201Z ok 7 - Chromium adapter generic unknown
2026-12-23T04:22:37.9314891Z # Subtest: Chromium adapter generic woocommerce prestashop
2026-12-23T04:22:37.9315499Z ok 8 - Chromium adapter generic woocommerce prestashop
2026-12-23T04:22:38.0711584Z # Subtest: all six capabilities and empty negative control: Shopify
2026-12-23T04:22:38.0712372Z ok 9 - all six capabilities and empty negative control: Shopify
2026-12-23T04:22:38.2021280Z # Subtest: all six capabilities and empty negative control: WooCommerce
2026-12-23T04:22:38.2021914Z ok 10 - all six capabilities and empty negative control: WooCommerce
2026-12-23T04:22:38.3343798Z # Subtest: all six capabilities and empty negative control: Magento
2026-12-23T04:22:38.3344729Z ok 11 - all six capabilities and empty negative control: Magento
2026-12-23T04:22:38.4688572Z # Subtest: all six capabilities and empty negative control: PrestaShop
2026-12-23T04:22:38.4689152Z ok 12 - all six capabilities and empty negative control: PrestaShop
2026-12-23T04:22:38.6048381Z # Subtest: all six capabilities and empty negative control: generic
2026-12-23T04:22:38.6049242Z ok 13 - all six capabilities and empty negative control: generic
2026-12-23T04:22:38.6051377Z # Subtest: planner is deterministic across reordered and duplicate observations
2026-12-23T04:22:38.6052076Z ok 14 - planner is deterministic across reordered and duplicate observations
2026-12-23T04:22:38.6053910Z # Subtest: planner never invents oracles or authorizes execution
2026-12-23T04:22:38.6054465Z ok 15 - planner never invents oracles or authorizes execution
2026-12-23T04:22:38.6056220Z # Subtest: planner ignores unobserved and unknown capabilities
2026-12-23T04:22:38.6056762Z ok 16 - planner ignores unobserved and unknown capabilities
2026-12-23T04:22:38.6058628Z # Subtest: journeys are deterministic and map only to existing runner candidates
2026-12-23T04:22:38.6059260Z ok 17 - journeys are deterministic and map only to existing runner candidates
2026-12-23T04:22:38.6060569Z # Subtest: incomplete journey never authorizes or accepts injected runner
2026-12-23T04:22:38.6061561Z ok 18 - incomplete journey never authorizes or accepts injected runner
2026-12-23T04:22:38.6062780Z # Subtest: journey requires oracles and rejects duplicate steps
2026-12-23T04:22:38.6068205Z ok 19 - journey requires oracles and rejects duplicate steps
2026-12-23T04:22:41.0201574Z # Subtest: browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:22:41.0202335Z ok 20 - browse journey executes guarded read-only observations and denies mutation journeys
2026-12-23T04:22:42.9514129Z # Subtest: functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:22:42.9514595Z ok 21 - functional browse uses real search and filter controls and detects wrong oracle
2026-12-23T04:22:42.9515438Z # Subtest: functional selector profiles and overrides are bounded
2026-12-23T04:22:42.9516281Z ok 22 - functional selector profiles and overrides are bounded
2026-12-23T04:22:45.0138803Z # Subtest: functional guarded platform fixture generic
2026-12-23T04:22:45.0139632Z ok 23 - functional guarded platform fixture generic
2026-12-23T04:22:47.0041306Z # Subtest: functional guarded platform fixture Shopify
2026-12-23T04:22:47.0042184Z ok 24 - functional guarded platform fixture Shopify
2026-12-23T04:22:49.0022711Z # Subtest: functional guarded platform fixture WooCommerce
2026-12-23T04:22:49.0023446Z ok 25 - functional guarded platform fixture WooCommerce
2026-12-23T04:22:50.9447373Z # Subtest: functional guarded platform fixture Magento
2026-12-23T04:22:50.9448896Z ok 26 - functional guarded platform fixture Magento
2026-12-23T04:22:52.8647027Z # Subtest: functional guarded platform fixture PrestaShop
2026-12-23T04:22:52.8647775Z ok 27 - functional guarded platform fixture PrestaShop
2026-12-23T04:22:52.8825003Z # tests 27
2026-12-23T04:22:52.8825397Z # pass 27
2026-12-23T04:22:52.8825565Z # fail 0
```
Synthetic local fixtures only.
