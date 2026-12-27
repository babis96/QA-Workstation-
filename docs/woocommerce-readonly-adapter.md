# WooCommerce read-only inspection

The adapter reads individual published simple products through the WooCommerce
Store API. It supports canonical HTTP origins on `127.0.0.1` with an explicit
port. External origins, redirects, arbitrary endpoints, credentials, cart
operations and checkout are outside this adapter's scope.

The scope contains `tenantId`, `orderId`, `runId`, `origin`, `products`
(an array of exact numeric IDs and SKUs), `expiresAt` in epoch milliseconds
and `limits` with `requests`, `bytes` and `durationMs`. Every response must
match the requested ID and SKU. The adapter returns a bounded projection,
response SHA-256, scope digest and observation time. Amounts use the currency's
minor units.

The CLI accepts an existing private scope file and a new evidence file in the
same owned private directory. It refuses to overwrite an existing file.
Run `node scripts/inspect-woocommerce-store.mjs ABS_SCOPE_JSON ABS_NEW_EVIDENCE_JSON`.

The isolated CI exercise installs two independent WordPress and WooCommerce
stores, each with its own database and a different synthetic price for the same
SKU. It uses pinned image digests and verifies the downloaded WP-CLI and
WooCommerce release hashes. The temporary containers and data are removed after
the exercise. Each store uses a separate internal Docker network. A host-side forwarder
binds only to loopback and forwards to that store's container. The runner downloads the pinned public images and releases.

The upstream Store API reference is
https://developer.woocommerce.com/docs/apis/store-api/resources-endpoints/products/

This adapter does not authorize or certify real merchant access, variable
products, cart changes, payment, checkout, staging or production operations.
Those require separate integration and approval.
