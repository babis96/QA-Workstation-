# Aster blind benchmark

The private Aster QA eShop generates a public plan with opaque target IDs. Fault
assignments remain on the server until the operator finalizes a campaign.
Use a fresh campaign for each browser run. Targets share stock between their
customers, and repeated runs can consume it.

## Run

1. Create a campaign at the Aster benchmark arena and export the public plan.
2. Install this repository's pinned dependencies and Playwright browsers using
   its normal installation procedure.
3. For the private hosted site, supply an existing authorized Playwright
   storage-state file in the absolute path environment variable
   ASTER_ARENA_STORAGE_STATE. Sign in normally when creating that state. Keep it
   private and never commit or upload it. A local guest workspace also needs
   the matching browser state if the plan was created as a guest.
4. Run from the repository root with a new output file.

    node scripts/aster-arena-run.mjs --plan aster-public-plan.json --origin https://aster-qa-eshop-lab.anast-stathopoulos.chatgpt.site --out aster-results.json

5. Import aster-results.json into the arena and finalize. The separate
   aster-results.json.native.json summarizes the original Workstation checkout
   contract and records each case. A failed or missing native checkout makes
   the normalized checkout check blocked when its API check passed, unless a
   separately recorded direct-product checkout passed and the catalog check
   observed a discovery failure. The original search journey remains visible. Known catalog and product-link failures mark that journey blocked without waiting for a selector timeout. A separately passing direct-product journey can establish checkout behavior, while the discovery failure remains a finding. The
   normalized findings also use Aster-specific checks and the existing
   Workstation HTTP rules. No result is a release certification.

ASTER_ARENA_BROWSER can be chromium, firefox or webkit. The default is chromium.
For a local numeric loopback server, pass its exact origin. The runner permits
only that loopback origin or the fixed private Aster host, validates every
target, blocks cross-origin browser requests and does not submit real orders or
payments. The native checkout contract stops at the checkout form. The
additional Aster checks submit synthetic orders to isolated lab targets.
Each run may deliberately fail tests for injected defects. The runner writes
results even when test assertions fail, and incomplete checks remain visible. Exit codes are 0 for a clean run, 1 for findings or native failures, and 2 for incomplete execution.

Run adapter unit tests with

    node --test tests/aster-arena.unit.mjs tests/aster-native.unit.mjs tests/aster-visual.unit.mjs tests/aster-origin.unit.mjs

The runner retries explicit revision conflicts and transport failures within a
bounded budget. Each customer session and action carries an idempotency key, so retrying a lost
response cannot repeat a mutation. Expected fault responses are not retried.
The native summary includes blocked-check reasons for diagnosis. Parallel
workers are limited to two, while the inventory check still races two buyers.

## Original Workstation suites

For a second, independent run of the Workstation smoke, pages, pricing,
accessibility, responsive, API and journey accessibility suites, use a
fresh public plan and run

    node scripts/aster-native-suites.mjs --plan aster-public-plan.json --origin https://aster-qa-eshop-lab.anast-stathopoulos.chatgpt.site --out aster-native-suites.json

The same authorized storage-state and browser requirements apply. The adapter
generates a private temporary sites configuration and removes it afterward.
The JSON records each original test's status by target and suite. Expected
injected defects cause native tests to fail. Skipped, timed-out and interrupted
tests remain visible and yield exit 2. Missing suites and missing cases also
yield exit 2. A clean run yields 0 and findings or warnings yield 1. The pinned scope has
28 checks per target across seven suites. The native report is separate from
the benchmark's normalized findings.

Add `--extended` to run the performance, page weight, crawl, SEO and login
suites as well, bringing the scope to 35 checks per target. The SEO robots and
sitemap checks apply to the shared origin, including its private staging rules.
Performance measurements use three cold contexts per target by default and
the extended run can take substantially longer. To include login, set
`ASTER_SYNTHETIC_LOGIN=1`, `QA_USER=buyer@aster.test` and `QA_PASS` to the
synthetic demo password through your local secret mechanism. Without these,
login is skipped and the run exits 2. Other QA credentials are removed before
launch. The password is never included in the report.

