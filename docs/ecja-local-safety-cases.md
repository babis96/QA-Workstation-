# Local ECJA safety observations

The tests in tests/qbe-ecja-safety-cases.test.mjs exercise source rows
ECJA-T112 through ECJA-T121 against existing permission, transport, privacy,
tenant and scheduler guards. Each test includes a permitted or safe input, a
rejected input and a separate missing-permission check. The HTTP tests use a
loopback server and a browser-route adapter for the real transport guard.

These are local guard observations. They do not create signed ECJA execution
receipts or certify all 121 source rows. The 429 and 401/403 tests cover one
transport context, and the cancellation test covers the persistent execution
stop. Host-wide cancellation, result classification and real browser execution
remain separate acceptance work.

## Owned storefront observations

The fixed loopback catalogue provides separate browser observations for 41
source cases covering navigation, search, facets, sorting, pagination, product
details, responsive controls, accessibility, link and resource health, and
metadata. The runner accepts case IDs and browser names only. Browser failures
and missing engines remain failed or blocked. Chromium-only observations are
partial. Run `node scripts/ecja-local-storefront.mjs` for the pinned
Chromium, Firefox and WebKit matrix. These observations have no merchant
authorization or independent certification status.

## Owned API and safety boundaries

The isolated local worker observes T102–T105 and T112–T121 using real
loopback HTTP, the existing permission and transport guards, privacy
projection and SQLite scheduling. The parent starts a separate process with a
fixed case allowlist. No merchant origin or policy path can be supplied.
These are local observations without independent certification.

## Synthetic payments and CRM

Run `node scripts/ecja-local-payment.mjs` for T106–T111. The loopback
fixture models success, decline, cancellation, idempotent replay, exact amounts
and a matching durable CRM receipt. A failed receipt insert rolls back the
synthetic order and stock change. The fixture accepts no card data and has no
payment-provider or external CRM connection. These observations cannot prove
real payment processing or authorize a customer transaction.
