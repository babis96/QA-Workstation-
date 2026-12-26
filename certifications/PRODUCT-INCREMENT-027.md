# Product increment 027

The local engineering register contains 19/92 verified, 29 partial, 37 open
and 7 blocked checkpoints. No imported FIX task has received independent
verification.

FIX-008-02 now defines 20 distinct synthetic scenarios across ten storefront
themes and four routes. The scenarios cover healthy results and independent
UI/API total and stock mismatches. Each has explicit expected findings.
A Chromium-only test obtained two observations per source and checked the
actual findings. Its diagnostic output contains a SHA-256 observation receipt
for each scenario.

H-07 now runs the distinct scenarios through the existing order, approval,
three-browser audit, PDF staging and private publication flow. It records
the expected and actual outcomes and the package digest for each order.
The full H-07 run remains unverified because Firefox and WebKit are absent.
The synthetic observation receipts do not certify customer delivery.

The selected local run passed 102 named tests in 35 suites. Three browser
suites containing 11 tests were not run. The actual TAP, stderr and hashes
are in PRODUCT-INCREMENT-027-selected.txt. All 25 Python tests passed.
