# Local financial checks

The financial lab runs ECJA-T049–T066 against a private, temporary SQLite
commerce sandbox and a loopback-only read-only HTTP fixture. It never accepts a
merchant URL, sends a payment, or connects to an external service.

Run all cases with

    node scripts/check-ecja-financial.mjs

To select one case and browser, run

    node scripts/check-ecja-financial.mjs --case ECJA-T066 --engine chromium

The default runs Chromium, Firefox and WebKit. Install the Playwright browser
binaries before running. The CLI fails if any selected observation is
unavailable or disagrees with the independent fixed contract.

The test suite checks 18 cases and 20 variants, including tax rounding,
coupon rejection and ordering, discount allocation, shipping thresholds and
five UI/API comparisons. It also introduces one-cent faults in both UI and API
and checks that revision, session and write boundaries fail closed.

The results describe local synthetic fixtures. They do not establish staging
or production behavior, merchant authorization, or coverage of the separate
customer execution gateway. The lab does not issue delivery approvals.
