# QA Workstation Phase E–H

This candidate builds on 266b295 and the A/A1 patches. All execution is restricted to loopback fixtures, zero-cost reservations and a private output directory. It does not enable sales, external customer execution, publication to a public service or changes to main.

## Acceptance and evidence

- E-01 to E-07 cover pinned inputs, private projections, scope-bound evidence, the legacy export inventory, strict mandatory gates, independent receipt verification and physical PDF raster checks.
- F-01 to F-08 cover platform signals, bounded discovery, test planning, selector candidates, prerequisites, locale and cookie review, bounded recovery and ten controlled storefront fixtures.
- G-01 to G-10 cover integer money, coupons, VAT, shipping boundaries, UI/API comparison, stock, duplicate orders, replay, a seeded benchmark and impact.
- H-01 to H-08 cover onboarding, permission checks, three browsers, progress, bilingual reports, explicit approval, private delivery and one scoped retest. The pilot test runs 20 synthetic orders through the fixture payment and delivery lifecycle.

The export register statically inventories potential legacy output paths, records their hashes and flags unconfirmed scope, privacy and approval controls. Its findings require manual review before release. The new service produces synthetic packages only. Selector proposals require review before use outside fixtures. The 100 seeded defects and 100 healthy controls are synthetic and do not establish production precision. The automated pilot measures elapsed time and leaves personal operator time unmeasured.

## Certification

Run `bash scripts/phase-isolate.sh node scripts/phase-eh-certify.mjs "$HOME/qa-private-certification"` from the project directory, after creating the destination with mode 0700 outside the worktree after installing Node 24, project dependencies, Playwright Chromium, Firefox and WebKit, their system dependencies, Poppler tools and Noto Sans. The command prints each passing decision test and its share of the 33 required tests. The final receipt is produced only when all tests pass without skips, todos or cancellations.

Each run stores TAP, stderr and a source-hash receipt under a new private subdirectory. Logs that fail the privacy scan are withheld. To recheck a receipt, import `verifyCertification` from `lib/phase-eh-gates.mjs` and pass its run directory and the project root. Hashes detect changes after capture. They do not authenticate the author or replace a trusted external signature.

## Local fixture operations

The CLI `scripts/phase-eh-fixture.mjs` accepts `stage`, `approve`, `publish` and `retest` followed by a private JSON configuration path. Set `QBE_LOCAL_POLICY` to an absolute private policy file with scope, storePath, request and limits as used in `tests/phase-eh-browser.test.mjs`. The configuration supplies target, scope, permission, cases, pending and site. Publication also requires destination and scopeDigest. Approval requires an actor and the exact printed package digest. Retesting requires the original digest, destination and a new run ID, a permission bound to the new scope, and a matching new reservation policy.

The target must be an authorized loopback fixture. The CLI never approves a package automatically. The browser test demonstrates the full lifecycle with a controlled HTTP server, synthetic payments and a simulated operator. No real payment or external customer is involved.

## Fixture rule and policy review

The fixture runner binds the approval to the exact reservation policy bytes,
database path, target, scope and cases. Changing any of these requires a new
prepared run. The runner stops transport if the policy changes during execution.

After `prepare`, review each `business_rule_confirmation_required` entry.
Confirm it with
`node scripts/phase-eh-fixture.mjs confirm-rule PRIVATE_CONFIG ACTOR AUTHORIZATION_SHA256 INDEX RULE_SHA256`.
Use the rule digest and index from the reviewed entry. A generic
`resolve-run` cannot confirm a business rule. Once all required entries have
been confirmed and other exceptions resolved, use `approve-run` with the
authorization digest. Fixture actor names are local labels and do not establish
a real merchant's identity.

## Interrupted fixture retests

Use `recover-retest` with the same private configuration and reservation
policy as the original `retest`. A claim that was committed before execution
can resume once. A completed job returns the stored comparison without new
traffic. A job interrupted after execution started is uncertain and cannot
automatically run again. Investigate it before any further action. Legacy
claims without a recovery record cannot be resumed.

## Live fixture progress

After preparing and explicitly approving the exact fixture run, set
`QBE_LOCAL_POLICY` to its private policy file and start
`node scripts/phase-eh-live.mjs --run PRIVATE_CONFIG`. The process prints a
local URL with a session token. Open it on the same machine and keep the URL
private. The page shows processed steps, including failures and steps that
could not be checked. Stop revokes the approval for this exact run.

Use `node scripts/phase-eh-live.mjs --watch PRIVATE_CONFIG` to reopen the
persisted view without sending fixture traffic. A stale running state can
indicate an interrupted process. Monitoring can restart, but interrupted
execution cannot safely resume automatically. Investigate the prior run and
prepare a separately approved run if further execution is needed.

## Financial report values

The report keeps expected, UI and API monetary contexts separate. Known
currencies are displayed with their recorded precision or the standard
currency display precision. Missing currency is shown in minor units.
Unrecorded precision remains unverified. A currency or precision mismatch
cannot be reported as a successful monetary comparison.

## Runtime preflight

On WSL or Linux, `bash scripts/qa-node.sh --resolve` locates the newest
existing Node 24 under `~/.local/opt`. The resolver does not install software
or change shell profiles. Run
`bash scripts/qa-node.sh scripts/qa-runtime-audit.mjs` to inspect the
environment with that persistent installation.

The audit records Node, npm, the lockfile, Playwright, browser executable
presence, Poppler versions and Noto Sans. Missing or mismatched required
components return a nonzero exit code. Browser presence alone does not
establish a successful launch. The full product gate runs this preflight before
starting its suites.

## Integration and fixture evidence verification

Run scripts/verify-integrated-candidate.py with --manifest-sha256 supplied by
an independently controlled source. A locally generated digest verifies
integrity only. The product CI gate reads PRODUCT_INTEGRATED_MANIFEST_SHA.
A different valid commit can be checked with --candidate and is rejected.

New synthetic fixture packages contain evidence provenance version 1. Inspection
checks the complete browser and viewport matrix, each finding's capture
identity, scope and exported PNG bytes. Recreate older synthetic packages that
lack this provenance before approval. An approved receipt digest remains
necessary for publication.

## Distinct synthetic order scenarios

The catalog in fixtures/product-order-scenarios.mjs specifies 20 distinct
scenarios and expected UI/API findings. Run
node --test tests/fixture-order-scenarios.test.mjs for the Chromium observation
check. H-07 in tests/phase-eh-browser.test.mjs runs the full synthetic order
and private delivery flow with Chromium, Firefox and WebKit. Each completed
order logs its expected result, browser outcomes and package digest.

## Fixture audit integrity

Keep the original audit object returned by executeFixtureOrder in the same
process when calling stageDelivery. The audit is bound to the observed
results and capture bytes. Copies, altered observations and altered captures
are rejected. An interrupted or restarted process must perform a separately
authorized audit. Receipt inspection also checks the result matrix and
dashboard counts.
