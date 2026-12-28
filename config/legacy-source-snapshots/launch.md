# First paid pilot — launch contract

Baseline: 93c91921c0a4e9c40acd49fe338b0af9c8c1491d. Latest baseline CI not verified (no push/PR runs or combined statuses returned). Historical acceptance run 50445828075 succeeded; PR 68 head runs 50902928267–269 succeeded, but smoke can SKIP_ENV. Do not equate historical green CI with current release readiness.

## Offer (proposed, not market validated)
Sell a bounded QA service, not SaaS access: EUR 99 introductory paid staging audit, one agreed guest checkout journey, desktop and emulated mobile, human-reviewed findings with reproduction steps, evidence and coverage exclusions, private PDF/HTML and one retest of confirmed findings within seven days of delivery if fixes are available. Quote extra scope separately. No promise of finding bugs or full coverage. No live payments, real orders, penetration testing or compliance certification. Delivery target two business days after complete approved intake; confirm capacity before accepting.

## Release gates in order
- L01: certify exact launch HEAD, inspect CI job steps and distinguish skips from passes. Run real loopback Chromium smoke, checkout, report and privacy regressions; test negative fixtures.
- L02: rehearse approved synthetic client from intake through preflight, private run, manual triage, PDF and receipt; measure operator time and verify no customer evidence in public GitHub or Pages.
- L03: produce sanitized synthetic sample report and customer-facing intake with scope, authorization, expected prices/SKU, environment, exclusions and secure credential exchange. No credentials in forms or public repo.
- L04: publish service listing only after L01–L03; validate price with actual inquiries; owner approves publication, payment terms and applicable invoicing/tax arrangements.
- L05: accept first consenting paid customer; private staging only; use existing QA_ENGAGEMENT_RUNBOOK.md. Review evidence before delivery. Record revenue, fees, direct cost, operator minutes and refund/rework.
- L06: retain TB-015 external acceptance as pending until QA_PILOT_PROTOCOL.md criteria actually met. A clean paid audit may be commercially successful without satisfying defect/retest acceptance.

## Stop conditions
Missing consent, unresolved target/scope, unsafe write, public evidence exposure, unapproved paid API, runner failure, unverified report or mixed customer data: stop and resolve. Never mark blocked tests passed. No changes to main. No additional paid services without approval.

## Measurement
Track qualified inquiries, quotes, paid engagements, delivery time, operator minutes, defects confirmed/rejected, retest time, revenue minus fees and direct costs. First sale is not proof of repeatable profitability.
