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
   observed a discovery failure. The original search journey remains visible. The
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

    node --test tests/aster-arena.unit.mjs tests/aster-native.unit.mjs

The runner retries explicit revision conflicts and transport failures within a
bounded budget. Each customer session and action carries an idempotency key, so retrying a lost
response cannot repeat a mutation. Expected fault responses are not retried.
The native summary includes blocked-check reasons for diagnosis. Parallel
workers are limited to two, while the inventory check still races two buyers.

## Original Workstation suites

For a second, independent run of the unmodified Workstation smoke, pages,
pricing, accessibility, responsive, API and journey accessibility suites, use a
fresh public plan and run

    node scripts/aster-native-suites.mjs --plan aster-public-plan.json --origin https://aster-qa-eshop-lab.anast-stathopoulos.chatgpt.site --out aster-native-suites.json

The same authorized storage-state and browser requirements apply. The adapter
generates a private temporary sites configuration and removes it afterward.
The JSON records each original test's status by target and suite. Expected
injected defects cause native tests to fail. Skipped, timed-out and interrupted
tests remain visible and yield exit 2. Missing suites and missing cases also
yield exit 2. A clean run yields 0 and findings yield 1. The pinned scope has
28 checks per target across seven suites. The native report is separate from
the benchmark's normalized findings.
HTTP checks that assume origin-wide paths, visual snapshots without an
approved reference, and external provider exercises are not run by this
command. The main adapter covers scoped HTTP observations and a separate
visual check. Provider exercises require their own test credentials.

## Verification scope

The v7 lab benchmark has 37 targets with 39 injected findings. The local
normalized adapter run matched all 39 findings without false positives or
false negatives. The original checkout contract passed 35 search journeys.
Two search journeys were blocked by injected catalog failures; both separately
passed a direct-product checkout. These outcomes remain distinct in the native
evidence. The benchmark measures the configured lab cases only and does not
certify the full Workstation or real payment providers.
