# QA-COMPETITIVE-ADVANTAGE-TB

Status: proposed; implementation starts with isolated coverage ledger. No main, CP-102, publishing, paid APIs, external customer execution or scheduled jobs. Existing fixture gateway and atomic reservations remain mandatory. No production authorization changes.

## Evidence and gaps
- `scripts/discover-site.mjs`: Shopify/WooCommerce detection, limited selector candidates, review required; extend rather than replace. Existing fixture-only gateway must remain.
- `triage.mjs`: unexpected/flaky extraction; optional paid AI gated by environment; offline classification is the target, not paid AI.
- `playwright.config.ts`: trace/video/screenshots already enabled; Firefox/WebKit limited to checkout/pricing specs; broaden only with evidence.
- `package.json`: axe-core and Playwright installed; README describes crawl, API, visual, performance, accessibility, login and reports. These are documented, not all independently certified in this audit.

## Market references
- https://www.qawolf.com/education/software-testing-services — parallel functional, accessibility, visual and cross-browser testing.
- https://www.checklyhq.com/product/start-monitoring-with-playwright/ — reusable specs and diagnostics.
- https://bugbug.io/blog/test-automation/self-healing-test-automation/ — transparent reusable flows and locator maintenance.
- https://www.mabl.com/active-coverage — test generation, triage and recovery.
- Fiverr, Upwork, Testlio, BrowserStack: further listing-level verification required; do not assert parity.

## Work packages
| TB | Scope | Implementation | Acceptance test |
|---|---|---|---|
| 001 | Baseline inventory | Map existing specs, guards and evidence; no duplicate implementation | Every claim linked to file and test; unknown remains unknown |
| 002 | Coverage ledger | Map approved requirements to test outcomes per browser; distinguish blocked/skipped/untested | Duplicate runs cannot inflate coverage; missing requirements remain visible |
| 003 | Discovery graph | Bounded same-origin read-only crawl; classify pages and candidate journeys | Loopback fixtures with cycles, redirects and off-origin links; zero unauthorized requests |
| 004 | Platform adapters | Extend Shopify/WooCommerce signals to Magento, PrestaShop and generic | Five fixture families; conflicting signals yield unknown |
| 005 | Test planner | Generate reviewable scenarios from discovered capabilities and approved rules | No inferred price or consent; deterministic output and explicit missing oracle |
| 006 | Journey expansion | Search, filters, variants, stock, cart, account and checkout boundary | Healthy and injected-fault fixtures per journey; no order submission |
| 007 | Financial expansion | Integer minor units, currency precision, coupons, rounding, shipping and refunds | Boundary and combinatorial cases; UI/API mismatch caught; refund simulation only |
| 008 | Payment simulation | Local fake gateway with decline, timeout and idempotency | No external payment traffic; duplicate request does not create second simulated order |
| 009 | Failure triage | Offline evidence-based classification with abstention | Labeled holdout cases; assertion failures never auto-dismissed |
| 010 | Selector resilience | Candidate fingerprints, confidence and approval; no assertion changes | Renamed element recovered in fixture; ambiguous or wrong target blocked |
| 011 | Evidence bundle | Link existing traces/videos/screenshots to findings; redact secrets | Injected tokens absent from exports; hashes and run identity verified |
| 012 | Accessibility | Extend existing axe and keyboard checks; manual checklist | Injected focus trap and label defect detected; no compliance certification |
| 013 | Performance | Extend LCP CLS TTFB with controlled repeat runs and network conditions | Injected latency detected; lab metrics distinguished from field metrics |
| 014 | Visual regression | Extend existing baseline system with approved masks and device matrix | Injected layout change detected; no automatic baseline acceptance |
| 015 | Localization | Locale, currency, text overflow and RTL fixtures | Known locale mismatches detected; unknown translation quality marked manual |
| 016 | Exploratory UX | Guided human tasks and evidence capture | Operator can record steps, expected, actual and impact; no invented findings |
| 017 | Developer handoff | Offline JSON/CSV/Markdown tickets with reproduction and evidence | Stable IDs, redaction and duplicate prevention; no external publishing |
| 018 | Retest | Compare scoped revisions and preserve historical outcomes | Fixed, recurring, new and untested distinguished |
| 019 | Monitoring design | Reuse approved tests with local opt-in schedules and budget gates | No schedule activated; simulated quota exhaustion blocks execution |
| 020 | Commercial benchmark | Blind healthy/faulted fixtures, operator timing and coverage report | Report measured precision/recall, minutes and limitations; real pilot remains open |

## Release gates
Run Node unit contracts locally, then existing regression suite and guarded Playwright fixture tests. No CI dispatch until zero-cost eligibility and workflow side effects verified. Every new feature requires healthy and injected-fault cases, actual logs, and rollback instructions. No coverage claims based on planned tests. Target metrics are hypotheses, not current results. Real devices and real customer delivery remain unverified. Human approval required for scope, business oracles, ambiguous selectors, findings and delivery.


## Certification record
TB-007 and TB-008: PASS for synthetic local fixture scope, CI 51248646705; artifact 17626994283 visually inspected, 1/1 executed, no undefined, financial mismatch visible. No real payment or customer execution.


TB-009: PASS for deterministic offline classification, scoped grouping and synthetic dashboard/PDF integration. CI 51249873342; artifact 17627047883, both triage pages visually inspected. Root causes remain hypotheses; no customer execution.


TB-010: PASS within synthetic guarded browse runner scope; CI 51250342827. Explicit origin/path/case/selector approval, ambiguous and wrong targets blocked; no assertion changes. Other runners not certified for selector recovery.

TB-011: PASS for synthetic text redaction, private media integrity metadata and staged HTML/PDF delivery; CI 51251057878. Raw media remains private; no automatic pixel redaction or universal leak guarantee.

TB-012 PASS (synthetic scope): CI 51259805877, guarded browse and checkout fixture, axe label defect and keyboard trap, live browse runner to staged PDF. Manual review remains necessary; no WCAG certification.

TB-013 PASS (synthetic guarded Chromium scope): CI 51260939074, 84/84 regression tests; bounded gateway response latency, repeated LCP/CLS/TTFB, approved threshold exceedance in staged PDF. Reused context, no upstream bandwidth throttling or field data.

TB-014 PASS (synthetic guarded Chromium scope): CI 51262308475, 87/87 tests; desktop/mobile pixel changes, approved masks, private scoped baselines, reservation exhaustion, foreign baseline rejection and staged PDF. Legacy visual runner and physical devices not certified.

TB-015 PASS (synthetic scope): CI 51263377676, 92/92; four locales, RTL, currency formatting, overflow, reserved discovery to private PDF and foreign observation rejection. Translation quality remains manual.
