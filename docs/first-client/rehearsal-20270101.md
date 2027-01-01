# First pilot rehearsal • 2027-01-01

## Decision

Offer a supervised checkout pilot subject to written authorization and a staging access check. No certification, production release decision, real customer or live charge. The browser runner is independent of Workstation. The official delivery sign-off path remains unverified. Aster was built locally from Sites commit e8bf1a43bf6b6564ba7e58d89439ddbed7da64f8 with both D1 migrations. Folio is an independent, locally authored cart fixture with a review screen. External merchant validation is pending.

## Operator checklist

1. Send Checkout-QA-Services.pdf and Aster-Checkout-Audit.pdf. Offer Pilot first at EUR 95 for one guest path in Chromium, two widths, three business days. Standard EUR 195, two paths, two browsers, five days. Release EUR 325, three paths, two browsers, seven days. Confirm final price, invoicing, due date and acceptance in writing.
2. Collect Pilot-Brief.pdf and written approval. Verify the representative, domain control, build, permitted actions and deletion date. Provision isolated temporary access. Stop if scope changes or real data appears.
3. Reconcile price rules before the run. Open fresh sessions, record build, browser, viewport, expected vs actual cents, steps and screenshots. Test one and two units, reload, return to one and stop before order submission. Never enable fault controls on client stores.
4. Review all failures manually, preserve blocked checks separately and redact evidence. Verify recipient, PDF totals, links and attachment contents. Obtain review approval before private delivery. Never substitute demo evidence for client results.
5. Offer one retest for up to two findings requested within seven days, due within two business days after access. Record build and disposition. Revoke access and delete evidence on schedule.

## Rehearsal handoff

The seven-field PDF round trip used synthetic values. The demo report and recording document a seeded EUR 1 discrepancy, removed by disabling the flag. No customer receipt was simulated as a signature. The report is standalone and the preview's existing sandbox run was ineligible for delivery.

## Browser results

chromium 158.0.8127.0 390 Aster PASS: add / increase / reload / decrease / simulated mismatch detected / reset / checkout / required fields
chromium 158.0.8127.0 390 Folio PASS: add / increase / reload / review / width
chromium 158.0.8127.0 1440 Aster PASS: add / increase / reload / decrease / simulated mismatch detected / reset / checkout / required fields
chromium 158.0.8127.0 1440 Folio PASS: add / increase / reload / review / width
firefox 162.0.1 390 Aster PASS: add / increase / reload / decrease / simulated mismatch detected / reset / checkout / required fields
firefox 162.0.1 390 Folio PASS: add / increase / reload / review / width
firefox 162.0.1 1440 Aster PASS: add / increase / reload / decrease / simulated mismatch detected / reset / checkout / required fields
firefox 162.0.1 1440 Folio PASS: add / increase / reload / review / width

## Native lab suite

ℹ tests 28
ℹ suites 0
ℹ pass 28
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 842.09935

## Demo checksums

4c20bd92c086a56c6985dc03b96b75a8935a92620a760577a07c115643534085  Aster-Checkout-Audit.pdf
1d2a2fcf8b477773b5b51ee1088929ad107b5b8ad08ac3b2e24a3f71fda7a72e  Checkout-QA-Services.pdf
3aff7fbc505ec304d9898b600ed7aab5063de69c7a88755f78551a869b8a82db  Pilot-Brief.pdf
e5e6115fc9c6a4066835d370687b490fc1eecf304ee124104be1d4848a98dcec  Aster-Walkthrough.mp4
8ea7bad924a44eaf0ff5edbd84dc08b473c8b9d09b79ac1562243a567dae673d  pilot.py
f213620e112fce58ab2eed870be83d1bcb62860753f9cd5920111fcb6e0b78e3  paper.html
