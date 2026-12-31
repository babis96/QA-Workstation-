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

## Synthetic checkout journeys and lab performance

Run `node scripts/ecja-local-journey.mjs` for the fixed 21 checkout,
accessibility and responsive journeys in Chromium, Firefox and WebKit. Each
journey uses its own loopback fixture and stops before order submission.
The test account and transient errors exist only in the fixture.

Run `node scripts/ecja-local-performance.mjs` for six Chromium lab cases.
Three cold contexts collect LCP, CLS and navigation TTFB against synthetic
thresholds. Third-party attribution uses a second loopback origin. Lab
measurements never establish field INP or a merchant performance budget.

## TLS and visual approval

Run `node scripts/ecja-local-transport.mjs` to observe the three browsers
against an ephemeral self-signed loopback server. T093 permits the temporary
certificate only in the isolated mixed-content experiment. T094 leaves normal
certificate validation enabled and requires rejection of the untrusted
certificate. No external resource is fetched.

T077 requires an independently approved visual reference for each browser.
Set `ECJA_VISUAL_BASELINE_DIRECTORY` to an existing private directory and
run `node scripts/ecja-local-visual.mjs --prepare chromium` (repeat for
Firefox and WebKit). This writes a masked PNG and an unsigned request. An
independently enrolled QA reviewer must sign the exact request with decision,
reviewer ID, issue and expiry times. Store the signed JSON as
`<browser>.review.json` beside the PNG. The separately provisioned
`ECJA_REVIEW_TRUST_PATH` must identify that reviewer's public key and role.
Run `node scripts/ecja-local-visual.mjs` to compare. Missing, stale, altered
or untrusted approval blocks comparison. Preparation never signs or approves.
The synthetic signing tests do not supply a real approved reference.

## Local evidence ledger

The 121-case plan now routes each case to an owned runner or the independent
visual approval gate. Browser observations require all three engines for
local completion. Performance observations use Chromium lab instrumentation.
Neither local observation nor a complete matrix confers release approval.

Set `QA_ECJA_LEDGER_PATH` to an absolute SQLite path in an existing private
directory outside the worktree. On a clean checkout run
`node scripts/ecja-local-ledger.mjs --cases ECJA-T106,ECJA-T077 --engines chromium --run-id example_run`.
The command records the source commit, rule and fixture digests, exact plan,
per-case and per-browser results, limitations and a canonical digest. It exits
2 if any selected case remains blocked or failed. Use the same arguments with
`--verify` to check the stored record. Repeating an identical run ID reads
the existing record. Changing its scope is rejected. This local database
provides integrity checks and append-only application records. It does not
provide an independent signature or authorize a customer action.