The journey accessibility suite waits for the add button and checkout link
to render before checking them. It uses a normal Playwright click and waits for
the cart request. Unavailable steps remain skipped. This is a targeted change
to the Workstation's original `tests/journey-a11y.spec.ts` and navigation helper.
Navigation failures with unknown causes are recorded as such. Set `ASTER_NATIVE_WORKERS` to 1–4 to
control parallelism. The default is 2.
HTTP checks that assume origin-wide paths, visual snapshots without an
approved reference, and external provider exercises are not run by this
command. The main adapter covers scoped HTTP observations and a separate
visual check. Provider exercises require their own test credentials.

## Shared-origin HTTP and passive exposure

Run the original HTTP suite once against the shared origin with

    node scripts/aster-origin-checks.mjs --origin https://aster-qa-eshop-lab.anast-stathopoulos.chatgpt.site --out origin-report.json

Add `--allow-passive-exposure` only when authorized to check the known
exposure paths on that host. This adds the original passive exposure suite.
The host checks do not measure each individual injected target. Requests and
cookies are restricted to the approved origin. Redirects outside it fail
closed. The private staging policy allows an intentionally empty sitemap only
when the wildcard robots policy disallows all and has no Allow rule. It still
records a warning. A missing security.txt also remains a warning. Skips,
including TLS on local HTTP, yield exit 2. Findings or warnings yield exit 1.

The original sandbox suite requires an approved numeric-loopback HTTP fixture.
It is not enabled against the hosted site. The Aster adapter exercises the
hosted synthetic payment state machine separately. Real provider sandboxes
require separately configured test credentials and explicit provider opt-in.

## Pixel comparison

Use a reviewed clean target from a different, open campaign as the approved
reference. Keep that campaign open until the comparison finishes, because
finalization closes its customer sessions. The reference must use the same
origin as the new plan and must not be a target in that plan. After capture,
finalize the reference campaign to verify its ground truth. Discard the result
if that target was not clean.

    node scripts/aster-visual-run.mjs --plan aster-public-plan.json --origin https://aster-qa-eshop-lab.anast-stathopoulos.chatgpt.site --reference https://aster-qa-eshop-lab.anast-stathopoulos.chatgpt.site/arena/t/REFERENCE-UUID --out new-visual-report

Use the same authorized storage state and browser settings as the other runners.
The runner captures the reference twice in independent contexts and rejects an
unstable reference. It compares a 1280 × 720 viewport with a default 2% pixel
threshold, records the reference hash and browser version, and saves difference
images for review. Set `--threshold` between 0 and 0.1 and `--workers` between
1 and 4. Exit 2 means at least one target was blocked. Exit 1 means differences
need review. A visual difference can have a cause other than the injected
visual regression. Reference approval is supplied by the operator.

## Verification scope

The lab benchmark has 37 targets with 39 injected findings. The local
normalized adapter run matched all 39 findings without false positives or
false negatives. The original checkout contract passed 35 search journeys.
Two search journeys were blocked by injected catalog failures; both separately
passed a direct-product checkout. These outcomes remain distinct in the native
evidence. The benchmark measures the configured lab cases only and does not
certify the full Workstation or real payment providers.

The patched journey suite recorded 102 passes and 9 skips across 37 targets.
The skipped steps followed injected discovery or navigation failures.
An extended clean control passed all 35 checks. The independent visual run
compared 36 of 37 targets, detected the visual regression and blocked the
catalog-unavailable target. The two clean controls had no visual difference.
Origin HTTP and exposure checks were exercised on local HTTP. The TLS check
remained skipped there. Warnings and blocked checks require review.

The accompanying `docs/aster-benchmark-evidence.json` records the observed
metrics, case-level fault matches, source commits and evidence hashes.
