# Product increment 067

## Scope

- FIX-003-10 adds the first read-only WooCommerce Store API adapter, bounded by explicit tenant, order, run, product identifiers, time, request count and response bytes. It accepts canonical loopback HTTP origins only, disables environment proxies, rejects redirects and unsupported product shapes, and writes CLI evidence to a new private file. Two separately installed WordPress/WooCommerce stores with different synthetic prices are exercised in the dedicated CI job. Variable products, carts, checkout, external merchant stores and production credentials are outside this adapter's scope.
- FIX-007-01 strengthens independent Git identity and source verification. PHP and Apache rewrite configuration are included in both source manifests. Negative tests use valid but incorrect tree and source hashes, a modified historical manifest, and an incorrect parent.
- FIX-002-09 connects the mandatory gate attestation to the CLI and dashboard. Missing or invalid evidence returns NO_GO. A local GO does not authorize a product release.

## Evidence

The preceding [066A run](https://github.com/babis96/QA-Workstation-/actions/runs/52038050614) completed both verification jobs. Its independent receipt was `5e28ad58f4f68e0216fd2278162494fdf3ff366385ff504e275c13c73f4b0bba` for commit `560e6a25e3a156c25b1adc5adb16c1b9287056a1`.

For this increment, the push workflow must pass `verify`, `independent` and `woocommerce`. The latter provisions two isolated WordPress and MariaDB pairs, verifies pinned release checksums and image digests, seeds synthetic products, and checks their actual Store API responses. The workflow retains no merchant credentials and removes its disposable containers and networks. Certification of the changes is conditional on all three jobs succeeding for the commit being assessed.
