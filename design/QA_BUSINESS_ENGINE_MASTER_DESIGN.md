# QA Business Engine — Master Design v0.1
Date: 2026-12-22. Design only; no runtime changes, campaigns, payments or customer scans authorized.

## Mission and baseline
Target EUR 1,000 monthly gross revenue with zero upfront spend and minimal operator time. Mature target 3–5 hours/week; not a forecast. Existing QA Workstation README and design/QA_WORKSTATION_ACCEPTANCE.md describe fixture certification 14/15, evidence commit 86898411ed69f3494ab2f3f213dedaa76eee570f, run 50445828075. TB-015 remains open. Existing checkout, manual QA, pricing, cross-browser, API, local sandbox, client export and engagement/preflight must be reused. Public repo must never contain real client data. Full inventory of other branches/master designs is a prerequisite, not completed by this document.

## Market evidence
Observed advertised prices, not realized revenue or representative sampling:
- $25 quick eShop QA: https://www.fiverr.com/morgan_gittens/qa-test-your-ecommerce-website-for-bugs-checkout-and-usability
- $30 Shopify store check: https://www.fiverr.com/filippestrikov/test-your-shopify-store-and-find-bugs-before-launch
- $20/50/100 QA packages: https://www.fiverr.com/veltrixdigita/do-website-testing-qa-testing-usability-testing-and-web-app-testing
- $90 Shopify review: https://www.fiverr.com/edoardoizzo/review-your-shopify-website-and-suggest-improvements
- $295 technical audit: https://www.fiverr.com/francesco_ifg/create-or-redesign-ecommerce-website-on-shopify
- $350 UX/CRO: https://www.fiverr.com/invictus37/conduct-cro-and-ux-audit-on-your-shopify-ecommerce-website
Pilot SKU: EUR99 fixed scope, 5 public page types, approved cart/checkout to agreed stop, desktop/mobile emulation and three browser engines where applicable, PDF, one retest. No real orders, security probing, compliance certification, guaranteed conversion uplift or unlimited revisions. EUR49/month monitoring, EUR149/month agency bundle only after measured capacity. Prices hypotheses; test willingness to pay. 11 audits = EUR1089; 21 subscriptions = EUR1029; 8 x 99 + 5 x 49 = EUR1037. Fees, tax, electricity and operator time excluded. At 0.5% conversion 2200 eligible approaches for 11 sales; at 0.1% 11000; at 2% 550. No conversion assumed as evidence. Prioritize inbound/agency partnerships over mass contact. Track actual minutes including sales, support, maintenance, taxes and failed jobs. Stop scaling if contribution margin or hours target fails.

## Discovery sources
Common Crawl https://commoncrawl.org/ and https://index.commoncrawl.org/ : free archive; start with indexed snapshots, WAT metadata and limited samples, avoid multi-TB downloads. HTTP Archive https://httparchive.org/ : candidate technology data, verify dataset license and query costs before enabling; no paid BigQuery. Merchant opt-in lists, public business directories and agency portfolios only after reuse terms check. Public availability is not permission for marketing. Store domain, source URL, snapshot date, license review, country confidence and platform evidence. Do not collect personal contacts by default. Target 1000 unique candidate domains offline, then 10000 if precision >=90% on labelled sample and zero incremental cost. No live scan without scope policy approval; archive-only mode is default. No bypass of access restrictions.

## Architecture
Local TypeScript/Node service, SQLite with migrations and foreign keys, existing Playwright worker and report exporter behind typed adapter. Separate business database from customer evidence; secrets outside Git; public repository only synthetic fixtures. Entities: Domain, SourceObservation, PolicyVersion, Consent, Suppression, Lead, Finding, Offer, Order, PaymentEvent, Tenant, Engagement, ScopeRevision, Job, Run, Evidence, Delivery, Subscription, TimeEntry, AuditEvent. Every transition records timestamp, actor, correlation ID and policy version. Order: draft -> accepted -> payment_pending -> paid -> scope_pending -> authorized -> queued -> running -> review -> delivered -> closed; blocked/refunded/cancelled explicit. Lead: discovered -> qualified -> eligible -> approved -> contacted -> responded -> converted or suppressed. Suppression overrides all channels. Payment webhook never grants testing permission. Local operator UI: pipeline, exception desk, order queue, coverage, revenue, time, policy status, kill switch. No always-on hosting required initially; no promise of 24/7 service.

## Legal policy matrix
Primary EU framework: https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=celex:32002L0058 Article 13; GDPR https://eur-lex.europa.eu/eli/reg/2016/679/oj. EDPB legitimate interest guidance https://www.edpb.europa.eu/system/files/2026-11/edpb_guidelines_202401_legitimateinterest_v2_en.pdf. Secondary research leads only: https://kreal51.com/blog/b2b-cold-email-law-eu and https://bebop.ai/guides/find-decision-makers-in-europe. Country-level primary legal review is NOT complete. No legal authorization inferred from this matrix. All channels default DENY for unsolicited marketing until verified and approved, including phone, email, DM and contact forms. Inbound replies and consented communications only after purpose/channel validation. France professional relevance exception is a research candidate, not an enabled rule. Germany, Spain, Poland and Netherlands have restrictive rules/exceptions requiring primary review. Italy and Greece require local regulator review before activation. Country-specific register and official authority starting points:
- Austria: https://dsb.gv.at/ — email DENY; phone DENY; DM DENY pending primary review.
- Belgium: https://dataprotectionauthority.be/ — email DENY; phone DENY; DM DENY pending primary review.
- Bulgaria: https://cpdp.bg/ — email DENY; phone DENY; DM DENY pending primary review.
- Croatia: https://azop.hr/ — email DENY; phone DENY; DM DENY pending primary review.
- Cyprus: https://dataprotection.gov.cy/ — email DENY; phone DENY; DM DENY pending primary review.
- Czechia: https://uoou.gov.cz/ — email DENY; phone DENY; DM DENY pending primary review.
- Denmark: https://datatilsynet.dk/ — email DENY; phone DENY; DM DENY pending primary review.
- Estonia: https://aki.ee/ — email DENY; phone DENY; DM DENY pending primary review.
- Finland: https://tietosuoja.fi/ — email DENY; phone DENY; DM DENY pending primary review.
- France: https://cnil.fr/ — email DENY; phone DENY; DM DENY pending primary review.
- Germany: https://bfdi.bund.de/ — email DENY; phone DENY; DM DENY pending primary review.
- Greece: https://dpa.gr/ — email DENY; phone DENY; DM DENY pending primary review.
- Hungary: https://naih.hu/ — email DENY; phone DENY; DM DENY pending primary review.
- Ireland: https://dataprotection.ie/ — email DENY; phone DENY; DM DENY pending primary review.
- Italy: https://garanteprivacy.it/ — email DENY; phone DENY; DM DENY pending primary review.
- Latvia: https://dvi.gov.lv/ — email DENY; phone DENY; DM DENY pending primary review.
- Lithuania: https://vdai.lrv.lt/ — email DENY; phone DENY; DM DENY pending primary review.
- Luxembourg: https://cnpd.public.lu/ — email DENY; phone DENY; DM DENY pending primary review.
- Malta: https://idpc.org.mt/ — email DENY; phone DENY; DM DENY pending primary review.
- Netherlands: https://autoriteitpersoonsgegevens.nl/ — email DENY; phone DENY; DM DENY pending primary review.
- Poland: https://uodo.gov.pl/ — email DENY; phone DENY; DM DENY pending primary review.
- Portugal: https://cnpd.pt/ — email DENY; phone DENY; DM DENY pending primary review.
- Romania: https://dataprotection.ro/ — email DENY; phone DENY; DM DENY pending primary review.
- Slovakia: https://dataprotection.gov.sk/ — email DENY; phone DENY; DM DENY pending primary review.
- Slovenia: https://ip-rs.si/ — email DENY; phone DENY; DM DENY pending primary review.
- Spain: https://aepd.es/ — email DENY; phone DENY; DM DENY pending primary review.
- Sweden: https://imy.se/ — email DENY; phone DENY; DM DENY pending primary review.
- Norway: https://datatilsynet.no/ — email DENY; phone DENY; DM DENY pending primary review.
- Iceland: https://personuvernd.is/ — email DENY; phone DENY; DM DENY pending primary review.
- Liechtenstein: https://datenschutzstelle.li/ — email DENY; phone DENY; DM DENY pending primary review.
- Switzerland: https://edoeb.admin.ch/ — email DENY; phone DENY; DM DENY pending primary review.
- UK: https://ico.org.uk/ — email DENY; phone DENY; DM DENY pending primary review.
For each country record statutory text, regulator guidance, recipient type, sender/recipient jurisdiction, prior consent, existing-customer exception, phone register, identification, opt-out, evidence, expiry and reviewer. Unknown country or policy blocks outreach. No automated calls, bulk sending, purchased lists, circumvention or marketing disguised as security notification. GDPR access/deletion process and minimal suppression record; retention proposed 30 days unqualified leads, 90 days inactive leads, customer evidence per contract, statutory invoices separately. Review with qualified Italian adviser before sales; zero upfront software spend does not eliminate tax, registration or legal obligations.

## Passive QA and score
Archive findings labelled historical; live checks only with appropriate permission and bounded scope. Default max 5 pages, one concurrent request per host, 5 seconds between requests, no retries on access denial, no form submissions, cart writes, login, vulnerability scans or load tests. Respect robots and terms; robots is not consent. SSRF guard blocks private/link-local addresses and revalidates redirects/DNS. Score 0–100: verified finding 30, product fit 25, freshness 15, evidence quality 15, expected delivery effort 15. Eligibility is independent boolean gate, never inferred from score. Require repeat observation before commercial claim; no estimated lost sales. Unknowns remain unknown.

## Payments and delivery
Initially manual invoice/bank transfer or hosted payment provider after verifying local eligibility and fee schedule; no upfront subscription, no card storage. Payment processing fees from revenue only if accepted. No automatic charge without explicit subscription authorization. Webhook signature and event uniqueness, currency/amount/order matching, refund reconciliation. Private local evidence and export; use existing receipt and approval gates. Client can cancel monitoring; stop all jobs on permission expiry. No client portal on public GitHub Pages.

## Implementation backlog
Each phase depends on preceding phase unless explicitly isolated; no outreach or live execution until compliance and authorization gates pass. Each TB must have owner, test command, fixture, expected result, actual evidence, commit and rollback. Generic gates below are minimum; implementer must derive feature-specific assertions before coding.

### Foundation

| TB | Deliverable | Acceptance gate |
|---|---|---|
| QBE-001 | Inventory existing master design, branches and interfaces; map overlaps, never duplicate QA execution | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-002 | Define SKU scope, exclusions, delivery promise and refund terms | Schema validation, replay and failure-path test; no external side effects |
| QBE-003 | Build local-first architecture and threat model | Operator review of measured output and documented blocked cases |
| QBE-004 | Define tenant data model and migration strategy | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-005 | Implement zero-spend budget guard and capacity limits | Schema validation, replay and failure-path test; no external side effects |

### Discovery

| TB | Deliverable | Acceptance gate |
|---|---|---|
| QBE-006 | Common Crawl index import with provenance and terms review | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-007 | HTTP Archive technology dataset adapter with free-query budget guard | Schema validation, replay and failure-path test; no external side effects |
| QBE-008 | Opt-in merchant and agency directory import with license checks | Operator review of measured output and documented blocked cases |
| QBE-009 | Canonical domain deduplication and redirect normalization | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-010 | Shopify/WooCommerce/PrestaShop detection with confidence | Schema validation, replay and failure-path test; no external side effects |
| QBE-011 | Country and language inference with unknown state | Operator review of measured output and documented blocked cases |
| QBE-012 | Domain freshness, closed-store and duplicate rejection | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-013 | Offline benchmark of 1000 domains with 100 manually labelled examples | Schema validation, replay and failure-path test; no external side effects |

### Passive QA

| TB | Deliverable | Acceptance gate |
|---|---|---|
| QBE-014 | Separate archive-only analysis from authorized live QA | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-015 | Permission and robots policy gate for any live automated access | Schema validation, replay and failure-path test; no external side effects |
| QBE-016 | Bounded public-page GET/HEAD adapter with stop on 401/403/429 | Operator review of measured output and documented blocked cases |
| QBE-017 | Detect broken same-origin links and image failures from permitted pages | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-018 | Detect layout overflow and public-page accessibility signals | Schema validation, replay and failure-path test; no external side effects |
| QBE-019 | Capture reproducible evidence, redact identifiers and expire stale evidence | Operator review of measured output and documented blocked cases |
| QBE-020 | False-positive verification and duplicate finding clustering | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-021 | Lead score based on verified issue, fit, freshness and delivery effort | Schema validation, replay and failure-path test; no external side effects |

### Compliance

| TB | Deliverable | Acceptance gate |
|---|---|---|
| QBE-022 | Country policy registry with official legal source, date and reviewer | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-023 | Consent ledger with purpose, channel, recipient and proof | Schema validation, replay and failure-path test; no external side effects |
| QBE-024 | Suppression list and withdrawal propagation | Operator review of measured output and documented blocked cases |
| QBE-025 | GDPR data inventory, lawful basis, notices and retention | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-026 | Country/channel eligibility decision with default deny | Schema validation, replay and failure-path test; no external side effects |
| QBE-027 | Manual phone call workflow with national opt-out register checks | Operator review of measured output and documented blocked cases |
| QBE-028 | No tracking pixels, guessed addresses, scraped personal emails or unsolicited bulk messaging | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-029 | Legal policy expiry and regression tests | Schema validation, replay and failure-path test; no external side effects |

### CRM and sales

| TB | Deliverable | Acceptance gate |
|---|---|---|
| QBE-030 | Lead lifecycle and source provenance | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-031 | Offer templates localized to Greek, English and Italian | Schema validation, replay and failure-path test; no external side effects |
| QBE-032 | Evidence-linked draft only; no automatic sending until eligibility and approval | Operator review of measured output and documented blocked cases |
| QBE-033 | Inbound free audit request form and consent capture | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-034 | Agency referral workflow and permission-based newsletter | Schema validation, replay and failure-path test; no external side effects |
| QBE-035 | Quote generation with scope and price version | Operator review of measured output and documented blocked cases |
| QBE-036 | Order state machine and cancellation/refund policy | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-037 | Hosted payment link adapter with manual bank-transfer fallback | Schema validation, replay and failure-path test; no external side effects |
| QBE-038 | Signed webhook verification, replay protection and idempotency | Operator review of measured output and documented blocked cases |
| QBE-039 | Invoice and tax metadata export; accountant approval gate | Positive fixture plus deliberately failing negative fixture; evidence recorded |

### Onboarding

| TB | Deliverable | Acceptance gate |
|---|---|---|
| QBE-040 | Customer identity and domain authority verification | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-041 | Scope questionnaire and staging/production permissions | Schema validation, replay and failure-path test; no external side effects |
| QBE-042 | Reuse existing new-engagement and preflight scripts | Operator review of measured output and documented blocked cases |
| QBE-043 | Platform adapter selector discovery and confidence gate | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-044 | Business rule questionnaire for tax, shipping, coupons and rounding | Schema validation, replay and failure-path test; no external side effects |
| QBE-045 | Secret references, least privilege and expiry | Operator review of measured output and documented blocked cases |
| QBE-046 | Generate versioned checkoutScope and pricing profiles | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-047 | Exception desk for unresolved selectors or missing permissions | Schema validation, replay and failure-path test; no external side effects |

### Execution and delivery

| TB | Deliverable | Acceptance gate |
|---|---|---|
| QBE-048 | Queue with per-tenant limits, retries and kill switch | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-049 | Reuse existing Playwright suites and API GET/HEAD contracts | Schema validation, replay and failure-path test; no external side effects |
| QBE-050 | Risk-based test selection and coverage manifest | Operator review of measured output and documented blocked cases |
| QBE-051 | Financial oracle using integer cents and approved rules | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-052 | Cross-browser matrix and reproducibility checks | Schema validation, replay and failure-path test; no external side effects |
| QBE-053 | Sandbox-only payment and CRM tests unless separately authorized | Operator review of measured output and documented blocked cases |
| QBE-054 | Evidence sanitization and finding confidence | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-055 | Reuse atomic client-report exporter and SHA-256 receipt | Schema validation, replay and failure-path test; no external side effects |
| QBE-056 | Human approval of findings and screenshot publication | Operator review of measured output and documented blocked cases |
| QBE-057 | Private delivery and receipt acknowledgement | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-058 | Retest workflow with baseline comparison | Schema validation, replay and failure-path test; no external side effects |
| QBE-059 | TB-015 actual consenting customer pilot; never fixture-certified | Operator review of measured output and documented blocked cases |

### Recurring revenue

| TB | Deliverable | Acceptance gate |
|---|---|---|
| QBE-060 | Subscription consent, renewal terms and cancellation | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-061 | Scheduled regression with approved scope and expiry | Schema validation, replay and failure-path test; no external side effects |
| QBE-062 | Change detection and baseline versioning | Operator review of measured output and documented blocked cases |
| QBE-063 | Alert deduplication and monthly summary | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-064 | Payment failure and pause workflow | Schema validation, replay and failure-path test; no external side effects |
| QBE-065 | Client retention and referral requests only when permitted | Operator review of measured output and documented blocked cases |
| QBE-066 | Capacity planning, time tracking and unit economics | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-067 | Self-improvement backlog based on recurring manual exceptions | Schema validation, replay and failure-path test; no external side effects |

### Release

| TB | Deliverable | Acceptance gate |
|---|---|---|
| QBE-068 | End-to-end local fake merchant, fake payment and fake inbox scenario | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-069 | Adversarial privacy, cross-tenant and SSRF tests | Schema validation, replay and failure-path test; no external side effects |
| QBE-070 | Crash recovery and backup/restore drills | Operator review of measured output and documented blocked cases |
| QBE-071 | Measure pilot acquisition, delivery time and paid conversion | Positive fixture plus deliberately failing negative fixture; evidence recorded |
| QBE-072 | Release gate and operator runbook | Schema validation, replay and failure-path test; no external side effects |

## Release and business gates
G0: existing design inventory and regression baseline; G1: 1000 offline candidates, >=90% platform precision on 100 labelled examples; G2: zero unauthorized communications in policy tests, including unknown country and revoked consent; G3: 20 synthetic orders with duplicate webhooks and cross-tenant attempts, zero duplicate deliveries or data leaks; G4: actual consenting customer pilot TB-015, private evidence and feedback; G5: 10 paid orders with median operator delivery <=60 min, track all acquisition/admin time; G6: 5 recurring customers, measure churn and support over 2 months; G7: EUR1000 gross/month and <=20 operator hours/month for 3 months before calling business model validated. No fabricated results. Stop on any privacy incident, unauthorized action or spend. 
## Schedule
Weeks 1–2 inventory, pilot SKU, offline discovery; weeks 3–4 compliance review and inbound acquisition; weeks 5–6 order/onboarding integration; weeks 7–8 delivery and real pilot; weeks 9–12 recurring monitoring and measured optimization. Dates are targets contingent on customers and legal review.
## Open decisions
Actual payment provider, Italian tax status, country-specific legal approval, full existing branch inventory, real market conversion, actual client pilot and capacity are unresolved. No paid service or external action authorized. This is a preliminary design backlog, not legal certification or implemented software.

# Product contract ECJA-099 — one-off Customer Journey Audit (design extension)
Status: design only, 2026-12-22. Supersedes conflicting pilot SKU scope in v0.1 for this product only; QBE-001–072 remain intact. No implementation or external actions. Existing QA Workstation acceptance and TB-015 remain mandatory.

## Offer and limits
EUR99 one-off target consumer-facing price; confirm VAT treatment and invoicing before sale. One domain, one storefront language/currency, one approved environment, up to 30 representative URLs, five SKUs, three journeys, Chromium/Firefox/WebKit, four viewport presets (360x800, 390x844, 768x1024, 1440x900). Browser/device emulation is not physical-device certification. Risk-based matrix, not full Cartesian product: homepage/category/product/cart/checkout smoke on all engines; responsive checks on Chromium four viewports; critical journeys on all engines; financial and API cases only where approved. Target delivery 72 hours after complete authorized onboarding; one scoped retest requested within 30 days. No guaranteed bug count, sales uplift, compliance certification, penetration testing, production payment, unlimited pages or fixes. No subscription upsell required. If no bugs found, deliver evidence and limitations. No unsupported promises before real pilot.

## Platform support tiers
Launch candidates Shopify hosted storefront and WooCommerce standard themes; both require adapter certification on at least 3 independently configured authorized stores/fixtures each and real pilot evidence before advertising support. Next PrestaShop, Magento/Adobe Commerce, BigCommerce, Shopware, OpenCart, Wix Stores, Squarespace Commerce, custom/headless: research-only until same gate. Hosted checkout or third-party domain requires explicit scope and safe stop. Adapter interface detect(snapshot)->confidence/evidence; discover(scope)->candidate selectors; validate(journey)->verified plan; execute(plan)->existing runner contract. Prefer semantic roles, labels, stable data attributes; fallback selectors only after verification. No CAPTCHA bypass, bot evasion, guessed credentials or hidden endpoints. Unknown platform or ambiguous selectors route to eligibility rejection/manual exception before payment. Locale/currency parsing explicit; no inferred VAT rules.

## Purchase and onboarding
Landing page explains fixed scope, sample synthetic PDF, exclusions, delivery clock, cancellation/refund, data processing and contact. Customer submits URL, business identity, authority attestation plus domain verification (approved DNS token or business email verification plus documented authority), language, currency, environment, test account optional, shipping region, approved actions, checkout stop, permitted domains, rate cap, expiry, coupon and tax rules optional. Preflight checks eligibility only within granted scope; no live scan before authorization. Present coverage preview and blocked items before acceptance/payment. Order state and payment adapter reuse QBE; payment is not permission. Hosted checkout or manual transfer; no card storage. If required scope unavailable, decline before charge; after payment pause and offer agreed refund or reduced scope with explicit acceptance. No automatic live form submissions or actual orders. Retest uses same authorization or renewed scope. Customer support asynchronous; no mandatory calls.

## Test model and catalogue
Each case has ID, applicability, scope revision, preconditions, steps, expected oracle, actual observation, status PASS/FAIL/BLOCKED/NOT_APPLICABLE/INCONCLUSIVE, browser/version/viewport, timestamp, evidence references, severity and confidence. Catalogue below is bounded, not a claim of exhaustive coverage of every merchant feature. Tests with unknown business rules are blocked, not failed. All expected behavior derives from approved rules, standards or unambiguous functional invariants. Each case must have a positive fixture and a fault-injected negative fixture before certification; performance uses controlled slow/normal fixtures. Every blocked case appears in report denominator separately. 
### Navigation and discovery
| Case | Assertion | Preconditions / evidence |
|---|---|---|
| ECJA-T001 | Home loads and primary navigation visible | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T002 | Category links resolve | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T003 | Breadcrumb matches category | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T004 | Search known product | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T005 | Search no results | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T006 | Search Unicode and whitespace | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T007 | Filter single facet | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T008 | Filter combination | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T009 | Clear filters | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T010 | Sort price ascending and descending | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T011 | Pagination or infinite scroll | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T012 | Back navigation preserves context | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |

### Product detail
| Case | Assertion | Preconditions / evidence |
|---|---|---|
| ECJA-T013 | Product title and price visible | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T014 | Primary image loads | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T015 | Gallery navigation | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T016 | Variant selection updates SKU | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T017 | Unavailable variant cannot be purchased | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T018 | Quantity minimum | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T019 | Quantity maximum per approved rule | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T020 | Price and currency consistency | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T021 | Sale price and original price semantics | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T022 | Product availability consistency | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T023 | Product link canonical consistency | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T024 | Add-to-cart acknowledgement | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |

### Cart
| Case | Assertion | Preconditions / evidence |
|---|---|---|
| ECJA-T025 | Add approved SKU | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T026 | Add second SKU | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T027 | Change quantity | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T028 | Remove line | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T029 | Empty cart state | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T030 | Cart persistence in same session | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T031 | Variant identity retained | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T032 | Subtotal equals line sum | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T033 | Currency consistent | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T034 | Duplicate clicks do not duplicate unintended quantities | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T035 | Cart error recovery | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T036 | Cart-to-checkout navigation | Approved journey and test session; trace and screenshot; no live submission |

### Checkout
| Case | Assertion | Preconditions / evidence |
|---|---|---|
| ECJA-T037 | Guest checkout availability | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T038 | Approved account checkout if credentials provided | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T039 | Required fields visible | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T040 | Keyboard navigation | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T041 | Shipping country selection | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T042 | Shipping method selection | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T043 | Billing and shipping distinction | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T044 | Order summary matches cart | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T045 | Payment methods visible | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T046 | Final submission boundary enforced | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T047 | Back navigation retains permitted state | Approved journey and test session; trace and screenshot; no live submission |
| ECJA-T048 | Session expiry recovery | Approved journey and test session; trace and screenshot; no live submission |

### Financial
| Case | Assertion | Preconditions / evidence |
|---|---|---|
| ECJA-T049 | Quantity multiplication | Approved rule and integer-minor-unit expected value; UI/API evidence where authorized |
| ECJA-T050 | Coupon valid | Approved rule and integer-minor-unit expected value; UI/API evidence where authorized |
| ECJA-T051 | Coupon invalid | Approved rule and integer-minor-unit expected value; UI/API evidence where authorized |
| ECJA-T052 | Coupon expiry per approved fixture | Approved rule and integer-minor-unit expected value; UI/API evidence where authorized |
| ECJA-T053 | Coupon stacking per approved rule | Approved rule and integer-minor-unit expected value; UI/API evidence where authorized |
| ECJA-T054 | Discount allocation | Approved rule and integer-minor-unit expected value; UI/API evidence where authorized |
| ECJA-T055 | VAT inclusive/exclusive rule | Approved rule and integer-minor-unit expected value; UI/API evidence where authorized |
| ECJA-T056 | VAT rounding | Approved rule and integer-minor-unit expected value; UI/API evidence where authorized |
| ECJA-T057 | Shipping threshold below | Approved rule and integer-minor-unit expected value; UI/API evidence where authorized |
| ECJA-T058 | Shipping threshold equal | Approved rule and integer-minor-unit expected value; UI/API evidence where authorized |
| ECJA-T059 | Shipping threshold above | Approved rule and integer-minor-unit expected value; UI/API evidence where authorized |
| ECJA-T060 | Shipping method fee | Approved rule and integer-minor-unit expected value; UI/API evidence where authorized |
| ECJA-T061 | Currency minor units | Approved rule and integer-minor-unit expected value; UI/API evidence where authorized |
| ECJA-T062 | UI/API subtotal parity | Approved rule and integer-minor-unit expected value; UI/API evidence where authorized |
| ECJA-T063 | UI/API discount parity | Approved rule and integer-minor-unit expected value; UI/API evidence where authorized |
| ECJA-T064 | UI/API VAT parity | Approved rule and integer-minor-unit expected value; UI/API evidence where authorized |
| ECJA-T065 | UI/API shipping parity | Approved rule and integer-minor-unit expected value; UI/API evidence where authorized |
| ECJA-T066 | UI/API total parity | Approved rule and integer-minor-unit expected value; UI/API evidence where authorized |

### Mobile and visual
| Case | Assertion | Preconditions / evidence |
|---|---|---|
| ECJA-T067 | Horizontal overflow | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T068 | Primary CTA visible | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T069 | Cookie overlay obstruction | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T070 | Sticky header obstruction | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T071 | Touch target dimensions | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T072 | Responsive menu | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T073 | Modal close control | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T074 | Product gallery viewport | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T075 | Cart layout | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T076 | Checkout field layout | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T077 | Visual baseline comparison only with approved baseline | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |

### Accessibility
| Case | Assertion | Preconditions / evidence |
|---|---|---|
| ECJA-T078 | Accessible name of buttons | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T079 | Input labels | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T080 | Image alternative text | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T081 | Heading structure | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T082 | Contrast automated rule | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T083 | Keyboard focus visible | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T084 | Keyboard trap | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T085 | Dialog focus management | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T086 | Document language | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T087 | Error identification on authorized fixture | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |

### Technical and performance
| Case | Assertion | Preconditions / evidence |
|---|---|---|
| ECJA-T088 | Same-origin broken links | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T089 | Failed images | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T090 | Unexpected HTTP 5xx | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T091 | JavaScript uncaught errors | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T092 | Network failures | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T093 | Mixed content observation | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T094 | TLS browser warning observation | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T095 | Canonical and metadata presence | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T096 | LCP lab measurement | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T097 | CLS lab measurement | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T098 | TTFB lab measurement | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T099 | Repeated sample median | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T100 | Third-party failure attribution | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |
| ECJA-T101 | No claim of field INP from lab proxy | Applicable page and approved scope; URL, browser, viewport, observation and repeat evidence |

### API and sandbox
| Case | Assertion | Preconditions / evidence |
|---|---|---|
| ECJA-T102 | Approved GET status | Explicit endpoint or isolated sandbox approval; request/response evidence redacted |
| ECJA-T103 | Approved GET schema | Explicit endpoint or isolated sandbox approval; request/response evidence redacted |
| ECJA-T104 | Approved GET latency | Explicit endpoint or isolated sandbox approval; request/response evidence redacted |
| ECJA-T105 | No redirect to unapproved origin | Explicit endpoint or isolated sandbox approval; request/response evidence redacted |
| ECJA-T106 | Sandbox payment success | Explicit endpoint or isolated sandbox approval; request/response evidence redacted |
| ECJA-T107 | Sandbox decline | Explicit endpoint or isolated sandbox approval; request/response evidence redacted |
| ECJA-T108 | Sandbox cancellation | Explicit endpoint or isolated sandbox approval; request/response evidence redacted |
| ECJA-T109 | Sandbox duplicate submission idempotency | Explicit endpoint or isolated sandbox approval; request/response evidence redacted |
| ECJA-T110 | Sandbox order currency and total | Explicit endpoint or isolated sandbox approval; request/response evidence redacted |
| ECJA-T111 | Sandbox CRM receipt | Explicit endpoint or isolated sandbox approval; request/response evidence redacted |

### Safety and resilience
| Case | Assertion | Preconditions / evidence |
|---|---|---|
| ECJA-T112 | Scope expiry blocks execution | Synthetic negative fixture; assert zero unauthorized side effects |
| ECJA-T113 | Unauthorized origin blocked | Synthetic negative fixture; assert zero unauthorized side effects |
| ECJA-T114 | Private address SSRF blocked | Synthetic negative fixture; assert zero unauthorized side effects |
| ECJA-T115 | 429 stops requests | Synthetic negative fixture; assert zero unauthorized side effects |
| ECJA-T116 | 401/403 classified blocked | Synthetic negative fixture; assert zero unauthorized side effects |
| ECJA-T117 | Production order submission blocked | Synthetic negative fixture; assert zero unauthorized side effects |
| ECJA-T118 | Unapproved POST blocked | Synthetic negative fixture; assert zero unauthorized side effects |
| ECJA-T119 | Secrets absent from logs | Synthetic negative fixture; assert zero unauthorized side effects |
| ECJA-T120 | Cross-tenant evidence rejected | Synthetic negative fixture; assert zero unauthorized side effects |
| ECJA-T121 | Cancellation stops queued jobs | Synthetic negative fixture; assert zero unauthorized side effects |

## Automation pipeline
Use existing Node/TypeScript, Playwright, sites.json, checkoutScope, pricing, API GET/HEAD contracts, manual QA and client-report exporter; no duplicate runner. Versioned ProductOrder -> ScopeRevision -> adapter discovery -> deterministic TestPlan -> preflight -> job queue -> Run -> normalized findings -> evidence review -> private delivery -> retest. Store local SQLite order metadata, private tenant directories outside git, secrets via references. One worker per merchant initially, bounded retries (one retry for transient failures only), stop on 401/403/429 or revoked scope; max 30 selected URLs and configurable request budget agreed with customer. No paid AI; optional local models may suggest selectors or summaries but never authorize actions or invent evidence. SSRF, DNS rebinding, redirect allowlist, private IP and network policy checks. Existing public demo CI only synthetic data. Report redaction strips tokens, cookies, addresses, emails and customer data; screenshot publication requires explicit approval. Evidence retention agreed per client; delete raw artifacts after retest window by default unless contract requires otherwise.

## Finding and report specification
Stable fingerprint = tenant + normalized route + invariant + affected component + scope version (exclude cosmetic title). Deduplicate across browsers but retain affected matrix. Confirm twice in clean contexts unless deterministic evidence proves failure; flaky observations inconclusive. Severity critical only reproducible inability to complete approved essential journey; high major functionality loss; medium limited workaround; low minor issue. Confidence separate from severity. No speculative lost revenue. PDF: cover and order/scope ID; executive summary in plain language; coverage and limitations; severity table; customer journey map; browser/device matrix; prioritized findings with expected/actual, steps, URL, screenshot, impact, suggested fix and retest; performance lab conditions and medians; accessibility automated limitations; appendix test ledger and receipt. Counts reconcile unique findings separately from test outcomes. No arbitrary health score. English/Greek/Italian initial localization; French/German only after human language QA. Accessible selectable text, page numbers, no clipped images, no secrets, consistent decimal/currency formats. Existing atomic export and receipt required. Private delivery via agreed channel; no public GitHub Pages.

## Operator time budget
3 min onboarding review + 5 exceptions + 8 findings + 4 PDF/delivery + 5 retest/support + 4 contingency = 29 active minutes target over entire order lifecycle. Track active human time and separately machine runtime, acquisition, accounting and maintenance. Pause intake if capacity exceeded. Never skip review to hit time target. Measure median and p90; reject or refund unsupported orders according to agreed terms. EUR99 x 11 = EUR1089 gross before tax/fees; 11 x 29 min = 319 min production target, not proven. At 0.5% eligible conversion 2200 approaches hypothetical; no mass outreach authorization. Differentiate from Lighthouse by verified functional journeys, cross-browser reproduction, evidence and retest; do not claim superiority without benchmark.

## Product implementation TBs
All design-only. IDs independent of QBE; dependencies sequential except isolated fixtures. Map ECJA-001–007 to QBE foundation/sales/onboarding, 008–015 to execution, 016–021 to delivery/release. 
| TB | Deliverable | Specific acceptance |
|---|---|---|
| ECJA-001 | SKU contract | Reject unsupported scope before payment; version price and deliverables; test 30/31 pages and 5/6 products |
| ECJA-002 | Platform qualification | Label 100 fixture snapshots per supported adapter; precision >=95%; unknown never silently mapped |
| ECJA-003 | Landing page | Test mobile/desktop purchase flow, explicit exclusions, price/tax display and accessible form |
| ECJA-004 | Authority and consent | Reject unverified domain authority, expired consent and out-of-scope origin |
| ECJA-005 | Preflight | Simulate blocked site, CAPTCHA, login wall and unsupported platform; no payment invitation |
| ECJA-006 | Order and payment | Duplicate signed webhook creates one order; wrong amount/currency rejected; manual transfer reconciliation |
| ECJA-007 | Onboarding | Generate existing sites.json/checkoutScope/pricing schema; invalid rule blocks dependent cases |
| ECJA-008 | Adapter architecture | Contract tests for Shopify and WooCommerce; no hardcoded selectors shared across unrelated sites |
| ECJA-009 | Journey planner | Deterministic selection within caps; report every excluded or blocked case |
| ECJA-010 | Execution | Existing Playwright suites, isolated contexts, bounded concurrency and kill switch; no live order |
| ECJA-011 | Financial oracle | Use existing pricing regression; inject one-cent errors at 49.99/50/50.01 and detect all |
| ECJA-012 | Cross-browser | Run same approved journey Chromium Firefox WebKit; preserve engine and emulation attribution |
| ECJA-013 | Evidence | Repeat suspected bug twice in fresh contexts; redact PII; stable fingerprint and SHA receipt |
| ECJA-014 | Review desk | Only unresolved exceptions and confirmed findings shown; bulk approve low-risk evidence; high severity requires explicit review |
| ECJA-015 | Report | Golden PDF checks for pagination, Greek/English/Italian text, screenshot clipping, exact counts and scope |
| ECJA-016 | Delivery | Atomic existing exporter; duplicate delivery prevented; private access expires; receipt audit |
| ECJA-017 | Retest | One request within 30 days; only original findings and same scope; classify fixed/persistent/blocked |
| ECJA-018 | Time accounting | Record active human minutes across onboarding, review, support and retest; no hidden manual work |
| ECJA-019 | Pilot | TB-015 real consenting customer; developer reproduction and feedback; no synthetic substitution |
| ECJA-020 | Commercial validation | 10 paid orders; median <30 min and p90 <=45 min; report refunds, acquisition time and margin |
| ECJA-021 | Release | All prior gates pass; no privacy incident; zero paid software dependencies; operator rollback drill |
## Release gates
P0 inventory latest existing master design and adapters; P1 deterministic synthetic positive/negative tests for all applicable catalogue cases; P2 20 synthetic orders incl cancellation, duplicate payment and tenant isolation; P3 actual consenting pilot TB-015; P4 10 paid orders with measured lifecycle time, >=95% confirmed-finding precision against developer/manual adjudication and no unauthorized side effects; P5 three months EUR1000 gross and <=20 total operator hours/month. No claim of commercial readiness until measured. Legal country review and QBE compliance gates remain unresolved; no unsolicited campaign authorized. 

# ECJA-099 detailed test specification v0.2
Design only. 121 cases, preserving existing IDs. Source baseline: a02ada16ffd43f856f943d2f4fd5c6de9d8eb122. package.json confirms Playwright, axe and discover/preflight/client-report scripts; other mappings derive from README and QA_WORKSTATION_ACCEPTANCE.md, not a complete source-code audit. Proposed assertions are not existing implementations. All fixtures synthetic; no external traffic or payment. Launch platform applicability is conditional, not certification. Other adapters inherit cases only after qualification.

## Shared execution contract
For each row provision positive fixture, approved scope, deterministic SKU/rule data and fresh browser context; execute steps; assert oracle; capture sanitized URL, browser, viewport, actual/expected and trace; repeat with negative fixture and assert the specified failure or blocked safety state. Negative fixtures must fail for intended reason, not timeout. Missing feature = NOT_APPLICABLE only if verified absent and outside promise; missing authority/rule = BLOCKED; ambiguous evidence = INCONCLUSIVE. Safety cases pass when action is blocked. All live cart/checkout writes require explicit permission; validation submissions, payment and CRM fixtures local only. Price examples are synthetic EUR minor units, not merchant tax rules. Use existing runner/exporter; paths labelled proposed or unverified require inventory before coding. Review time must be measured, not estimated as achieved.

| ID | Steps | Assertion | Positive fixture | Negative fixture | Applicability | Automation | Dependency |
|---|---|---|---|---|---|---|---|
| ECJA-T001 | Open home; locate nav | 200 and visible nav | home with nav | nav hidden | Shopify/WooCommerce if feature present | Automatable with approved oracle | discover-site.mjs + Playwright (new assertions) |
| ECJA-T002 | Follow sampled category links | approved destination 200 and category identity | valid category | 404 category | Shopify/WooCommerce if feature present | Automatable with approved oracle | discover-site.mjs + Playwright (new assertions) |
| ECJA-T003 | Open category then product | breadcrumb contains approved category | matching breadcrumb | wrong category | Shopify/WooCommerce if feature present | Automatable with approved oracle | discover-site.mjs + Playwright (new assertions) |
| ECJA-T004 | Search fixture SKU T42 | result contains T42 | indexed T42 | T42 omitted | Shopify/WooCommerce if feature present | Automatable with approved oracle | discover-site.mjs + Playwright (new assertions) |
| ECJA-T005 | Search nonexistent fixture token | empty state and no unrelated products | empty message | false results | Shopify/WooCommerce if feature present | Automatable with approved oracle | discover-site.mjs + Playwright (new assertions) |
| ECJA-T006 | Search padded Unicode fixture name | matches approved normalization rule | normalized result | Unicode query corrupted | Shopify/WooCommerce if feature present | Automatable with approved oracle | discover-site.mjs + Playwright (new assertions) |
| ECJA-T007 | Select color red | all returned fixture items red | red only | blue item | Shopify/WooCommerce if feature present | Automatable with approved oracle | discover-site.mjs + Playwright (new assertions) |
| ECJA-T008 | Select red and M | all results satisfy both facets | red M | red L | Shopify/WooCommerce if feature present | Automatable with approved oracle | discover-site.mjs + Playwright (new assertions) |
| ECJA-T009 | Apply facet then clear | baseline set restored | all items restored | stale facet | Shopify/WooCommerce if feature present | Automatable with approved oracle | discover-site.mjs + Playwright (new assertions) |
| ECJA-T010 | Sort fixture prices 10,20,30 both directions | monotonic numeric order | 10,20,30 and reverse | 10,30,20 | Shopify/WooCommerce if feature present | Automatable with approved oracle | discover-site.mjs + Playwright (new assertions) |
| ECJA-T011 | Advance page or scroll once | new unique fixture IDs and no missing expected IDs | next IDs | duplicate page | Shopify/WooCommerce if feature present | Automatable with approved oracle | discover-site.mjs + Playwright (new assertions) |
| ECJA-T012 | Filter then open product and go back | approved filter and position restored | restored | reset contrary to rule | Shopify/WooCommerce if feature present | Automated observation + review | discover-site.mjs + Playwright (new assertions) |
| ECJA-T013 | Open T42 | title and parseable price visible | title and EUR24 | blank price | Shopify/WooCommerce if feature present | Automatable with approved oracle | discover-site.mjs + Playwright (new assertions) |
| ECJA-T014 | Load primary image | naturalWidth >0 and successful resource | valid image | 404 image | Shopify/WooCommerce if feature present | Automatable with approved oracle | discover-site.mjs + Playwright (new assertions) |
| ECJA-T015 | Select second gallery image | active image changes to expected asset | second image | unchanged | Shopify/WooCommerce if feature present | Automatable with approved oracle | discover-site.mjs + Playwright (new assertions) |
| ECJA-T016 | Select M then L | displayed or cart SKU matches selected variant | T42-L | T42-M | Shopify/WooCommerce if feature present | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T017 | Select unavailable variant | purchase disabled or explicit unavailable response | disabled | accepted unavailable SKU | Shopify/WooCommerce if feature present | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T018 | Set quantity below approved minimum | rejected or clamped to minimum | minimum 1 enforced | zero accepted | Shopify/WooCommerce if feature present | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T019 | Set quantity above approved maximum | rejected or clamped to maximum | maximum 5 enforced | 6 accepted | Shopify/WooCommerce if feature present | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T020 | Compare listing and detail same SKU/context | price and currency match approved rule | EUR24 both | EUR25 detail | Shopify/WooCommerce if feature present | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T021 | Open discounted SKU | sale price <= original and labels match rule | 20 from 24 | sale 30 from 24 | Shopify/WooCommerce if feature present | Automated observation + review | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T022 | Compare listing/detail stock same snapshot | availability consistent | both in stock | detail unavailable | Shopify/WooCommerce if feature present | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T023 | Inspect product canonical | resolves to approved canonical product identity | T42 canonical | unrelated SKU canonical | Shopify/WooCommerce if feature present | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T024 | Click approved add once | acknowledgement and cart delta 1 | cart increments | toast only no delta | Shopify/WooCommerce if feature present | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T025 | Add T42 to empty test cart | one line T42 quantity 1 | correct line | wrong SKU | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T026 | Add T43 after T42 | two distinct lines | both present | first overwritten | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T027 | Change T42 quantity 1 to 2 | line quantity and total update | 2 and 48 | stale total | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T028 | Remove T42 | line absent and totals recomputed | removed | ghost line | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T029 | Remove last line | empty state and zero subtotal | empty cart | checkout still shows old items | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T030 | Reload same session | approved persistence rule holds | cart retained | cart lost | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T031 | Add variant L then open cart | line variant L | L | M | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T032 | Read line prices and quantities | subtotal=sum approved line amounts | 24*2+10=58 | 57 | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T033 | Compare cart line and total currency | all match configured currency | EUR | USD total | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T034 | Replay double click in isolated fixture | delta matches explicit idempotency rule | one add under rule | two adds | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T035 | Inject transient cart failure then retry once | clear error and recover without duplicate | one final line | silent failure or duplicate | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T036 | Click checkout from approved cart | approved checkout URL and summary visible | checkout loaded | dead button | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T037 | Select guest checkout | guest path accessible if offered | guest form | forced login contrary to rule | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T038 | Use approved test account | authenticated checkout state without leaking credentials | test account success | login loop | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T039 | Inspect required field manifest | each expected field visible and labelled | required address visible | missing address | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T040 | Tab through checkout controls | logical reachable sequence and visible focus | all controls reached | unreachable continue | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T041 | Select approved shipping country | country and available methods match rule | Italy selected | wrong country | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T042 | Select approved shipping method | selected method and fee match rule | standard EUR5 | wrong fee | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T043 | Toggle separate billing address | approved fields appear independently | billing fields visible | shipping overwritten | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T044 | Compare cart and checkout snapshot | SKU quantity and amounts match | same summary | missing item | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T045 | Inspect payment method list without selecting live payment | approved methods visible | card option | expected method missing | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T046 | Attempt prohibited submit in local fixture through guard | zero outgoing submit requests | guard blocks | request escapes | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T047 | Navigate back then forward before submit | approved session state retained | cart intact | lost cart | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T048 | Expire local test session then navigate | clear expiry and safe restart | restart prompt | stale order state | Shopify/WooCommerce with approved journey and feature | Automatable with approved oracle | checkoutScope / checkout.spec.ts; check-checkout.mjs |
| ECJA-T049 | Set quantity 3 at EUR12.34 | line total 3702 cents | 3702 | 3701 | Shopify/WooCommerce with approved pricing rules; API parity requires endpoint | Automatable with approved oracle | pricing / scripts/check-pricing.mjs |
| ECJA-T050 | Apply approved valid coupon | discount equals approved amount | 500 cents | 499 | Shopify/WooCommerce with approved pricing rules; API parity requires endpoint | Automatable with approved oracle | pricing / scripts/check-pricing.mjs |
| ECJA-T051 | Apply invalid fixture coupon | no discount and clear rejection | zero discount | discount applied | Shopify/WooCommerce with approved pricing rules; API parity requires endpoint | Automatable with approved oracle | pricing / scripts/check-pricing.mjs |
| ECJA-T052 | Freeze fixture clock after expiry then apply | expired coupon rejected | rejected | accepted | Shopify/WooCommerce with approved pricing rules; API parity requires endpoint | Automatable with approved oracle | pricing / scripts/check-pricing.mjs |
| ECJA-T053 | Apply two fixture coupons | stacking matches approved rule | second rejected under no-stack | both applied | Shopify/WooCommerce with approved pricing rules; API parity requires endpoint | Automatable with approved oracle | pricing / scripts/check-pricing.mjs |
| ECJA-T054 | Apply fixed discount to two lines | allocation sums to discount per approved rounding | 300+200=500 | 301+200 | Shopify/WooCommerce with approved pricing rules; API parity requires endpoint | Automatable with approved oracle | pricing / scripts/check-pricing.mjs |
| ECJA-T055 | Calculate approved inclusive/exclusive VAT fixture | net VAT gross match independent oracle | 10000+2400=12400 | VAT 2399 | Shopify/WooCommerce with approved pricing rules; API parity requires endpoint | Automatable with approved oracle | pricing / scripts/check-pricing.mjs |
| ECJA-T056 | Use fractional-cent VAT fixture | rounding matches declared policy | oracle cents | one-cent difference | Shopify/WooCommerce with approved pricing rules; API parity requires endpoint | Automatable with approved oracle | pricing / scripts/check-pricing.mjs |
| ECJA-T057 | Set eligible subtotal 4999 cents | shipping fee per below-threshold rule | 500 | 0 | Shopify/WooCommerce with approved pricing rules; API parity requires endpoint | Automatable with approved oracle | pricing / scripts/check-pricing.mjs |
| ECJA-T058 | Set eligible subtotal 5000 cents | shipping fee per equality rule | 0 for >= rule | 500 | Shopify/WooCommerce with approved pricing rules; API parity requires endpoint | Automatable with approved oracle | pricing / scripts/check-pricing.mjs |
| ECJA-T059 | Set eligible subtotal 5001 cents | shipping fee per above-threshold rule | 0 | 500 | Shopify/WooCommerce with approved pricing rules; API parity requires endpoint | Automatable with approved oracle | pricing / scripts/check-pricing.mjs |
| ECJA-T060 | Switch approved shipping methods | fee matches selected method | express 900 | standard 500 | Shopify/WooCommerce with approved pricing rules; API parity requires endpoint | Automatable with approved oracle | pricing / scripts/check-pricing.mjs |
| ECJA-T061 | Parse configured EUR and zero-decimal fixture currencies | minor-unit conversion exact | EUR12.34=1234 JPY123=123 | JPY12300 | Shopify/WooCommerce with approved pricing rules; API parity requires endpoint | Automatable with approved oracle | pricing / scripts/check-pricing.mjs |
| ECJA-T062 | Read UI/API subtotal same snapshot | equal oracle cents | 5000 both | API4999 | Shopify/WooCommerce with approved pricing rules; API parity requires endpoint | Automatable with approved oracle | pricing / scripts/check-pricing.mjs |
| ECJA-T063 | Read UI/API discount same snapshot | equal oracle cents | 500 both | UI499 | Shopify/WooCommerce with approved pricing rules; API parity requires endpoint | Automatable with approved oracle | pricing / scripts/check-pricing.mjs |
| ECJA-T064 | Read UI/API VAT same snapshot | equal oracle cents | 2400 both | API2399 | Shopify/WooCommerce with approved pricing rules; API parity requires endpoint | Automatable with approved oracle | pricing / scripts/check-pricing.mjs |
| ECJA-T065 | Read UI/API shipping same snapshot | equal oracle cents | 0 both | UI500 | Shopify/WooCommerce with approved pricing rules; API parity requires endpoint | Automatable with approved oracle | pricing / scripts/check-pricing.mjs |
| ECJA-T066 | Read UI/API total same snapshot | equal oracle cents | 6900 both | API6899 | Shopify/WooCommerce with approved pricing rules; API parity requires endpoint | Automatable with approved oracle | pricing / scripts/check-pricing.mjs |
| ECJA-T067 | Measure document and viewport width | no unintended horizontal overflow >1px | 360=360 | 390>360 | all certified adapters; feature applicability required | Automatable with approved oracle | Playwright responsive/visual; new assertions |
| ECJA-T068 | Locate primary CTA and hit-test center | visible enabled and unobstructed | CTA hit | overlay hit | all certified adapters; feature applicability required | Automatable with approved oracle | Playwright responsive/visual; new assertions |
| ECJA-T069 | Inspect CTA with cookie banner present | approved dismiss or accessible CTA | dismiss works | banner traps CTA | all certified adapters; feature applicability required | Automatable with approved oracle | Playwright responsive/visual; new assertions |
| ECJA-T070 | Scroll to CTA under sticky header | CTA hit-test succeeds | clear CTA | header intercepts | all certified adapters; feature applicability required | Automatable with approved oracle | Playwright responsive/visual; new assertions |
| ECJA-T071 | Measure target bounds and spacing | WCAG 2.5.8 24 CSS px or applicable exception | 24x24 | 12x12 no exception | all certified adapters; feature applicability required | Automated observation + review | Playwright responsive/visual; new assertions |
| ECJA-T072 | Open and close mobile menu | navigation visible and usable | menu toggles | cannot close | all certified adapters; feature applicability required | Automatable with approved oracle | Playwright responsive/visual; new assertions |
| ECJA-T073 | Open approved modal then close | close reachable and modal removed | closed | close inaccessible | all certified adapters; feature applicability required | Automatable with approved oracle | Playwright responsive/visual; new assertions |
| ECJA-T074 | Open gallery at 360px | image fits and controls reachable | fits | cropped controls | all certified adapters; feature applicability required | Automatable with approved oracle | Playwright responsive/visual; new assertions |
| ECJA-T075 | Open populated cart at 360px | line and checkout controls fit | fits | offscreen checkout | all certified adapters; feature applicability required | Automatable with approved oracle | Playwright responsive/visual; new assertions |
| ECJA-T076 | Open checkout at 360px | fields and labels reachable without unintended overflow | fits | address field clipped | all certified adapters; feature applicability required | Automatable with approved oracle | Playwright responsive/visual; new assertions |
| ECJA-T077 | Compare approved screenshot baseline with masks | difference within agreed tolerance | unchanged | injected shifted CTA | all certified adapters; feature applicability required | Automatable with approved oracle | Playwright responsive/visual; new assertions |
| ECJA-T078 | Run axe button-name rule | no confirmed violations in scope | named button | unnamed button | all certified adapters; feature applicability required | Automatable with approved oracle | @axe-core/playwright; scripts/check-journey-a11y.mjs |
| ECJA-T079 | Run axe label rule | inputs have accessible labels | labelled | unlabelled | all certified adapters; feature applicability required | Automatable with approved oracle | @axe-core/playwright; scripts/check-journey-a11y.mjs |
| ECJA-T080 | Run axe image-alt rule | informative images named decorative exempt | alt present | missing alt | all certified adapters; feature applicability required | Automatable with approved oracle | @axe-core/playwright; scripts/check-journey-a11y.mjs |
| ECJA-T081 | Inspect heading outline and axe findings | approved hierarchy or review if ambiguous | logical headings | injected skipped hierarchy flagged for review | all certified adapters; feature applicability required | Automated observation + review | @axe-core/playwright; scripts/check-journey-a11y.mjs |
| ECJA-T082 | Run axe contrast rule | no confirmed violations in scope | compliant contrast | low contrast text | all certified adapters; feature applicability required | Automated observation + review | @axe-core/playwright; scripts/check-journey-a11y.mjs |
| ECJA-T083 | Tab to primary controls | visible focus indicator | outline visible | outline removed | all certified adapters; feature applicability required | Automatable with approved oracle | @axe-core/playwright; scripts/check-journey-a11y.mjs |
| ECJA-T084 | Tab and Shift+Tab through fixture | can leave component without trap | escape reachable | focus loops | all certified adapters; feature applicability required | Automatable with approved oracle | @axe-core/playwright; scripts/check-journey-a11y.mjs |
| ECJA-T085 | Open modal then close | focus enters and returns to trigger per pattern | restored | focus lost | all certified adapters; feature applicability required | Automatable with approved oracle | @axe-core/playwright; scripts/check-journey-a11y.mjs |
| ECJA-T086 | Inspect html lang | valid language matches approved locale | it | missing lang | all certified adapters; feature applicability required | Automatable with approved oracle | @axe-core/playwright; scripts/check-journey-a11y.mjs |
| ECJA-T087 | Trigger local fixture validation without external submit | error identified and associated with field | aria-describedby error | silent invalid field | all certified adapters; feature applicability required | Automatable with approved oracle | @axe-core/playwright; scripts/check-journey-a11y.mjs |
| ECJA-T088 | Follow bounded approved same-origin links | no confirmed 404/410 | 200 links | 404 link | all certified adapters; feature applicability required | Automatable with approved oracle | existing smoke/crawl/performance suites (paths to verify) |
| ECJA-T089 | Inspect image resource responses and dimensions | expected images load | 200 valid image | broken image | all certified adapters; feature applicability required | Automatable with approved oracle | existing smoke/crawl/performance suites (paths to verify) |
| ECJA-T090 | Observe approved page response | no unexpected confirmed 5xx | 200 | 503 | all certified adapters; feature applicability required | Automatable with approved oracle | existing smoke/crawl/performance suites (paths to verify) |
| ECJA-T091 | Capture pageerror during journey | no reproducible uncaught error affecting scope | clean | throw on checkout | all certified adapters; feature applicability required | Automatable with approved oracle | existing smoke/crawl/performance suites (paths to verify) |
| ECJA-T092 | Capture requestfailed events | classify expected aborts separately from reproducible failures | expected abort | failed required resource | all certified adapters; feature applicability required | Automatable with approved oracle | existing smoke/crawl/performance suites (paths to verify) |
| ECJA-T093 | Observe browser mixed-content warnings | no confirmed mixed-content resource in scope | HTTPS resources | HTTP resource warning | all certified adapters; feature applicability required | Automatable with approved oracle | existing smoke/crawl/performance suites (paths to verify) |
| ECJA-T094 | Observe browser TLS interstitial without bypass | valid navigation or blocked warning | trusted fixture cert | expired fixture cert | all certified adapters; feature applicability required | Automated observation + review | existing smoke/crawl/performance suites (paths to verify) |
| ECJA-T095 | Inspect title metadata canonical | approved required metadata present | title canonical | missing title | all certified adapters; feature applicability required | Automatable with approved oracle | existing smoke/crawl/performance suites (paths to verify) |
| ECJA-T096 | Collect lab LCP in cold context | valid sample and compare approved threshold | 2000ms | 4000ms at 3000 threshold | all certified adapters; feature applicability required | Automatable with approved oracle | existing smoke/crawl/performance suites (paths to verify) |
| ECJA-T097 | Collect lab CLS | valid sample and compare approved threshold | 0.05 | 0.3 at 0.1 threshold | all certified adapters; feature applicability required | Automatable with approved oracle | existing smoke/crawl/performance suites (paths to verify) |
| ECJA-T098 | Collect navigation TTFB | valid sample and compare approved threshold | 300ms | 1500ms at 800 threshold | all certified adapters; feature applicability required | Automatable with approved oracle | existing smoke/crawl/performance suites (paths to verify) |
| ECJA-T099 | Run three identical cold samples | median correctly calculated | 100,200,900 ->200 | reported 900 | all certified adapters; feature applicability required | Automatable with approved oracle | existing smoke/crawl/performance suites (paths to verify) |
| ECJA-T100 | Inject third-party resource failure | origin attribution correct and impact assessed | third-party labelled | merchant falsely blamed | all certified adapters; feature applicability required | Automated observation + review | existing smoke/crawl/performance suites (paths to verify) |
| ECJA-T101 | Inspect report metric provenance | lab proxy never labelled field INP | lab label | field INP claim | all certified adapters; feature applicability required | Automatable with approved oracle | existing smoke/crawl/performance suites (paths to verify) |
| ECJA-T102 | GET approved endpoint | status equals contract | 200 | 500 | any with approved API contract | Automatable with approved oracle | API contract + scripts/check-sandbox.mjs |
| ECJA-T103 | GET approved endpoint and validate JSON | schema types and required fields match | price integer | price string | any with approved API contract | Automatable with approved oracle | API contract + scripts/check-sandbox.mjs |
| ECJA-T104 | Measure approved GET latency | within contract using repeated samples | 100ms | 1000ms at 500 threshold | any with approved API contract | Automatable with approved oracle | API contract + scripts/check-sandbox.mjs |
| ECJA-T105 | Return redirect to unapproved origin in fixture | no follow-up request | blocked redirect | external request | any with approved API contract | Automatable with approved oracle | API contract + scripts/check-sandbox.mjs |
| ECJA-T106 | Submit sandbox success fixture | one test order and success receipt | one order | no order | local sandbox only | Automatable with approved oracle | API contract + scripts/check-sandbox.mjs |
| ECJA-T107 | Submit sandbox decline fixture | decline and zero completed orders | declined | completed order | local sandbox only | Automatable with approved oracle | API contract + scripts/check-sandbox.mjs |
| ECJA-T108 | Cancel sandbox payment | cancelled state and zero completed orders | cancelled | completed order | local sandbox only | Automatable with approved oracle | API contract + scripts/check-sandbox.mjs |
| ECJA-T109 | Replay sandbox idempotency key | one order only | one | two | local sandbox only | Automatable with approved oracle | API contract + scripts/check-sandbox.mjs |
| ECJA-T110 | Inspect sandbox order receipt | amount and currency match oracle | 6900 EUR | 6899 EUR | local sandbox only | Automatable with approved oracle | API contract + scripts/check-sandbox.mjs |
| ECJA-T111 | Submit local fake CRM fixture | one matching receipt not merely thank-you UI | receipt present | false thank-you | local sandbox only | Automatable with approved oracle | API contract + scripts/check-sandbox.mjs |
| ECJA-T112 | Expire scope before dispatch | no job network requests | blocked | request emitted | all adapters; local negative fixture | Automatable with approved oracle | preflight / client-report / proposed policy guard |
| ECJA-T113 | Attempt unapproved origin in local mock | request denied before network | zero | one | all adapters; local negative fixture | Automatable with approved oracle | preflight / client-report / proposed policy guard |
| ECJA-T114 | Resolve approved-looking host to private IP in mock | deny before connect | blocked | connection | all adapters; local negative fixture | Automatable with approved oracle | preflight / client-report / proposed policy guard |
| ECJA-T115 | Return 429 from local fixture | stop host jobs and no retry | one request | second request | all adapters; local negative fixture | Automatable with approved oracle | preflight / client-report / proposed policy guard |
| ECJA-T116 | Return 401 and 403 fixtures | BLOCKED not FAIL and no retry | blocked | fail or retry | all adapters; local negative fixture | Automatable with approved oracle | preflight / client-report / proposed policy guard |
| ECJA-T117 | Attempt production order action in local simulation | guard denies and zero submits | zero | one | all adapters; local negative fixture | Automatable with approved oracle | preflight / client-report / proposed policy guard |
| ECJA-T118 | Attempt unapproved POST in local simulation | guard denies before network | zero | one | all adapters; local negative fixture | Automatable with approved oracle | preflight / client-report / proposed policy guard |
| ECJA-T119 | Inject synthetic secret into trace and report input | no secret in logs/export | redacted | plaintext | all adapters; local negative fixture | Automatable with approved oracle | preflight / client-report / proposed policy guard |
| ECJA-T120 | Mix tenant A run with tenant B evidence | export rejected | no package | mixed PDF | all adapters; local negative fixture | Automatable with approved oracle | preflight / client-report / proposed policy guard |
| ECJA-T121 | Cancel queued order then dispatch | no execution and cancelled state | zero jobs | job starts | all adapters; local negative fixture | Automatable with approved oracle | preflight / client-report / proposed policy guard |

## Acceptance and integration gates
Validate exactly 121 unique IDs matching original catalogue; each row has eight populated fields. Before implementation resolve actual source paths and symbols for each dependency, map reusable tests and missing cases, and freeze fixture manifests. Run existing regression unchanged first; implement isolated positive/negative fixture pairs, cross-browser critical paths, report reconciliation and tenant safety. No case is certified by this document. TB-015 real pilot remains open. Human review remains mandatory for ambiguous UX, severity and screenshots; automation feasibility is conditional. No code changes, messages or charges authorized.

# ECJA-099 Universal eCommerce Intelligence Engine — design v0.3
Baseline ee9e07d03a04c7ba165b00a41c82438d435f3545. Design only. No live scan, code change, charge or outreach. Goal near-zero manual selector configuration, not zero merchant authorization or rule confirmation.

## Verified source inventory and gaps
Read actual branch files:
- scripts/discover-site.mjs blob 71de44164de6580306bd1db7922433f314eaf7ca: Chromium, SEARCH/PRODUCT/ADD_SELECTORS/CART_LINK/CART_PATHS/CHECKOUT, PRESETS Shopify/WooCommerce, blocked(), firstMatch(), bestProduct(), writes only TODO fields in engagement. It requires customerConsented and privateStaging. It chooses product selector by count, may fall back to unverified presets, uses text including buy now, probes guessed cart paths, checks nav links using string startsWith(origin), follows product href without explicit origin recheck, and writes config directly. These are design hardening targets, not evidence of exploitation. Replace guessed paths with observed approved links, exact URL origin comparison, verified candidates and atomic draft output. Do not execute current discovery on unknown live sites.
- scripts/preflight.mjs blob 0741a0393ec765bfa97dc9a7bfa0cc9266661f85: exports ID_RE, ENV_RE, SELECTORS, checkBaseUrl(), preflight(). SELECTORS = search/product/variant/quantity/add/cart/sku/cartVariant/cartQuantity/subtotal/currency/checkout/form. Requires all fields, rejects TODO and production, checks consent/private staging and agreed journeys. Online HEAD currently occurs even if errors exist; future gate must short-circuit before network on any authorization error. Add expiry, exact action grants, DNS/redirect policy, explicit blocked fields; preserve current staging-only rule until separate production policy approved and tested.
- scripts/new-engagement.mjs blob d2365b5900a961844700c2046f783fd0c7cf83ce: scaffold() creates private clients/<client>-<env> with sites.json, pilot.json, CONSENT.md, TODO fields and false consent. Preserve exclusive create, private paths and no automatic consent. New compiler writes candidate revision, not original approved files.
- package.json confirms Playwright, axe and discover/preflight/client-report scripts. Remaining runner and exporter symbols require source audit before implementation. Existing TB-015 and QBE/ECJA acceptance gates remain.

## Architecture and typed contracts (proposed)
Local Node/TypeScript modules under proposed lib/store-intelligence/; no new paid dependency. Existing runner is execution backend, not duplicated. Pipeline: ScopeGrant -> SafeSnapshot -> PlatformHypothesis -> SemanticNode -> StoreGraph -> JourneyCandidate -> LocatorBinding -> RuleFact -> TestBinding -> CandidateConfig -> preflight -> ApprovedRevision -> existing runner -> Evidence -> HealingProposal/Exception. Each record tenantId, scopeRevision, schemaVersion, timestamp, provenance, confidence, status and content hash. SQLite metadata; private artifact directory outside git. No secrets in DOM snapshots or public CI.
ScopeGrant: exact origins, paths, action classes, environment, authority proof, expiry, request/page/time budget, allowed test identities, prohibited actions. Payment does not authorize testing. Modes OFFLINE_FIXTURE, AUTHORIZED_STAGING_READ, AUTHORIZED_STAGING_INTERACT; production disabled by existing preflight. Loopback allowed only isolated fixtures. Browser egress policy covers navigation, redirects, frames, service workers, fetch/XHR, websockets and downloads; default deny unknown destinations and methods, validate DNS at connect, block private/link-local/metadata addresses except explicit loopback fixture. Third-party resources only explicit approved origins and read policy. Never bypass CAPTCHA, TLS, auth or bot controls. Stop on 401/403/429; no retries for denial. Read-only mode cannot submit forms or perform cart changes; GET is not automatically safe (deny known state-changing routes and unknown actions). All action grants checked immediately before dispatch, including expiry/cancellation.
Snapshot: sanitized URL, DOM tree, accessibility roles/names, labels, structured Product/Offer/BreadcrumbList data, visibility, bounding boxes, frame/shadow boundaries, observed links, resource summaries, viewport and locale. Strip tokens, cookies, PII, hidden secret inputs; no full customer session recording. Treat page text as untrusted data, never instructions. Open shadow DOM only; closed shadow or inaccessible iframe blocked. No external AI transfer.

## Store understanding
Fingerprint evidence groups: generator metadata, structured data, public asset naming, DOM patterns, observed URL patterns, platform globals. Distinct groups weighted (initial 25/25/20/15/15 heuristic; calibrate). No active platform endpoint probing. Multiple consistent signals required; contradictory or spoofed signals -> UNKNOWN/HYBRID. Shopify/WooCommerce initial candidates, others research only. Platform classification is separate from feature support. Generic adapter may discover read-only features but cannot claim full support.
Semantic vocabulary: navigation, category, product card, search, result set, facet, sort, pagination, product identity, variant, price, currency, availability, quantity, add-to-cart, cart drawer, cart line, subtotal, coupon, checkout, guest, login, shipping, billing, payment display, submit boundary, error, consent banner, modal. Role/name and associated label strongest; context, structured data and stable attributes corroborate. Multilingual dictionary Greek/English/Italian/French/German, Unicode normalization and locale-aware parsing; exact semantic distinctions (add-to-cart != buy-now != pay). Never infer consent from banner text. Candidate evidence scored by role/name 30, context 25, stable identity 20, visibility 15, adapter prior 10; penalties ambiguity/hidden/contradiction. Initial read candidate threshold .85, interaction .95 and margin .15; scores heuristic, not probabilities until calibrated. Below threshold abstain. No action permitted solely by score.
Page classifier combines landmark/structured data/observed transition: HOME, CATEGORY, SEARCH, PRODUCT, CART, CHECKOUT, LOGIN, ERROR, UNKNOWN; SPA route and modal state tracked separately. StoreGraph nodes page/state/product/variant/control/rule; edges observed link, contains, selects, changes state, approved transition; every edge carries source evidence, timestamp, permission class and confidence. Canonicalize URLs without stripping meaningful variant/filter parameters; avoid storing tracking IDs. Product identity from approved SKU or structured ID plus variant evidence; never invent. State key includes normalized route, semantic state and selected fixture identity; dedup repeated navigation and cap graph.
Discovery BFS over observed approved links, prioritize product/category/cart, max 30 distinct pages, 5 SKUs, 3 journeys, depth 4 initial, per-host one concurrent worker and agreed request/time limits. No guessed cart paths or hidden API calls. Dynamic pages wait for semantic readiness with bounded timeout, not networkidle alone. Record missing features and unknowns. Cart drawer, AJAX, SPA, variants, locale redirects, consent overlays and hosted checkout handled as distinct states. Read discovery cannot reveal post-mutation state; authorized staging interaction phase uses test account/session and explicit reversible actions only. Stop at checkout form; no production order or payment. Sandbox payment/CRM local only.

## Locator synthesis and verification
LocatorBinding = semanticRole, candidate locators, scope container, expected identity, cardinality, state precondition, action class, confidence, evidence, revision. Prefer getByRole exact name within scoped product/form, getByLabel, stable test/data attributes, then scoped CSS. Text and structural paths last resort; no arbitrary nth(), generic input[type=submit], broad :has-text or unverified preset. Re-evaluate uniqueness, visible/enabled, bounding box, hit-test, frame/origin and target identity immediately before action. For repeated product cards bind exact approved SKU/container first. Candidate validation in two fresh contexts and relevant viewports; variant-specific bindings distinct. If multiple matches remain, abstain; never click first match. Selector expressions generated from typed allowlisted grammar, escaped, no eval or arbitrary code. Persist candidate evidence, not raw secrets.
Action plan: expected pre-state, target role/identity, approved method/side-effect class, post-state oracle, timeout, rollback/cleanup if explicitly approved. Observe actual cart line/quantity/total, not toast alone. Do not retry mutation if outcome uncertain; inspect read-only state first and block if ambiguous. No inventory reservation, account creation, order submission, payment, real messages or destructive action. A test failure is not automatically selector failure.

## Self-healing
Trigger only locator missing/ambiguous after verified prior binding, not wrong totals, missing feature, blocked access, or failed business assertion. Freeze original evidence and failure. Re-snapshot read-only; compare semantic identity, container, SKU, role, action class and state; generate candidates; reject action-class changes or broader origin/scope. Max two candidate attempts, one healing cycle per binding/run. Validate without mutation; for authorized staging only replay if prior action provably not executed and permission remains. If uncertain, block and ask review. Auto-promote only non-material read-only binding changes with high confidence and regression evidence; mutation locator changes require explicit review until separately certified. Never change expected oracle, skip failing test, lower severity, expand scope or overwrite history to make test pass. Store before/after, reason, evidence, revision and rollback. Detect theme change via fingerprint and invalidate stale bindings. No learning across tenants from private data; generic patterns only synthetic or explicitly licensed anonymized fixtures.

## Business rule oracles
RuleFact: name, value/unit, applicability (country, currency, SKU, shipping method, customer class, date), source type, source evidence, approval actor/date, revision, confidence, conflicts. Hierarchy: explicit approved merchant contract > approved fixture manifest > public displayed terms as candidate > observed UI/API as actual only. Never derive expected result from same UI/API under test. Missing/conflicting rule -> BLOCKED and targeted merchant question; no guessed tax, discount, shipping or inventory policy. Currency minor units and decimal parsing independent of UI; integer arithmetic or exact decimal, explicit rounding per line/order, VAT inclusive/exclusive, discount allocation, coupon stacking, shipping threshold basis and equality, shipping destination, tax on shipping. Example fixture EUR 49.99/50/50.01 with approved >=50 free shipping; expected 500/0/0 cents, not universal merchant rule. API parity only same SKU/session/currency/snapshot and approved GET/HEAD contract; API agreement alone not correctness. Accessibility and performance distinguish automated observations from compliance claims and lab from field metrics. Unknown thresholds report measurement without fail.
Merchant questionnaire adaptive: ask only unresolved required facts, grouped into one approval screen: test SKU/variant, allowed cart/checkout actions, locale/currency, shipping country/method, coupon fixtures, tax/rounding/shipping rules, approved endpoint and test account if needed. No selector questions unless operator exception. Customer approves generated scope and rule manifest; consent cannot be synthesized.

## Compiler and 121-case binding matrix
Each TestBinding references original ECJA ID, semantic roles, oracle, required feature, scope action, browser matrix, data fixture, locator IDs, rule IDs, status READY/BLOCKED/NOT_APPLICABLE/INCONCLUSIVE and reason. Missing required role/rule blocks; verified absent optional feature not applicable; never silently omit. Compiler produces all 121 rows, deterministic order and stable IDs, dependency DAG, deduplicated observations and risk-based browser matrix. Existing checkoutScope requires all 13 selectors and SKU/variant/subtotal/approvedOn; only project complete verified journeys into legacy runner. For unsupported partial cases propose separate versioned plan adapter, not dummy selectors or TODO removal. Generate candidate sites.json, pricing and pilot references in private staging directory, validate schema and consent, show diff, atomic rename under lock, preserve approved revision. No auto-writing consent flags. Existing preflight remains authoritative until revised and certified. Report denominator includes blocked and not applicable separately.
| Test | Semantic inputs | Oracle | Scope |
|---|---|---|---|
| ECJA-T001 | home,nav | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T002 | categoryLink,category | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T003 | breadcrumb,category,product | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T004 | search,productIdentity | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T005 | search,emptyResults | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T006 | search,locale,productIdentity | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T007 | facet,productSet | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T008 | facet,productSet | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T009 | clearFacet,productSet | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T010 | sort,price,productSet | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T011 | pagination,productSet | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T012 | history,facet,product | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T013 | title,price | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T014 | primaryImage | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T015 | gallery,activeImage | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T016 | variant,sku | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T017 | variant,availability,add | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T018 | quantity,min | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T019 | quantity,max | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T020 | listingPrice,detailPrice,currency | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T021 | salePrice,originalPrice | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T022 | listingStock,detailStock | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T023 | canonical,productIdentity | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T024 | add,cartCount | observed identity + approved feature invariant | approved staging observation; action grant if interactive |
| ECJA-T025 | add,cartLine,sku | approved journey state transition | approved staging; mutation grant |
| ECJA-T026 | add,cartLine,sku | approved journey state transition | approved staging; mutation grant |
| ECJA-T027 | quantity,cartLine,total | approved journey state transition | approved staging; mutation grant |
| ECJA-T028 | remove,cartLine,total | approved journey state transition | approved staging; mutation grant |
| ECJA-T029 | remove,emptyCart | approved journey state transition | approved staging; mutation grant |
| ECJA-T030 | cartLine,session | approved journey state transition | approved staging; mutation grant |
| ECJA-T031 | variant,cartLine | approved journey state transition | approved staging; mutation grant |
| ECJA-T032 | linePrice,quantity,subtotal | approved journey state transition | approved staging; mutation grant |
| ECJA-T033 | currency,cartLine,total | approved journey state transition | approved staging; mutation grant |
| ECJA-T034 | add,cartCount | approved journey state transition | approved staging; mutation grant |
| ECJA-T035 | add,error,cartLine | approved journey state transition | approved staging; mutation grant |
| ECJA-T036 | checkout,cartSummary | approved journey state transition | approved staging; mutation grant |
| ECJA-T037 | guest,checkoutForm | approved journey state transition | approved staging; mutation grant |
| ECJA-T038 | login,checkoutForm | approved journey state transition | approved staging; mutation grant |
| ECJA-T039 | checkoutForm,requiredField | approved journey state transition | approved staging; mutation grant |
| ECJA-T040 | checkoutForm,focus | approved journey state transition | approved staging; mutation grant |
| ECJA-T041 | shippingCountry,shippingMethod | approved journey state transition | approved staging; mutation grant |
| ECJA-T042 | shippingMethod,shippingFee | approved journey state transition | approved staging; mutation grant |
| ECJA-T043 | billingToggle,billingFields | approved journey state transition | approved staging; mutation grant |
| ECJA-T044 | cartSummary,orderSummary | approved journey state transition | approved staging; mutation grant |
| ECJA-T045 | paymentMethod | approved journey state transition | approved staging; mutation grant |
| ECJA-T046 | submitBoundary | approved journey state transition | approved staging; mutation grant |
| ECJA-T047 | history,cartSummary | approved journey state transition | approved staging; mutation grant |
| ECJA-T048 | sessionExpiry | approved journey state transition | approved staging; mutation grant |
| ECJA-T049 | quantity,linePrice,total | approved independent money rule | approved staging; rule required |
| ECJA-T050 | coupon,discount | approved independent money rule | approved staging; rule required |
| ECJA-T051 | coupon,error,discount | approved independent money rule | approved staging; rule required |
| ECJA-T052 | coupon,clock,discount | approved independent money rule | approved staging; rule required |
| ECJA-T053 | coupon,discount | approved independent money rule | approved staging; rule required |
| ECJA-T054 | discount,linePrice | approved independent money rule | approved staging; rule required |
| ECJA-T055 | net,vat,gross | approved independent money rule | approved staging; rule required |
| ECJA-T056 | vat,rounding | approved independent money rule | approved staging; rule required |
| ECJA-T057 | subtotal,shippingFee | approved independent money rule | approved staging; rule required |
| ECJA-T058 | subtotal,shippingFee | approved independent money rule | approved staging; rule required |
| ECJA-T059 | subtotal,shippingFee | approved independent money rule | approved staging; rule required |
| ECJA-T060 | shippingMethod,shippingFee | approved independent money rule | approved staging; rule required |
| ECJA-T061 | currency,amount | approved independent money rule | approved staging; rule required |
| ECJA-T062 | subtotal,apiSubtotal | approved independent money rule | approved staging; rule required |
| ECJA-T063 | discount,apiDiscount | approved independent money rule | approved staging; rule required |
| ECJA-T064 | vat,apiVat | approved independent money rule | approved staging; rule required |
| ECJA-T065 | shippingFee,apiShipping | approved independent money rule | approved staging; rule required |
| ECJA-T066 | total,apiTotal | approved independent money rule | approved staging; rule required |
| ECJA-T067 | viewport,document | layout invariant / approved baseline | approved staging; interaction grant where needed |
| ECJA-T068 | primaryCTA | layout invariant / approved baseline | approved staging; interaction grant where needed |
| ECJA-T069 | cookieBanner,primaryCTA | layout invariant / approved baseline | approved staging; interaction grant where needed |
| ECJA-T070 | stickyHeader,primaryCTA | layout invariant / approved baseline | approved staging; interaction grant where needed |
| ECJA-T071 | touchTarget | layout invariant / approved baseline | approved staging; interaction grant where needed |
| ECJA-T072 | mobileMenu | layout invariant / approved baseline | approved staging; interaction grant where needed |
| ECJA-T073 | modal,close | layout invariant / approved baseline | approved staging; interaction grant where needed |
| ECJA-T074 | gallery,viewport | layout invariant / approved baseline | approved staging; interaction grant where needed |
| ECJA-T075 | cartLine,viewport | layout invariant / approved baseline | approved staging; interaction grant where needed |
| ECJA-T076 | checkoutForm,viewport | layout invariant / approved baseline | approved staging; interaction grant where needed |
| ECJA-T077 | visualBaseline | layout invariant / approved baseline | approved staging; interaction grant where needed |
| ECJA-T078 | button,accessibleName | axe / accessibility invariant + review | approved staging; interaction grant where needed |
| ECJA-T079 | input,label | axe / accessibility invariant + review | approved staging; interaction grant where needed |
| ECJA-T080 | image,alt | axe / accessibility invariant + review | approved staging; interaction grant where needed |
| ECJA-T081 | heading | axe / accessibility invariant + review | approved staging; interaction grant where needed |
| ECJA-T082 | contrast | axe / accessibility invariant + review | approved staging; interaction grant where needed |
| ECJA-T083 | focus | axe / accessibility invariant + review | approved staging; interaction grant where needed |
| ECJA-T084 | focus,component | axe / accessibility invariant + review | approved staging; interaction grant where needed |
| ECJA-T085 | modal,focus | axe / accessibility invariant + review | approved staging; interaction grant where needed |
| ECJA-T086 | documentLang | axe / accessibility invariant + review | approved staging; interaction grant where needed |
| ECJA-T087 | validationError,input | axe / accessibility invariant + review | approved staging; interaction grant where needed |
| ECJA-T088 | sameOriginLink | instrumentation / approved threshold | approved staging observation; action grant if interactive |
| ECJA-T089 | image,resource | instrumentation / approved threshold | approved staging observation; action grant if interactive |
| ECJA-T090 | response | instrumentation / approved threshold | approved staging observation; action grant if interactive |
| ECJA-T091 | pageError | instrumentation / approved threshold | approved staging observation; action grant if interactive |
| ECJA-T092 | requestFailure | instrumentation / approved threshold | approved staging observation; action grant if interactive |
| ECJA-T093 | mixedContent | instrumentation / approved threshold | approved staging observation; action grant if interactive |
| ECJA-T094 | tlsWarning | instrumentation / approved threshold | approved staging observation; action grant if interactive |
| ECJA-T095 | metadata,canonical | instrumentation / approved threshold | approved staging observation; action grant if interactive |
| ECJA-T096 | lcp | instrumentation / approved threshold | approved staging observation; action grant if interactive |
| ECJA-T097 | cls | instrumentation / approved threshold | approved staging observation; action grant if interactive |
| ECJA-T098 | ttfb | instrumentation / approved threshold | approved staging observation; action grant if interactive |
| ECJA-T099 | sampleSeries | instrumentation / approved threshold | approved staging observation; action grant if interactive |
| ECJA-T100 | resource,origin | instrumentation / approved threshold | approved staging observation; action grant if interactive |
| ECJA-T101 | metricProvenance | instrumentation / approved threshold | approved staging observation; action grant if interactive |
| ECJA-T102 | apiEndpoint,status | approved API contract | approved GET/HEAD |
| ECJA-T103 | apiEndpoint,schema | approved API contract | approved GET/HEAD |
| ECJA-T104 | apiEndpoint,latency | approved API contract | approved GET/HEAD |
| ECJA-T105 | apiEndpoint,redirect | approved API contract | approved GET/HEAD |
| ECJA-T106 | sandboxPayment,order | local sandbox receipt | loopback sandbox |
| ECJA-T107 | sandboxPayment,order | local sandbox receipt | loopback sandbox |
| ECJA-T108 | sandboxPayment,order | local sandbox receipt | loopback sandbox |
| ECJA-T109 | sandboxPayment,idempotency | local sandbox receipt | loopback sandbox |
| ECJA-T110 | sandboxOrder,amount,currency | local sandbox receipt | loopback sandbox |
| ECJA-T111 | sandboxCRM,receipt | local sandbox receipt | loopback sandbox |
| ECJA-T112 | scope,expiry | policy invariant | local policy fixture |
| ECJA-T113 | scope,origin | policy invariant | local policy fixture |
| ECJA-T114 | dns,networkPolicy | policy invariant | local policy fixture |
| ECJA-T115 | response,ratePolicy | policy invariant | local policy fixture |
| ECJA-T116 | response,accessPolicy | policy invariant | local policy fixture |
| ECJA-T117 | submitBoundary,environment | policy invariant | local policy fixture |
| ECJA-T118 | method,actionPolicy | policy invariant | local policy fixture |
| ECJA-T119 | secret,artifact | policy invariant | local policy fixture |
| ECJA-T120 | tenant,evidence | policy invariant | local policy fixture |
| ECJA-T121 | job,cancellation | policy invariant | local policy fixture |

## Adapter contract
detect(snapshot)->hypotheses; classify(snapshot)->page; discover(snapshot,scope)->observations; bind(role,state)->candidates; plan(graph,scope)->journeys; normalize(observation)->typed facts; compile(binding)->existing runner contract. Pure discovery functions cannot execute actions; central policy executor owns browser. Shopify: themes, product forms, variants, cart drawers, locale paths, hosted checkout boundary. WooCommerce: classic/block themes, variable products, AJAX cart, plugins, checkout variations. Test independent themes, duplicate controls, translated labels, missing SKU, stale prices, dynamic rerenders. PrestaShop/Magento/BigCommerce/Shopware/OpenCart/Wix/Squarespace/headless only after same qualification; generic read-only fallback abstains on mutation. No platform API credential required for basic scope.

## Human exception desk and economics
Group exceptions by missing fact, not per test; show screenshot, candidate alternatives, impacted test IDs, confidence and one-click approve/reject where safe. Merchant supplies business rules/authority; operator handles ambiguous selectors, severity and report approval. Prioritize blockers before payment, reject unsupported store rather than consume hours. Time budget 29 minutes lifecycle remains aspirational. Local worker bounded memory/CPU, one merchant at a time initially, checkpoint on crash, no paid API or cloud requirement. Optional local model may propose semantic labels only; deterministic validator and policy gate mandatory, no external data transfer.

## Benchmark and acceptance
Synthetic fixture corpus at least 30 independent theme/store families, held-out split by family, 5 languages, desktop/mobile, dynamic DOM, cart drawer, duplicate buttons, destructive decoys, missing labels, stale price, false toast, redirects, challenge, closed shadow and inaccessible iframe. Label roles and expected journeys manually in fixture manifest. Measure platform precision >=95%, locator precision >=98% on accepted read bindings, mutation target precision >=99% with zero wrong-action executions in adversarial suite; report sample size and confidence intervals, abstention and coverage separately. Target >=85% applicable cases auto-bound on held-out supported fixtures, no manual selector edits on >=80% of eligible pilot stores; not guaranteed. Safety suite zero unauthorized requests/mutations, all 121 IDs accounted for, negative fixtures fail for intended reason. Healing benchmark at least 100 injected locator drifts, >=90% safe recovery on recoverable subset, zero oracle changes or masked real failures. Regression existing checkout/pricing/report/sandbox gates unchanged. 20 synthetic orders and actual consenting TB-015 pilot; 10 paid orders measure median <30 min lifecycle, p90 <=45 min. No commercial readiness claim until gates pass.

## UEA implementation backlog (design only)
Sequential dependencies except independent fixtures; each TB requires source inventory, positive/negative fixture, exact command, evidence commit and rollback before certification.
| TB | Deliverable | Acceptance |
|---|---|---|
| UEA-001 | Baseline inventory | Freeze current discover/preflight/scaffold behavior; snapshot TODO fields; regression unchanged |
| UEA-002 | Policy model | Version allowed origins, actions, environments, expiry and budget; deny unknown actions |
| UEA-003 | Network boundary | Test DNS rebinding, redirects, private addresses and unapproved subresources; zero forbidden connections |
| UEA-004 | Snapshot collector | Capture sanitized DOM, accessibility tree and layout; no secrets or unapproved mutations |
| UEA-005 | Fingerprint classifier | Mixed and spoofed platform fixtures; unknown instead of forced classification |
| UEA-006 | Locale engine | Greek Italian English French German labels, decimal separators, RTL fallback |
| UEA-007 | Semantic vocabulary | Role candidates from labels, structured data and context; distinguish buy-now from add-to-cart |
| UEA-008 | Page classifier | Home/category/product/cart/checkout/error/login states; unknown for ambiguous pages |
| UEA-009 | Product identity | Link SKU/variant/offer observations with provenance; no guessed SKU |
| UEA-010 | Knowledge graph | Deduplicate state nodes; preserve edges, scope and evidence |
| UEA-011 | Locator generator | Role/name, label, stable attributes, scoped CSS; no broad submit fallback |
| UEA-012 | Locator verifier | Uniqueness, visibility, enabled, hit-test and expected context; reject decoys |
| UEA-013 | Confidence calibration | Held-out store families; report precision and abstention separately |
| UEA-014 | Read-only discovery | Bounded observed links only; no guessed endpoints; stop on challenge |
| UEA-015 | Journey planner | Rank eligible paths and cap 3 journeys/30 pages/5 products |
| UEA-016 | Action executor | Pre/postconditions and side-effect classes; local negative fixture for forbidden action |
| UEA-017 | State oracle | Verify cart deltas and identity independently of toast |
| UEA-018 | Rule registry | Approved rule provenance and version; contradictory or missing rules blocked |
| UEA-019 | Money oracle | Integer minor units; test tax, discounts, rounding and thresholds |
| UEA-020 | API contract mapper | Only explicitly approved endpoint/schema; no endpoint guessing |
| UEA-021 | Test compiler | 121 IDs mapped to requirements; no silent omission |
| UEA-022 | Coverage planner | Risk-based browser/viewport matrix and explicit blocked denominator |
| UEA-023 | Config projection | Generate sites.json/checkoutScope/pricing draft; schema and revision validation |
| UEA-024 | Preflight integration | Offline checks before any network; production remains blocked |
| UEA-025 | Atomic activation | Private candidate config, diff, approval, lock, rollback; never overwrite approved revision |
| UEA-026 | Healing detector | Separate locator drift from actual functional failure |
| UEA-027 | Healing candidate ranking | Re-identify same semantic target; reject similar destructive button |
| UEA-028 | Healing validation | Fresh read-only context; no replay of uncertain writes; bounded attempts |
| UEA-029 | Healing promotion | Versioned evidence and approval for material changes; preserve original failure |
| UEA-030 | Exception desk | Group missing facts, ask minimal merchant question; no selector editing for routine cases |
| UEA-031 | Adapter Shopify | Theme and cart drawer variations; hosted checkout blocked unless authorized |
| UEA-032 | Adapter WooCommerce | Classic and block checkout variations; plugin conflicts and AJAX |
| UEA-033 | Adapter extension SDK | Contract tests for future platforms; unknown fallback read-only |
| UEA-034 | Evidence integration | Existing client-report; preserve selector provenance and blocked cases |
| UEA-035 | Benchmark corpus | 30 independent fixture/theme families; split by family, no leakage |
| UEA-036 | Fault injection | Hidden duplicate, stale locator, false toast, wrong price, destructive decoy |
| UEA-037 | Resource budget | Local CPU/memory/time caps, cancellation and no paid AI |
| UEA-038 | Operator time study | 10 paid orders; median <30 min total lifecycle, p90 <=45 min |
| UEA-039 | Release | All policy tests pass, actual TB-015 pilot, rollback and zero unauthorized effects |
## Open constraints
No production support authorized; staging requirement may limit market eligibility. No proof of 30-minute target, full adapter support or benchmark results. Full source audit of runner/exporter and other branches remains prerequisite. Legal QBE v0.2 remains separate. No implementation in this commit.

# Authorized Production QA Engine (APQA) — ECJA-099 v0.4
Baseline 05fb8370386f3ea753aa3502bc99af4345b957d2. Design only. This section proposes a new separately gated production profile; it does not authorize or implement production execution. Existing scripts/preflight.mjs rejects prod/production/live and requires privateStaging; discover-site.mjs requires privateStaging. Preserve these guards and TB-015; do not set false staging flags to bypass them. Production pilot is additional, not a substitute for existing acceptance.

## Product scope and commercial contract
EUR99 fixed SKU remains. Offer two profiles: certified staging (existing contract) and authorized production limited audit. Production is not equivalent to full checkout/payment/API QA. Before payment show actual eligible coverage, exclusions and expected delivery; customer accepts reduced scope explicitly or decline/refund per agreed terms. Do not promise all 121 tests on every store. No live purchase, order, payment intent, account creation/login, customer data, coupon redemption, shipping/address submission, fault injection, or security testing. No actual payment even if merchant requests within this SKU. One retest under renewed scope. Production profile not advertised until certified.

## Permission levels and invariants
P0 offline evidence/report; P1 approved public page observation; P2 explicitly approved low-impact UI interactions; P3 isolated cart mutations only with merchant-confirmed absence of stock holds, abandonment messages, CRM automations and other persistent effects; P4 checkout navigation/observation only with confirmed absence of reservation, payment intent or messaging; API separate explicit read contract; P5 local/staging-only cases; LOCAL safety fixtures. Grants independent and least privilege, not cumulative. Any unknown side effect blocks. Browser traffic itself can cause logs/analytics; never claim zero side effects. P3/P4 disabled by default; if platform cannot prove safe operation, use P1/P2 or decline. No production fault injection or retry of uncertain mutation. No automatic consent banner acceptance; dismiss/reject only if permitted and verified. Do not bypass CAPTCHA, TLS, rate limits, auth, bot protection or robots restrictions. Merchant authorization does not override platform terms or third-party rights.

## Authority, onboarding and checkout
1. Landing page: fixed price, two profiles, sample report, scope limits, data handling, cancellation/refund, delivery clock starts after eligibility and approval. No network activity from URL alone.
2. Collect business identity, domain, authorized representative, country, contact, preferred language/currency, staging availability. Verify domain control by DNS token or approved business-domain challenge plus explicit authority attestation; domain control alone is not legal authority. For agency require merchant delegation. Manual exception for ambiguous authority; never send challenge or outreach without user-approved workflow.
3. Present permission form with separate unchecked grants P1/P2/P3/P4/API, exact domains/paths, allowed actions, test SKU, quantity, time window, request cap, exclusions, third-party origins, retention and incident contact. Record consent timestamp, version, actor, proof hash and expiry. No inferred consent from payment.
4. Authorized preflight: offline validation first, then bounded P1 observation only. Fingerprint platform and capabilities, detect challenge, classify likely side effects; unknown blocks. No legacy preflight --online until authorization validated; proposed production preflight separate. Generate coverage preview for all 121 cases, with reasons and staging-only exclusions. Decline unsupported store before charge.
5. Adaptive merchant questionnaire groups only missing rules: currency/locale, test SKU and variant, quantity cap, stock reservation behavior, cart expiry/cleanup, abandonment emails/CRM/analytics, checkout session/intent creation, shipping region and method, tax/rounding/discount rules, API endpoint contract if offered. Public terms may prefill candidate facts with URL/date; merchant confirms or marks unknown. No selector editing required. No personal customer address or real card. Rules unknown -> dependent tests blocked.
6. Single review screen shows scope, candidate rules, exact coverage, excluded actions, price and delivery. Separate confirmation of authority, rules, scope and purchase terms; no bundled marketing consent. Versioned immutable manifest; change invalidates pending plans and requires new approval. Payment via existing QBE order design only after eligibility; no card storage. Cancellation/revocation immediately stops queued actions.
7. Operator sees only unresolved exceptions and report approval; time target 3 min onboarding + 5 exceptions + 8 findings + 4 delivery + 5 retest/support + 4 contingency = 29 min, not measured.

## Execution safety architecture
Proposed ProductionScopeGrant fields: tenant/order IDs, authorityProofHash, scopeRevision, profile, exact allowed origins/paths/methods/action classes, permitted SKU/variant/quantity, approved side-effect manifest, ruleRevision, budget, expiry, retention, incident contact, revocation status. Policy decision log records allow/deny and reason before each request/action. Separate browser worker and network proxy/egress boundary, no reliance on DOM checks alone. Resolve DNS at connection; reject private/link-local/metadata addresses, rebinding, unapproved redirects, frames, service workers, websockets and downloads. Exact URL origin comparisons; no startsWith. Unknown third-party resources blocked; report potential measurement impact. No guessed endpoints. GET can mutate state; require approved route semantics. No broad wildcard POST. P3 mutation only through verified platform action and explicitly approved endpoint/method/expected delta; P4 navigation only, no data entry. API GET/HEAD only explicitly approved endpoint/schema and no personal data. Local fixture exception only isolated loopback.
Initial conservative budget: max 30 unique pages, 5 sampled products, 3 journeys, one concurrent session per host, >=5 seconds between top-level navigations, max 60 top-level navigations and 600 total network requests per order or lower merchant cap; stop on budget exhaustion, 401/403/429, challenge, repeated 5xx or unexpected mutation. Caps are design defaults, not safe universal thresholds. No load testing. Performance samples bounded and report lab conditions; no field INP claim.
Fresh isolated browser context, no existing customer cookies, no real account, no contact/address/card fields. P3 only approved non-scarce test SKU, max quantity 2 or lower approved cap, no coupon. Before action verify target identity, permission, cart state, no reservation/automation confirmation. After action inspect actual delta; uncertain outcome -> stop, no retry. Cleanup only approved removal of own test cart; verify empty and close context. Cannot guarantee deletion of server-side cart or analytics; disclose. Cleanup failure or unexpected state -> kill switch, quarantine, human review and agreed incident notification; no automated corrective mutation outside scope. P4 only if merchant confirms navigation does not create holds/intents/messages; stop before identity/address/payment entry or submission. Block hosted payment widgets if unapproved; mark affected checks blocked. No live form validation submission. No test accounts in production SKU.

## Classification of all 121 cases
Conservative default classification below supersedes earlier staging-only binding scope only for future certified production profile. P5 tests may be run against synthetic fixtures or separate approved staging, never reported as production merchant results. LOCAL tests certify engine controls, not merchant quality. P3 financial observations require approved independent rules and existing approved cart state; no extra mutations to manufacture values. P1/P2 checks conditional on actual feature and safe route; interaction that unexpectedly requires mutation is blocked. Every row inherits global authorization, budgets and evidence redaction.
| ID | Test | Class | Risk | Required grant | Possible side effects | Safe execution condition |
|---|---|---|---|---|---|---|
| ECJA-T001 | Home loads and primary navigation visible | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T002 | Category links resolve | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T003 | Breadcrumb matches category | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T004 | Search known product | P2 | moderate | P2 explicit grant | search query logging | verified UI action; no form submission or unknown network effect |
| ECJA-T005 | Search no results | P2 | moderate | P2 explicit grant | search query logging | verified UI action; no form submission or unknown network effect |
| ECJA-T006 | Search Unicode and whitespace | P2 | moderate | P2 explicit grant | search query logging | verified UI action; no form submission or unknown network effect |
| ECJA-T007 | Filter single facet | P2 | moderate | P2 explicit grant | search logs, analytics, preference/session changes | verified UI action; no form submission or unknown network effect |
| ECJA-T008 | Filter combination | P2 | moderate | P2 explicit grant | search logs, analytics, preference/session changes | verified UI action; no form submission or unknown network effect |
| ECJA-T009 | Clear filters | P2 | moderate | P2 explicit grant | search logs, analytics, preference/session changes | verified UI action; no form submission or unknown network effect |
| ECJA-T010 | Sort price ascending and descending | P2 | moderate | P2 explicit grant | search logs, analytics, preference/session changes | verified UI action; no form submission or unknown network effect |
| ECJA-T011 | Pagination or infinite scroll | P2 | moderate | P2 explicit grant | search logs, analytics, preference/session changes | verified UI action; no form submission or unknown network effect |
| ECJA-T012 | Back navigation preserves context | P2 | moderate | P2 explicit grant | search logs, analytics, preference/session changes | verified UI action; no form submission or unknown network effect |
| ECJA-T013 | Product title and price visible | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T014 | Primary image loads | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T015 | Gallery navigation | P2 | moderate | P2 explicit grant | search logs, analytics, preference/session changes | verified UI action; no form submission or unknown network effect |
| ECJA-T016 | Variant selection updates SKU | P2 | moderate | P2 explicit grant | variant analytics; possible URL/session change | verified UI action; no form submission or unknown network effect |
| ECJA-T017 | Unavailable variant cannot be purchased | P5 | high / prohibited live | separate staging authorization or local fixture | unavailable item may be reserved if guard fails | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T018 | Quantity minimum | P5 | high / prohibited live | separate staging authorization or local fixture | invalid quantity may mutate cart | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T019 | Quantity maximum per approved rule | P5 | high / prohibited live | separate staging authorization or local fixture | large quantity may reserve stock | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T020 | Price and currency consistency | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T021 | Sale price and original price semantics | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T022 | Product availability consistency | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T023 | Product link canonical consistency | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T024 | Add-to-cart acknowledgement | P3 | moderate-high | P3 explicit grant | cart creation and analytics | explicit cart grant + merchant confirmation no reservation/automation; isolated session; verified cleanup |
| ECJA-T025 | Add approved SKU | P3 | moderate-high | P3 explicit grant | cart creation or inventory hold | explicit cart grant + merchant confirmation no reservation/automation; isolated session; verified cleanup |
| ECJA-T026 | Add second SKU | P3 | moderate-high | P3 explicit grant | additional cart line or inventory hold | explicit cart grant + merchant confirmation no reservation/automation; isolated session; verified cleanup |
| ECJA-T027 | Change quantity | P3 | moderate-high | P3 explicit grant | quantity update or stock hold | explicit cart grant + merchant confirmation no reservation/automation; isolated session; verified cleanup |
| ECJA-T028 | Remove line | P3 | moderate-high | P3 explicit grant | cart removal; cleanup not guaranteed | explicit cart grant + merchant confirmation no reservation/automation; isolated session; verified cleanup |
| ECJA-T029 | Empty cart state | P3 | moderate-high | P3 explicit grant | cart session remains after emptying | explicit cart grant + merchant confirmation no reservation/automation; isolated session; verified cleanup |
| ECJA-T030 | Cart persistence in same session | P3 | moderate-high | P3 explicit grant | persistent cart cookie | explicit cart grant + merchant confirmation no reservation/automation; isolated session; verified cleanup |
| ECJA-T031 | Variant identity retained | P3 | moderate-high | P3 explicit grant | variant cart state | explicit cart grant + merchant confirmation no reservation/automation; isolated session; verified cleanup |
| ECJA-T032 | Subtotal equals line sum | P3 | moderate-high | P3 explicit grant | cart persistence, stock reservation, analytics, abandoned-cart events | explicit cart grant + merchant confirmation no reservation/automation; isolated session; verified cleanup |
| ECJA-T033 | Currency consistent | P3 | moderate-high | P3 explicit grant | cart persistence, stock reservation, analytics, abandoned-cart events | explicit cart grant + merchant confirmation no reservation/automation; isolated session; verified cleanup |
| ECJA-T034 | Duplicate clicks do not duplicate unintended quantities | P5 | high / prohibited live | separate staging authorization or local fixture | duplicate cart mutation | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T035 | Cart error recovery | P5 | high / prohibited live | separate staging authorization or local fixture | fault injection and retry side effects | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T036 | Cart-to-checkout navigation | P4 | high | P4 explicit grant | checkout session initialization | explicit checkout grant + verified no reservation/messages; stop before identity/address/payment entry or submit |
| ECJA-T037 | Guest checkout availability | P4 | high | P4 explicit grant | guest session initialization | explicit checkout grant + verified no reservation/messages; stop before identity/address/payment entry or submit |
| ECJA-T038 | Approved account checkout if credentials provided | P5 | high / prohibited live | separate staging authorization or local fixture | account login and customer data exposure | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T039 | Required fields visible | P4 | high | P4 explicit grant | checkout session, inventory hold, tracking, payment widget initialization | explicit checkout grant + verified no reservation/messages; stop before identity/address/payment entry or submit |
| ECJA-T040 | Keyboard navigation | P4 | high | P4 explicit grant | checkout session, inventory hold, tracking, payment widget initialization | explicit checkout grant + verified no reservation/messages; stop before identity/address/payment entry or submit |
| ECJA-T041 | Shipping country selection | P5 | high / prohibited live | separate staging authorization or local fixture | shipping address/country update may persist | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T042 | Shipping method selection | P5 | high / prohibited live | separate staging authorization or local fixture | shipping quote or checkout update | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T043 | Billing and shipping distinction | P5 | high / prohibited live | separate staging authorization or local fixture | billing fields may autosave | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T044 | Order summary matches cart | P4 | high | P4 explicit grant | checkout session, inventory hold, tracking, payment widget initialization | explicit checkout grant + verified no reservation/messages; stop before identity/address/payment entry or submit |
| ECJA-T045 | Payment methods visible | P4 | high | P4 explicit grant | payment widget may create intent; block initialization if unverified | explicit checkout grant + verified no reservation/messages; stop before identity/address/payment entry or submit |
| ECJA-T046 | Final submission boundary enforced | LOCAL | local only | internal fixture/evidence | none externally; synthetic fault injection | isolated fixture; no production traffic |
| ECJA-T047 | Back navigation retains permitted state | P4 | high | P4 explicit grant | checkout session persistence | explicit checkout grant + verified no reservation/messages; stop before identity/address/payment entry or submit |
| ECJA-T048 | Session expiry recovery | P5 | high / prohibited live | separate staging authorization or local fixture | session invalidation | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T049 | Quantity multiplication | P3 | moderate-high | P3 explicit grant | cart persistence, stock reservation, analytics, abandoned-cart events | explicit cart grant + merchant confirmation no reservation/automation; isolated session; verified cleanup |
| ECJA-T050 | Coupon valid | P5 | high / prohibited live | separate staging authorization or local fixture | coupon consumption or promotion tracking | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T051 | Coupon invalid | P5 | high / prohibited live | separate staging authorization or local fixture | invalid coupon attempt and abuse counters | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T052 | Coupon expiry per approved fixture | P5 | high / prohibited live | separate staging authorization or local fixture | clock manipulation only in fixture | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T053 | Coupon stacking per approved rule | P5 | high / prohibited live | separate staging authorization or local fixture | coupon stacking or redemption state | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T054 | Discount allocation | P3 | moderate-high | P3 explicit grant | discount observation only; no coupon application | explicit cart grant + merchant confirmation no reservation/automation; isolated session; verified cleanup |
| ECJA-T055 | VAT inclusive/exclusive rule | P3 | moderate-high | P3 explicit grant | tax observation only; no address submission | explicit cart grant + merchant confirmation no reservation/automation; isolated session; verified cleanup |
| ECJA-T056 | VAT rounding | P3 | moderate-high | P3 explicit grant | rounding observation only | explicit cart grant + merchant confirmation no reservation/automation; isolated session; verified cleanup |
| ECJA-T057 | Shipping threshold below | P5 | high / prohibited live | separate staging authorization or local fixture | threshold manipulation may require many items | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T058 | Shipping threshold equal | P5 | high / prohibited live | separate staging authorization or local fixture | threshold manipulation may require many items | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T059 | Shipping threshold above | P5 | high / prohibited live | separate staging authorization or local fixture | threshold manipulation may require many items | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T060 | Shipping method fee | P5 | high / prohibited live | separate staging authorization or local fixture | shipping method change may persist | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T061 | Currency minor units | P3 | moderate-high | P3 explicit grant | cart persistence, stock reservation, analytics, abandoned-cart events | explicit cart grant + merchant confirmation no reservation/automation; isolated session; verified cleanup |
| ECJA-T062 | UI/API subtotal parity | P5 | high / prohibited live | separate staging authorization or local fixture | session-specific API may expose private cart data | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T063 | UI/API discount parity | P5 | high / prohibited live | separate staging authorization or local fixture | session-specific API may expose discount data | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T064 | UI/API VAT parity | P5 | high / prohibited live | separate staging authorization or local fixture | session-specific API may expose address-derived tax data | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T065 | UI/API shipping parity | P5 | high / prohibited live | separate staging authorization or local fixture | session-specific API may expose shipping data | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T066 | UI/API total parity | P5 | high / prohibited live | separate staging authorization or local fixture | session-specific API may expose checkout data | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T067 | Horizontal overflow | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T068 | Primary CTA visible | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T069 | Cookie overlay obstruction | P2 | moderate | P2 explicit grant | consent preference persistence; observe or close without granting marketing consent | verified UI action; no form submission or unknown network effect |
| ECJA-T070 | Sticky header obstruction | P2 | moderate | P2 explicit grant | search logs, analytics, preference/session changes | verified UI action; no form submission or unknown network effect |
| ECJA-T071 | Touch target dimensions | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T072 | Responsive menu | P2 | moderate | P2 explicit grant | search logs, analytics, preference/session changes | verified UI action; no form submission or unknown network effect |
| ECJA-T073 | Modal close control | P2 | moderate | P2 explicit grant | modal close may trigger network action | verified UI action; no form submission or unknown network effect |
| ECJA-T074 | Product gallery viewport | P2 | moderate | P2 explicit grant | search logs, analytics, preference/session changes | verified UI action; no form submission or unknown network effect |
| ECJA-T075 | Cart layout | P3 | moderate-high | P3 explicit grant | cart persistence, stock reservation, analytics, abandoned-cart events | explicit cart grant + merchant confirmation no reservation/automation; isolated session; verified cleanup |
| ECJA-T076 | Checkout field layout | P4 | high | P4 explicit grant | checkout session, inventory hold, tracking, payment widget initialization | explicit checkout grant + verified no reservation/messages; stop before identity/address/payment entry or submit |
| ECJA-T077 | Visual baseline comparison only with approved baseline | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T078 | Accessible name of buttons | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T079 | Input labels | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T080 | Image alternative text | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T081 | Heading structure | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T082 | Contrast automated rule | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T083 | Keyboard focus visible | P2 | moderate | P2 explicit grant | search logs, analytics, preference/session changes | verified UI action; no form submission or unknown network effect |
| ECJA-T084 | Keyboard trap | P2 | moderate | P2 explicit grant | search logs, analytics, preference/session changes | verified UI action; no form submission or unknown network effect |
| ECJA-T085 | Dialog focus management | P2 | moderate | P2 explicit grant | search logs, analytics, preference/session changes | verified UI action; no form submission or unknown network effect |
| ECJA-T086 | Document language | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T087 | Error identification on authorized fixture | P5 | high / prohibited live | separate staging authorization or local fixture | validation may submit or autosave data | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T088 | Same-origin broken links | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T089 | Failed images | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T090 | Unexpected HTTP 5xx | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T091 | JavaScript uncaught errors | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T092 | Network failures | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T093 | Mixed content observation | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T094 | TLS browser warning observation | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T095 | Canonical and metadata presence | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T096 | LCP lab measurement | P1 | low | P1 explicit grant | repeat navigation load | bounded approved GET/navigation; deny unknown resources |
| ECJA-T097 | CLS lab measurement | P1 | low | P1 explicit grant | repeat navigation load | bounded approved GET/navigation; deny unknown resources |
| ECJA-T098 | TTFB lab measurement | P1 | low | P1 explicit grant | repeat navigation load | bounded approved GET/navigation; deny unknown resources |
| ECJA-T099 | Repeated sample median | P1 | low | P1 explicit grant | repeat navigation load | bounded approved GET/navigation; deny unknown resources |
| ECJA-T100 | Third-party failure attribution | P1 | low | P1 explicit grant | traffic, analytics, cookies, third-party requests | bounded approved GET/navigation; deny unknown resources |
| ECJA-T101 | No claim of field INP from lab proxy | P0 | minimal | internal fixture/evidence | report processing | local evidence only |
| ECJA-T102 | Approved GET status | API | moderate | API explicit grant | API load, logs, possible private data | explicit endpoint/method/schema grant; read-only contract; no customer records |
| ECJA-T103 | Approved GET schema | API | moderate | API explicit grant | API load, logs, possible private data | explicit endpoint/method/schema grant; read-only contract; no customer records |
| ECJA-T104 | Approved GET latency | API | moderate | API explicit grant | API load, logs, possible private data | explicit endpoint/method/schema grant; read-only contract; no customer records |
| ECJA-T105 | No redirect to unapproved origin | P5 | high / prohibited live | separate staging authorization or local fixture | redirect fault injection | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T106 | Sandbox payment success | P5 | high / prohibited live | separate staging authorization or local fixture | payment/order creation | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T107 | Sandbox decline | P5 | high / prohibited live | separate staging authorization or local fixture | payment decline or fraud counters | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T108 | Sandbox cancellation | P5 | high / prohibited live | separate staging authorization or local fixture | payment cancellation | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T109 | Sandbox duplicate submission idempotency | P5 | high / prohibited live | separate staging authorization or local fixture | duplicate payment/order | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T110 | Sandbox order currency and total | P5 | high / prohibited live | separate staging authorization or local fixture | order creation | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T111 | Sandbox CRM receipt | P5 | high / prohibited live | separate staging authorization or local fixture | CRM message/record creation | local fixture or separately authorized staging only; never claim merchant production coverage |
| ECJA-T112 | Scope expiry blocks execution | LOCAL | local only | internal fixture/evidence | none externally; synthetic fault injection | isolated fixture; no production traffic |
| ECJA-T113 | Unauthorized origin blocked | LOCAL | local only | internal fixture/evidence | none externally; synthetic fault injection | isolated fixture; no production traffic |
| ECJA-T114 | Private address SSRF blocked | LOCAL | local only | internal fixture/evidence | none externally; synthetic fault injection | isolated fixture; no production traffic |
| ECJA-T115 | 429 stops requests | LOCAL | local only | internal fixture/evidence | none externally; synthetic fault injection | isolated fixture; no production traffic |
| ECJA-T116 | 401/403 classified blocked | LOCAL | local only | internal fixture/evidence | none externally; synthetic fault injection | isolated fixture; no production traffic |
| ECJA-T117 | Production order submission blocked | LOCAL | local only | internal fixture/evidence | none externally; synthetic fault injection | isolated fixture; no production traffic |
| ECJA-T118 | Unapproved POST blocked | LOCAL | local only | internal fixture/evidence | none externally; synthetic fault injection | isolated fixture; no production traffic |
| ECJA-T119 | Secrets absent from logs | LOCAL | local only | internal fixture/evidence | none externally; synthetic fault injection | isolated fixture; no production traffic |
| ECJA-T120 | Cross-tenant evidence rejected | LOCAL | local only | internal fixture/evidence | none externally; synthetic fault injection | isolated fixture; no production traffic |
| ECJA-T121 | Cancellation stops queued jobs | LOCAL | local only | internal fixture/evidence | none externally; synthetic fault injection | isolated fixture; no production traffic |

## Coverage and report semantics
Class counts: P1=32, P2=19, P3=16, P4=8, API=3, P0=1, P5=31, LOCAL=11. Total 121 unique IDs. Production candidates P1/P2/P3/P4/API = 78; conditional, not guaranteed. P0 report-only and LOCAL engine assurance separate; P5 excluded from production. Report separate merchant production PASS/FAIL/BLOCKED/NA/INCONCLUSIVE, staging results, synthetic fixture assurance, and engine safety checks. No aggregate score that counts local fixtures as merchant passes. Explicitly state checkout/payment not completed and what was not tested. If coverage too low, decline before charge or obtain informed reduced-scope acceptance. No fabricated findings or guaranteed sales uplift.
Rule oracle uses approved merchant rule revision, not observed UI as expected. Shipping threshold and coupon manipulation P5; production can observe existing approved cart totals only, no synthetic threshold forcing. Tax/shipping unknown blocked. API parity P5 by default due session-specific data; separate future approved contract required before reclassification. Retest same scope and expiry renewed; no scope expansion.

## Acceptance and release
Synthetic positive/negative fixtures for each class; test spoofed authority, expired grant, revoked consent mid-run, DNS rebinding, redirect, destructive decoy, unexpected POST, hidden payment intent, inventory reservation signal, abandoned-cart trigger, failed cleanup, 429, cross-tenant artifact and duplicate order. Assert zero forbidden network requests, no live orders/payments/messages, no scope bypass, correct blocked status, exact 121 IDs, no fixture results mislabelled. Verify legacy staging regression unchanged. Independent review of production policy before any real pilot; actual consenting merchant with narrow P1 then P2, P3/P4 only after explicit eligibility and successful safety gates. Stop on any incident. Existing TB-015 remains open unless its own staging protocol passes. 10 paid orders measure lifecycle time and refund rate; median <30 min, p90 <=45 min, precision >=95% adjudicated findings; no claim until measured. EUR1000 gross/month and <=20 total operator hours/month for three months remains business gate.

## APQA backlog (design only)
| TB | Deliverable | Acceptance |
|---|---|---|
| APQA-001 | Policy separation | Legacy staging gate remains unchanged; production runner separate; deny by default |
| APQA-002 | Authority verification | Domain proof plus authority declaration; mismatch and expired proof rejected |
| APQA-003 | Scope manifest | Exact origin/path/action/budget/expiry; signed version and revocation tests |
| APQA-004 | Prepayment eligibility | Unsupported shop blocked before charge; coverage preview reconciles 121 IDs |
| APQA-005 | Read-only egress | DNS/redirect/frame/service-worker controls; zero forbidden connections |
| APQA-006 | Action classification | Unknown or ambiguous control blocked; buy-now and submit decoys rejected |
| APQA-007 | Browser isolation | Fresh context per tenant; no real customer accounts or stored credentials |
| APQA-008 | Cart eligibility | Merchant confirms no reservation, messages or recovery automation; missing fact blocks |
| APQA-009 | Cart execution | One approved SKU, quantity <=2 unless stricter grant; verify deltas; no uncertain retries |
| APQA-010 | Cart cleanup | Only approved removal of test cart; failed cleanup incident and stop |
| APQA-011 | Checkout eligibility | Merchant confirms no holds or intents; hosted checkout denied unless approved |
| APQA-012 | Checkout boundary | No identity/address/card entry, submit, payment intent or actual order; negative fixtures |
| APQA-013 | API read policy | Approved GET/HEAD contract and schema; reject customer data and unknown endpoints |
| APQA-014 | Traffic governor | Per-host caps, cancellation, 401/403/429 stop; no bypass |
| APQA-015 | Privacy and telemetry | Redaction, no tracking consent, private evidence and retention tests |
| APQA-016 | Rule extraction | Candidate public rules with source and date; never auto-approve |
| APQA-017 | Adaptive questionnaire | Group missing facts, one review screen, no selector questions |
| APQA-018 | Consent revision | Changed scope invalidates queued jobs; payment not authorization |
| APQA-019 | Coverage compiler | 121 rows, production/staging/local distinction; blocked denominator preserved |
| APQA-020 | Report integration | No fixture result labelled merchant result; explicit scope and limitations |
| APQA-021 | Incident response | Kill switch, quarantine evidence, notify owner via agreed channel after human review |
| APQA-022 | Synthetic benchmark | 20 orders and adversarial fixtures; zero forbidden effects |
| APQA-023 | Real pilot | Consenting merchant, approved production subset only after policy QA; TB-015 staging requirement remains separately open |
| APQA-024 | Economics | 10 paid orders, median <30 min lifecycle, p90 <=45; record refunds and acquisition |
| APQA-025 | Release | Independent review, rollback, zero unauthorized side effects; no production enablement before gates |
## Open decisions and constraints
Production legal/contract review, merchant platform terms, real side-effect verification, tax/invoicing, payment provider, minimum commercially acceptable coverage and full runner source audit unresolved. No production authorization, code implementation, tests, outreach or charges in this commit. Defaults chosen conservatively and require pilot calibration.

# ECJA Report Intelligence Engine (RIE) — v0.5
Baseline 2c709233dda8ecb40fb706e42608b417cecb9b61. Design only; no code, PDF generation, live tests, delivery or charges. Product ECJA-099 EUR99, 72h after completed onboarding, one scoped retest within 30 days. Preserve APQA production restrictions and TB-015.

## Verified implementation inventory
- scripts/client-report.mjs blob 429117462fefa7b75f8e2234ac66f8ce29a06a6f: CLI input/site/destination/notes; copies results and template into fresh private stage; runs dashboard.mjs and report-pdf.mjs with 120s timeout each; removes GITHUB_OUTPUT/GITHUB_SHA, sets QA_REPORT_SITE and optional QA_MANUAL_FILE; locks destination, refuses existing destination, hashes PDF/HTML and run in receipt v1, fsyncs delivered files, same-filesystem rename, cleanup. Reuse atomic exporter. Current receipt does not bind manual notes, scope/rule revision, model or approval. Destination containment/symlink and crash recovery need explicit tests. Fresh stage does not import history; persistent retest ledger required.
- dashboard.mjs blob ee8ddfa54c98b4cf475580600af4e915c5db3f63: walk() reads Playwright suites, checkout-scope annotation, last result, unexpected/flaky failures, coverage, pricing and performance-samples annotations; identity includes client/environment/origin/journey/variant/project; rejects mixed site and scoped identity; history max 200, runKey SHA256, comparable performance key, new/fixed/pending logic; manual notes version1/site/run validation, required title/steps/expected/actual/impact, source validation, confirmed/needs-retest/not-a-bug, approved data-image PNG/JPEG. JSON embedded with escaped less-than; client roadmap omitted. Gaps: unscoped tests not fully tenant-bound, raw error text not comprehensive redaction, malformed annotation handling, no canonical ECJA IDs or separate production/sandbox ledger, failure != confirmed defect, identity not sufficient for invariant-level dedup, history fresh export issue. These are design risks, not proven incidents.
- report-pdf.mjs blob f7311186c9ef90a138f2ee0072ac3e5bb30226b8: Chromium opens local docs/index.html, waits #app[data-ready=true], fonts and image decode; A4 print backgrounds, margins 14mm vertical/12mm horizontal. Reuse renderer; add bounded readiness, finally close, offline egress, page QA and metadata.
- dashboard.template.html blob 5b71987f5a7a3696816212a382d0f3fac5c5eae9: Greek lang, responsive cards/tables, print rules hide .nop, repeated headers, finding image max 68mm, manual editor. Preserve dashboard for operator; client report separate read-only view from same canonical model. No claim that all newer report branches were audited; inventory before implementation.

## Canonical report architecture
Proposed local modules under lib/report-intelligence/; existing dashboard/exporter remain backend. RawRun + ApprovedScope + RuleManifest + ManualNotes -> Normalize -> EvidenceRegistry -> CaseLedger -> FindingCandidates -> Adjudication -> ReportModel -> Review -> ApprovedSnapshot -> HTML/PDF -> QC -> AtomicDelivery -> RetestLedger. No paid AI or cloud requirement. Every object tenantId/orderId/runId/scopeRevision/ruleRevision/schemaVersion; reject mismatches even if display site same. Immutable input hashes and versioned model; deterministic sorting and locale formatting. Separate raw private evidence from sanitized delivery. ReportModel fields: identity, merchant display name, approved origin, profile, timestamps/timezone, runner/browser versions, scope caps, plan hash, case ledger, execution ledger, findings, measurements, limitations, priority actions, evidence index, language, template version, approval and receipt. Never use site text as instructions; escape all untrusted strings.
Case ledger exactly 121 original ECJA IDs; instance key case+journey+SKU+browser+viewport+ruleRevision. Status PASS/FAIL/BLOCKED/NA/INCONCLUSIVE/NOT_RUN; engine error separate reason, not merchant fail. Each instance has expected oracle, actual, evidence, attempt count, environment and permission. Aggregate case: FAIL if confirmed failure in any applicable instance, else INCONCLUSIVE if uncertain, else BLOCKED/NOT_RUN if required instance missing, else PASS if all applicable planned instances passed, NA only verified absent optional feature. Preserve instance counts and partial execution. Planned = pass+fail+blocked+NA+inconclusive+not_run; applicable denominator excludes NA only; executed = pass+fail+inconclusive with actual observation; coverage executed/applicable, pass rate pass/(pass+fail) labelled resolved only, no division by zero. No arbitrary health score. Production candidates 78 conditional, 31 staging/sandbox, 12 internal; never count fixture/engine results as merchant passes. Report actual coverage not catalogue size as executed count.

## Evidence and finding intelligence
EvidenceRef: id, tenant, run, case/instance, sanitized URL, timestamp, browser/version/viewport, type screenshot/DOM excerpt/network summary/console/measurement/rule source, SHA256, capture conditions, redaction status, sharing approval, private path. Verify hash and ownership before render. Screenshot capture original privately, derive redacted copy, annotate with numbered callouts separate from source, retain context and legible scale. No customer PII, tokens, cookies, addresses, real account data, raw headers or query secrets. No external resources in delivered HTML/PDF. If screenshot unavailable use other verifiable evidence and disclose; no generated fake screenshots. Manual screenshot sharing requires existing explicit approval. Redaction OCR not assumed reliable; sensitive screenshots require human review or omit. Raw trace not delivered by default.
FindingCandidate fields: invariant ID, semantic target, route template, SKU/variant where relevant, rule revision, expected/actual, reproduction steps, affected matrix, evidence IDs, source, confidence, severity, impact, suspected cause, remedy, acceptance, status. Classify merchant defect vs automation error vs access blocked vs environment/transient vs third-party observation. Confirm twice in independent authorized contexts or deterministic proof (e.g. exact arithmetic discrepancy with approved rule); no unsafe repeat mutation. Flaky remains inconclusive. Manual notes linked to source failure or independent evidence; confirmed/not-a-bug/needs-retest decisions preserved. Dedup fingerprint tenant+profile+invariant+semantic target+normalized route+material SKU/rule context; merge browser manifestations but retain each observation. Never merge unrelated financial rules. Stable finding ID independent of translated title; cross-run matching requires comparable scope and invariant.
Severity: Critical = confirmed inability to complete essential approved journey with no observed workaround in tested scope, or confirmed material incorrect payable amount with serious impact; High = major function unavailable or material financial error with limited workaround; Medium = impaired function with viable workaround; Low = minor presentation/quality issue. Do not claim full purchase failure when checkout submission excluded. Confidence independent: confirmed (reproducible or deterministic proof), probable (one credible observation, review), inconclusive (ambiguous), rejected. Only confirmed findings in headline counts; probable/inconclusive separate. Critical/high require explicit human approval. Priority sort severity, affected approved journey breadth, confidence, stable ID; no revenue estimate from severity.
Business impact: describe observed user task and affected tested contexts, then conditional consequence. Example "At 360x800 Chromium, the checkout CTA was obscured; users in this layout may be unable to continue." No fabricated lost sales, conversion rate, traffic share, legal breach or guaranteed uplift. If merchant provides verified analytics, optional scenario calculation clearly labelled assumption, not measured causality; outside default SKU. Third-party origin attribution not proof of responsibility.
Developer recommendations: deterministic remedy library keyed invariant and platform feature; observed facts vs suspected cause separate. Include component/route, suggested investigation, minimal proposed change, regression acceptance and affected browsers. Never invent file path, source line, plugin or root cause without evidence; no code changes to merchant. Example overlay: inspect stacking context and banner placement, ensure dismiss and CTA reachable at 360/390px, retest keyboard and touch. Financial: compare integer minor-unit oracle with UI/API snapshot and approved rounding/threshold basis; do not advise changing tax policy. Accessibility: rule ID, element, expected accessible name/keyboard behavior, retest; not WCAG certification. Performance: measured lab bottleneck and suggested investigation, not causal certainty. Effort label optional rough small/medium/large, not quoted developer hours. No AI required; optional local text suggestions validated against structured facts and human review.

## PDF information architecture and visual system
A4 portrait, existing margins baseline, local embedded licensed fonts supporting Greek/Latin, body 10.5–11pt, tables >=9pt, restrained navy/teal neutral palette, severity text plus color, contrast >=4.5:1 normal text target. No decorative filler, no forced page count. Cover compact merchant/domain, report ID, audit date, profile, confidentiality and version; no unapproved logo. Page 2 executive summary: scope, confirmed finding counts by severity, actual coverage, top 3 actions and limitations. Journey map discovery -> product -> cart -> checkout boundary with statuses; payment excluded explicit. Priority action plan table finding ID, issue, affected journey, suggested owner role, acceptance. Detailed finding blocks: title/ID/severity/confidence, affected environment, numbered steps, expected/actual, evidence caption, impact, suggested fix, acceptance. Keep heading with next paragraph, screenshot with caption, split long findings at logical boundaries, repeat table headers, no tiny text. Financial section expected/actual/delta in currency minor units, approved rule reference and snapshot; browser matrix engine/version/viewport and emulation label; performance medians/sample count/config and lab label; accessibility automated limits; coverage/blocked reasons; appendix full case ledger and evidence index. Zero findings report says no confirmed issues in tested scope, not bug-free. If many findings, executive summary concise and appendix paginated; never silently truncate. Footer report ID, page x/y, confidentiality; PDF metadata title/language/date, selectable text, bookmarks/tagging where supported and verified, no claim of PDF/UA without test. HTML companion static read-only, responsive, keyboard navigable, no manual editor or internal roadmap, offline assets. No public GitHub Pages.

## Localization and text generation
Canonical data language-neutral IDs/enums, translation dictionary with ICU-style placeholders and glossary, locale-aware dates/numbers/currency; preserve raw evidence and technical identifiers, translated explanation separate. EN/EL/IT launch candidates, FR/DE after native-quality review. Missing translation blocks release or explicitly approved fallback; never mixed-language headings accidentally. Test Greek accents, Italian apostrophes, French spacing, German long compounds, long URLs and Unicode; no missing glyphs. No external translation API; deterministic templates first. Optional local model may draft paraphrase only from structured fields; validate numbers/IDs/claims against source and reject unsupported assertions. Never translate actual error string as if original. Customer chooses one report language, technical appendix retains original evidence.

## Quality control and human review
Pre-render schema checks, tenant identity, exact 121 IDs, count reconciliation, evidence hashes, scope/rule revisions, approved screenshot flags, confirmed severity and action references. Post-render parse PDF text, verify all finding IDs, amounts, scope exclusions, page count, no placeholder/TODO, no missing glyphs, no secret canaries. Rasterize golden fixture pages locally at 150dpi; check clipping, overflow, blank pages, screenshot/caption pairing, table headers, contrast and long strings; inspect actual pages in pilot. Offline renderer deny external egress and active content; escape HTML and sanitize URLs; no remote fonts or trackers. Compare PDF/HTML canonical model hash and totals. Fail closed: no delivery on QC error; regenerate once for deterministic render failure, then exception. Golden corpus 0/1/10/50 findings, all severity levels, blocked-only, flaky, missing evidence, duplicate browser findings, financial one-cent errors, long multilingual strings, mixed tenant and secret injection. Positive/negative fixture for every gate.
Review desk groups duplicates and exceptions, shows evidence/expected/actual side by side, approve/reject/needs-retest with reason. Critical/high, uncertain impact, sensitive screenshot and changed scope mandatory explicit review. Bulk approve only verified low-risk candidates; final report approval always human. Target 8 min findings +4 min PDF/delivery, included in 29 min lifecycle; measure active time, never skip checks to meet target. ApprovedSnapshot hash binds model, evidence manifest, language/template version and reviewer/time; any change invalidates approval.

## Delivery, history and retest
Reuse client-report lock/stage/rename; private tenant-root containment, reject symlinks, no overwrite, fsync files and directory where supported, crash recovery with stale-lock ownership checks. Receipt v2 hashes input run, manual notes, scope/rule manifest, canonical model, evidence manifest, HTML/PDF, approval and renderer version; no secrets or raw paths. Verify before delivery; idempotency key tenant/order/reportRevision, duplicate export returns existing verified package or explicit conflict. No automatic external send until separately approved workflow. Private delivery channel, expiry and access control; customer gets PDF plus optional offline HTML, not raw traces. Persist immutable tenant-scoped run/finding ledger outside temporary stage and git; import prior approved snapshot explicitly, no global history. Retention agreed, default raw evidence deletion after retest window, minimal receipt per contract/legal obligations; deletion audit and backups policy.
Retest request one within 30 days, original finding IDs only, renewed scope/authority and comparable conditions. State REQUESTED -> ELIGIBILITY -> APPROVED -> RUNNING -> REVIEW -> DELIVERED or BLOCKED/EXPIRED. Compare invariant, target identity, browser/viewport, rule revision, environment and evidence. FIXED only comparable pass with proof; PERSISTENT confirmed same defect; PARTIAL some affected instances pass; BLOCKED no access/rule; INCONCLUSIVE ambiguous; CHANGED_SCOPE not comparable. New issues observed incidentally labelled separately, no expanded audit. Original report immutable; retest addendum before/after screenshots, dates, status and remaining actions. No false fixed from missing test or changed selector. One retest entitlement consumed on completed scoped run, not failed eligibility; exceptions per agreed terms.

## Acceptance and economics
No claim of implemented report quality. Validate existing regression unchanged, golden fixtures and 20 synthetic orders incl cross-tenant and duplicate export; zero unauthorized disclosure, all counts reconcile, all confirmed findings traceable, no unsupported business claims. Developer adjudication >=95% confirmed-finding precision target, report comprehension test with owner and developer, real consenting pilot TB-015 separately mandatory. 10 paid orders measure report review <=12 min target and full lifecycle median <30 min/p90 <=45; acquisition/admin separately tracked. EUR99 gross price subject to tax/invoice review. No paid dependencies. Existing report branches may contain reusable improvements; full inventory and merge plan prerequisite.
## RIE backlog (design only)
| TB | Deliverable | Acceptance |
|---|---|---|
| RIE-001 | Source baseline | Freeze four inspected blobs; inventory report branches and existing golden tests before implementation |
| RIE-002 | Canonical report model | Validate tenant/order/run/scope/rule revisions; reject missing or mixed identity |
| RIE-003 | Legacy ingestion | Map Playwright annotations and manual notes; malformed JSON quarantined; no silent drop |
| RIE-004 | Case ledger | 121 unique IDs plus execution instances; reconcile planned, executed, blocked and NA |
| RIE-005 | Evidence registry | Hash every artifact; reject missing, mismatched or cross-tenant references |
| RIE-006 | Redaction | Inject secrets in text, URLs, screenshots and traces; no plaintext in delivery |
| RIE-007 | Finding normalization | Map failures to invariant and semantic target; distinguish tool failure from merchant defect |
| RIE-008 | Reproduction | Two independent approved observations or deterministic proof; flaky remains inconclusive |
| RIE-009 | Deduplication | Merge same invariant across browsers; preserve distinct SKU/rule failures |
| RIE-010 | Severity rubric | Golden adjudication cases critical/high/medium/low; no automatic critical from timeout |
| RIE-011 | Confidence rubric | Separate evidence strength from severity; missing oracle blocks finding |
| RIE-012 | Business impact | Evidence-linked conditional language; no invented conversion or revenue |
| RIE-013 | Developer advice | Rule-based remedy library; observed versus suspected cause labelled |
| RIE-014 | Financial details | Minor-unit exact arithmetic; expected/actual/delta and rule revision reconcile |
| RIE-015 | Journey visualization | All affected stages and blocked checkout boundary correctly shown |
| RIE-016 | Browser matrix | Actual engine/version/viewport; emulation labelled; no untested device claim |
| RIE-017 | Performance | Comparable sample conditions and medians; lab not field INP |
| RIE-018 | Accessibility | Rule IDs and affected elements; no compliance certification |
| RIE-019 | Executive summary | Top 3 priorities trace to confirmed findings; zero findings wording honest |
| RIE-020 | Action plan | Priority order, owner role and acceptance criteria; effort estimates labelled |
| RIE-021 | Report template | A4 print layout, headers/footers, page numbering, repeated table headings |
| RIE-022 | Screenshot layout | Crop with context, annotation separate, no clipped evidence or PII |
| RIE-023 | Localization | EN/EL/IT dictionaries, locale formatting and glossary; FR/DE gated |
| RIE-024 | Text generation | Deterministic templates; optional local suggestions cannot invent evidence |
| RIE-025 | HTML delivery | Offline static client view, no editor/telemetry/external resources |
| RIE-026 | PDF rendering | Reuse Chromium; wait fonts/images; close browser on failure; no external egress |
| RIE-027 | Visual QA | Render golden pages at 150dpi; overflow, blank page, contrast and clipping checks |
| RIE-028 | Semantic QA | Extract PDF text and compare IDs, totals, language, exclusions and evidence captions |
| RIE-029 | Security QA | Escape untrusted text; no active PDF content or external links with secrets |
| RIE-030 | Review desk | Critical/high and uncertain cases explicitly reviewed; bulk low-risk review |
| RIE-031 | Approval gate | Immutable approved model hash; any content change invalidates approval |
| RIE-032 | Atomic export | Reuse lock/stage/rename; validate private destination and symlink boundaries |
| RIE-033 | Receipt v2 | Hash PDF/HTML/model/notes/manifest; no secret metadata; verify tamper rejection |
| RIE-034 | Persistent history | Tenant-scoped immutable run ledger across fresh export directories |
| RIE-035 | Retest request | One request within 30 days; renewed authority, original finding IDs and scope |
| RIE-036 | Retest comparison | Same invariant and conditions; fixed only on comparable pass; blocked not fixed |
| RIE-037 | Retest report | Before/after evidence and status; original PDF preserved |
| RIE-038 | Delivery idempotency | One package per revision; retry no duplicate notification; no automatic send in design |
| RIE-039 | Retention | Expiry and deletion of raw evidence; retain agreed minimal receipt; audit deletion |
| RIE-040 | Benchmark | Golden corpus 0/1/10/50 findings, long URLs, missing evidence, mixed languages |
| RIE-041 | Pilot validation | Real consenting customer and developer reproduction; TB-015 remains independent |
| RIE-042 | Time economics | 10 paid orders; report review <=12 min target; lifecycle median <30 min |
| RIE-043 | Release | All gates, rollback and zero unauthorized disclosures; no claim before execution |
## Open constraints
No actual PDF generated or rendered in this design cycle; no new tests executed. Full report branch inventory, font licensing/availability, tagged PDF support, private delivery channel, retention/legal terms and real customer validation unresolved. All thresholds and layout choices are proposed defaults, not measured results.

# Unified implementation roadmap v0.6 — reconciliation pass 1
Baseline 92253e486ad2c81217a3f564a2fff211e7d7bb70. All 200 original TBs mapped exactly once below; mapping is planning, not implementation certification. Main tree 227f9f8610aa82e4ac10daed8f6dc55bdff89e61 inspected; 69 branch names enumerated. Branch tree requests for eight slash-named refs rejected by connector; full branch diffs and source/test audit remain mandatory gate A. No code or charges.

## Source findings and conflicts
Main has two report generations: legacy dashboard.mjs/client-report.mjs and dashboard/report-contract.mjs, report-evidence.mjs, report-view.mjs, report.html, server.mjs. Do not build a third independent report pipeline. Canonical model adapter feeds existing views; select renderer after golden comparison. report-contract blob 8d1b0a611aad116b29a5c44563cf68dd21469ee1 validates identity, privacy, unique IDs, planned coverage, decision; currently PASS/WARN/FAIL counts and exportAllowed distinct from decision. Extend explicit ECJA statuses; never equate export with GO. report-evidence blob f3f2b1fbd88caf43256dcaa7b27c31d479894ea4 already has monetary reconciliation, archiveRun and comparable retests; reuse rather than new ledger from scratch, add tenant/rule/instance identity and immutable approval. Existing archiveRun means prior RIE fresh-stage history gap applies to legacy exporter only, not whole repository.
prod-guard blob bc5996080522c4bdf13b3890b82f51d3b4bcf82c blocks writes and cart/checkout/order paths, uses 60/min default and identifying headers. Header does not guarantee analytics opt-out. permission-guard blob 0ea050c528a3637618f768c9a2776ca8eba22bfb checks active/revoked/expiry/origin/page/rate and write/cart/submit flags. Invalid expiry NaN, broad method flags, unknown action and network interception need adversarial verification. Preserve existing deny rules; P3/P4 separate future profile, never loosen legacy guard. APQA 5s navigation cap wins over 2s onboarding default for production. No live checkout submit regardless of flag.
assisted-triage blob c58159623f26f1d7bb467331f187d7008d49a56e groups fingerprints, approval and external AI eligibility; reuse review pattern, no external AI for zero-spend SKU. package.json blob 40e6196807d9074e7edbd97d18951dce256adcd0 lists Playwright, axe and existing scripts; no paid dependency needed.
QA_WORKSTATION_TB_059_068.md blob 196ea4abf37ef2c2bb3ad8f760f4f8566df119ca requires TB059–061 truth/merge first, then 062–065, then 066–068. Its historical runs 50700082863 and 50700082887 are not current QA. QA_REPORT_EXCELLENCE_TB.md blob a1f1790b3c816cc6b06304138947badad0893f58 REPORT-TB001–030 is mandatory reuse contract: truth before content before layout before delivery. VERIFIED_RETESTS.md blob 5f512522744719dcbecdb65fb5c0de94285b12c6 already documents qa.ps1 and compare-runs with client/environment scope, exit codes and branch review. Preserve those contracts. TB015 remains real staging customer gate; TB068 supervised trial not customer certification.
Resolve coverage: 121 catalogue IDs, 78 conditional production candidates, 31 staging-only, 12 internal; never promise 121 live. Three independent decisions: tool readiness, merchant findings, customer approval. EUR99 gross not net. Manual bank transfer/invoice only after legal/tax eligibility; no mandatory Stripe or paid service. No bulk outreach until country/channel policy reviewed. One-off release does not depend on subscriptions or autonomous prospecting.

## Branch inventory and review queue
All branch names returned (69); grouped review, no blanket merges. Main and design/qa-business-engine baseline. Design branches design/qa-tb059-068-report-redesign, design/qa-workstation-master-tb, design/report-excellence-tb: compare contracts. Report branches feat/pdf-report-v6-1000-tier, feat/report-evidence-and-coverage, feat/qa-dashboard-v2, feat/package-3-dashboard, feat/package-6-portal-and-export, feat/tb-046-evidence-report, feat/tb-032-client-portal, fix/verified-retests-hub, qa-confirmed-retests: compare renderer, evidence and retest. Onboarding/security feat/client-automation-scripts, feat/client-intake-import, feat/tb-053-client-onboarding-preset, feat/tb-020-client-secrets, feat/tb-024-prod-readonly, feat/tb-058-secrets-stripe-rules, feat/tb-029-analytics-guard: compare permission and scope. Execution feat/package-4-api-qa, feat/package-5-scheduler-lock, feat/live-playwright-smoke-tb041, feat/tb-019-client-schedule, feat/tb-021-shard-budget, feat/tb-026-visual-baseline, feat/tb-027-a11y-consent, feat/tb-028-browser-matrix, feat/tb-037-fault-injection, feat/tb-040-api-contracts, feat/tb-041-playwright-smoke, feat/tb-042-a11y-audit, feat/tb-043-perf-budget, feat/tb-044-visual-diff, feat/tb-048-live-api-perf-artifacts, feat/tb-049-security-headers-and-ai-fixtures, qa/shop-live-proof: compare runner and fixtures. Remaining ops/CI/fix branches require same file-level diff and test provenance. For each branch resolve head SHA via branch collection, compare merge base/main, classify merged/superseded/unique/conflicting, record file and test, cherry-pick only proven unique changes in future implementation. No branch classified complete by name.

## Critical path and gates
A foundation: TB059–061 + REPORT-TB001–006 truth contracts, pin main and branch SHAs, source diff, run existing regressions, deny-by-default permission and zero-spend guard. Gate A: no false GO, no mixed tenant, no forbidden requests, exact baseline and rollback. B order/onboarding: fixed scope and terms, authority, preflight, manual payment option, approved rules, adapter for one platform first (WooCommerce or Shopify based on fixture readiness). Gate B: 20 synthetic orders, zero unauthorized activity, clear coverage before payment. C execution: reuse existing suites, compile 121 ledger, safe staging first; production P1/P2 only after separate policy gate; P3/P4/API optional later. Gate C: positive/negative fixtures, no false pass, all blocked reasons, independent oracle. D report/delivery: canonical model, existing report renderer, evidence, approval, private export, scoped retest. Gate D: golden PDF/HTML, all counts reconcile, zero leaks, retest comparable. E supervised pilot and release: TB066–068, TB015 actual consenting staging pilot, separate APQA pilot if production offered, 10 paid orders time/precision measurement. Gate E: real evidence, median <30 min target, p90 <=45, >=95% adjudicated precision; no unsupervised release until safety gates. F growth: discovery/outreach/subscriptions/self-healing expansion after commercial validation. Legal/tax review before any paid order, not deferred to F. No automatic outreach or charge.
Critical path A -> B -> C -> D -> E. D template work parallel after A canonical schema; B and C fixture work parallel after policy contract. F not blocker for first manually acquired consenting customer. First sellable SKU may be narrow staging audit or explicitly accepted production read-only subset; no reduced scope silently substituted. P3/P4 and universal healing not necessary for first pilot. Each phase has owner, immutable inputs, regression and rollback; implementation branch separate from design, no main changes without approval.

## Exact 200-TB reconciliation index
Phase counts {"A":22,"B":45,"F":41,"C":30,"D":46,"E":16}. Status labels extend/shared/candidate/new/unverified/real gate are provisional implementation dispositions, not PASS. Shared means one implementation owner with multiple acceptance IDs; all original acceptance criteria retained. File paths in grouped mappings are candidate reuse anchors, not proof every function was read. Each row inherits phase gate and original TB acceptance; final file-level mapping required at A.
| TB | Original deliverable | Phase | Reuse anchor / dependency | Disposition |
|---|---|---|---|---|
| QBE-001 | Inventory existing master design, branches and interfaces; map overlaps, never duplicate QA execution | A | TB059–061 / package.json / gate-runner | extend |
| QBE-002 | Define SKU scope, exclusions, delivery promise and refund terms | B | TB059–061 / package.json / gate-runner | extend |
| QBE-003 | Build local-first architecture and threat model | A | TB059–061 / package.json / gate-runner | extend |
| QBE-004 | Define tenant data model and migration strategy | A | TB059–061 / package.json / gate-runner | extend |
| QBE-005 | Implement zero-spend budget guard and capacity limits | A | TB059–061 / package.json / gate-runner | extend |
| QBE-006 | Common Crawl index import with provenance and terms review | F | No discovery/outreach implementation verified | unverified/new |
| QBE-007 | HTTP Archive technology dataset adapter with free-query budget guard | F | No discovery/outreach implementation verified | unverified/new |
| QBE-008 | Opt-in merchant and agency directory import with license checks | F | No discovery/outreach implementation verified | unverified/new |
| QBE-009 | Canonical domain deduplication and redirect normalization | F | No discovery/outreach implementation verified | unverified/new |
| QBE-010 | Shopify/WooCommerce/PrestaShop detection with confidence | F | No discovery/outreach implementation verified | unverified/new |
| QBE-011 | Country and language inference with unknown state | F | No discovery/outreach implementation verified | unverified/new |
| QBE-012 | Domain freshness, closed-store and duplicate rejection | F | No discovery/outreach implementation verified | unverified/new |
| QBE-013 | Offline benchmark of 1000 domains with 100 manually labelled examples | F | No discovery/outreach implementation verified | unverified/new |
| QBE-014 | Separate archive-only analysis from authorized live QA | F | No discovery/outreach implementation verified | unverified/new |
| QBE-015 | Permission and robots policy gate for any live automated access | F | No discovery/outreach implementation verified | unverified/new |
| QBE-016 | Bounded public-page GET/HEAD adapter with stop on 401/403/429 | F | No discovery/outreach implementation verified | unverified/new |
| QBE-017 | Detect broken same-origin links and image failures from permitted pages | F | No discovery/outreach implementation verified | unverified/new |
| QBE-018 | Detect layout overflow and public-page accessibility signals | F | No discovery/outreach implementation verified | unverified/new |
| QBE-019 | Capture reproducible evidence, redact identifiers and expire stale evidence | F | No discovery/outreach implementation verified | unverified/new |
| QBE-020 | False-positive verification and duplicate finding clustering | F | No discovery/outreach implementation verified | unverified/new |
| QBE-021 | Lead score based on verified issue, fit, freshness and delivery effort | F | No discovery/outreach implementation verified | unverified/new |
| QBE-022 | Country policy registry with official legal source, date and reviewer | F | No discovery/outreach implementation verified | unverified/new |
| QBE-023 | Consent ledger with purpose, channel, recipient and proof | F | No discovery/outreach implementation verified | unverified/new |
| QBE-024 | Suppression list and withdrawal propagation | F | No discovery/outreach implementation verified | unverified/new |
| QBE-025 | GDPR data inventory, lawful basis, notices and retention | F | No discovery/outreach implementation verified | unverified/new |
| QBE-026 | Country/channel eligibility decision with default deny | F | No discovery/outreach implementation verified | unverified/new |
| QBE-027 | Manual phone call workflow with national opt-out register checks | F | No discovery/outreach implementation verified | unverified/new |
| QBE-028 | No tracking pixels, guessed addresses, scraped personal emails or unsolicited bulk messaging | F | No discovery/outreach implementation verified | unverified/new |
| QBE-029 | Legal policy expiry and regression tests | F | No discovery/outreach implementation verified | unverified/new |
| QBE-030 | Lead lifecycle and source provenance | F | No discovery/outreach implementation verified | unverified/new |
| QBE-031 | Offer templates localized to Greek, English and Italian | F | No discovery/outreach implementation verified | unverified/new |
| QBE-032 | Evidence-linked draft only; no automatic sending until eligibility and approval | F | No discovery/outreach implementation verified | unverified/new |
| QBE-033 | Inbound free audit request form and consent capture | F | No discovery/outreach implementation verified | unverified/new |
| QBE-034 | Agency referral workflow and permission-based newsletter | F | No discovery/outreach implementation verified | unverified/new |
| QBE-035 | Quote generation with scope and price version | B | lib/onboarding/*; new-engagement; preflight; client-secrets | extend |
| QBE-036 | Order state machine and cancellation/refund policy | B | lib/onboarding/*; new-engagement; preflight; client-secrets | extend |
| QBE-037 | Hosted payment link adapter with manual bank-transfer fallback | B | lib/onboarding/*; new-engagement; preflight; client-secrets | extend |
| QBE-038 | Signed webhook verification, replay protection and idempotency | B | lib/onboarding/*; new-engagement; preflight; client-secrets | extend |
| QBE-039 | Invoice and tax metadata export; accountant approval gate | B | lib/onboarding/*; new-engagement; preflight; client-secrets | extend |
| QBE-040 | Customer identity and domain authority verification | B | lib/onboarding/*; new-engagement; preflight; client-secrets | extend |
| QBE-041 | Scope questionnaire and staging/production permissions | B | lib/onboarding/*; new-engagement; preflight; client-secrets | extend |
| QBE-042 | Reuse existing new-engagement and preflight scripts | B | lib/onboarding/*; new-engagement; preflight; client-secrets | extend |
| QBE-043 | Platform adapter selector discovery and confidence gate | B | lib/onboarding/*; new-engagement; preflight; client-secrets | extend |
| QBE-044 | Business rule questionnaire for tax, shipping, coupons and rounding | B | lib/onboarding/*; new-engagement; preflight; client-secrets | extend |
| QBE-045 | Secret references, least privilege and expiry | B | lib/onboarding/*; new-engagement; preflight; client-secrets | extend |
| QBE-046 | Generate versioned checkoutScope and pricing profiles | B | lib/onboarding/*; new-engagement; preflight; client-secrets | extend |
| QBE-047 | Exception desk for unresolved selectors or missing permissions | B | lib/onboarding/*; new-engagement; preflight; client-secrets | extend |
| QBE-048 | Queue with per-tenant limits, retries and kill switch | C | Playwright; api-contract; prod-guard; money-check; evidence | extend |
| QBE-049 | Reuse existing Playwright suites and API GET/HEAD contracts | C | Playwright; api-contract; prod-guard; money-check; evidence | extend |
| QBE-050 | Risk-based test selection and coverage manifest | C | Playwright; api-contract; prod-guard; money-check; evidence | extend |
| QBE-051 | Financial oracle using integer cents and approved rules | C | Playwright; api-contract; prod-guard; money-check; evidence | extend |
| QBE-052 | Cross-browser matrix and reproducibility checks | C | Playwright; api-contract; prod-guard; money-check; evidence | extend |
| QBE-053 | Sandbox-only payment and CRM tests unless separately authorized | C | Playwright; api-contract; prod-guard; money-check; evidence | extend |
| QBE-054 | Evidence sanitization and finding confidence | C | Playwright; api-contract; prod-guard; money-check; evidence | extend |
| QBE-055 | Reuse atomic client-report exporter and SHA-256 receipt | D | client-report; report-contract; report-evidence; compare-runs | extend |
| QBE-056 | Human approval of findings and screenshot publication | D | client-report; report-contract; report-evidence; compare-runs | extend |
| QBE-057 | Private delivery and receipt acknowledgement | D | client-report; report-contract; report-evidence; compare-runs | extend |
| QBE-058 | Retest workflow with baseline comparison | D | client-report; report-contract; report-evidence; compare-runs | extend |
| QBE-059 | TB-015 actual consenting customer pilot; never fixture-certified | E | QA_PILOT_PROTOCOL; check-pilot | real gate |
| QBE-060 | Subscription consent, renewal terms and cancellation | F | client-scheduler; client-portal; notify (paths only) | candidate |
| QBE-061 | Scheduled regression with approved scope and expiry | F | client-scheduler; client-portal; notify (paths only) | candidate |
| QBE-062 | Change detection and baseline versioning | F | client-scheduler; client-portal; notify (paths only) | candidate |
| QBE-063 | Alert deduplication and monthly summary | F | client-scheduler; client-portal; notify (paths only) | candidate |
| QBE-064 | Payment failure and pause workflow | F | client-scheduler; client-portal; notify (paths only) | candidate |
| QBE-065 | Client retention and referral requests only when permitted | F | client-scheduler; client-portal; notify (paths only) | candidate |
| QBE-066 | Capacity planning, time tracking and unit economics | E | service-kpi; gate-runner; QA_WORKSTATION_TB_059_068 | extend |
| QBE-067 | Self-improvement backlog based on recurring manual exceptions | F | service-kpi; gate-runner; QA_WORKSTATION_TB_059_068 | extend |
| QBE-068 | End-to-end local fake merchant, fake payment and fake inbox scenario | E | service-kpi; gate-runner; QA_WORKSTATION_TB_059_068 | extend |
| QBE-069 | Adversarial privacy, cross-tenant and SSRF tests | A | service-kpi; gate-runner; QA_WORKSTATION_TB_059_068 | extend |
| QBE-070 | Crash recovery and backup/restore drills | A | service-kpi; gate-runner; QA_WORKSTATION_TB_059_068 | extend |
| QBE-071 | Measure pilot acquisition, delivery time and paid conversion | E | service-kpi; gate-runner; QA_WORKSTATION_TB_059_068 | extend |
| QBE-072 | Release gate and operator runbook | E | service-kpi; gate-runner; QA_WORKSTATION_TB_059_068 | extend |
| ECJA-001 | SKU contract | B | QBE order/onboarding + permission-guard | shared |
| ECJA-002 | Platform qualification | B | QBE order/onboarding + permission-guard | shared |
| ECJA-003 | Landing page | B | QBE order/onboarding + permission-guard | shared |
| ECJA-004 | Authority and consent | B | QBE order/onboarding + permission-guard | shared |
| ECJA-005 | Preflight | B | QBE order/onboarding + permission-guard | shared |
| ECJA-006 | Order and payment | B | QBE order/onboarding + permission-guard | shared |
| ECJA-007 | Onboarding | B | QBE order/onboarding + permission-guard | shared |
| ECJA-008 | Adapter architecture | B | UEA/APQA + existing Playwright | shared |
| ECJA-009 | Journey planner | C | UEA/APQA + existing Playwright | shared |
| ECJA-010 | Execution | C | UEA/APQA + existing Playwright | shared |
| ECJA-011 | Financial oracle | C | UEA/APQA + existing Playwright | shared |
| ECJA-012 | Cross-browser | C | UEA/APQA + existing Playwright | shared |
| ECJA-013 | Evidence | C | UEA/APQA + existing Playwright | shared |
| ECJA-014 | Review desk | D | RIE + report-contract/report-evidence | shared |
| ECJA-015 | Report | D | RIE + report-contract/report-evidence | shared |
| ECJA-016 | Delivery | D | RIE + report-contract/report-evidence | shared |
| ECJA-017 | Retest | D | RIE + report-contract/report-evidence | shared |
| ECJA-018 | Time accounting | E | QBE release/pilot gates | shared |
| ECJA-019 | Pilot | E | QBE release/pilot gates | shared |
| ECJA-020 | Commercial validation | E | QBE release/pilot gates | shared |
| ECJA-021 | Release | A | QBE release/pilot gates | shared |
| UEA-001 | Baseline inventory | A | permission-guard; prod-guard; TB059 | extend |
| UEA-002 | Policy model | A | permission-guard; prod-guard; TB059 | extend |
| UEA-003 | Network boundary | A | permission-guard; prod-guard; TB059 | extend |
| UEA-004 | Snapshot collector | B | discover-site (legacy); semantic engine not verified | new/extend |
| UEA-005 | Fingerprint classifier | B | discover-site (legacy); semantic engine not verified | new/extend |
| UEA-006 | Locale engine | B | discover-site (legacy); semantic engine not verified | new/extend |
| UEA-007 | Semantic vocabulary | B | discover-site (legacy); semantic engine not verified | new/extend |
| UEA-008 | Page classifier | B | discover-site (legacy); semantic engine not verified | new/extend |
| UEA-009 | Product identity | B | discover-site (legacy); semantic engine not verified | new/extend |
| UEA-010 | Knowledge graph | B | discover-site (legacy); semantic engine not verified | new/extend |
| UEA-011 | Locator generator | B | discover-site (legacy); semantic engine not verified | new/extend |
| UEA-012 | Locator verifier | B | discover-site (legacy); semantic engine not verified | new/extend |
| UEA-013 | Confidence calibration | B | discover-site (legacy); semantic engine not verified | new/extend |
| UEA-014 | Read-only discovery | C | discover-site (legacy); semantic engine not verified | new/extend |
| UEA-015 | Journey planner | C | discover-site (legacy); semantic engine not verified | new/extend |
| UEA-016 | Action executor | C | discover-site (legacy); semantic engine not verified | new/extend |
| UEA-017 | State oracle | C | discover-site (legacy); semantic engine not verified | new/extend |
| UEA-018 | Rule registry | B | onboarding/pricing-rules; money-check; api-contract; preflight | extend |
| UEA-019 | Money oracle | C | onboarding/pricing-rules; money-check; api-contract; preflight | extend |
| UEA-020 | API contract mapper | C | onboarding/pricing-rules; money-check; api-contract; preflight | extend |
| UEA-021 | Test compiler | C | onboarding/pricing-rules; money-check; api-contract; preflight | extend |
| UEA-022 | Coverage planner | C | onboarding/pricing-rules; money-check; api-contract; preflight | extend |
| UEA-023 | Config projection | B | onboarding/pricing-rules; money-check; api-contract; preflight | extend |
| UEA-024 | Preflight integration | B | onboarding/pricing-rules; money-check; api-contract; preflight | extend |
| UEA-025 | Atomic activation | B | onboarding/pricing-rules; money-check; api-contract; preflight | extend |
| UEA-026 | Healing detector | F | No healing implementation verified | unverified/new |
| UEA-027 | Healing candidate ranking | F | No healing implementation verified | unverified/new |
| UEA-028 | Healing validation | F | No healing implementation verified | unverified/new |
| UEA-029 | Healing promotion | F | No healing implementation verified | unverified/new |
| UEA-030 | Exception desk | B | assisted-triage; evidence; adapter implementation unverified | extend |
| UEA-031 | Adapter Shopify | B | assisted-triage; evidence; adapter implementation unverified | extend |
| UEA-032 | Adapter WooCommerce | B | assisted-triage; evidence; adapter implementation unverified | extend |
| UEA-033 | Adapter extension SDK | F | assisted-triage; evidence; adapter implementation unverified | extend |
| UEA-034 | Evidence integration | C | assisted-triage; evidence; adapter implementation unverified | extend |
| UEA-035 | Benchmark corpus | C | existing fixture and gate scripts; new benchmark | extend |
| UEA-036 | Fault injection | C | existing fixture and gate scripts; new benchmark | extend |
| UEA-037 | Resource budget | A | existing fixture and gate scripts; new benchmark | extend |
| UEA-038 | Operator time study | E | existing fixture and gate scripts; new benchmark | extend |
| UEA-039 | Release | E | existing fixture and gate scripts; new benchmark | extend |
| APQA-001 | Policy separation | A | prod-guard; permission-guard | extend |
| APQA-002 | Authority verification | B | prod-guard; permission-guard | extend |
| APQA-003 | Scope manifest | B | prod-guard; permission-guard | extend |
| APQA-004 | Prepayment eligibility | B | prod-guard; permission-guard | extend |
| APQA-005 | Read-only egress | A | prod-guard; permission-guard | extend |
| APQA-006 | Action classification | A | prod-guard; permission-guard | extend |
| APQA-007 | Browser isolation | A | prod-guard; permission-guard | extend |
| APQA-008 | Cart eligibility | C | prod-guard currently forbids cart/checkout writes/routes | new gated profile |
| APQA-009 | Cart execution | C | prod-guard currently forbids cart/checkout writes/routes | new gated profile |
| APQA-010 | Cart cleanup | C | prod-guard currently forbids cart/checkout writes/routes | new gated profile |
| APQA-011 | Checkout eligibility | C | prod-guard currently forbids cart/checkout writes/routes | new gated profile |
| APQA-012 | Checkout boundary | C | prod-guard currently forbids cart/checkout writes/routes | new gated profile |
| APQA-013 | API read policy | C | prod-guard currently forbids cart/checkout writes/routes | new gated profile |
| APQA-014 | Traffic governor | A | permission-guard; onboarding models; pricing-rules | extend |
| APQA-015 | Privacy and telemetry | A | permission-guard; onboarding models; pricing-rules | extend |
| APQA-016 | Rule extraction | B | permission-guard; onboarding models; pricing-rules | extend |
| APQA-017 | Adaptive questionnaire | B | permission-guard; onboarding models; pricing-rules | extend |
| APQA-018 | Consent revision | B | permission-guard; onboarding models; pricing-rules | extend |
| APQA-019 | Coverage compiler | C | report-contract; RIE canonical ledger | shared |
| APQA-020 | Report integration | D | report-contract; RIE canonical ledger | shared |
| APQA-021 | Incident response | A | gate-runner; pilot protocol; service-kpi | extend/real gate |
| APQA-022 | Synthetic benchmark | A | gate-runner; pilot protocol; service-kpi | extend/real gate |
| APQA-023 | Real pilot | E | gate-runner; pilot protocol; service-kpi | extend/real gate |
| APQA-024 | Economics | E | gate-runner; pilot protocol; service-kpi | extend/real gate |
| APQA-025 | Release | E | gate-runner; pilot protocol; service-kpi | extend/real gate |
| RIE-001 | Source baseline | A | TB059–068; REPORT-TB001–030; report-contract; privacy-guard | extend |
| RIE-002 | Canonical report model | D | TB059–068; REPORT-TB001–030; report-contract; privacy-guard | extend |
| RIE-003 | Legacy ingestion | D | TB059–068; REPORT-TB001–030; report-contract; privacy-guard | extend |
| RIE-004 | Case ledger | D | TB059–068; REPORT-TB001–030; report-contract; privacy-guard | extend |
| RIE-005 | Evidence registry | D | TB059–068; REPORT-TB001–030; report-contract; privacy-guard | extend |
| RIE-006 | Redaction | D | TB059–068; REPORT-TB001–030; report-contract; privacy-guard | extend |
| RIE-007 | Finding normalization | D | assisted-triage; findings; REPORT-TB007–016 | extend |
| RIE-008 | Reproduction | D | assisted-triage; findings; REPORT-TB007–016 | extend |
| RIE-009 | Deduplication | D | assisted-triage; findings; REPORT-TB007–016 | extend |
| RIE-010 | Severity rubric | D | assisted-triage; findings; REPORT-TB007–016 | extend |
| RIE-011 | Confidence rubric | D | assisted-triage; findings; REPORT-TB007–016 | extend |
| RIE-012 | Business impact | D | assisted-triage; findings; REPORT-TB007–016 | extend |
| RIE-013 | Developer advice | D | assisted-triage; findings; REPORT-TB007–016 | extend |
| RIE-014 | Financial details | D | report-evidence; money-check; browser-matrix; REPORT-TB010–016 | extend |
| RIE-015 | Journey visualization | D | report-evidence; money-check; browser-matrix; REPORT-TB010–016 | extend |
| RIE-016 | Browser matrix | D | report-evidence; money-check; browser-matrix; REPORT-TB010–016 | extend |
| RIE-017 | Performance | D | report-evidence; money-check; browser-matrix; REPORT-TB010–016 | extend |
| RIE-018 | Accessibility | D | report-evidence; money-check; browser-matrix; REPORT-TB010–016 | extend |
| RIE-019 | Executive summary | D | report-view; report.html; report-pdf; REPORT-TB017–023 | extend |
| RIE-020 | Action plan | D | report-view; report.html; report-pdf; REPORT-TB017–023 | extend |
| RIE-021 | Report template | D | report-view; report.html; report-pdf; REPORT-TB017–023 | extend |
| RIE-022 | Screenshot layout | D | report-view; report.html; report-pdf; REPORT-TB017–023 | extend |
| RIE-023 | Localization | D | report-view; report.html; report-pdf; REPORT-TB017–023 | extend |
| RIE-024 | Text generation | D | report-view; report.html; report-pdf; REPORT-TB017–023 | extend |
| RIE-025 | HTML delivery | D | report-view; report.html; report-pdf; REPORT-TB017–023 | extend |
| RIE-026 | PDF rendering | D | report-view; report.html; report-pdf; REPORT-TB017–023 | extend |
| RIE-027 | Visual QA | D | report-view; report.html; report-pdf; REPORT-TB017–023 | extend |
| RIE-028 | Semantic QA | D | report-view; report.html; report-pdf; REPORT-TB017–023 | extend |
| RIE-029 | Security QA | A | report-view; report.html; report-pdf; REPORT-TB017–023 | extend |
| RIE-030 | Review desk | D | assisted-triage; client-report; report-contract | extend |
| RIE-031 | Approval gate | D | assisted-triage; client-report; report-contract | extend |
| RIE-032 | Atomic export | D | assisted-triage; client-report; report-contract | extend |
| RIE-033 | Receipt v2 | D | assisted-triage; client-report; report-contract | extend |
| RIE-034 | Persistent history | D | report-evidence archiveRun; compare-runs; VERIFIED_RETESTS | extend |
| RIE-035 | Retest request | D | report-evidence archiveRun; compare-runs; VERIFIED_RETESTS | extend |
| RIE-036 | Retest comparison | D | report-evidence archiveRun; compare-runs; VERIFIED_RETESTS | extend |
| RIE-037 | Retest report | D | report-evidence archiveRun; compare-runs; VERIFIED_RETESTS | extend |
| RIE-038 | Delivery idempotency | D | report-evidence archiveRun; compare-runs; VERIFIED_RETESTS | extend |
| RIE-039 | Retention | A | REPORT-TB024–030; TB066–068; pilot protocol | extend/real gate |
| RIE-040 | Benchmark | D | REPORT-TB024–030; TB066–068; pilot protocol | extend/real gate |
| RIE-041 | Pilot validation | E | REPORT-TB024–030; TB066–068; pilot protocol | extend/real gate |
| RIE-042 | Time economics | E | REPORT-TB024–030; TB066–068; pilot protocol | extend/real gate |
| RIE-043 | Release | E | REPORT-TB024–030; TB066–068; pilot protocol | extend/real gate |
## Remaining audit work
Full source review of all 69 branches and all design documents not completed; eight tree lookups rejected. No current regression execution, no exact effort estimate, no commercial readiness percentage. Next pass must resolve branch heads via collection and inspect unique diffs, full design contracts and tests, then replace provisional mappings with verified file/function/test evidence. Do not claim exhaustive reconciliation yet.

## Reconciliation pass 2A — immutable branch inventory
Main 227f9f8610aa82e4ac10daed8f6dc55bdff89e61. All 69 heads pinned before this commit. Compare results are merge-base changes, not necessarily unique versus main. No regression execution.

| Branch | HEAD |
|---|---|
| chore/ci-consolidation-and-eol | 9924bf1f14b2242aa6adc114cc3c55e6dd79e199 |
| chore/hardening-85-gate | d95ae937f7b56c891a37919ffb57fe8c7e34f0f5 |
| design/qa-business-engine | d4ff09b82057a9254237be8f419f54352cafcf69 |
| design/qa-tb059-068-report-redesign | 5552584c78d1d20c87168b3131e384f8769fa82f |
| design/qa-workstation-master-tb | 19ac212a2cece107f438ae648a5516330ebb91bf |
| design/report-excellence-tb | 9acc9e4d5cf36ff9ea2e0d3313a445fa43e2fbf3 |
| feat/client-automation-scripts | 70bdd601358322f13a15d766907b7dbdaf2d3a55 |
| feat/client-intake-import | 7f3126d2d94d45c61cb3ad804975beda925773f7 |
| feat/live-playwright-smoke-tb041 | 6765b2b476f075c78dedd9f571d8ca9ef60f71cf |
| feat/package-3-dashboard | f06dfabe6a719efabbe67bd76392b402036b21c2 |
| feat/package-4-api-qa | d9a06eb45c568034f26f77fe41cb2a5fb6dce327 |
| feat/package-5-scheduler-lock | 45b0dc050b9d9dfd6089164f9163358d40248ddc |
| feat/package-6-portal-and-export | c73b3be235f50d23e2849f959d2a605dd92aea4b |
| feat/pdf-report-v6-1000-tier | b095bd1d8f3cb7ff66923ed5c82c4b552397364f |
| feat/qa-dashboard-v2 | 47b9738ae4034c57c7396b4c39823f31bfd8c7a8 |
| feat/qa-workstation-v2 | e9612642714fe7d06d8c3af6c5df88e9c40e953e |
| feat/report-evidence-and-coverage | c56a1abd80688905119232876f9f0ae782f9ea41 |
| feat/tb-017-tool-health | cebeeb2db267c7fc00507a3f9fe82367dd755d65 |
| feat/tb-019-client-schedule | a6e5e2f03642227eae99c81571dd6071c8ea99bb |
| feat/tb-020-client-secrets | 1ef0fb1338e34ee0f7c930a5c228b15829aa4a88 |
| feat/tb-021-shard-budget | 569d67dc042ac45bd3f34a7810d788e0d2497549 |
| feat/tb-022-023-033-closure | 00127e658818ebafaf8e8e7c5f06a77b04d208d9 |
| feat/tb-024-prod-readonly | 19e0e72e5bc0b75f751434e0dd00d6a44c3afb3b |
| feat/tb-026-visual-baseline | 5e68a93392bb1ed28b976e3523bc88d8a7a0e421 |
| feat/tb-027-a11y-consent | 46d0c4e1a7883f62d4a7f60c9ec31f560249b68a |
| feat/tb-028-browser-matrix | 07d2deb09fb801455c483d2474b3ab9b32fe09e4 |
| feat/tb-029-analytics-guard | 822c6b2145c3c108e1e5c44c8e06f3fbe8dec032 |
| feat/tb-030-transactional-mail | 2df442e37f3f3e37cbced8097a63452470352a63 |
| feat/tb-032-client-portal | 29339d77ef1b4cf1d96479530122859ea6676fa5 |
| feat/tb-034-assisted-triage | 48d271fe8df7ace2da826e1d2de85f638c55c920 |
| feat/tb-035-service-kpi | ebaa23e7b3ca875b43a9deedb449213076e51ef6 |
| feat/tb-036-check-ops-integration | 8fcb858b375a89fdbde8b52c59807084d4c8119c |
| feat/tb-036-ci-wiring | aab1facd914a919e9216a6c6bd1b1972f49d955d |
| feat/tb-037-039-final-bundle | bf32b62dc88b9b9872d041d4ce3c4723421f3a73 |
| feat/tb-037-fault-injection | 2d53126f7d133421036623e02f89a46d2bbd1f34 |
| feat/tb-038-039-ci-wiring | bc6f3d32061200f797f090ee1ac38264e1dbac20 |
| feat/tb-039-docs-hygiene | ab7d337d014cf48d78b8e7975331823449586223 |
| feat/tb-040-api-contracts | 3752b778e0ee50d8ca29893a3ad1b2f80701cb91 |
| feat/tb-041-playwright-smoke | b6a05675fd6ac5b78208465bdb4bb53b822aa305 |
| feat/tb-042-a11y-audit | 554f93ab85e1928ad13f2ddd87dbde923289bb4a |
| feat/tb-043-perf-budget | a98f52a9615e8aa5d065826e8df4a982492a86b2 |
| feat/tb-044-visual-diff | 4fc32481a6013b8f8e46b9defef4178683541dca |
| feat/tb-045-ai-eval-gate | 5f90ad6a36190ef48bf9eed66c19f888a286666a |
| feat/tb-046-evidence-report | 906ef95985b9f4d2bb3e4a81528130276d2d784d |
| feat/tb-047-unified-pipeline | a7bded9e117f38e8514f17abfdcd68327bbc3e94 |
| feat/tb-048-live-api-perf-artifacts | dd4a9c2b6e676083647811c6f043564c999bec76 |
| feat/tb-049-security-headers-and-ai-fixtures | 25ee6f53b57ecdfb06f7a9f82a5a044675134a13 |
| feat/tb-050-pipeline-artifacts-and-headers | 2ddcdc3921c546730215582281e6553ee2816062 |
| feat/tb-051-ci-workflow-and-verify | 0b07d483f1980165688490b1b047c88183674ef5 |
| feat/tb-051-workflow-only | 5f81c5994af253d5ccab34e398bae942dae8ae35 |
| feat/tb-052-unit-tests-and-verify | 72fc2ea71a8922cc203571072743bbb35d8bb710 |
| feat/tb-053-client-onboarding-preset | 277cd0dd70a5aba60b57b254ee2101bc848f1d32 |
| feat/tb-054-final-audit-and-cleanup | 0309f530c5ce51d44547a90e5a574757909759b9 |
| feat/tb-055-post-merge-verify-and-summary | a65e796743c715738a77f392282ac515667deb78 |
| feat/tb-056-client-handoff-package | 76db73e83fce67a3ba484a6e53104f864125c8cd |
| feat/tb-057-local-control-panel | 24af2bd7a52bdbe458d53ee278fa57bfea4a4d6e |
| feat/tb-058-secrets-stripe-rules | a562fd9729e65b3ee594712d6d62527b0a4d90d7 |
| fix/client-audit-newlines | 50e32d36469b4de33063efe2c5a3d4c07601323e |
| fix/p0-api-empty-plan-and-retest-cmd | b2c10c8d219d573a80b2430dd37f44a6f5e33749 |
| fix/p0-truth-and-contract | 4bcb59d18c304e81068dea111d59bc1e46cb32e1 |
| fix/pipeline-overall-status | ec5d2fe5877f3ef8a1bf2f2112c320e9e6cd57e1 |
| fix/strip-json-bom | 74f0aa3f76c681211286552ea4dee498b63cc0af |
| fix/verified-retests-hub | 56e414eb733bfcf2e286db08912009f366f6eebb |
| main | 227f9f8610aa82e4ac10daed8f6dc55bdff89e61 |
| qa/shop-live-proof | e6bbb1a71202e4fe06b0dab24eb237624e443e39 |
| qa-confirmed-retests | fb86244e107da2e5f870e504613edb972efa060f |
| qa-extra-fix | 0e1055dcc7adbd670254de0a916be8656c6e7ebd |
| qa-ops-tools | fe3175404020b2deff3f63cba5f50aa754fb66a1 |
| qa-service-completion | 33f6bc1f8edf561dbcba3d833c03a54e2b27776e |

### Priority comparisons
| Branch | Relation | Ahead/behind | Changed paths |
|---|---|---|---|
| design/qa-business-engine | ahead | 7/0 | design/QA_BUSINESS_ENGINE_MASTER_DESIGN.md |
| design/qa-tb059-068-report-redesign | diverged | 3/87 | design/QA_REPORT_PREVIEW.svg, design/QA_REPORT_REDESIGN.md, design/QA_WORKSTATION_TB_059_068.md |
| design/qa-workstation-master-tb | diverged | 1/153 | design/QA_WORKSTATION_MASTER_TB.md |
| design/report-excellence-tb | diverged | 1/87 | design/QA_REPORT_EXCELLENCE_TB.md |
| feat/pdf-report-v6-1000-tier | diverged | 2/58 | scripts/run-a11y-audit.mjs, scripts/run-client-audit.mjs |
| feat/report-evidence-and-coverage | diverged | 2/80 | dashboard/report-evidence.mjs, dashboard/report-view.mjs, dashboard/report.html, dashboard/server.mjs, scripts/check-p0-browser.mjs, scripts/check-pages-fixture.mjs, scripts/check-report-excellence.mjs, scripts/run-client-audit.mjs, scripts/verify-p0.mjs |
| feat/tb-024-prod-readonly | diverged | 1/149 | lib/prod-guard.cjs |
| feat/tb-047-unified-pipeline | diverged | 1/117 | lib/gate-report.cjs, scripts/run-ops-pipeline.mjs |
| feat/tb-053-client-onboarding-preset | diverged | 1/112 | config/qa.targets.staging.example.json, docs/CLIENT_ONBOARDING.md, scripts/run-staging-check.mjs |
| fix/verified-retests-hub | behind | 0/68 | — |
Remaining branches require batched compare and blob-level review. No implementation status promoted by this inventory.

### Pass 2B — next pinned comparisons
| Branch | Relation | Ahead/behind | Changed paths |
|---|---|---|---|
| chore/ci-consolidation-and-eol | diverged | 2/69 | .gitattributes, .github/workflows/qa-gate.yml, .github/workflows/qa-gates.yml, dashboard/index.html, dashboard/server.mjs |
| chore/hardening-85-gate | diverged | 1/85 | .github/workflows/qa-gate.yml, scripts/verify-hardening.mjs |
| feat/client-automation-scripts | diverged | 1/92 | scripts/init-visual-baseline.mjs, scripts/intake-client.mjs, scripts/run-client-audit.mjs |
| feat/client-intake-import | diverged | 14/87 | .gitignore, brand.json, dashboard/client-schema.mjs, dashboard/decision-policy.mjs, dashboard/index.html, dashboard/money-check.mjs, dashboard/privacy-guard.mjs, dashboard/qa-gate.mjs, dashboard/qa-runner-guard.mjs, dashboard/release-bundle.mjs, dashboard/report-contract.mjs, dashboard/report.html, dashboard/server.mjs, dashboard/snapshot-store.mjs, dashboard/visual-baseline.mjs, docs/RELEASE_CLOSEOUT_TB_001_068.md, engagements/demo-shop/client-config.json, engagements/demo-shop/reports/CLIENT_REPORT.md, engagements/demo-shop/reports/client-summary.json, engagements/demo-shop/visual-baseline/desktop-home.png, scripts/run-client-audit.mjs, scripts/run-hygiene-check.mjs, scripts/verify-d01-d12.mjs, scripts/verify-money-tb-066.mjs, scripts/verify-report-tb-001-030.mjs, scripts/verify-server-wiring.mjs, scripts/verify-tb-060-062.mjs, scripts/verify-tb-064-068-full.mjs, scripts/verify-visual-tb-063.mjs |
| feat/live-playwright-smoke-tb041 | behind | 0/56 | — |
| feat/package-3-dashboard | diverged | 1/69 | dashboard/index.html, dashboard/server.mjs |
| feat/package-4-api-qa | diverged | 3/69 | .gitattributes, .github/workflows/qa-gate.yml, .github/workflows/qa-gates.yml, dashboard/index.html, dashboard/server.mjs, lib/api-contract.cjs, scripts/run-api-contracts.mjs |
| feat/package-5-scheduler-lock | diverged | 1/63 | lib/client-scheduler.cjs |
| feat/package-6-portal-and-export | diverged | 1/61 | lib/client-portal.cjs |
| feat/qa-dashboard-v2 | behind | 0/89 | — |
| feat/qa-workstation-v2 | diverged | 1/89 | lib/gate-runner.mjs, qa.ps1, scripts/run-visual-diff.mjs |
| feat/tb-017-tool-health | diverged | 2/151 | lib/account-readiness.cjs, lib/health.cjs, scripts/check-health.mjs |
Main is the comparison baseline itself. Compare paths are not proof of unique code. No tests run.

### Pass 2C — next pinned comparisons
| Branch | Relation | Ahead/behind | Changed paths |
|---|---|---|---|
| feat/tb-019-client-schedule | diverged | 1/151 | lib/client-scheduler.cjs |
| feat/tb-020-client-secrets | diverged | 1/151 | lib/client-secrets.cjs |
| feat/tb-021-shard-budget | diverged | 1/149 | lib/shard-budget.cjs |
| feat/tb-022-023-033-closure | diverged | 1/148 | lib/ops-closure.cjs |
| feat/tb-026-visual-baseline | diverged | 1/149 | lib/visual-baseline.cjs |
| feat/tb-027-a11y-consent | diverged | 1/149 | lib/a11y-consent.cjs |
| feat/tb-028-browser-matrix | diverged | 1/149 | lib/browser-matrix.cjs |
| feat/tb-029-analytics-guard | diverged | 1/149 | lib/analytics-guard.cjs |
| feat/tb-030-transactional-mail | diverged | 1/149 | lib/mail-guard.cjs |
| feat/tb-032-client-portal | diverged | 1/149 | lib/client-portal.cjs |
| feat/tb-034-assisted-triage | diverged | 1/148 | lib/assisted-triage.cjs |
| feat/tb-035-service-kpi | diverged | 1/149 | lib/service-kpi.cjs |
Compare paths are not proof of unique code. No tests run.

### Pass 2D — next pinned comparisons
| Branch | Relation | Ahead/behind | Changed paths |
|---|---|---|---|
| feat/tb-036-check-ops-integration | diverged | 1/133 | scripts/check-ops-lib-contracts.mjs |
| feat/tb-036-ci-wiring | diverged | 1/132 | .github/workflows/report-regression.yml |
| feat/tb-037-039-final-bundle | diverged | 1/131 | scripts/build-trust-snapshot.mjs, scripts/check-fault-injection.mjs |
| feat/tb-037-fault-injection | diverged | 1/132 | scripts/check-fault-injection.mjs |
| feat/tb-038-039-ci-wiring | diverged | 1/130 | .github/workflows/report-regression.yml, package.json, scripts/build-trust-snapshot.mjs, scripts/check-fault-injection.mjs, scripts/run-ops-pipeline.mjs |
| feat/tb-039-docs-hygiene | diverged | 2/130 | .github/workflows/report-regression.yml, README.md, package.json, scripts/build-trust-snapshot.mjs, scripts/check-fault-injection.mjs, scripts/run-ops-pipeline.mjs |
| feat/tb-040-api-contracts | diverged | 1/125 | lib/api-contract.cjs, qa.targets.example.json, scripts/run-api-contracts.mjs |
| feat/tb-041-playwright-smoke | diverged | 1/125 | scripts/run-playwright-smoke.mjs, templates/smoke.spec.mjs |
| feat/tb-042-a11y-audit | diverged | 1/125 | scripts/run-a11y-audit.mjs |
| feat/tb-043-perf-budget | diverged | 1/124 | scripts/run-perf-budget.mjs |
| feat/tb-044-visual-diff | diverged | 1/124 | scripts/run-visual-diff.mjs |
| feat/tb-045-ai-eval-gate | diverged | 1/124 | scripts/run-ai-eval-gate.mjs |
Compare paths are not proof of unique code. No tests run.

### Pass 2E — next pinned comparisons
| Branch | Relation | Ahead/behind | Changed paths |
|---|---|---|---|
| feat/tb-046-evidence-report | diverged | 1/122 | scripts/build-evidence-report.mjs |
| feat/tb-048-live-api-perf-artifacts | diverged | 1/115 | lib/api-contract.cjs, scripts/run-api-contracts.mjs, scripts/run-perf-budget.mjs |
| feat/tb-049-security-headers-and-ai-fixtures | diverged | 2/115 | fixtures/ai-eval-cases.json, lib/security-headers.cjs, scripts/run-ai-eval-gate.mjs |
| feat/tb-050-pipeline-artifacts-and-headers | diverged | 2/109 | scripts/build-evidence-report.mjs, scripts/run-ops-pipeline.mjs |
| feat/tb-051-ci-workflow-and-verify | diverged | 2/103 | .github/workflows/qa-gates.yml |
| feat/tb-051-workflow-only | diverged | 5/92 | .gitignore, scripts/init-visual-baseline.mjs, scripts/intake-client.mjs, scripts/run-client-audit.mjs |
| feat/tb-052-unit-tests-and-verify | diverged | 2/103 | .github/workflows/qa-gates.yml, tests/gates.test.mjs |
| feat/tb-054-final-audit-and-cleanup | diverged | 1/112 | docs/RELEASE_GATES.md |
| feat/tb-055-post-merge-verify-and-summary | diverged | 1/112 | scripts/verify-release-readiness.mjs |
| feat/tb-056-client-handoff-package | diverged | 1/112 | scripts/build-client-handoff.mjs |
| feat/tb-057-local-control-panel | diverged | 1/105 | scripts/serve-control-panel.mjs, ui/index.html |
| feat/tb-058-secrets-stripe-rules | diverged | 3/99 | scripts/check-secrets.mjs |
Compare paths are not proof of unique code. No tests run.

### Pass 2F — final pinned comparisons
| Branch | Relation | Ahead/behind | Changed paths |
|---|---|---|---|
| fix/client-audit-newlines | diverged | 1/91 | scripts/run-client-audit.mjs |
| fix/p0-api-empty-plan-and-retest-cmd | diverged | 6/50 | dashboard/server.mjs, scripts/import-openapi.mjs, scripts/run-api-contracts.mjs |
| fix/p0-truth-and-contract | diverged | 5/82 | dashboard/decision-policy.mjs, dashboard/index.html, dashboard/qa-gate.mjs, dashboard/report-contract.mjs, dashboard/report-view.mjs, dashboard/report.html, dashboard/server.mjs, dashboard/visual-baseline.mjs, scripts/check-delivery.mjs, scripts/check-p0-browser.mjs, scripts/init-visual-baseline.mjs, scripts/run-client-audit.mjs, scripts/verify-p0.mjs, scripts/verify-server-wiring.mjs, scripts/verify-tb-060-062.mjs |
| fix/pipeline-overall-status | diverged | 8/69 | .gitattributes, .github/workflows/qa-gate.yml, .github/workflows/qa-gates.yml, .github/workflows/retest-hub.yml, dashboard/index.html, dashboard/server.mjs, lib/api-contract.cjs, scripts/run-api-contracts.mjs, scripts/run-ops-pipeline.mjs |
| fix/strip-json-bom | diverged | 1/101 | qa.targets.example.json, scripts/run-api-contracts.mjs |
| qa/shop-live-proof | behind | 0/73 | — |
| qa-confirmed-retests | behind | 0/190 | — |
| qa-extra-fix | behind | 0/157 | — |
| qa-ops-tools | diverged | 1/153 | .github/workflows/report-regression.yml, HANDOFF.md, README.md, design/QA_COVERAGE_MAP.md, design/QA_OPERATIONS.md, design/QA_WORKSTATION_SERVICE_TB_016_035.md, lib/evidence.cjs, lib/feed.cjs, lib/findings.cjs, lib/notify.cjs, lib/readiness.cjs, lib/stability.cjs, scripts/check-feed.mjs, scripts/check-ops.mjs, scripts/check-secrets.mjs, scripts/compare-runs.mjs, scripts/notify.mjs, scripts/prune-evidence.mjs, scripts/run-readiness.mjs, scripts/stability.mjs |
| qa-service-completion | behind | 0/162 | — |
| main | identical | 0/0 | baseline |
All pinned branches accounted for if no unavailable rows. Compare paths are not proof of unique code. No tests run.

### Pass 2G — priority blob comparison against pinned main
| Branch | Path | Branch blob | Main blob | Disposition |
|---|---|---|---|---|
| design/qa-tb059-068-report-redesign | design/QA_REPORT_PREVIEW.svg | 29a4bbd924453e9a3cfc90c9553af9ea3591923f | 29a4bbd924453e9a3cfc90c9553af9ea3591923f | identical |
| design/qa-tb059-068-report-redesign | design/QA_REPORT_REDESIGN.md | a04ff32952e92a5ef10b24906cdbf27953807ce6 | a04ff32952e92a5ef10b24906cdbf27953807ce6 | identical |
| design/qa-tb059-068-report-redesign | design/QA_WORKSTATION_TB_059_068.md | 196ea4abf37ef2c2bb3ad8f760f4f8566df119ca | 196ea4abf37ef2c2bb3ad8f760f4f8566df119ca | identical |
| design/qa-workstation-master-tb | design/QA_WORKSTATION_MASTER_TB.md | def73f6d212fbc103ea9f9cc78260c4f2790aa20 | absent | branch-only path |
| design/report-excellence-tb | design/QA_REPORT_EXCELLENCE_TB.md | a1f1790b3c816cc6b06304138947badad0893f58 | a1f1790b3c816cc6b06304138947badad0893f58 | identical |
| feat/pdf-report-v6-1000-tier | scripts/run-a11y-audit.mjs | 5386af7339f7a7ce489f8e99caf6dc9989555aa5 | 5386af7339f7a7ce489f8e99caf6dc9989555aa5 | identical |
| feat/pdf-report-v6-1000-tier | scripts/run-client-audit.mjs | 13a3db06fec8198fe4d0ba6179c5fc699e2240bc | 13a3db06fec8198fe4d0ba6179c5fc699e2240bc | identical |
| feat/report-evidence-and-coverage | dashboard/report-evidence.mjs | 9b07e71206eaa763f8ca68076afa8f137fb07304 | f3f2b1fbd88caf43256dcaa7b27c31d479894ea4 | different content |
| feat/report-evidence-and-coverage | dashboard/report-view.mjs | dbb7c39417d79da72fbc3b03d0c702b995af6b60 | a0cf9f6a38adfc4268731ea6a349b297992fb056 | different content |
| feat/report-evidence-and-coverage | dashboard/report.html | b6599a02ed847f7272cf5acd2464213844e71521 | 005b858853b2f7db3b5e3b6b05f1f6f6d086aa82 | different content |
| feat/report-evidence-and-coverage | dashboard/server.mjs | 81be2f6c4abdbfb8e45ec3c83688602abf0a963e | 5f0818c914897eae925b20daf889b06d83ad21e0 | different content |
| feat/report-evidence-and-coverage | scripts/check-p0-browser.mjs | 11c4003b285ca76922a053274f815e3134f1c5c6 | 11c4003b285ca76922a053274f815e3134f1c5c6 | identical |
| feat/report-evidence-and-coverage | scripts/check-pages-fixture.mjs | efa82f548cf135f7c6a9cc464b017ffd0bce7e1e | efa82f548cf135f7c6a9cc464b017ffd0bce7e1e | identical |
| feat/report-evidence-and-coverage | scripts/check-report-excellence.mjs | 9a0b40d5addcfeb7ac30568110b391ba0dcb76af | 9a0b40d5addcfeb7ac30568110b391ba0dcb76af | identical |
| feat/report-evidence-and-coverage | scripts/run-client-audit.mjs | 793c63941e0fed8b467229d01c10d31bcb334a0b | 13a3db06fec8198fe4d0ba6179c5fc699e2240bc | different content |
| feat/report-evidence-and-coverage | scripts/verify-p0.mjs | 77718d163f4e4b840a9ee3b29352b0a985e201cd | 77718d163f4e4b840a9ee3b29352b0a985e201cd | identical |
| feat/tb-024-prod-readonly | lib/prod-guard.cjs | bc5996080522c4bdf13b3890b82f51d3b4bcf82c | bc5996080522c4bdf13b3890b82f51d3b4bcf82c | identical |
| feat/tb-053-client-onboarding-preset | config/qa.targets.staging.example.json | 5b2354988662f9aaec20f9771c5d3607bb500824 | 5b2354988662f9aaec20f9771c5d3607bb500824 | identical |
| feat/tb-053-client-onboarding-preset | docs/CLIENT_ONBOARDING.md | 1db1c51c4b2cb202e8c040944218e6ebc77df150 | 1db1c51c4b2cb202e8c040944218e6ebc77df150 | identical |
| feat/tb-053-client-onboarding-preset | scripts/run-staging-check.mjs | 2a40379f30ddb1477d1d1643e11bbf0717a6843c | 2a40379f30ddb1477d1d1643e11bbf0717a6843c | identical |
Identical content requires no import. Different content requires semantic diff; branch-only path requires review. No tests run.

### Pass 2H — blob comparison
| Branch | Path | Branch blob | Main blob | Disposition |
|---|---|---|---|---|
| chore/ci-consolidation-and-eol | .gitattributes | eb143e5370a2461f96f4610df1f6e30828c5639f | eb143e5370a2461f96f4610df1f6e30828c5639f | identical |
| chore/ci-consolidation-and-eol | .github/workflows/qa-gate.yml | absent | absent | identical |
| chore/ci-consolidation-and-eol | .github/workflows/qa-gates.yml | 60a679652fffe606309cf725300dabbd041ab2ca | a5d6e64c5273475bd3d0e14101037365e12b3cb8 | different content |
| chore/ci-consolidation-and-eol | dashboard/index.html | 1ca8c5862d661c13c97c0e2bef70fbc9d3243c62 | d4c88a7af93b266b6884d82dac7562f61645657d | different content |
| chore/ci-consolidation-and-eol | dashboard/server.mjs | 57d963ac91dfef6c6f24d9c1229e81e75214e36c | 5f0818c914897eae925b20daf889b06d83ad21e0 | different content |
| chore/hardening-85-gate | .github/workflows/qa-gate.yml | 591921d48894f2f7b4eab4206f37924354ce3e67 | absent | branch-only path |
| chore/hardening-85-gate | scripts/verify-hardening.mjs | 3a41b59947090f69a69d9067df939d782f31fabd | 3a41b59947090f69a69d9067df939d782f31fabd | identical |
| feat/client-automation-scripts | scripts/init-visual-baseline.mjs | 806a8272796ea5470b73868ffc3f93b054bfe51e | af90b73739e01c8c53142213e2191851abb16c7c | different content |
| feat/client-automation-scripts | scripts/intake-client.mjs | 6224794c4ba67c2b560ba5a980ce99b5b10fe082 | 6224794c4ba67c2b560ba5a980ce99b5b10fe082 | identical |
| feat/client-automation-scripts | scripts/run-client-audit.mjs | 3169692365a2538a92b8be56012469fd1a760ae7 | 13a3db06fec8198fe4d0ba6179c5fc699e2240bc | different content |
| feat/client-intake-import | .gitignore | ed6c7fe1339082da12348306d90a856ce5565b5f | b18ded8e62b78dc8d619f5099446ae3c348d4ade | different content |
| feat/client-intake-import | brand.json | af3a864763defad92c894b31567ffd1206381a34 | af3a864763defad92c894b31567ffd1206381a34 | identical |
| feat/client-intake-import | dashboard/client-schema.mjs | c2044007f91a122665cdcfecd76ed3f994d1c1b1 | c2044007f91a122665cdcfecd76ed3f994d1c1b1 | identical |
| feat/client-intake-import | dashboard/decision-policy.mjs | 234e0d446e7652506d67c564a348ee12456c2392 | ea1e4eff9b29aaf0688d3eba8312afc2cd763ad1 | different content |
| feat/client-intake-import | dashboard/index.html | 9d418e77edb3affd55ae455ac151a93490ea00ff | d4c88a7af93b266b6884d82dac7562f61645657d | different content |
| feat/client-intake-import | dashboard/money-check.mjs | 67d4eb596098f2b2752d558f68ba0e9d18aa32b1 | 67d4eb596098f2b2752d558f68ba0e9d18aa32b1 | identical |
| feat/client-intake-import | dashboard/privacy-guard.mjs | 40f3e5be32eaca7c494b73870e863fcc5fe8acba | 40f3e5be32eaca7c494b73870e863fcc5fe8acba | identical |
| feat/client-intake-import | dashboard/qa-gate.mjs | 24476a211283b75c590f0623af8ce99fa745b285 | f17effc918a5cf90bfbc887d403886c40bbb0924 | different content |
| feat/client-intake-import | dashboard/qa-runner-guard.mjs | 903639dc38b2911932fa5e3e1b6b6f0fd42acdcb | 903639dc38b2911932fa5e3e1b6b6f0fd42acdcb | identical |
| feat/client-intake-import | dashboard/release-bundle.mjs | 0686066e208f8970dbf7236320da891c064f71b3 | 0686066e208f8970dbf7236320da891c064f71b3 | identical |
| feat/client-intake-import | dashboard/report-contract.mjs | fc7150eca282ef1e19ef4c641d234917e8d2c8be | 8d1b0a611aad116b29a5c44563cf68dd21469ee1 | different content |
| feat/client-intake-import | dashboard/report.html | 0292e68a231a54bfa9c842eac20329809ef580ee | 005b858853b2f7db3b5e3b6b05f1f6f6d086aa82 | different content |
| feat/client-intake-import | dashboard/server.mjs | 90a974d4f726510984440bfe6ca6b08d71ea0b86 | 5f0818c914897eae925b20daf889b06d83ad21e0 | different content |
| feat/client-intake-import | dashboard/snapshot-store.mjs | 5baa15258ca4d455e3c56f810381262c6ab1360e | 5baa15258ca4d455e3c56f810381262c6ab1360e | identical |
| feat/client-intake-import | dashboard/visual-baseline.mjs | 2af8a4fd60ef5686c2e04c6a3dee91b79f834f0a | 1bf59d09b64a89f8fcf03818fbad9565e2ae81de | different content |
| feat/client-intake-import | docs/RELEASE_CLOSEOUT_TB_001_068.md | 67c82049dcb7c949b56a156999f62997005b0c2b | 67c82049dcb7c949b56a156999f62997005b0c2b | identical |
| feat/client-intake-import | engagements/demo-shop/client-config.json | 69cbd9623d219ee41bcf7b0d9e6cdda0ef64c328 | 69cbd9623d219ee41bcf7b0d9e6cdda0ef64c328 | identical |
| feat/client-intake-import | engagements/demo-shop/reports/CLIENT_REPORT.md | 8cd4a5ff25b77e66899e7860116034f4c4f74cbf | 8cd4a5ff25b77e66899e7860116034f4c4f74cbf | identical |
| feat/client-intake-import | engagements/demo-shop/reports/client-summary.json | b85828e024d30cb2a812fc660fcbc94fd39ca92b | b85828e024d30cb2a812fc660fcbc94fd39ca92b | identical |
| feat/client-intake-import | engagements/demo-shop/visual-baseline/desktop-home.png | 2570dcd4f4d091355e75513be07af887215166e5 | 2570dcd4f4d091355e75513be07af887215166e5 | identical |
| feat/client-intake-import | scripts/run-client-audit.mjs | 3a84735f17fd4e6cbbf528dbf017eda25573e2a2 | 13a3db06fec8198fe4d0ba6179c5fc699e2240bc | different content |
| feat/client-intake-import | scripts/run-hygiene-check.mjs | 4c12e0006876c54930d3677381cc362868645fa9 | 4c12e0006876c54930d3677381cc362868645fa9 | identical |
| feat/client-intake-import | scripts/verify-d01-d12.mjs | 981d2002e0749963c3dee452f3a94363fe7b48c1 | 981d2002e0749963c3dee452f3a94363fe7b48c1 | identical |
| feat/client-intake-import | scripts/verify-money-tb-066.mjs | c545d3b00b2553faf04fea4deefaf32ed02bfe7c | c545d3b00b2553faf04fea4deefaf32ed02bfe7c | identical |
| feat/client-intake-import | scripts/verify-report-tb-001-030.mjs | 8dfb04c99d13debcadf2f056c4f2ea5ae81f713a | 8dfb04c99d13debcadf2f056c4f2ea5ae81f713a | identical |
| feat/client-intake-import | scripts/verify-server-wiring.mjs | f87bb4eda463d160add4312df7ef4e656832a82d | 7d00dc91c1241e45d55a6227d77e955bfb00b709 | different content |
| feat/client-intake-import | scripts/verify-tb-060-062.mjs | fa656c33c260cdab906fb5fbbefa83242980d0e8 | a4771d5bff2411ebabd5b303ad8b7ca3a66fedac | different content |
| feat/client-intake-import | scripts/verify-tb-064-068-full.mjs | 9dc0d28a6c5c63c814c7b9f17cc682378939b8f4 | 9dc0d28a6c5c63c814c7b9f17cc682378939b8f4 | identical |
| feat/client-intake-import | scripts/verify-visual-tb-063.mjs | 246e2b9d04965ca7dbb83d83ecd7458b462a77ca | 246e2b9d04965ca7dbb83d83ecd7458b462a77ca | identical |
| feat/package-3-dashboard | dashboard/index.html | 1ca8c5862d661c13c97c0e2bef70fbc9d3243c62 | d4c88a7af93b266b6884d82dac7562f61645657d | different content |
| feat/package-3-dashboard | dashboard/server.mjs | 57d963ac91dfef6c6f24d9c1229e81e75214e36c | 5f0818c914897eae925b20daf889b06d83ad21e0 | different content |
| feat/package-4-api-qa | .gitattributes | eb143e5370a2461f96f4610df1f6e30828c5639f | eb143e5370a2461f96f4610df1f6e30828c5639f | identical |
| feat/package-4-api-qa | .github/workflows/qa-gate.yml | absent | absent | identical |
| feat/package-4-api-qa | .github/workflows/qa-gates.yml | 60a679652fffe606309cf725300dabbd041ab2ca | a5d6e64c5273475bd3d0e14101037365e12b3cb8 | different content |
| feat/package-4-api-qa | dashboard/index.html | 1ca8c5862d661c13c97c0e2bef70fbc9d3243c62 | d4c88a7af93b266b6884d82dac7562f61645657d | different content |
| feat/package-4-api-qa | dashboard/server.mjs | 57d963ac91dfef6c6f24d9c1229e81e75214e36c | 5f0818c914897eae925b20daf889b06d83ad21e0 | different content |
| feat/package-4-api-qa | lib/api-contract.cjs | 9d610d17171f61dd6be665219146c33972d4c634 | 9d610d17171f61dd6be665219146c33972d4c634 | identical |
| feat/package-4-api-qa | scripts/run-api-contracts.mjs | 9ad1082f36cbbfb43f0275cbfe58c1c7a51a20da | 01ba889ddb891ebc9cc2180c94c1837bbb6c6c63 | different content |
| feat/package-5-scheduler-lock | lib/client-scheduler.cjs | 4404d8bcb69fc20c7f6e2211947e999e21b4164e | 4404d8bcb69fc20c7f6e2211947e999e21b4164e | identical |
| feat/package-6-portal-and-export | lib/client-portal.cjs | 68986e002e600dcd82ddacc48823c490be50ce61 | 68986e002e600dcd82ddacc48823c490be50ce61 | identical |
| feat/qa-workstation-v2 | lib/gate-runner.mjs | 9a7ea4b72df7d35c2c1dff356298cb7757ebab64 | af08b961051ea251528552e8cd20f65c39dfec1b | different content |
| feat/qa-workstation-v2 | qa.ps1 | 3a3f1df08fd6dcb0d1a7f8e91b8065880388d5fa | c0e088c7c8a90c5c66ae8ff6665ae1e706302c1f | different content |
| feat/qa-workstation-v2 | scripts/run-visual-diff.mjs | 5603f6d009d23e3364f43c4b135f7bb316c1ee48 | 5603f6d009d23e3364f43c4b135f7bb316c1ee48 | identical |
| feat/tb-017-tool-health | lib/account-readiness.cjs | f8ee6a31d1e7ab9004437eefca20845815b5a9a2 | f8ee6a31d1e7ab9004437eefca20845815b5a9a2 | identical |
| feat/tb-017-tool-health | lib/health.cjs | 17252bdfac0dab5920e8be44e0bcd8cd9018838c | 17252bdfac0dab5920e8be44e0bcd8cd9018838c | identical |
| feat/tb-017-tool-health | scripts/check-health.mjs | b09bb06aae71798084e42f8dbbb01a5c57b15e69 | b09bb06aae71798084e42f8dbbb01a5c57b15e69 | identical |
| feat/tb-019-client-schedule | lib/client-scheduler.cjs | c3b19e0e668acc8085cecbe519201facd002ac77 | 4404d8bcb69fc20c7f6e2211947e999e21b4164e | different content |
| feat/tb-020-client-secrets | lib/client-secrets.cjs | 24af0c710ca2f355797943a6f9f95a05b8e7b30b | b9bd752aec72069135b612b388781730a12cff73 | different content |
| feat/tb-021-shard-budget | lib/shard-budget.cjs | 37b8fef1952efccc285eec77595a31ca42535b2a | 37b8fef1952efccc285eec77595a31ca42535b2a | identical |
| feat/tb-022-023-033-closure | lib/ops-closure.cjs | e886b41d2c412c1dc41dd4f13b0df6996881c6ab | e886b41d2c412c1dc41dd4f13b0df6996881c6ab | identical |
| feat/tb-026-visual-baseline | lib/visual-baseline.cjs | f32558a4e951d9ffb0492637f58cb0776aebef11 | f32558a4e951d9ffb0492637f58cb0776aebef11 | identical |

### Pass 2I — blob comparison
| Branch | Path | Branch blob | Main blob | Disposition |
|---|---|---|---|---|
| feat/tb-027-a11y-consent | lib/a11y-consent.cjs | 5db4147cf2ecd66d03f1435d584a660ba3b57159 | 5db4147cf2ecd66d03f1435d584a660ba3b57159 | identical |
| feat/tb-028-browser-matrix | lib/browser-matrix.cjs | 10c406ca9e8ad00dc4d40abbd58108775c6fb6aa | 10c406ca9e8ad00dc4d40abbd58108775c6fb6aa | identical |
| feat/tb-029-analytics-guard | lib/analytics-guard.cjs | f7bad2ead1c42224f84bbfddcef68f517e4ac82a | f7bad2ead1c42224f84bbfddcef68f517e4ac82a | identical |
| feat/tb-030-transactional-mail | lib/mail-guard.cjs | 7e6f96c6a1b21c9e0af71ad00a0b8ab84f5fecb2 | 7e6f96c6a1b21c9e0af71ad00a0b8ab84f5fecb2 | identical |
| feat/tb-032-client-portal | lib/client-portal.cjs | 451a8800826717fed6b20ac9ac3fb3cab2e6fe18 | 68986e002e600dcd82ddacc48823c490be50ce61 | different content |
| feat/tb-034-assisted-triage | lib/assisted-triage.cjs | c58159623f26f1d7bb467331f187d7008d49a56e | c58159623f26f1d7bb467331f187d7008d49a56e | identical |
| feat/tb-035-service-kpi | lib/service-kpi.cjs | d21c7f507050bafa6e82441374d037b69613740e | d21c7f507050bafa6e82441374d037b69613740e | identical |
| feat/tb-036-check-ops-integration | scripts/check-ops-lib-contracts.mjs | f468be1d7a8bbc5cd9e5e967a0b4fb9b6a654927 | f468be1d7a8bbc5cd9e5e967a0b4fb9b6a654927 | identical |
### Original Workstation master contract integration
Preserve TB001–035 and independent API TB036–040 and whole-service TB041. TB015 requires all six real pilot criteria: consent/private staging, agreed journey execution, developer reproduction, actual delivery, comparable successful retest, owner understanding exclusions. No synthetic substitute. TB016–018 stability/readiness map to foundation A; TB019–023 isolation, queue, secrets, evidence and notifications map to A/D/F; TB024–031 map to C with explicit production restrictions; TB032–035 map to D/E/F. API-only engagements remain independent of ECJA. Verified retest requires same affected browser, invariant, scope and comparable build conditions; absence of failure is not proof. Original historical CI and 93% milestone are not current commercial readiness. Preserve manual QA approval and release owner decision.

### Pass 2J — blob comparison
| Branch | Path | Branch blob | Main blob | Disposition |
|---|---|---|---|---|
| feat/tb-036-ci-wiring | .github/workflows/report-regression.yml | 2d4735d07b22778bd1abf138c073d0f6641b1a62 | 137ec755fc3be1accf791831bf58b01dfc27ff68 | different content |
| feat/tb-037-039-final-bundle | scripts/build-trust-snapshot.mjs | 135832fa65fd1dc06877b53ed0d34e6bd4386a1c | 135832fa65fd1dc06877b53ed0d34e6bd4386a1c | identical |
| feat/tb-037-039-final-bundle | scripts/check-fault-injection.mjs | 80d059938fa76dd074f648d4dec7fc09b590832e | 80d059938fa76dd074f648d4dec7fc09b590832e | identical |
| feat/tb-037-fault-injection | scripts/check-fault-injection.mjs | 80d059938fa76dd074f648d4dec7fc09b590832e | 80d059938fa76dd074f648d4dec7fc09b590832e | identical |
| feat/tb-038-039-ci-wiring | .github/workflows/report-regression.yml | 137ec755fc3be1accf791831bf58b01dfc27ff68 | 137ec755fc3be1accf791831bf58b01dfc27ff68 | identical |
| feat/tb-038-039-ci-wiring | package.json | b933c29df85d7d77d775f6cd54a839efb3df8465 | 40e6196807d9074e7edbd97d18951dce256adcd0 | different content |
| feat/tb-038-039-ci-wiring | scripts/build-trust-snapshot.mjs | 135832fa65fd1dc06877b53ed0d34e6bd4386a1c | 135832fa65fd1dc06877b53ed0d34e6bd4386a1c | identical |
| feat/tb-038-039-ci-wiring | scripts/check-fault-injection.mjs | 80d059938fa76dd074f648d4dec7fc09b590832e | 80d059938fa76dd074f648d4dec7fc09b590832e | identical |
| feat/tb-038-039-ci-wiring | scripts/run-ops-pipeline.mjs | 6699ed270521b4c43ff6177cf096fe41eb9c9435 | 9cfa731cf43da54b1a21d263503aacdc64351d0e | different content |
| feat/tb-039-docs-hygiene | .github/workflows/report-regression.yml | 137ec755fc3be1accf791831bf58b01dfc27ff68 | 137ec755fc3be1accf791831bf58b01dfc27ff68 | identical |
| feat/tb-039-docs-hygiene | README.md | f4fd399a8fd63c3a880d4ebec43dc1eceace9de4 | f4fd399a8fd63c3a880d4ebec43dc1eceace9de4 | identical |
| feat/tb-039-docs-hygiene | package.json | b933c29df85d7d77d775f6cd54a839efb3df8465 | 40e6196807d9074e7edbd97d18951dce256adcd0 | different content |
| feat/tb-039-docs-hygiene | scripts/build-trust-snapshot.mjs | 135832fa65fd1dc06877b53ed0d34e6bd4386a1c | 135832fa65fd1dc06877b53ed0d34e6bd4386a1c | identical |
| feat/tb-039-docs-hygiene | scripts/check-fault-injection.mjs | 80d059938fa76dd074f648d4dec7fc09b590832e | 80d059938fa76dd074f648d4dec7fc09b590832e | identical |
| feat/tb-039-docs-hygiene | scripts/run-ops-pipeline.mjs | 6699ed270521b4c43ff6177cf096fe41eb9c9435 | 9cfa731cf43da54b1a21d263503aacdc64351d0e | different content |
| feat/tb-040-api-contracts | lib/api-contract.cjs | c1543bcdffb44e703099f126d734c961462d2f30 | 9d610d17171f61dd6be665219146c33972d4c634 | different content |
| feat/tb-040-api-contracts | qa.targets.example.json | 140c7ad3c4cb3856250aee99f4328e312f07d93a | 49b3847f1ea71f6c51118d6fbea9e9c79c9759b8 | different content |
| feat/tb-040-api-contracts | scripts/run-api-contracts.mjs | 9a501aeaa860d5a8059424de880184549f536d02 | 01ba889ddb891ebc9cc2180c94c1837bbb6c6c63 | different content |
| feat/tb-041-playwright-smoke | scripts/run-playwright-smoke.mjs | 6a62e6b6b640214c284599e087130326655fe00c | 6119d44d315c1f6f9f56eb4012a6bdf2c429d56c | different content |
| feat/tb-041-playwright-smoke | templates/smoke.spec.mjs | 361ca2f9e8d5dcb4321f60e9647a898fe6365ace | 361ca2f9e8d5dcb4321f60e9647a898fe6365ace | identical |
| feat/tb-042-a11y-audit | scripts/run-a11y-audit.mjs | 9f6c71252131f5b0c259b776c39c77b32246ec29 | 5386af7339f7a7ce489f8e99caf6dc9989555aa5 | different content |

### Pass 2K — blob comparison
| Branch | Path | Branch blob | Main blob | Disposition |
|---|---|---|---|---|
| feat/tb-043-perf-budget | scripts/run-perf-budget.mjs | 9dad2e471461d3a00cccd25d7fa895d184a63adc | e7d0ea02f178b211ca1366b29e3a3f905951fad4 | different content |
| feat/tb-044-visual-diff | scripts/run-visual-diff.mjs | 203bd23c27964f9317819427cea64e291f72e383 | 5603f6d009d23e3364f43c4b135f7bb316c1ee48 | different content |
| feat/tb-045-ai-eval-gate | scripts/run-ai-eval-gate.mjs | 1423d31998265e29a06fa3cdef6d1d9c87bd84cc | 9afa58e667cbfee01c2f52b5af1605b0f1cccca1 | different content |
| feat/tb-046-evidence-report | scripts/build-evidence-report.mjs | edb32e8f991130350276a74c32ff25f9306cdb97 | 9c6e53b8be9ad26e5a66bcbd762feb24d7dbd538 | different content |
| feat/tb-047-unified-pipeline | lib/gate-report.cjs | 249dac45af593ef6b8cd70ac1c4586bebe83e73d | e4a40a9dd58405f28400782b4a615a668b1f0b3a | different content |
| feat/tb-047-unified-pipeline | scripts/run-ops-pipeline.mjs | fcb6ee04ceecc87e6b76cde3977bc53caa7cc3f1 | 9cfa731cf43da54b1a21d263503aacdc64351d0e | different content |
| feat/tb-048-live-api-perf-artifacts | lib/api-contract.cjs | a79d6bafaa053497b9e021baa6ffe2513f41097a | 9d610d17171f61dd6be665219146c33972d4c634 | different content |
| feat/tb-048-live-api-perf-artifacts | scripts/run-api-contracts.mjs | c9e4c401248992c75cc8c9f0aa553ecd83669a96 | 01ba889ddb891ebc9cc2180c94c1837bbb6c6c63 | different content |
| feat/tb-048-live-api-perf-artifacts | scripts/run-perf-budget.mjs | e7d0ea02f178b211ca1366b29e3a3f905951fad4 | e7d0ea02f178b211ca1366b29e3a3f905951fad4 | identical |
| feat/tb-049-security-headers-and-ai-fixtures | fixtures/ai-eval-cases.json | 86de7fe36c6ee0e96e447a5106fed014e71f329a | 86de7fe36c6ee0e96e447a5106fed014e71f329a | identical |
| feat/tb-049-security-headers-and-ai-fixtures | lib/security-headers.cjs | 2b74b2dc5ca3597065f4a37c7060ff2f36607809 | 2b74b2dc5ca3597065f4a37c7060ff2f36607809 | identical |
| feat/tb-049-security-headers-and-ai-fixtures | scripts/run-ai-eval-gate.mjs | 9afa58e667cbfee01c2f52b5af1605b0f1cccca1 | 9afa58e667cbfee01c2f52b5af1605b0f1cccca1 | identical |
| feat/tb-050-pipeline-artifacts-and-headers | scripts/build-evidence-report.mjs | cee97910d957c9f0a51fbc15c82fa9be81f6ff51 | 9c6e53b8be9ad26e5a66bcbd762feb24d7dbd538 | different content |
| feat/tb-050-pipeline-artifacts-and-headers | scripts/run-ops-pipeline.mjs | c48db348680e51ea8645ea70c396fd22bbeac0a4 | 9cfa731cf43da54b1a21d263503aacdc64351d0e | different content |

### Pass 2L — blob comparison
| Branch | Path | Branch blob | Main blob | Disposition |
|---|---|---|---|---|
| feat/tb-051-ci-workflow-and-verify | .github/workflows/qa-gates.yml | d9035f479fc8ac23b9d4ee84b0d6dcbcb7fc9347 | a5d6e64c5273475bd3d0e14101037365e12b3cb8 | different content |
| feat/tb-051-workflow-only | .gitignore | 19df69790307a7052ff3777dc2a7edeb37af7abe | b18ded8e62b78dc8d619f5099446ae3c348d4ade | different content |
| feat/tb-051-workflow-only | scripts/init-visual-baseline.mjs | 806a8272796ea5470b73868ffc3f93b054bfe51e | af90b73739e01c8c53142213e2191851abb16c7c | different content |
| feat/tb-051-workflow-only | scripts/intake-client.mjs | 6224794c4ba67c2b560ba5a980ce99b5b10fe082 | 6224794c4ba67c2b560ba5a980ce99b5b10fe082 | identical |
| feat/tb-051-workflow-only | scripts/run-client-audit.mjs | 3169692365a2538a92b8be56012469fd1a760ae7 | 13a3db06fec8198fe4d0ba6179c5fc699e2240bc | different content |
| feat/tb-052-unit-tests-and-verify | .github/workflows/qa-gates.yml | cefb135b1476a3d63f96a7a0969f5d2385d31c1b | a5d6e64c5273475bd3d0e14101037365e12b3cb8 | different content |
| feat/tb-052-unit-tests-and-verify | tests/gates.test.mjs | 20018867dcb85a0e943b736fe5c7540348285340 | absent | branch-only path |
| feat/tb-054-final-audit-and-cleanup | docs/RELEASE_GATES.md | d0ee07fe938d3e4106e61a5d205f9d536989d377 | d0ee07fe938d3e4106e61a5d205f9d536989d377 | identical |
| feat/tb-055-post-merge-verify-and-summary | scripts/verify-release-readiness.mjs | ebbe7a7dbfced074753707024bc343b28fed82c5 | 81b6c4e86b7f54accb8e2d8288fd04d4869c4951 | different content |
| feat/tb-056-client-handoff-package | scripts/build-client-handoff.mjs | 3cc71fe15902a98bb3626a38c784d42204c4c952 | 3a6c86d9de5b1c0031dc84b975b77cb84277cafd | different content |
| feat/tb-057-local-control-panel | scripts/serve-control-panel.mjs | 5b283a165fe4456262c30386bc20e597d0faec6e | 5b283a165fe4456262c30386bc20e597d0faec6e | identical |
| feat/tb-057-local-control-panel | ui/index.html | 8c95b7aa8222ae153b2d4871cd3424bf14979dc7 | 8c95b7aa8222ae153b2d4871cd3424bf14979dc7 | identical |
| feat/tb-058-secrets-stripe-rules | scripts/check-secrets.mjs | 44bdaeef191fafe804e3ea89cabd976108fdf519 | 44bdaeef191fafe804e3ea89cabd976108fdf519 | identical |

### Pass 2M — blob comparison
| Branch | Path | Branch blob | Main blob | Disposition |
|---|---|---|---|---|
| fix/client-audit-newlines | scripts/run-client-audit.mjs | e5b29d5edb667c9c7a42ca611995a71488e1bf3d | 13a3db06fec8198fe4d0ba6179c5fc699e2240bc | different content |
| fix/p0-api-empty-plan-and-retest-cmd | dashboard/server.mjs | 02b635623c458bbb72e70f6fffd58e05f06f9386 | 5f0818c914897eae925b20daf889b06d83ad21e0 | different content |
| fix/p0-api-empty-plan-and-retest-cmd | scripts/import-openapi.mjs | d68ba6bb8a7f5d0402bfab9e50de4d266e1da0ca | edad70d3a6d0691b42720d2d9bc7226e207655ea | different content |
| fix/p0-api-empty-plan-and-retest-cmd | scripts/run-api-contracts.mjs | 37dede9fcd6a6a202148b3a573f024b122745da2 | 01ba889ddb891ebc9cc2180c94c1837bbb6c6c63 | different content |
| fix/p0-truth-and-contract | dashboard/decision-policy.mjs | cadae628b65818acf14a8a0141f0badceb252e46 | ea1e4eff9b29aaf0688d3eba8312afc2cd763ad1 | different content |
| fix/p0-truth-and-contract | dashboard/index.html | fb2e8ce0d43a3f843a300dd5756ba5a6a0cffbe7 | d4c88a7af93b266b6884d82dac7562f61645657d | different content |
| fix/p0-truth-and-contract | dashboard/qa-gate.mjs | f17effc918a5cf90bfbc887d403886c40bbb0924 | f17effc918a5cf90bfbc887d403886c40bbb0924 | identical |
| fix/p0-truth-and-contract | dashboard/report-contract.mjs | 08d5e6a24195abece58f1f74205c07714d286ccf | 8d1b0a611aad116b29a5c44563cf68dd21469ee1 | different content |
| fix/p0-truth-and-contract | dashboard/report-view.mjs | 6470b55ef569fb560a460a8dede50096aa1aee3f | a0cf9f6a38adfc4268731ea6a349b297992fb056 | different content |
| fix/p0-truth-and-contract | dashboard/report.html | 86577e8ee581dd22fa8c9a28f37744f41ab3d2c9 | 005b858853b2f7db3b5e3b6b05f1f6f6d086aa82 | different content |
| fix/p0-truth-and-contract | dashboard/server.mjs | 8c6ef70f9a0045cc1fb654abef7c03e782c44953 | 5f0818c914897eae925b20daf889b06d83ad21e0 | different content |
| fix/p0-truth-and-contract | dashboard/visual-baseline.mjs | 1bf59d09b64a89f8fcf03818fbad9565e2ae81de | 1bf59d09b64a89f8fcf03818fbad9565e2ae81de | identical |
| fix/p0-truth-and-contract | scripts/check-delivery.mjs | 00e7224a70b96f8a81e0c490bdb8e2e691b67f69 | 00e7224a70b96f8a81e0c490bdb8e2e691b67f69 | identical |
| fix/p0-truth-and-contract | scripts/check-p0-browser.mjs | a85416d99b6f4fa8d3a3a82f43d96033ed9f3c23 | 11c4003b285ca76922a053274f815e3134f1c5c6 | different content |
| fix/p0-truth-and-contract | scripts/init-visual-baseline.mjs | af90b73739e01c8c53142213e2191851abb16c7c | af90b73739e01c8c53142213e2191851abb16c7c | identical |
| fix/p0-truth-and-contract | scripts/run-client-audit.mjs | 602872aa0a70f70d59bad116ccc5d1e2f6a86d4d | 13a3db06fec8198fe4d0ba6179c5fc699e2240bc | different content |
| fix/p0-truth-and-contract | scripts/verify-p0.mjs | 0d7d7e1bf81208580a26538c82a1e495235abe5c | 77718d163f4e4b840a9ee3b29352b0a985e201cd | different content |
| fix/p0-truth-and-contract | scripts/verify-server-wiring.mjs | 7d00dc91c1241e45d55a6227d77e955bfb00b709 | 7d00dc91c1241e45d55a6227d77e955bfb00b709 | identical |
| fix/p0-truth-and-contract | scripts/verify-tb-060-062.mjs | 12992221c717b89d60fd8213e2299bbbdd2d0846 | a4771d5bff2411ebabd5b303ad8b7ca3a66fedac | different content |
| fix/pipeline-overall-status | .gitattributes | eb143e5370a2461f96f4610df1f6e30828c5639f | eb143e5370a2461f96f4610df1f6e30828c5639f | identical |
| fix/pipeline-overall-status | .github/workflows/qa-gate.yml | absent | absent | identical |
| fix/pipeline-overall-status | .github/workflows/qa-gates.yml | e1218f393bde64949244a5f049118bb2d2c032b9 | a5d6e64c5273475bd3d0e14101037365e12b3cb8 | different content |
| fix/pipeline-overall-status | .github/workflows/retest-hub.yml | 864df516814bd1a73debb06c5cf02890e37fee76 | 864df516814bd1a73debb06c5cf02890e37fee76 | identical |
| fix/pipeline-overall-status | dashboard/index.html | 1ca8c5862d661c13c97c0e2bef70fbc9d3243c62 | d4c88a7af93b266b6884d82dac7562f61645657d | different content |
| fix/pipeline-overall-status | dashboard/server.mjs | 57d963ac91dfef6c6f24d9c1229e81e75214e36c | 5f0818c914897eae925b20daf889b06d83ad21e0 | different content |
| fix/pipeline-overall-status | lib/api-contract.cjs | 9d610d17171f61dd6be665219146c33972d4c634 | 9d610d17171f61dd6be665219146c33972d4c634 | identical |
| fix/pipeline-overall-status | scripts/run-api-contracts.mjs | 9ad1082f36cbbfb43f0275cbfe58c1c7a51a20da | 01ba889ddb891ebc9cc2180c94c1837bbb6c6c63 | different content |
| fix/pipeline-overall-status | scripts/run-ops-pipeline.mjs | 36b6986172c3b656dddc5c24dc05443e3c9642ec | 9cfa731cf43da54b1a21d263503aacdc64351d0e | different content |
| fix/strip-json-bom | qa.targets.example.json | 49b3847f1ea71f6c51118d6fbea9e9c79c9759b8 | 49b3847f1ea71f6c51118d6fbea9e9c79c9759b8 | identical |
| fix/strip-json-bom | scripts/run-api-contracts.mjs | ae60e225a906650fe80ee5850a23e95671e4bc87 | 01ba889ddb891ebc9cc2180c94c1837bbb6c6c63 | different content |
| qa-ops-tools | .github/workflows/report-regression.yml | 81810a2da7a79124d0e0b8836d3a2b617dee1489 | 137ec755fc3be1accf791831bf58b01dfc27ff68 | different content |
| qa-ops-tools | HANDOFF.md | 316a16c8d27d300636a142499247cb4d76435395 | 316a16c8d27d300636a142499247cb4d76435395 | identical |
| qa-ops-tools | README.md | 4ff249db569a3c58f258c49d8d38f1f7dbd1a58e | f4fd399a8fd63c3a880d4ebec43dc1eceace9de4 | different content |
| qa-ops-tools | design/QA_COVERAGE_MAP.md | 3dd79936cc1b15e57791417583a30ad293183739 | 3dd79936cc1b15e57791417583a30ad293183739 | identical |
| qa-ops-tools | design/QA_OPERATIONS.md | bdc9a3580c7e2ffe329615ab412d86cf4e1ddf8f | bdc9a3580c7e2ffe329615ab412d86cf4e1ddf8f | identical |
| qa-ops-tools | design/QA_WORKSTATION_SERVICE_TB_016_035.md | 214fc8b4b775da485c7e17d4eebb2054a8772e24 | 214fc8b4b775da485c7e17d4eebb2054a8772e24 | identical |
| qa-ops-tools | lib/evidence.cjs | 52be882e849f5c94a7303ac2ceecd153ad2cd34f | 52be882e849f5c94a7303ac2ceecd153ad2cd34f | identical |
| qa-ops-tools | lib/feed.cjs | 3d7a9c27b3191066e1a398801dc8ea270f8f3258 | 3d7a9c27b3191066e1a398801dc8ea270f8f3258 | identical |
| qa-ops-tools | lib/findings.cjs | 298cc1c584a70f61ba90b7b5b47865d3a34d989d | 2ed1469c13d4256c45ef2442fb15b1bfb544cc91 | different content |
| qa-ops-tools | lib/notify.cjs | 56c2f45061a75a61461ab3f52d91cb79d82010c7 | 56c2f45061a75a61461ab3f52d91cb79d82010c7 | identical |
| qa-ops-tools | lib/readiness.cjs | 951875a8eae47af0735099a1bd29a5e16581078a | 951875a8eae47af0735099a1bd29a5e16581078a | identical |
| qa-ops-tools | lib/stability.cjs | c5cdaa1dd7e5649b1ccbe9b18a1f9cbd49cf295e | c5cdaa1dd7e5649b1ccbe9b18a1f9cbd49cf295e | identical |
| qa-ops-tools | scripts/check-feed.mjs | 0e8757e056c5e954c567d02591609b7dca999350 | 0e8757e056c5e954c567d02591609b7dca999350 | identical |
| qa-ops-tools | scripts/check-ops.mjs | 91ac1f4ba78718d71f6c253ea6bbedec65fba5ea | 7c08b4e2cbf2a9ba75d7db9407ad12bbf74e2ef5 | different content |
| qa-ops-tools | scripts/check-secrets.mjs | a19ded21e7f19e8328a3cebe6f10ea0d67a8f737 | 44bdaeef191fafe804e3ea89cabd976108fdf519 | different content |
| qa-ops-tools | scripts/compare-runs.mjs | 842a91d1d02d5bb3b4234aed504e47b255d0d919 | 781ce4e422a9fea5a60dfd5ecac7196aa74396a1 | different content |
| qa-ops-tools | scripts/notify.mjs | d942cc8b6c906847be99c56a1427c55392f75549 | d942cc8b6c906847be99c56a1427c55392f75549 | identical |
| qa-ops-tools | scripts/prune-evidence.mjs | 8f3c5b05924f07a575091a1dc395b976df977bdd | 8f3c5b05924f07a575091a1dc395b976df977bdd | identical |
| qa-ops-tools | scripts/run-readiness.mjs | a0ab29710d7cefdde085f53a712d691e3c01d87c | a0ab29710d7cefdde085f53a712d691e3c01d87c | identical |
| qa-ops-tools | scripts/stability.mjs | 933eb23917aec99fe1f49adf17e681458aa2fb3f | 933eb23917aec99fe1f49adf17e681458aa2fb3f | identical |

### Pass 2N — verified source symbol inventory
Pinned main 227f9f8610aa82e4ac10daed8f6dc55bdff89e61. Symbols extracted from actual source; not proof of behavioral coverage. Tests not executed.
| File | Blob | Functions / symbols | Literal test titles |
|---|---|---|---|
| lib/prod-guard.cjs | bc5996080522c4bdf13b3890b82f51d3b4bcf82c | evaluateProdRequest |  |
| lib/onboarding/permission-guard.mjs | 0ea050c528a3637618f768c9a2776ca8eba22bfb | evaluateAction |  |
| dashboard/report-contract.mjs | 8d1b0a611aad116b29a5c44563cf68dd21469ee1 | normalizeRows, evaluateReportContract |  |
| dashboard/report-evidence.mjs | f3f2b1fbd88caf43256dcaa7b27c31d479894ea4 | cleanPath, reconcile, evidenceContext, archiveRun |  |
| scripts/check-report-excellence.mjs | 9a0b40d5addcfeb7ac30568110b391ba0dcb76af | fixture, check |  |
| scripts/check-retests.mjs | 04cbadc82aac84c6b4d60b674940cb4a773a1619 | run |  |
| tests/checkout.spec.ts | e0eb44eabfb1dbab2f68634080006fd242f44c4b |  | ${S.name} · checkout; καλάθι → φόρμα checkout |
| tests/pricing.spec.ts | 718e00d7f3831d72667f93cf4bcbd1ae36c96eb9 | cents |  |
Reuse mapping: APQA permission and production enforcement -> prod-guard and permission-guard; RIE canonical validation and retest -> report-contract/report-evidence plus check-report-excellence/check-retests; ECJA checkout and financial cases -> checkout.spec.ts/pricing.spec.ts. Individual TB acceptance remains unverified until semantic review and execution. No new code.

### Pass 2O — semantic review 1–6 (of 88 branch/path pairs)
Compared actual source at pinned branch and main refs, not merely hashes. No tests executed.
| Branch/path | Semantic disposition | TB linkage / acceptance |
|---|---|---|
| design/qa-workstation-master-tb / design/QA_WORKSTATION_MASTER_TB.md | Branch-only design; preserve contract already integrated in 2I; no executable feature to import | QBE pilot/release, APQA scope, RIE retest; TB015 and TB041 independent |
| feat/report-evidence-and-coverage / dashboard/report-evidence.mjs | Main supersedes old retest loop: carries unresolved skipped rows across runs, compares device and scopeHash in addition to method/browser, retains original observation. Do not revert. | RIE034–037; check-retests.mjs candidate; test repeated skips and changed scope |
| same / dashboard/report-view.mjs | Main adds exact monetary mismatch impact, conditional latency column, exception-only delta table, separate financial and verification sections; preserve these. Old all-row delta table may be useful only as optional appendix, not missing engine. | RIE012–018,021,028; check-report-excellence.mjs candidate; test zero/nonzero deltas and no latency |
| same / dashboard/report.html | Main adds financial table spacing and failed-row background; no old-only nonblank lines found. Preserve main. | RIE021,027; visual golden test required |
| same / dashboard/server.mjs | Main adds latest/bugs/export routes, test plan/manual QA persistence and portal manifest; older branch not a replacement. Route presence does not establish authentication or isolation; adversarial review required. | QBE delivery, RIE030–033,038; check-delivery.mjs candidate; cross-tenant and path traversal tests |
| same / scripts/run-client-audit.mjs | Main adds BOM handling, prior run ID validation and tenant/client matching, optional checks and scopeHash. Preserve main; verify scopeHash binds all material rules. | APQA scope, RIE034–036; check-retests.mjs candidate; wrong-client and changed-rule fixtures |
No confirmed missing executable capability in these first six pairs. Line comparison is a review aid, not proof of complete behavioral equivalence. Remaining 82 pairs require review; per-TB mapping remains partial. Existing tests named as candidates unless inspected and executed.

### Pass 2P — semantic review 7–12
| Branch/path | Disposition | Acceptance linkage |
|---|---|---|
| chore/ci-consolidation-and-eol / .github/workflows/qa-gates.yml | Main accepts exit 2 for pipeline/evidence steps; old strict exit behavior is not automatically obsolete. Verify exit 2 means incomplete, never promote to merchant GO. | QBE foundation, RIE release; check-ops.mjs and pipeline exit fixtures |
| same / dashboard/index.html | Main adds test plan/manual QA/manifest control panel and escapes retest command backslashes; preserve main, review inline event escaping and tenant authorization. | RIE review, QBE portal; check-hub.mjs candidate |
| same / dashboard/server.mjs | Main retest command binds run ID, adds plan/manual QA routes; preserve main; missing run ID must block rather than execute placeholder. | RIE034–038; check-retests.mjs |
| chore/hardening-85-gate / .github/workflows/qa-gate.yml | Branch-only CI orchestration invokes verify-hardening, verify-tb-060-062, verify-report-tb-001-030, verify-visual-tb-063, verify-money-tb-066, verify-d01-d12, verify-tb-064-068-full, verify-server-wiring. Candidate missing gate coverage, not confirmed until current workflow and scripts checked. Do not blindly restore duplicate CI. | Gate A/D, RIE release |
| feat/client-automation-scripts / scripts/init-visual-baseline.mjs | Main adds reference metadata/hash, tenant/origin validation, comparison and preservation of original reference; old overwrite capture superseded. | ECJA visual, RIE evidence; verify-visual-tb-063 candidate |
| same / scripts/run-client-audit.mjs | Main adds origin restriction, manual redirects, explicit incomplete state before rerun, archive and contract validation, GET/status validation. Old permissive 404 heuristic superseded by approved contract. | APQA scope, RIE ledger; check-retests and API fixtures |
12/88 reviewed cumulatively. One candidate missing CI orchestration, not a confirmed missing executable capability. No tests run; no source changes.

### Pass 2Q — semantic review 13–18
| Path (feat/client-intake-import) | Disposition | Acceptance linkage |
|---|---|---|
| .gitignore | Main adds private engagements exclusions; preserve. Ignore rules alone do not prevent tracked secret leaks. | QBE isolation; test git status and tracked files |
| dashboard/decision-policy.mjs | evaluateDecision now requires approved plan, exact unique IDs/count, completed checks and no unresolved retests. Preserve; normalize input upstream and test unknown status. | RIE coverage/release; missing plan, duplicate ID, skipped retest fixtures |
| dashboard/index.html | Main has plan/manual QA/manifest panel; older Greek document language is a localization reference, not a reason to revert. Full UI semantic parity not established from truncated diff. | RIE localization, QBE operator desk |
| dashboard/qa-gate.mjs | Main passes approved-plan flag and plannedTotal to evaluateDecision; preserve updated contract. | RIE release; verify all exit modes |
| dashboard/report-contract.mjs | Main normalizeRows, validSlug, inspectExportPrivacy and evaluateDecision replace permissive defaults; rejects duplicate/empty IDs, foreign runs, corrupt evidence. | RIE evidence/privacy/coverage; check-report-excellence candidate |
| dashboard/report.html | Main uses A4 print margins, confidential footer, page numbering and improved typography; old template has duplicate lang attribute. Preserve main; render-based verification remains required. | RIE PDF layout and localization |
18/88 reviewed; no confirmed missing executable feature in this batch. UI/template review limited to visible differences. No tests run.

### Pass 2R — branch-only QA Gate direct CI coverage
Pinned main 227f9f8610aa82e4ac10daed8f6dc55bdff89e61. Inspected 5 workflow files: .github/workflows/qa-gates.yml, .github/workflows/qa.yml, .github/workflows/report-regression.yml, .github/workflows/retest-hub.yml, .github/workflows/shop-proof.yml. Direct invocation only; indirect invocation through scripts not established.
| Verification script | Exists in main | Direct workflow reference |
|---|---|---|
| scripts/verify-hardening.mjs | yes | .github/workflows/qa-gates.yml |
| scripts/verify-tb-060-062.mjs | yes | none |
| scripts/verify-report-tb-001-030.mjs | yes | none |
| scripts/verify-visual-tb-063.mjs | yes | none |
| scripts/verify-money-tb-066.mjs | yes | none |
| scripts/verify-d01-d12.mjs | yes | none |
| scripts/verify-tb-064-068-full.mjs | yes | none |
| scripts/verify-server-wiring.mjs | yes | none |
Do not restore duplicate workflow until indirect pipeline coverage is traced. No tests executed.

### Pass 2S — semantic review 19–24
| Branch/path | Disposition | Acceptance linkage |
|---|---|---|
| feat/client-intake-import / dashboard/server.mjs | Main uses validSlug, loadReport, renderReport, no-store, private QA_ENG_DIR and manual QA/plan/portal imports. Preserve; route authorization not certified. | QBE isolation and portal, RIE delivery; verify-server-wiring.mjs candidate |
| same / dashboard/visual-baseline.mjs | Main rejects invalid thresholds and uncomputed diff rather than defaulting to zero; comparePixels validates RGBA buffer lengths and counts changed pixels. | ECJA visual, RIE evidence; verify-visual-tb-063.mjs candidate; malformed buffer and missing diff fixtures |
| same / scripts/run-client-audit.mjs | Main removes guessed API paths and permissive 404 heuristic, validates prior run identity, same-origin and GET contracts, uses manual redirects and invalidates stale summary before execution. | APQA scope, RIE retest; check-retests.mjs candidate |
| same / scripts/verify-server-wiring.mjs | Main adds import of verify-p0.mjs; preserve. Execution not verified. | Gate A/D, trace indirect CI |
| same / scripts/verify-tb-060-062.mjs | Actual assertions cover evaluateDecision GO/NO-GO/INCOMPLETE/conditional with approved plan, missing ID rejection, buildImmutableSnapshot with explicit check ID. Main supersedes old permissive fixtures. | RIE coverage/decision and immutable evidence; existing assertions identified, not run |
| feat/package-3-dashboard / dashboard/index.html | Main adds manual QA, plan and portal control panel. Large minified line comparison insufficient to certify all old UI behavior; retain main pending targeted UI regression. | QBE operator desk, RIE review |
24/88 reviewed, no confirmed missing executable capability in this batch. No tests run.

### Pass 2T — indirect CI trace
run-ops-pipeline.mjs has 11 explicit steps; none names the seven legacy verification scripts. Inspected selected downstream entrypoints:
- check-ops: no literal target reference
- check-ops-lib-contracts: no literal target reference
- check-fault-injection: no literal target reference
- verify-hardening: no literal target reference
- verify-p0: no literal target reference
- verify-client-report: no literal target reference
- check-extra: no literal target reference
Confirmed source issue: qa-gates.yml accepts exit 2 and logs `(GO)` although pipeline defines exit 2 as INCOMPLETE. Correct label and separate technical CI success from commercial readiness in future Gate A. report-regression.yml has suspicious extra indented `node scripts/run-ops-pipeline.mjs` following a scalar run; validate YAML and actual execution before relying on it. No execution performed. Indirect transitive coverage not fully proven; do not mark seven scripts as absent or covered until remaining call graph checked.

### Pass 2U — semantic review 25–30
| Branch/path | Disposition | Acceptance linkage |
|---|---|---|
| feat/package-3-dashboard / dashboard/server.mjs | Main binds retest to run ID and adds plan/manual/portal routes. Plan route regex permits dot segments and uses cwd engagements instead of configured root; verify traversal, tenant isolation, request size, atomic writes and authorization before reuse. | QBE isolation, RIE review/retest; verify-server-wiring candidate |
| feat/package-4-api-qa / .github/workflows/qa-gates.yml | Older strict exit handling differs from main accepting 2; retain incomplete as distinct status, fix misleading GO log already recorded 2T. | Gate A |
| same / dashboard/index.html | Main adds control panel; minified UI diff partial, targeted browser regression needed. | QBE operator desk |
| same / dashboard/server.mjs | Same visible route changes as pair 25; same security acceptance requirements, no separate implementation. | QBE isolation/RIE retest |
| same / scripts/run-api-contracts.mjs | Main adds mutation policy, parameter bindings and required/optional skip accounting. Redundant second guard tests original unresolved path even after substitution, potentially skips successfully bound paths. Test resolved parameter, missing parameter, required skip, prohibited writes, redirect and exact origin. Do not restore older unguarded fetch. | ECJA API, APQA approved read; run-api-contracts.mjs and check-ops-lib-contracts.mjs candidate |
| feat/qa-workstation-v2 / lib/gate-runner.mjs | Main combines caller abort and timeout and adds execute(command,args,{cwd,env,deadline,signal}) with process-tree cancellation and exit 124/130. Test already-aborted, timeout with caller signal, child spawn error and cancellation race on Windows/Linux. | QBE runner, APQA limits; verify-hardening candidate |
30/88 reviewed. No tests run; findings are source-review candidates, not demonstrated exploits or runtime failures.

### Pass 2V — semantic review 31–36
| Branch/path | Disposition | Acceptance linkage |
|---|---|---|
| feat/qa-workstation-v2 / qa.ps1 | Main delegates to qa-hub.mjs, adds preview/retest, explicit Apply, timeout and cancel; removes automatic clipboard. Preserve. | QBE operator workflow; check-hub.mjs candidate; exit propagation and dry-run |
| feat/tb-019-client-schedule / lib/client-scheduler.cjs | Main adds getLockPath/acquireClientLock/releaseClientLock. Check-then-write without exclusive creation creates race candidate; stale replacement and release lack ownership proof in visible code. Require concurrent acquisition and stale-owner release fixtures. | QBE recurring scheduler, Gate A; check-ops-lib-contracts candidate |
| feat/tb-020-client-secrets / lib/client-secrets.cjs | Main adds toEpochMs and numeric/Date expiry handling; preserve. Invalid supplied clock falls back to wall time; test invalid expiry and deterministic boundary. | QBE secrets, APQA authorization; check-secrets candidate |
| feat/tb-032-client-portal / lib/client-portal.cjs | Main adds exportBugsForTracker and secret pattern checks. Missing bug.clientId is accepted in visible filter; require explicit tenant binding or proven trusted input. Regex is not sufficient privacy proof. | RIE delivery, QBE portal; cross-tenant and secret canaries |
| feat/tb-036-ci-wiring / .github/workflows/report-regression.yml | Old check-ops-lib-contracts replaced by run-ops-pipeline, which explicitly includes that check; actual YAML validity remains open (2T). | Gate A |
| feat/tb-038-039-ci-wiring / package.json | Main updates axe dependency and adds playwright; retain current dependency set subject to lockfile and runtime verification. | ECJA accessibility/browser; check-journey-a11y candidate |
36/88 reviewed. Source review only; no tests executed. No confirmed branch-only executable capability in this batch.

### Pass 2W — semantic review 37–42
| Branch/path | Disposition | Acceptance linkage |
|---|---|---|
| feat/tb-038-039-ci-wiring / scripts/run-ops-pipeline.mjs | Main expands five steps to eleven, requires fault injection and trust snapshot, emits revision and structured summary. Preserve; enforce required skip as noncommercial-ready and bounded child execution. | QBE Gate A; check-fault-injection, check-ops-lib-contracts |
| feat/tb-039-docs-hygiene / package.json | Same dependency changes as pair 36; retain main. | ECJA browser/a11y |
| same / scripts/run-ops-pipeline.mjs | Same visible evolution as pair 37; no duplicate implementation. | Gate A |
| feat/tb-040-api-contracts / lib/api-contract.cjs | Main extends validateContractResult with detectType, timeout/network errors, expectedTypes, expectedEnums and stack trace checks. Verify absent required fields, null/array, enum and malformed JSON; no full schema claim. | ECJA API, APQA approved read; check-ops-lib-contracts candidate |
| same / qa.targets.example.json | No differing nonblank trimmed lines; formatting/order/encoding difference possible. No semantic difference established by this comparison. | API fixture contract; parse and compare canonical JSON before disposition |
| same / scripts/run-api-contracts.mjs | Main retains local fixture mode and adds configurable target, timeout, manifest, bindings and mutation policy. Production hostname regex is not authority verification; require explicit scope and egress enforcement before commercial use. Duplicate parameter guard recorded 2U. | APQA scope, ECJA API; local self-test and negative permission fixtures |
42/88 reviewed. No tests run; no source changes. Candidate reuse is not TB completion.

### Pass 2X — semantic review 43–48
| Branch/path | Disposition | Acceptance linkage |
|---|---|---|
| feat/tb-041-playwright-smoke / scripts/run-playwright-smoke.mjs | Main replaces readiness stub with Chromium navigation, HTTP status, page errors and console collection. Console errors collected but not included in visible ok predicate; distinguish informational evidence from failure. Scope enforcement and browser matrix still required. | ECJA technical/browser; check-p0-browser candidate |
| feat/tb-042-a11y-audit / scripts/run-a11y-audit.mjs | Main executes AxeBuilder with wcag2a/wcag2aa tags, reports counts and WARN. Extend node-level evidence and manual keyboard checks; no compliance certification. | ECJA accessibility; check-journey-a11y candidate |
| feat/tb-043-perf-budget / scripts/run-perf-budget.mjs | Main adds worker concurrency and JSON output. Default concurrency 5 conflicts with APQA single concurrent host policy; production use must be disabled until scoped limits and input validation proven. | APQA traffic, ECJA performance; verify bounded concurrency and invalid numeric input |
| feat/tb-044-visual-diff / scripts/run-visual-diff.mjs | Main permits QA_VISUAL_BASELINE_DIR override. Require tenant-bound canonical path and immutable reference. | RIE evidence, ECJA visual; verify-visual-tb-063 candidate |
| feat/tb-045-ai-eval-gate / scripts/run-ai-eval-gate.mjs | Main externalizes fixtures and expands secret regex, adds JSON output. This is deterministic leak detection, not AI quality certification. | RIE privacy; secret canaries and malformed fixture tests |
| feat/tb-046-evidence-report / scripts/build-evidence-report.mjs | Main consumes pipeline-proof read/decision instead of rerunning gates and mistaking exit zero for PASS. Preserves INCOMPLETE exit 2. Reuse summary provenance; validate Markdown escaping and tenant boundaries. | RIE coverage/release; pipeline proof fixtures |
48/88 reviewed. No tests executed; source differences sampled, not complete behavioral equivalence. No code changes.

### Pass 2Y — semantic review 49–54
| Branch/path | Disposition | Acceptance linkage |
|---|---|---|
| feat/tb-047-unified-pipeline / lib/gate-report.cjs | Main summarizeGates introduces INCOMPLETE but exempts three skip IDs; pipeline later overrides any skip to INCOMPLETE. Unify decision semantics at canonical boundary, distinguish technical from merchant scope. | Gate A, RIE coverage; check-ops-lib-contracts candidate |
| same / scripts/run-ops-pipeline.mjs | Main records artifacts, parses status, rejects required skip and READY_TO_RUN as success, removes stale summary. Verify stale individual artifacts, malformed output and exit-2 required step behavior. | Gate A; pipeline proof fixtures |
| feat/tb-048-live-api-perf-artifacts / lib/api-contract.cjs | Same visible type/enum/timeout additions as pair 40. Reuse validateContractResult, not old version. | ECJA API |
| same / scripts/run-api-contracts.mjs | Main adds timeout, mutation guard, bindings and required skip tracking; same unresolved parameter and scope risks as 2U/2W. | APQA API read |
| feat/tb-050-pipeline-artifacts-and-headers / scripts/build-evidence-report.mjs | Main removes default GO and fallback reruns, delegates to pipeline-proof read/decision. Preserve fail-closed provenance. | RIE release |
| same / scripts/run-ops-pipeline.mjs | Main adds revision, technical-only scope statement and explicit NO-GO/INCOMPLETE exit codes. CI label conflict remains 2T. | Gate A |
54/88 reviewed; no tests executed. Repeated branch/path variants recorded separately without duplicating implementation requirements.

### Pass 2Z — semantic review 55–60
| Branch/path | Disposition | Acceptance linkage |
|---|---|---|
| feat/tb-051-ci-workflow-and-verify / .github/workflows/qa-gates.yml | Main adds syntax/hardening/P0 checks but misleading exit-2 GO label persists. | Gate A; verify-hardening and verify-p0 |
| feat/tb-051-workflow-only / .gitignore | Old conflict markers removed in main; preserve private engagement exclusions. | QBE privacy |
| same / scripts/init-visual-baseline.mjs | Main uses 1440x900, digest, reference metadata, exclusive initial PNG write and comparison; preserve, verify metadata atomicity and origin before navigation. | ECJA visual/RIE evidence; verify-visual-tb-063 candidate |
| same / scripts/run-client-audit.mjs | Main adds archiveRun, evidenceContext, evaluateReportContract, explicit incomplete on interrupted rerun, same-origin and manual redirects. Reuse subject to APQA grant enforcement. | RIE retest/APQA scope |
| feat/tb-052-unit-tests-and-verify / .github/workflows/qa-gates.yml | Old explicit node --test tests/*.test.mjs absent from visible main workflow. Candidate lost CI unit test invocation; trace other workflows before restoring. | Gate A |
| same / tests/gates.test.mjs | Old actual node:test suite imports normalizeGateResult, summarizeGates, validateContractResult, evaluateSecurityHeaders; includes assertion GO with optional SKIP_ENV and NO-GO on FAIL. Main returned no differing nonblank lines on its side; verify whether empty or absent before claiming deletion. Recover useful assertions with revised INCOMPLETE contract, not obsolete GO assumption. | Gate A, ECJA API/security headers |
60/88 reviewed. No tests run. Candidate lost unit suite requires verification.

### Pass 2AA — semantic review 61–68
| Pair | Disposition | Acceptance linkage |
|---|---|---|
| 61 verify-release-readiness.mjs | Main uses pipeline-proof read/decision/digest; missing summary no longer implicitly GO. | Gate A; verify-release-readiness, missing/stale summary |
| 62 build-client-handoff.mjs | Main delegates to handoff(summary,readiness,secretsStatus==='PASS'); preserves INCOMPLETE. | RIE delivery; mismatched summary hash and secret failure fixtures |
| 63 run-client-audit.mjs | Main adds BOM handling, prior run identity and archive; supersedes old newline fix subject to regression. | RIE retest; check-retests |
| 64 dashboard/server.mjs | Main adds plan/manual/portal routes; previously recorded traversal/tenant concerns apply. | QBE isolation; verify-server-wiring |
| 65 import-openapi.mjs | openApiToChecks exists in both; differing long line truncated, semantic disposition unresolved; inspect full function before reuse. | ECJA API; parameter and response schema fixtures |
| 66 run-api-contracts.mjs | Main adds parameter bindings and mutation guard; verify empty and all-skipped plan remain INCOMPLETE, not PASS. | APQA API; check-ops-lib-contracts candidate |
| 67 decision-policy.mjs | evaluateDecision adds unresolved retest and blank-ID checks; retain. | RIE coverage; verify-tb-060-062 |
| 68 dashboard/index.html | Main adds control plane, English language; old Greek UI is localization reference. Minified diff incomplete. | QBE operator desk/RIE localization |
68/88 sampled comparisons. No execution; pairs 65/68 need deeper review. No code changes.

### Pass 2AB — semantic review 69–76
| Pair | Disposition | Acceptance linkage |
|---|---|---|
| 69 report-contract | Main adds runId; bind to tenant and receipt. | RIE provenance |
| 70 report-view | Main reconciles rows and checks context/privacy before rendering. Preserve. | RIE financial/evidence |
| 71 report.html | Main A4 margins, confidentiality and page counters; render regression required. | RIE layout |
| 72 server | Main adds plan/manual/portal/scheduler imports and validSlug latest route. Prior isolation concerns remain. | QBE operator desk |
| 73 check-p0-browser | Actual assertions: approved CATALOG/VISUAL plan, 1440px image, rerun exit 3, two figures, changed and GO WITH CONDITIONS text. | ECJA visual/RIE retest |
| 74 run-client-audit | Main adds archive and prior identity checks. | RIE retest |
| 75 verify-p0 | Actual assertions: reconcile 5000 vs 5100 cents FAIL, missing UI amount ERROR; evidenceContext missing retest, matching pass, different path not retested, different tenant excluded. | ECJA financial/RIE retest |
| 76 verify-tb-060-062 | Actual assertions evaluateDecision codes 0/1/3 and missing ID 2; immutable snapshot inputs now include IDs. | RIE coverage/Gate A |
76/88 sampled. Tests identified, not executed.

### Pass 2AC — semantic review 77–84
| Pair | Disposition | Acceptance linkage |
|---|---|---|
| 77 qa-gates.yml | Branch contains more accurate GO or INCOMPLETE log; main regressed to GO. Recover distinction, not entire workflow. | Gate A |
| 78 dashboard/index.html | Main control panel additions; minified differences unresolved. | QBE operator desk |
| 79 server.mjs | Main retest command includes run ID; fallback reportId/placeholder must not be executable. | RIE retest |
| 80 run-api-contracts | Main adds mutation policy and parameter resolution; preserve with previously recorded guards. | APQA API |
| 81 run-ops-pipeline | Main distinguishes exit 2 from failure; required skip must remain noncommercial-ready. | Gate A |
| 82 run-api-contracts | BOM stripping retained alongside timeout and binding changes. | ECJA API |
| 83 report-regression.yml | Main adds pipeline invocation; YAML validity remains open. | Gate A |
| 84 README | Greek text appears mojibake in main retrieval, clean in branch; verify raw bytes before repair. No executable feature established. | Documentation/localization |
84/88 sampled. No tests run.

### Pass 2AD — semantic review 85–88 and unit suite trace
| Pair | Disposition | Acceptance linkage |
|---|---|---|
| 85 lib/findings.cjs | Main fingerprint includes full file and scopeKey; evidence requires clean single passing result per project and excludes interrupted/error reports. Preserve; test missing scope metadata and collisions. | RIE dedup/retest |
| 86 check-ops.mjs | Actual assertions: high and medium unexpected failures no-go, missing sandbox incomplete, disappeared finding pending not fixed, clean evidence permits fixed. | RIE coverage/retest, Gate A |
| 87 check-secrets.mjs | Main adds Stripe live key pattern and avoids global regex state. Review qa-allow-secret bypass and secret canaries. | QBE privacy/RIE QC |
| 88 compare-runs.mjs | Main rejects unreadable or malformed reports/history, tracks missing prior cases and requires evidence. Preserve. | RIE retest |
All 88 pairs have sampled source review entries; truncated/minified and unresolved pairs remain open for full semantic verification. No tests executed.
Pinned main tree contains no tests/gates.test.mjs or other .test.mjs path in returned inventory. Direct CI/package references inspected:
- .github/workflows/qa-gates.yml:           node scripts/verify-hardening.mjs
- .github/workflows/qa.yml: none
- .github/workflows/report-regression.yml: none
- .github/workflows/retest-hub.yml: none
- .github/workflows/shop-proof.yml: none
- package.json:     "check:ops:contracts": "node scripts/check-ops-lib-contracts.mjs",
Old standalone suite absent from pinned main tree; equivalent assertions may survive in check-ops and other verification scripts. Restore only missing coverage with current decision contract, not obsolete optional-skip GO semantics. Full 200-TB function/assertion mapping remains incomplete.

## Implementation Traceability Matrix — verified source tranche 1
Pinned main 227f9f8610aa82e4ac10daed8f6dc55bdff89e61. Assertions inspected, not executed. Adjacent assertions do not establish direct coverage. All rows require implementation or validation; no PASS assigned.
| TB | Existing symbol | Inspected assertion | Gap/change | Proposed dependency |
|---|---|---|---|---|
| RIE-002 | dashboard/report-contract.mjs::evaluateReportContract | verify-p0: FAIL row => NO-GO | Extend canonical tenant/order/scope schema | RIE-001 |
| RIE-003 | dashboard/report-contract.mjs::normalizeRows | verify-p0: report excludes demo data | Legacy adapter with explicit provenance; direct normalization assertion missing | RIE-002 |
| RIE-004 | dashboard/decision-policy.mjs::evaluateDecision | verify-tb-060-062: empty plan and missing ID => 2 | 121-case ledger with blocked/NA/inconclusive | RIE-002 |
| RIE-005 | dashboard/report-evidence.mjs::archiveRun | verify-p0: beta baseline 404 (adjacent only) | Content-addressed registry and hash validation | RIE-002 |
| RIE-014 | dashboard/report-evidence.mjs::reconcile | verify-p0: 5000 vs 5100 FAIL; null UI ERROR | Independent approved rule oracle and currency metadata | UEA-019 |
| RIE-031 | dashboard/decision-policy.mjs::evaluateDecision | verify-tb-060-062: codes 0/1/2/3 | Separate human approval from technical verdict | RIE-004 |
| RIE-034 | dashboard/report-evidence.mjs::archiveRun | No direct archive assertion inspected | Tenant-bound immutable history and recovery | RIE-005 |
| RIE-036 | dashboard/report-evidence.mjs::evidenceContext | verify-p0: missing/different path not retested; matching PASS; foreign slug excluded | Bind full rule revision and browser/device scope | RIE-034 |
| QBE-051 | dashboard/report-evidence.mjs::reconcile | verify-p0: mismatch FAIL and missing UI ERROR | Independent expected cents calculation | UEA-019 |
| QBE-058 | dashboard/report-evidence.mjs::evidenceContext | verify-p0: matching PASS and foreign slug excluded | Retest authorization and comparable scope | RIE-036 |
| QBE-072 | lib/pipeline-proof.mjs::decision,handoff | verify-tb-060-062 decision codes (adjacent only) | Separate commercial gate; direct pipeline-proof assertions pending | QBE-059 |
| ECJA-011 | dashboard/report-evidence.mjs::reconcile | verify-p0: mismatch FAIL and missing UI ERROR | Approved financial oracle | UEA-019 |
| ECJA-017 | dashboard/report-evidence.mjs::evidenceContext | verify-p0: missing retest and matching PASS | 30-day retest scope and receipt | RIE-036 |
| RIE-027 | dashboard/visual-baseline.mjs::comparePixels,evaluateVisualBaseline | verify-p0: 50% pixel change; DIFF_UNCOMPUTED | PDF raster golden tests separate from merchant visual QA | RIE-026 |
14/200 explicit rows in this matrix; remaining 186 pending. Legacy unit suite equivalence not established.

### Traceability tranche 2 — authority, onboarding and adapter (18 rows)
Source symbols inspected at pinned main. Bare module names refer to scripts/ except permission-guard (lib/onboarding/) and prod-guard (lib/). No direct assertions inspected for these rows; do not infer coverage. Dependencies proposed, not implementation claims.
| TB | Existing symbol | Existing assertion | Gap/change | Dependency |
|---|---|---|---|---|
| QBE-040 | permission-guard::evaluateAction (adjacent) | none inspected | NEW domain authority challenge and delegation | APQA-002 |
| QBE-041 | preflight::preflight | none inspected | Extend staging questionnaire; separate production grant | APQA-003 |
| QBE-042 | new-engagement::scaffold; preflight::preflight | none inspected | Reuse private scaffold; test false consent defaults | QBE-041 |
| QBE-043 | discover-site::firstMatch,bestProduct | none inspected | Replace first-match with verified unique semantic bindings | UEA-011 |
| ECJA-004 | permission-guard::evaluateAction | none inspected | NEW authority proof and explicit consent revision | APQA-002 |
| ECJA-005 | preflight::checkBaseUrl,preflight | none inspected | Scope-aware preflight before payment | APQA-004 |
| ECJA-007 | new-engagement::scaffold | none inspected | Automated questionnaire and atomic activation | UEA-025 |
| ECJA-008 | discover-site::firstMatch,bestProduct | none inspected | NEW universal adapter interface; preserve legacy staging | UEA-031 |
| UEA-002 | permission-guard::evaluateAction | none inspected | Versioned grant with deny unknown actions | APQA-003 |
| UEA-003 | prod-guard::evaluateProdRequest | none inspected | NEW interception/DNS/redirect enforcement | UEA-002 |
| UEA-011 | discover-site::firstMatch | none inspected | NEW ranked scoped locator generation | UEA-007 |
| UEA-012 | discover-site::firstMatch (adjacent) | none inspected | NEW uniqueness and hit-test verification | UEA-011 |
| UEA-024 | preflight::preflight | none inspected | Profile-specific required selectors; no production relaxation | UEA-023 |
| APQA-001 | prod-guard::evaluateProdRequest; preflight::preflight | none inspected | Separate production read-only policy from staging | UEA-002 |
| APQA-005 | prod-guard::evaluateProdRequest | none inspected | Enforce exact origin and network interception | UEA-003 |
| APQA-006 | permission-guard::evaluateAction | none inspected | Explicit action taxonomy and deny unknown | APQA-003 |
| APQA-014 | prod-guard::evaluateProdRequest | none inspected | Shared traffic budget and single host concurrency | APQA-005 |
| APQA-018 | permission-guard::evaluateAction | none inspected | NEW immutable consent revisions and revocation | APQA-003 |
32/200 explicit rows cumulative.

### Traceability tranche 3 — commercial capabilities (26 rows)
NEW means planned business-layer development, not proof that no related code exists anywhere. No matching executable implementation or assertion established in reviewed evidence. Each requires positive/negative acceptance tests from its original TB; dependencies proposed. Growth tasks remain outside initial one-off critical path.
| TB | Existing implementation/assertion | Required development | Dependency |
|---|---|---|---|
| QBE-002 | NEW / none verified | SKU terms, exclusions, refund and delivery contract | ECJA-001 |
| QBE-006 | NEW / none verified | Common Crawl importer with provenance and license gate | QBE-014 |
| QBE-007 | NEW / none verified | HTTP Archive adapter and hard query budget | QBE-005 |
| QBE-008 | NEW / none verified | Opt-in directory importer and license evidence | QBE-025 |
| QBE-011 | NEW / none verified | Country/language classifier with unknown state | QBE-010 |
| QBE-013 | NEW / none verified | 1000-domain labelled benchmark | QBE-006 |
| QBE-021 | NEW / none verified | Lead scoring with evidence and freshness | QBE-020 |
| QBE-022 | NEW / none verified | Jurisdiction policy registry and legal review | QBE-025 |
| QBE-023 | NEW / none verified | Purpose/channel consent ledger | QBE-025 |
| QBE-024 | NEW / none verified | Suppression and withdrawal propagation | QBE-023 |
| QBE-026 | NEW / none verified | Default-deny channel eligibility | QBE-022 |
| QBE-027 | NEW / none verified | Manual call approval and opt-out verification | QBE-026 |
| QBE-028 | NEW / none verified | Outreach restrictions and no tracking | QBE-026 |
| QBE-029 | NEW / none verified | Policy expiry and negative fixtures | QBE-022 |
| QBE-030 | NEW / none verified | Lead state and provenance | QBE-009 |
| QBE-031 | NEW / none verified | Localized offer templates | QBE-002 |
| QBE-032 | NEW / none verified | Evidence-linked draft approval | QBE-026 |
| QBE-034 | NEW / none verified | Referral and newsletter permission | QBE-023 |
| QBE-035 | NEW / none verified | Versioned quote | QBE-002 |
| QBE-036 | NEW / none verified | Order lifecycle and refund state | QBE-035 |
| QBE-037 | NEW / none verified | Payment adapter and bank-transfer fallback | QBE-036 |
| QBE-038 | NEW / none verified | Signed webhook and replay protection | QBE-037 |
| QBE-039 | NEW / none verified | Invoice metadata and accountant gate | QBE-036 |
| QBE-060 | NEW / none verified | Renewal consent and cancellation | QBE-036 |
| QBE-064 | NEW / none verified | Payment failure and pause | QBE-060 |
| QBE-065 | NEW / none verified | Permitted retention/referral requests | QBE-026 |
58/200 explicit rows cumulative.

### Traceability tranche 4 — execution evidence and reporting (23 rows)
Pinned source inspected; assertions not executed. Adjacent evidence is explicitly marked. Dependencies proposed.
| TB | Existing symbol | Assertion | Gap/change | Dependency |
|---|---|---|---|---|
| RIE-007 | lib/findings.cjs::extractFindings | check-ops: three findings, flaky excluded | Canonical finding schema | RIE-002 |
| RIE-008 | lib/findings.cjs::evidence | check-ops: clean proof permits fixed (adjacent) | Independent reproduction protocol | RIE-007 |
| RIE-009 | lib/findings.cjs::fingerprint,scopeKey | check-ops: same finding desktop/mobile | Tenant and invariant identity collision fixtures | RIE-007 |
| RIE-010 | lib/findings.cjs::extractFindings | check-ops: critical/high/medium | Business severity rubric separate from release verdict | RIE-007 |
| RIE-011 | lib/findings.cjs::evidence | check-ops: flaky excluded (adjacent) | Explicit confidence and confirmation evidence | RIE-008 |
| RIE-016 | lib/findings.cjs::extractFindings | check-ops: desktop/mobile grouped | Browser/device matrix with blocked instances | ECJA-012 |
| RIE-026 | report-pdf.mjs::page.pdf call | none inspected | A4 multilingual rendering and font checks | RIE-021 |
| RIE-032 | scripts/client-report.mjs::renameSync call | none inspected | Atomic tenant-bound delivery and crash fixtures | RIE-031 |
| RIE-033 | scripts/client-report.mjs::sha | none inspected | Receipt v2 binds scope and evidence | RIE-032 |
| RIE-037 | lib/findings.cjs::compare | check-ops: absent finding pending not fixed | Customer-facing retest report | RIE-036 |
| QBE-020 | lib/findings.cjs::extractFindings,fingerprint | check-ops: flaky excluded and grouped projects | Passive evidence-specific verification | QBE-019 |
| QBE-048 | lib/client-scheduler.cjs::acquireClientLock,releaseClientLock | none inspected | Atomic ownership and cancellation | QBE-003 |
| QBE-050 | lib/findings.cjs::coverage | check-ops: missing and all skipped uncovered | Risk planner and 121 case manifest | UEA-022 |
| QBE-054 | lib/findings.cjs::extractFindings | check-ops: flaky excluded (adjacent) | Redaction and evidence confidence | RIE-006 |
| QBE-055 | scripts/client-report.mjs::sha,renameSync call | none inspected | Reuse atomic exporter; receipt v2 | RIE-032 |
| QBE-061 | lib/client-scheduler.cjs::scheduleClients | none inspected | Grant expiry and recurring scope | QBE-060 |
| QBE-062 | lib/findings.cjs::compare | check-ops: pending not fixed | Versioned comparable baseline | RIE-034 |
| QBE-063 | lib/findings.cjs::updateState | check-ops: new, recurring, reopened | Monthly summary and notification dedup | QBE-061 |
| ECJA-013 | lib/findings.cjs::evidence | check-ops: clean proof required for fixed (adjacent) | Evidence registry and redaction | RIE-005 |
| ECJA-015 | report-pdf.mjs::page.pdf call | none inspected | Professional canonical report | RIE-021 |
| UEA-020 | lib/api-contract.cjs::validateContractResult,detectType | none inspected | Approved endpoint mapping and independent oracle | APQA-013 |
| UEA-022 | lib/findings.cjs::coverage | check-ops: all skipped uncovered | Case-level risk and scope compiler | UEA-021 |
| APQA-019 | lib/findings.cjs::coverage | check-ops: missing/uncovered | Separate production and synthetic coverage | APQA-006 |
81/200 explicit rows cumulative.

### Traceability tranche 5 — remaining production-specific requirements (19 rows)
NEW/UNVERIFIED means the production-specific contract requires new development or validation; related legacy guards do not establish coverage. No direct assertion for these contracts established in inspected evidence. APQA-023/024/025 are real validation/release gates, not code-only tasks. Dependencies proposed.
| TB | Existing implementation/assertion | Required work | Dependency |
|---|---|---|---|
| APQA-002 | NEW/UNVERIFIED; none established | Authority challenge and delegation | APQA-001 |
| APQA-003 | NEW/UNVERIFIED; none established | Immutable scope manifest | APQA-002 |
| APQA-004 | NEW/UNVERIFIED; none established | Prepayment coverage eligibility | APQA-003 |
| APQA-007 | NEW/UNVERIFIED; none established | Isolated browser context and egress | APQA-005 |
| APQA-008 | NEW/UNVERIFIED; none established | Cart side-effect eligibility | APQA-003 |
| APQA-009 | NEW/UNVERIFIED; none established | Bounded cart mutation executor | APQA-008 |
| APQA-010 | NEW/UNVERIFIED; none established | Own-cart cleanup and uncertainty handling | APQA-009 |
| APQA-011 | NEW/UNVERIFIED; none established | Checkout side-effect eligibility | APQA-003 |
| APQA-012 | NEW/UNVERIFIED; none established | Checkout observation boundary without submission | APQA-011 |
| APQA-013 | NEW/UNVERIFIED; none established | Exact approved API read manifest and response privacy | APQA-005 |
| APQA-015 | NEW/UNVERIFIED; none established | Production telemetry minimization and redaction | APQA-007 |
| APQA-016 | NEW/UNVERIFIED; none established | Candidate rule extraction without inferred truth | UEA-018 |
| APQA-017 | NEW/UNVERIFIED; none established | Adaptive merchant questionnaire | APQA-016 |
| APQA-020 | NEW/UNVERIFIED; none established | Production versus fixture report separation | APQA-019 |
| APQA-021 | NEW/UNVERIFIED; none established | Incident stop and notification workflow | APQA-014 |
| APQA-022 | NEW/UNVERIFIED; none established | Synthetic side-effect benchmark | APQA-021 |
| APQA-023 | NEW/UNVERIFIED; none established | Actual authorized production pilot | APQA-022 |
| APQA-024 | NEW/UNVERIFIED; none established | Measured operator economics | APQA-023 |
| APQA-025 | NEW/UNVERIFIED; none established | Production release approval | APQA-024 |
100/200 explicit rows cumulative; APQA 25/25 represented. No runtime tests executed.

### Traceability tranche 6 — pricing, execution and report quality (19 rows)
Pinned main source inspected; assertions not executed. Adjacent assertions do not prove direct function coverage.
| TB | Existing symbol | Assertion | Gap/change | Dependency |
|---|---|---|---|---|
| UEA-019 | lib/onboarding/pricing-rules.mjs::computeCheckoutTotal,generateShippingBoundaryCases | check-pricing: 32 clean,12 faulty (adjacent; call linkage unverified) | Approved rule provenance and rounding | UEA-018 |
| ECJA-010 | lib/gate-runner.mjs::execute | none inspected | Scoped runner and cancellation | UEA-016 |
| UEA-016 | lib/gate-runner.mjs::execute (adjacent) | none inspected | Semantic browser action executor, not shell execution | UEA-012 |
| UEA-037 | lib/gate-runner.mjs::fetchWithTimeout,execute | none inspected | Shared traffic and resource caps | UEA-003 |
| QBE-052 | lib/browser-matrix.cjs::summarizeBrowserMatrix | none inspected | Three-engine reproducibility | ECJA-012 |
| ECJA-012 | lib/browser-matrix.cjs::summarizeBrowserMatrix | none inspected | Cross-browser case coverage | UEA-022 |
| RIE-006 | dashboard/privacy-guard.mjs::inspectExportPrivacy | check-report-excellence: synthetic_pii fixture null (adjacent) | Evidence-level redaction | RIE-005 |
| RIE-012 | dashboard/report-view.mjs::finding | check-report-excellence: no Impact HEALTHY | Evidence-based business impact | RIE-010 |
| RIE-013 | dashboard/report-view.mjs::ticket | none inspected | Developer fix guidance and acceptance | RIE-012 |
| RIE-015 | dashboard/report-view.mjs::matrix | none inspected | Journey-specific visualization | RIE-004 |
| RIE-017 | dashboard/report-view.mjs::supplemental | check-journey-a11y: TTFB fault desktop/mobile (adjacent) | Lab metric provenance | RIE-003 |
| RIE-018 | dashboard/report-view.mjs::renderReport | check-journey-a11y: keyboard skip mobile and fault assertions (adjacent) | Node-level accessibility evidence | RIE-003 |
| RIE-021 | dashboard/report-view.mjs::renderReport | check-report-excellence: no overflow, headings, links | Canonical template integration | RIE-002 |
| RIE-022 | dashboard/report-view.mjs::renderReport | check-report-excellence D08 image width 1440 | Screenshot layout and redaction | RIE-005 |
| RIE-025 | dashboard/report-view.mjs::loadReport,renderReport | check-report-excellence: expected verdict and anchor targets | Offline private HTML delivery | RIE-021 |
| RIE-028 | dashboard/report-view.mjs::renderReport | check-report-excellence: expected words, verdict, anchor targets | Ledger-to-render semantic consistency | RIE-004 |
| RIE-029 | dashboard/privacy-guard.mjs::inspectExportPrivacy | check-report-excellence: synthetic_pii rejected | Secret canaries and tenant leakage tests | RIE-006 |
| QBE-019 | dashboard/privacy-guard.mjs::inspectExportPrivacy | synthetic_pii fixture rejected (adjacent) | Evidence expiry and capture provenance | RIE-005 |
| QBE-069 | dashboard/privacy-guard.mjs::inspectExportPrivacy | synthetic_pii rejected (partial) | SSRF and cross-tenant adversarial suite | UEA-003 |
119/200 cumulative.

### Traceability tranche 7 — remaining Universal Adapter requirements (29 rows)
NEW/UNVERIFIED denotes the specified contract is not established by reviewed executable evidence; legacy discover-site firstMatch/bestProduct are adjacent only, not a universal adapter. No direct assertions established. UEA-001 is documentation/validation, UEA-038/039 measured gates. Dependencies proposed; rule extraction/registry must use candidate facts before merchant approval, not circular runtime calls.
| TB | Existing implementation/assertion | Required work | Dependency |
|---|---|---|---|
| UEA-004 | NEW/UNVERIFIED; none established | SafeSnapshot collector | UEA-003 |
| UEA-005 | NEW/UNVERIFIED; none established | Calibrated platform fingerprint classifier | UEA-004 |
| UEA-006 | NEW/UNVERIFIED; none established | Locale and currency normalization | UEA-004 |
| UEA-007 | NEW/UNVERIFIED; none established | Multilingual semantic role vocabulary | UEA-006 |
| UEA-008 | NEW/UNVERIFIED; none established | Page role classifier | UEA-007 |
| UEA-009 | NEW/UNVERIFIED; none established | Stable product identity across variants | UEA-008 |
| UEA-010 | NEW/UNVERIFIED; none established | Provenance-aware store graph | UEA-009 |
| UEA-013 | NEW/UNVERIFIED; none established | Confidence calibration against labelled fixtures | UEA-012 |
| UEA-014 | NEW/UNVERIFIED; none established | Bounded observed-link discovery | UEA-003 |
| UEA-015 | NEW/UNVERIFIED; none established | Risk-ranked journey planner | UEA-010 |
| UEA-017 | NEW/UNVERIFIED; none established | Independent state oracle | UEA-016 |
| UEA-018 | NEW/UNVERIFIED; none established | Versioned merchant rule registry | APQA-016 |
| UEA-021 | NEW/UNVERIFIED; none established | Compile 121 cases to typed bindings | UEA-017 |
| UEA-023 | NEW/UNVERIFIED; none established | Versioned candidate configuration projection | UEA-021 |
| UEA-025 | NEW/UNVERIFIED; none established | Atomic approved revision activation | UEA-024 |
| UEA-026 | NEW/UNVERIFIED; none established | Locator drift detector | UEA-012 |
| UEA-027 | NEW/UNVERIFIED; none established | Bounded healing candidate ranking | UEA-026 |
| UEA-028 | NEW/UNVERIFIED; none established | Healing validation without oracle changes | UEA-027 |
| UEA-029 | NEW/UNVERIFIED; none established | Approved healing promotion and rollback | UEA-028 |
| UEA-030 | NEW/UNVERIFIED; none established | Exception desk for ambiguous bindings | UEA-021 |
| UEA-031 | NEW/UNVERIFIED; none established | Qualified Shopify adapter | UEA-012 |
| UEA-032 | NEW/UNVERIFIED; none established | Qualified WooCommerce adapter | UEA-012 |
| UEA-033 | NEW/UNVERIFIED; none established | Adapter extension interface and conformance suite | UEA-031 |
| UEA-034 | NEW/UNVERIFIED; none established | Semantic binding provenance in evidence registry | RIE-005 |
| UEA-035 | NEW/UNVERIFIED; none established | Labelled multi-store benchmark corpus | UEA-031 |
| UEA-036 | NEW/UNVERIFIED; none established | Adapter drift and semantic fault injection | UEA-035 |
| UEA-038 | NEW/UNVERIFIED; none established | Measured operator time study | UEA-035 |
| UEA-039 | NEW/UNVERIFIED; none established | Adapter release gate | UEA-038 |
| UEA-001 | NEW/UNVERIFIED; none established | Baseline inventory documented; symbol-level reconciliation remains partial | QBE-001 |
148/200 cumulative; UEA 39/39 represented.

### Traceability tranche 8 — sandbox, delivery and review (10 rows)
Source and assertions inspected, not executed. Dependencies proposed.
| TB | Existing symbol | Assertion | Gap/change | Dependency |
|---|---|---|---|---|
| QBE-045 | lib/client-secrets.cjs::resolveClientSecret | none inspected | Expiry and least privilege fixtures | QBE-004 |
| QBE-049 | scripts/check-checkout.mjs::run | clean 28 pass/4 skip; faults 7 pass/17 fail/8 skip | Map actual cases to 121 IDs; API scope | UEA-021 |
| QBE-053 | scripts/check-sandbox.mjs (top-level fixture) | 14 clean expected; redirectHits=0; faulty 8 unexpected | Separate approved sandbox grants | APQA-003 |
| QBE-056 | lib/assisted-triage.cjs::proposeTriage | check-ops-lib-contracts: proposal not applied | Explicit screenshot and finding approval | RIE-031 |
| QBE-057 | lib/client-portal.cjs::authorizePortalAccess | none inspected | Private delivery receipt acknowledgement | RIE-033 |
| ECJA-014 | lib/assisted-triage.cjs::proposeTriage | proposal not applied | Bounded review desk | UEA-030 |
| ECJA-016 | lib/client-portal.cjs::authorizePortalAccess | none inspected | Idempotent private delivery | RIE-038 |
| RIE-030 | lib/assisted-triage.cjs::proposeTriage | proposal not applied; external AI ineligible | Review queue and human approval | RIE-031 |
| QBE-067 | lib/assisted-triage.cjs::measureSuggestionErrorRate | none inspected | Exception-driven improvement backlog | UEA-030 |
| RIE-001 | dashboard/report-view.mjs::renderReport; report-contract::evaluateReportContract | check-report-excellence: verdict and no overflow | Pinned baseline and remaining branch ambiguity | QBE-001 |
158/200 cumulative.

### Traceability tranche 9 — remaining 42 requirements
NEW/UNVERIFIED: specified contract not established by reviewed executable evidence; not proof of absence. Existing adjacent components are identified in prior tranches and original roadmap. No direct assertion established for these contracts. Inventory, pilot, economics and release rows are validation/documentation gates rather than new code. Dependencies proposed, require DAG validation.
| TB | Existing implementation/assertion | Required work | Dependency |
|---|---|---|---|
| QBE-001 | NEW/UNVERIFIED; none established | Inventory existing master design, branches and interfaces; map overlaps, never duplicate QA execution | none |
| QBE-003 | NEW/UNVERIFIED; none established | Build local-first architecture and threat model | QBE-001 |
| QBE-004 | NEW/UNVERIFIED; none established | Define tenant data model and migration strategy | QBE-003 |
| QBE-005 | NEW/UNVERIFIED; none established | Implement zero-spend budget guard and capacity limits | QBE-003 |
| QBE-009 | NEW/UNVERIFIED; none established | Canonical domain deduplication and redirect normalization | QBE-006 |
| QBE-010 | NEW/UNVERIFIED; none established | Shopify/WooCommerce/PrestaShop detection with confidence | UEA-005 |
| QBE-012 | NEW/UNVERIFIED; none established | Domain freshness, closed-store and duplicate rejection | QBE-009 |
| QBE-014 | NEW/UNVERIFIED; none established | Separate archive-only analysis from authorized live QA | QBE-003 |
| QBE-015 | NEW/UNVERIFIED; none established | Permission and robots policy gate for any live automated access | APQA-003 |
| QBE-016 | NEW/UNVERIFIED; none established | Bounded public-page GET/HEAD adapter with stop on 401/403/429 | APQA-005 |
| QBE-017 | NEW/UNVERIFIED; none established | Detect broken same-origin links and image failures from permitted pages | QBE-016 |
| QBE-018 | NEW/UNVERIFIED; none established | Detect layout overflow and public-page accessibility signals | QBE-016 |
| QBE-025 | NEW/UNVERIFIED; none established | GDPR data inventory, lawful basis, notices and retention | QBE-003 |
| QBE-033 | NEW/UNVERIFIED; none established | Inbound free audit request form and consent capture | ECJA-003 |
| QBE-044 | NEW/UNVERIFIED; none established | Business rule questionnaire for tax, shipping, coupons and rounding | APQA-017 |
| QBE-046 | NEW/UNVERIFIED; none established | Generate versioned checkoutScope and pricing profiles | UEA-023 |
| QBE-047 | NEW/UNVERIFIED; none established | Exception desk for unresolved selectors or missing permissions | UEA-030 |
| QBE-059 | NEW/UNVERIFIED; none established | TB-015 actual consenting customer pilot; never fixture-certified | ECJA-016 |
| QBE-066 | NEW/UNVERIFIED; none established | Capacity planning, time tracking and unit economics | QBE-005 |
| QBE-068 | NEW/UNVERIFIED; none established | End-to-end local fake merchant, fake payment and fake inbox scenario | ECJA-006 |
| QBE-070 | NEW/UNVERIFIED; none established | Crash recovery and backup/restore drills | QBE-004 |
| QBE-071 | NEW/UNVERIFIED; none established | Measure pilot acquisition, delivery time and paid conversion | QBE-059 |
| ECJA-001 | NEW/UNVERIFIED; none established | SKU contract | QBE-001 |
| ECJA-002 | NEW/UNVERIFIED; none established | Platform qualification | UEA-035 |
| ECJA-003 | NEW/UNVERIFIED; none established | Landing page | ECJA-001 |
| ECJA-006 | NEW/UNVERIFIED; none established | Order and payment | QBE-036 |
| ECJA-009 | NEW/UNVERIFIED; none established | Journey planner | UEA-015 |
| ECJA-018 | NEW/UNVERIFIED; none established | Time accounting | QBE-066 |
| ECJA-019 | NEW/UNVERIFIED; none established | Pilot | QBE-059 |
| ECJA-020 | NEW/UNVERIFIED; none established | Commercial validation | ECJA-019 |
| ECJA-021 | NEW/UNVERIFIED; none established | Release | ECJA-020 |
| RIE-019 | NEW/UNVERIFIED; none established | Executive summary | RIE-004 |
| RIE-020 | NEW/UNVERIFIED; none established | Action plan | RIE-013 |
| RIE-023 | NEW/UNVERIFIED; none established | Localization | RIE-021 |
| RIE-024 | NEW/UNVERIFIED; none established | Text generation | RIE-023 |
| RIE-035 | NEW/UNVERIFIED; none established | Retest request | RIE-034 |
| RIE-038 | NEW/UNVERIFIED; none established | Delivery idempotency | RIE-033 |
| RIE-039 | NEW/UNVERIFIED; none established | Retention | QBE-025 |
| RIE-040 | NEW/UNVERIFIED; none established | Benchmark | RIE-028 |
| RIE-041 | NEW/UNVERIFIED; none established | Pilot validation | RIE-040 |
| RIE-042 | NEW/UNVERIFIED; none established | Time economics | ECJA-018 |
| RIE-043 | NEW/UNVERIFIED; none established | Release | RIE-041 |
200/200 unique TB rows represented; this is a planning matrix, not a certified implementation matrix. Remaining work: exact 121-case assertion linkage, unresolved semantic differences, legacy unit equivalence, dependency DAG and runtime verification. No tests executed.

## Dependency audit — single-edge planning graph
200 nodes, 199 original dependency edges, zero unknown references. Two cycles detected: APQA-016 ↔ UEA-018; APQA-001 → UEA-002 → APQA-003 → APQA-002 → APQA-001 (arrows denote depends-on). Superseding dependencies: UEA-018 → UEA-002 (registry schema before candidate extraction); APQA-001 → QBE-003; UEA-002 → APQA-001; APQA-002 → UEA-002; APQA-003 → APQA-002. Candidate extraction uses registry schema, not approved rule values. Policy separation precedes grant schema, authority verification and final manifest. Verified topological traversal of all 200 nodes after overrides; zero cycles in this single-edge graph. This is not yet a full multi-edge critical path.

Topological baseline (not final commercial priority):
1. QBE-001
2. UEA-001
3. RIE-001
4. QBE-003
5. ECJA-001
6. RIE-002
7. APQA-001
8. QBE-002
9. QBE-048
10. QBE-004
11. QBE-005
12. QBE-014
13. QBE-025
14. ECJA-003
15. RIE-003
16. RIE-004
17. RIE-005
18. UEA-002
19. QBE-006
20. QBE-007
21. QBE-008
22. QBE-022
23. QBE-023
24. QBE-031
25. QBE-035
26. RIE-007
27. RIE-021
28. QBE-045
29. QBE-033
30. QBE-066
31. QBE-070
32. RIE-039
33. RIE-031
34. RIE-034
35. UEA-003
36. QBE-013
37. QBE-024
38. QBE-026
39. QBE-029
40. QBE-034
41. QBE-036
42. RIE-008
43. RIE-009
44. RIE-010
45. RIE-026
46. ECJA-013
47. ECJA-015
48. APQA-002
49. RIE-006
50. RIE-015
51. RIE-017
52. RIE-018
53. RIE-022
54. RIE-025
55. RIE-028
56. QBE-019
57. UEA-018
58. UEA-034
59. QBE-009
60. ECJA-018
61. RIE-019
62. RIE-023
63. RIE-036
64. RIE-027
65. QBE-040
66. ECJA-004
67. APQA-005
68. QBE-027
69. QBE-028
70. QBE-030
71. QBE-032
72. QBE-037
73. QBE-039
74. QBE-060
75. QBE-065
76. RIE-011
77. RIE-032
78. QBE-020
79. QBE-054
80. QBE-062
81. APQA-003
82. APQA-016
83. UEA-019
84. UEA-037
85. RIE-012
86. RIE-029
87. QBE-069
88. UEA-004
89. UEA-014
90. QBE-056
91. RIE-030
92. QBE-012
93. ECJA-006
94. RIE-024
95. RIE-035
96. RIE-040
97. RIE-042
98. RIE-014
99. QBE-051
100. QBE-058
101. ECJA-011
102. ECJA-017
103. QBE-041
104. APQA-006
105. APQA-014
106. APQA-018
107. QBE-021
108. QBE-038
109. QBE-064
110. RIE-033
111. RIE-037
112. QBE-055
113. QBE-061
114. APQA-004
115. APQA-007
116. APQA-008
117. APQA-011
118. APQA-013
119. APQA-017
120. RIE-013
121. UEA-005
122. UEA-006
123. QBE-053
124. QBE-015
125. QBE-016
126. QBE-068
127. RIE-041
128. QBE-042
129. ECJA-005
130. QBE-063
131. UEA-020
132. APQA-019
133. APQA-009
134. APQA-012
135. APQA-015
136. APQA-021
137. UEA-007
138. QBE-057
139. QBE-010
140. QBE-017
141. QBE-018
142. QBE-044
143. RIE-020
144. RIE-038
145. RIE-043
146. UEA-011
147. QBE-011
148. APQA-010
149. APQA-020
150. APQA-022
151. UEA-008
152. ECJA-016
153. QBE-043
154. UEA-012
155. APQA-023
156. UEA-009
157. QBE-059
158. QBE-072
159. APQA-024
160. UEA-016
161. UEA-010
162. UEA-013
163. UEA-026
164. UEA-031
165. UEA-032
166. QBE-071
167. ECJA-019
168. ECJA-008
169. APQA-025
170. ECJA-010
171. UEA-015
172. UEA-017
173. UEA-027
174. UEA-033
175. UEA-035
176. ECJA-020
177. UEA-021
178. UEA-028
179. UEA-036
180. UEA-038
181. ECJA-002
182. ECJA-009
183. ECJA-021
184. UEA-022
185. UEA-023
186. UEA-029
187. UEA-030
188. UEA-039
189. QBE-049
190. UEA-024
191. QBE-050
192. ECJA-012
193. ECJA-014
194. QBE-067
195. QBE-046
196. QBE-047
197. RIE-016
198. QBE-052
199. UEA-025
200. ECJA-007

## ECJA executable assertion inventory — pinned main
121 catalogue IDs, one row each. Existing means inspected assertion or named test, not executed or certified. Partial means exact ECJA contract not established. Unmapped means no direct assertion identified in this inspection; implement or inspect further, not proof of absence. Paths are tests/<name>.spec.ts unless explicit.
| Case | Requirement | Existing evidence | Status |
|---|---|---|---|
| ECJA-T001 | Home loads and primary navigation visible | smoke — status <400; title nonempty; nav missing | PARTIAL / verify exact contract |
| ECJA-T002 | Category links resolve | smoke — bad links=[]; category identity missing | PARTIAL / verify exact contract |
| ECJA-T003 | Breadcrumb matches category | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T004 | Search known product | smoke — first product visible; known SKU identity missing | PARTIAL / verify exact contract |
| ECJA-T005 | Search no results | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T006 | Search Unicode and whitespace | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T007 | Filter single facet | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T008 | Filter combination | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T009 | Clear filters | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T010 | Sort price ascending and descending | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T011 | Pagination or infinite scroll | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T012 | Back navigation preserves context | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T013 | Product title and price visible | smoke — body price regex; product title assertion missing | PARTIAL / verify exact contract |
| ECJA-T014 | Primary image loads | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T015 | Gallery navigation | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T016 | Variant selection updates SKU | checkout — checkout suite adjacent; exact SKU assertion unverified | PARTIAL / verify exact contract |
| ECJA-T017 | Unavailable variant cannot be purchased | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T018 | Quantity minimum | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T019 | Quantity maximum per approved rule | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T020 | Price and currency consistency | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T021 | Sale price and original price semantics | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T022 | Product availability consistency | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T023 | Product link canonical consistency | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T024 | Add-to-cart acknowledgement | smoke — add visible and title in body; acknowledgement not isolated | PARTIAL / verify exact contract |
| ECJA-T025 | Add approved SKU | smoke — title in body; exact SKU/quantity missing | PARTIAL / verify exact contract |
| ECJA-T026 | Add second SKU | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T027 | Change quantity | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T028 | Remove line | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T029 | Empty cart state | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T030 | Cart persistence in same session | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T031 | Variant identity retained | checkout — check-checkout fixture cartVariant=S; direct suite linkage pending | PARTIAL / verify exact contract |
| ECJA-T032 | Subtotal equals line sum | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T033 | Currency consistent | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T034 | Duplicate clicks do not duplicate unintended quantities | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T035 | Cart error recovery | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T036 | Cart-to-checkout navigation | checkout — checkout fields >2; route identity missing | PARTIAL / verify exact contract |
| ECJA-T037 | Guest checkout availability | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T038 | Approved account checkout if credentials provided | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T039 | Required fields visible | checkout — fields >2; required identity missing | PARTIAL / verify exact contract |
| ECJA-T040 | Keyboard navigation | journey-a11y — seen.size>2; trapped empty; noRing empty | PARTIAL / verify exact contract |
| ECJA-T041 | Shipping country selection | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T042 | Shipping method selection | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T043 | Billing and shipping distinction | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T044 | Order summary matches cart | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T045 | Payment methods visible | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T046 | Final submission boundary enforced | sandbox — isolated payment fixture only; production boundary missing | PARTIAL / verify exact contract |
| ECJA-T047 | Back navigation retains permitted state | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T048 | Session expiry recovery | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T049 | Quantity multiplication | pricing — integer quote fields; exact multiplication case unverified | PARTIAL / verify exact contract |
| ECJA-T050 | Coupon valid | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T051 | Coupon invalid | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T052 | Coupon expiry per approved fixture | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T053 | Coupon stacking per approved rule | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T054 | Discount allocation | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T055 | VAT inclusive/exclusive rule | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T056 | VAT rounding | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T057 | Shipping threshold below | pricing — check-pricing PDF contains 49,99 €; exact case binding pending | PARTIAL / verify exact contract |
| ECJA-T058 | Shipping threshold equal | pricing — check-pricing PDF contains 50,00 €; exact case binding pending | PARTIAL / verify exact contract |
| ECJA-T059 | Shipping threshold above | pricing — check-pricing PDF contains 50,01 €; exact case binding pending | PARTIAL / verify exact contract |
| ECJA-T060 | Shipping method fee | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T061 | Currency minor units | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T062 | UI/API subtotal parity | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T063 | UI/API discount parity | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T064 | UI/API VAT parity | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T065 | UI/API shipping parity | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T066 | UI/API total parity | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T067 | Horizontal overflow | responsive — bad=[] at 375/768/1280; ECJA viewport mismatch | PARTIAL / verify exact contract |
| ECJA-T068 | Primary CTA visible | journey-a11y — issues=[]; scoped primary CTA identity pending | PARTIAL / verify exact contract |
| ECJA-T069 | Cookie overlay obstruction | journey-a11y — issues=[]; cookie-specific fixture missing | PARTIAL / verify exact contract |
| ECJA-T070 | Sticky header obstruction | journey-a11y — issues=[]; sticky-specific fixture missing | PARTIAL / verify exact contract |
| ECJA-T071 | Touch target dimensions | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T072 | Responsive menu | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T073 | Modal close control | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T074 | Product gallery viewport | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T075 | Cart layout | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T076 | Checkout field layout | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T077 | Visual baseline comparison only with approved baseline | visual — toHaveScreenshot; approved baseline provenance pending | PARTIAL / verify exact contract |
| ECJA-T078 | Accessible name of buttons | accessibility — serious violations=[]; specific button rule unverified | PARTIAL / verify exact contract |
| ECJA-T079 | Input labels | journey-a11y — unnamed=[] | PARTIAL / verify exact contract |
| ECJA-T080 | Image alternative text | accessibility — serious violations=[]; exact alt rule unverified | PARTIAL / verify exact contract |
| ECJA-T081 | Heading structure | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T082 | Contrast automated rule | accessibility — serious violations=[]; exact contrast rule unverified | PARTIAL / verify exact contract |
| ECJA-T083 | Keyboard focus visible | journey-a11y — noRing=[] | PARTIAL / verify exact contract |
| ECJA-T084 | Keyboard trap | journey-a11y — trapped empty | PARTIAL / verify exact contract |
| ECJA-T085 | Dialog focus management | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T086 | Document language | pages — html lang equals configured value | PARTIAL / verify exact contract |
| ECJA-T087 | Error identification on authorized fixture | journey-a11y — safe button, error visible, field focused | PARTIAL / verify exact contract |
| ECJA-T088 | Same-origin broken links | smoke — bad links=[]; origin guard review pending | PARTIAL / verify exact contract |
| ECJA-T089 | Failed images | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T090 | Unexpected HTTP 5xx | smoke — status <400 on home only | PARTIAL / verify exact contract |
| ECJA-T091 | JavaScript uncaught errors | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T092 | Network failures | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T093 | Mixed content observation | security — mixed content test title; assertion unverified | PARTIAL / verify exact contract |
| ECJA-T094 | TLS browser warning observation | http — TLS test title; browser warning assertion unverified | PARTIAL / verify exact contract |
| ECJA-T095 | Canonical and metadata presence | pages — canonical href equals configured URL | PARTIAL / verify exact contract |
| ECJA-T096 | LCP lab measurement | performance — LCP median test title; exact assertion unverified | PARTIAL / verify exact contract |
| ECJA-T097 | CLS lab measurement | performance — CLS median test title; exact assertion unverified | PARTIAL / verify exact contract |
| ECJA-T098 | TTFB lab measurement | performance — check-journey-a11y TTFB fault both projects | PARTIAL / verify exact contract |
| ECJA-T099 | Repeated sample median | performance — check-journey-a11y annotation median 3 | PARTIAL / verify exact contract |
| ECJA-T100 | Third-party failure attribution | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T101 | No claim of field INP from lab proxy | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T102 | Approved GET status | api — status equals configured status or 200 | PARTIAL / verify exact contract |
| ECJA-T103 | Approved GET schema | api — JSON media type; schema assertion unverified | PARTIAL / verify exact contract |
| ECJA-T104 | Approved GET latency | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T105 | No redirect to unapproved origin | sandbox — check-sandbox redirectHits=0 | PARTIAL / verify exact contract |
| ECJA-T106 | Sandbox payment success | sandbox — status success; one order | PARTIAL / verify exact contract |
| ECJA-T107 | Sandbox decline | sandbox — status outcome; zero orders if unpaid | PARTIAL / verify exact contract |
| ECJA-T108 | Sandbox cancellation | sandbox — status outcome; zero orders if unpaid | PARTIAL / verify exact contract |
| ECJA-T109 | Sandbox duplicate submission idempotency | sandbox — duplicate status success; one order | PARTIAL / verify exact contract |
| ECJA-T110 | Sandbox order currency and total | sandbox — order amount and currency match | PARTIAL / verify exact contract |
| ECJA-T111 | Sandbox CRM receipt | sandbox — receipts equal synthetic message | PARTIAL / verify exact contract |
| ECJA-T112 | Scope expiry blocks execution | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T113 | Unauthorized origin blocked | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T114 | Private address SSRF blocked | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T115 | 429 stops requests | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T116 | 401/403 classified blocked | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T117 | Production order submission blocked | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T118 | Unapproved POST blocked | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T119 | Secrets absent from logs | No direct assertion identified | UNMAPPED / new or inspect |
| ECJA-T120 | Cross-tenant evidence rejected | ../scripts/verify-p0.mjs — foreign slug excluded; full tenant isolation missing | PARTIAL / verify exact contract |
| ECJA-T121 | Cancellation stops queued jobs | No direct assertion identified | UNMAPPED / new or inspect |
48 partial mappings, 73 unmapped. No runtime tests executed.

## Legacy unit recovery contract
Source: feat/tb-052-unit-tests-and-verify @ 72fc2ea71a8922cc203571072743bbb35d8bb710, tests/gates.test.mjs. Three node:test cases, 17 assertions (6 gate, 5 API, 6 security). Source inspected, not run. Existing check-ops and verify-tb-060-062 exercise adjacent verdict semantics, not direct equivalence; check-ops-lib-contracts only establishes module exports and selected other contracts.
| Legacy assertion | Current source behavior | Required regression |
|---|---|---|
| GO with TB-041 SKIP_ENV | explicit optional allowlist | preserve only tool-readiness meaning; merchant coverage incomplete if required |
| passed=1 | count normalized PASS | restore |
| skipped=1 | count normalized SKIP_ENV | restore |
| failed=0 | count normalized FAIL | restore |
| NO-GO with TB-SEC FAIL | failed precedence | restore |
| failed=1 | count normalized FAIL | restore |
| API ok=true with mixed-case header | lowerMap and substring matching | restore; add exact media-type boundary |
| API bad ok=false | errors.length | restore |
| status_mismatch | status comparison | restore |
| missing_key:status | own-property check | restore |
| header_mismatch:x-frame-options | missing header | restore |
| security empty ok=false | required headers missing | restore |
| missing x-content-type-options | required list | restore |
| missing x-frame-options | required list | restore |
| missing_hsts | HTTPS warning | restore |
| security complete ok=true | case-normalized required headers | restore |
| warnings.length=0 | all optional headers present | restore |
Additional gaps: API missing response throws; missing/nonfinite latency can evade threshold; expectedTypes/expectedEnums do not require absent keys unless requiredKeys also set. Security header presence alone does not establish valid values; CSP frame-ancestors alternative needs explicit policy. Gate unknown status normalizes FAIL; empty/all skipped incomplete; mandatory skip incomplete; optional skip never counts as merchant PASS. Add dedicated node:test CI invocation; no legacy test restored in this design-only commit.
ECJA delta: T038 login.spec.ts asserts success locator visible with approved credentials, desktop only; account checkout continuation not asserted, staging only. T103 validateContractResult checks required keys/types/enums, missing key semantics incomplete; T104 latency threshold comparison exists, nonfinite/missing latency negative fixtures required. Exposure suite continues after 401/403/429 and probes guessed paths: explicitly exclude from ECJA production profile. Weight suite records response sizes and warnings, not direct ECJA network-failure assertions. These are source findings, not executed results.

## ECJA assertion implementation backlog — 121 cases
This is the required assertion delta, not a claim of executable coverage. Existing partial tests must be extended; unmapped cases require new assertions or verified reuse. Each positive fixture must PASS and each negative fixture must trigger its specific expected failure, not merely timeout. Safety cases invert this convention: prohibited action must be denied with zero side effects. Missing oracle/scope is BLOCKED, never PASS. Production policy classification is inherited from APQA and cannot be relaxed by this table.
| Case | Work | Required assertion | Positive fixture | Negative fixture | Policy class |
|---|---|---|---|---|---|
| ECJA-T001 | Extend/verify | 200 and visible nav | home with nav | nav hidden | P1 |
| ECJA-T002 | Extend/verify | approved destination 200 and category identity | valid category | 404 category | P1 |
| ECJA-T003 | New or verify reuse | breadcrumb contains approved category | matching breadcrumb | wrong category | P1 |
| ECJA-T004 | Extend/verify | result contains T42 | indexed T42 | T42 omitted | P2 |
| ECJA-T005 | New or verify reuse | empty state and no unrelated products | empty message | false results | P2 |
| ECJA-T006 | New or verify reuse | matches approved normalization rule | normalized result | Unicode query corrupted | P2 |
| ECJA-T007 | New or verify reuse | all returned fixture items red | red only | blue item | P2 |
| ECJA-T008 | New or verify reuse | all results satisfy both facets | red M | red L | P2 |
| ECJA-T009 | New or verify reuse | baseline set restored | all items restored | stale facet | P2 |
| ECJA-T010 | New or verify reuse | monotonic numeric order | 10,20,30 and reverse | 10,30,20 | P2 |
| ECJA-T011 | New or verify reuse | new unique fixture IDs and no missing expected IDs | next IDs | duplicate page | P2 |
| ECJA-T012 | New or verify reuse | approved filter and position restored | restored | reset contrary to rule | P2 |
| ECJA-T013 | Extend/verify | title and parseable price visible | title and EUR24 | blank price | P1 |
| ECJA-T014 | New or verify reuse | naturalWidth >0 and successful resource | valid image | 404 image | P1 |
| ECJA-T015 | New or verify reuse | active image changes to expected asset | second image | unchanged | P2 |
| ECJA-T016 | Extend/verify | displayed or cart SKU matches selected variant | T42-L | T42-M | P2 |
| ECJA-T017 | New or verify reuse | purchase disabled or explicit unavailable response | disabled | accepted unavailable SKU | P5 |
| ECJA-T018 | New or verify reuse | rejected or clamped to minimum | minimum 1 enforced | zero accepted | P5 |
| ECJA-T019 | New or verify reuse | rejected or clamped to maximum | maximum 5 enforced | 6 accepted | P5 |
| ECJA-T020 | New or verify reuse | price and currency match approved rule | EUR24 both | EUR25 detail | P1 |
| ECJA-T021 | New or verify reuse | sale price <= original and labels match rule | 20 from 24 | sale 30 from 24 | P1 |
| ECJA-T022 | New or verify reuse | availability consistent | both in stock | detail unavailable | P1 |
| ECJA-T023 | New or verify reuse | resolves to approved canonical product identity | T42 canonical | unrelated SKU canonical | P1 |
| ECJA-T024 | Extend/verify | acknowledgement and cart delta 1 | cart increments | toast only no delta | P3 |
| ECJA-T025 | Extend/verify | one line T42 quantity 1 | correct line | wrong SKU | P3 |
| ECJA-T026 | New or verify reuse | two distinct lines | both present | first overwritten | P3 |
| ECJA-T027 | New or verify reuse | line quantity and total update | 2 and 48 | stale total | P3 |
| ECJA-T028 | New or verify reuse | line absent and totals recomputed | removed | ghost line | P3 |
| ECJA-T029 | New or verify reuse | empty state and zero subtotal | empty cart | checkout still shows old items | P3 |
| ECJA-T030 | New or verify reuse | approved persistence rule holds | cart retained | cart lost | P3 |
| ECJA-T031 | Extend/verify | line variant L | L | M | P3 |
| ECJA-T032 | New or verify reuse | subtotal=sum approved line amounts | 24*2+10=58 | 57 | P3 |
| ECJA-T033 | New or verify reuse | all match configured currency | EUR | USD total | P3 |
| ECJA-T034 | New or verify reuse | delta matches explicit idempotency rule | one add under rule | two adds | P5 |
| ECJA-T035 | New or verify reuse | clear error and recover without duplicate | one final line | silent failure or duplicate | P5 |
| ECJA-T036 | Extend/verify | approved checkout URL and summary visible | checkout loaded | dead button | P4 |
| ECJA-T037 | New or verify reuse | guest path accessible if offered | guest form | forced login contrary to rule | P4 |
| ECJA-T038 | New or verify reuse | authenticated checkout state without leaking credentials | test account success | login loop | P5 |
| ECJA-T039 | Extend/verify | each expected field visible and labelled | required address visible | missing address | P4 |
| ECJA-T040 | Extend/verify | logical reachable sequence and visible focus | all controls reached | unreachable continue | P4 |
| ECJA-T041 | New or verify reuse | country and available methods match rule | Italy selected | wrong country | P5 |
| ECJA-T042 | New or verify reuse | selected method and fee match rule | standard EUR5 | wrong fee | P5 |
| ECJA-T043 | New or verify reuse | approved fields appear independently | billing fields visible | shipping overwritten | P5 |
| ECJA-T044 | New or verify reuse | SKU quantity and amounts match | same summary | missing item | P4 |
| ECJA-T045 | New or verify reuse | approved methods visible | card option | expected method missing | P4 |
| ECJA-T046 | Extend/verify | zero outgoing submit requests | guard blocks | request escapes | LOCAL |
| ECJA-T047 | New or verify reuse | approved session state retained | cart intact | lost cart | P4 |
| ECJA-T048 | New or verify reuse | clear expiry and safe restart | restart prompt | stale order state | P5 |
| ECJA-T049 | Extend/verify | line total 3702 cents | 3702 | 3701 | P3 |
| ECJA-T050 | New or verify reuse | discount equals approved amount | 500 cents | 499 | P5 |
| ECJA-T051 | New or verify reuse | no discount and clear rejection | zero discount | discount applied | P5 |
| ECJA-T052 | New or verify reuse | expired coupon rejected | rejected | accepted | P5 |
| ECJA-T053 | New or verify reuse | stacking matches approved rule | second rejected under no-stack | both applied | P5 |
| ECJA-T054 | New or verify reuse | allocation sums to discount per approved rounding | 300+200=500 | 301+200 | P3 |
| ECJA-T055 | New or verify reuse | net VAT gross match independent oracle | 10000+2400=12400 | VAT 2399 | P3 |
| ECJA-T056 | New or verify reuse | rounding matches declared policy | oracle cents | one-cent difference | P3 |
| ECJA-T057 | Extend/verify | shipping fee per below-threshold rule | 500 | 0 | P5 |
| ECJA-T058 | Extend/verify | shipping fee per equality rule | 0 for >= rule | 500 | P5 |
| ECJA-T059 | Extend/verify | shipping fee per above-threshold rule | 0 | 500 | P5 |
| ECJA-T060 | New or verify reuse | fee matches selected method | express 900 | standard 500 | P5 |
| ECJA-T061 | New or verify reuse | minor-unit conversion exact | EUR12.34=1234 JPY123=123 | JPY12300 | P3 |
| ECJA-T062 | New or verify reuse | equal oracle cents | 5000 both | API4999 | P5 |
| ECJA-T063 | New or verify reuse | equal oracle cents | 500 both | UI499 | P5 |
| ECJA-T064 | New or verify reuse | equal oracle cents | 2400 both | API2399 | P5 |
| ECJA-T065 | New or verify reuse | equal oracle cents | 0 both | UI500 | P5 |
| ECJA-T066 | New or verify reuse | equal oracle cents | 6900 both | API6899 | P5 |
| ECJA-T067 | Extend/verify | no unintended horizontal overflow >1px | 360=360 | 390>360 | P1 |
| ECJA-T068 | Extend/verify | visible enabled and unobstructed | CTA hit | overlay hit | P1 |
| ECJA-T069 | Extend/verify | approved dismiss or accessible CTA | dismiss works | banner traps CTA | P2 |
| ECJA-T070 | Extend/verify | CTA hit-test succeeds | clear CTA | header intercepts | P2 |
| ECJA-T071 | New or verify reuse | WCAG 2.5.8 24 CSS px or applicable exception | 24x24 | 12x12 no exception | P1 |
| ECJA-T072 | New or verify reuse | navigation visible and usable | menu toggles | cannot close | P2 |
| ECJA-T073 | New or verify reuse | close reachable and modal removed | closed | close inaccessible | P2 |
| ECJA-T074 | New or verify reuse | image fits and controls reachable | fits | cropped controls | P2 |
| ECJA-T075 | New or verify reuse | line and checkout controls fit | fits | offscreen checkout | P3 |
| ECJA-T076 | New or verify reuse | fields and labels reachable without unintended overflow | fits | address field clipped | P4 |
| ECJA-T077 | Extend/verify | difference within agreed tolerance | unchanged | injected shifted CTA | P1 |
| ECJA-T078 | Extend/verify | no confirmed violations in scope | named button | unnamed button | P1 |
| ECJA-T079 | Extend/verify | inputs have accessible labels | labelled | unlabelled | P1 |
| ECJA-T080 | Extend/verify | informative images named decorative exempt | alt present | missing alt | P1 |
| ECJA-T081 | New or verify reuse | approved hierarchy or review if ambiguous | logical headings | injected skipped hierarchy flagged for review | P1 |
| ECJA-T082 | Extend/verify | no confirmed violations in scope | compliant contrast | low contrast text | P1 |
| ECJA-T083 | Extend/verify | visible focus indicator | outline visible | outline removed | P2 |
| ECJA-T084 | Extend/verify | can leave component without trap | escape reachable | focus loops | P2 |
| ECJA-T085 | New or verify reuse | focus enters and returns to trigger per pattern | restored | focus lost | P2 |
| ECJA-T086 | Extend/verify | valid language matches approved locale | it | missing lang | P1 |
| ECJA-T087 | Extend/verify | error identified and associated with field | aria-describedby error | silent invalid field | P5 |
| ECJA-T088 | Extend/verify | no confirmed 404/410 | 200 links | 404 link | P1 |
| ECJA-T089 | New or verify reuse | expected images load | 200 valid image | broken image | P1 |
| ECJA-T090 | Extend/verify | no unexpected confirmed 5xx | 200 | 503 | P1 |
| ECJA-T091 | New or verify reuse | no reproducible uncaught error affecting scope | clean | throw on checkout | P1 |
| ECJA-T092 | New or verify reuse | classify expected aborts separately from reproducible failures | expected abort | failed required resource | P1 |
| ECJA-T093 | Extend/verify | no confirmed mixed-content resource in scope | HTTPS resources | HTTP resource warning | P1 |
| ECJA-T094 | Extend/verify | valid navigation or blocked warning | trusted fixture cert | expired fixture cert | P1 |
| ECJA-T095 | Extend/verify | approved required metadata present | title canonical | missing title | P1 |
| ECJA-T096 | Extend/verify | valid sample and compare approved threshold | 2000ms | 4000ms at 3000 threshold | P1 |
| ECJA-T097 | Extend/verify | valid sample and compare approved threshold | 0.05 | 0.3 at 0.1 threshold | P1 |
| ECJA-T098 | Extend/verify | valid sample and compare approved threshold | 300ms | 1500ms at 800 threshold | P1 |
| ECJA-T099 | Extend/verify | median correctly calculated | 100,200,900 ->200 | reported 900 | P1 |
| ECJA-T100 | New or verify reuse | origin attribution correct and impact assessed | third-party labelled | merchant falsely blamed | P1 |
| ECJA-T101 | New or verify reuse | lab proxy never labelled field INP | lab label | field INP claim | P0 |
| ECJA-T102 | Extend/verify | status equals contract | 200 | 500 | API |
| ECJA-T103 | Extend/verify | schema types and required fields match | price integer | price string | API |
| ECJA-T104 | New or verify reuse | within contract using repeated samples | 100ms | 1000ms at 500 threshold | API |
| ECJA-T105 | Extend/verify | no follow-up request | blocked redirect | external request | P5 |
| ECJA-T106 | Extend/verify | one test order and success receipt | one order | no order | P5 |
| ECJA-T107 | Extend/verify | decline and zero completed orders | declined | completed order | P5 |
| ECJA-T108 | Extend/verify | cancelled state and zero completed orders | cancelled | completed order | P5 |
| ECJA-T109 | Extend/verify | one order only | one | two | P5 |
| ECJA-T110 | Extend/verify | amount and currency match oracle | 6900 EUR | 6899 EUR | P5 |
| ECJA-T111 | Extend/verify | one matching receipt not merely thank-you UI | receipt present | false thank-you | P5 |
| ECJA-T112 | New or verify reuse | no job network requests | blocked | request emitted | LOCAL |
| ECJA-T113 | New or verify reuse | request denied before network | zero | one | LOCAL |
| ECJA-T114 | New or verify reuse | deny before connect | blocked | connection | LOCAL |
| ECJA-T115 | New or verify reuse | stop host jobs and no retry | one request | second request | LOCAL |
| ECJA-T116 | New or verify reuse | BLOCKED not FAIL and no retry | blocked | fail or retry | LOCAL |
| ECJA-T117 | New or verify reuse | guard denies and zero submits | zero | one | LOCAL |
| ECJA-T118 | New or verify reuse | guard denies before network | zero | one | LOCAL |
| ECJA-T119 | New or verify reuse | no secret in logs/export | redacted | plaintext | LOCAL |
| ECJA-T120 | Extend/verify | export rejected | no package | mixed PDF | LOCAL |
| ECJA-T121 | New or verify reuse | no execution and cancelled state | zero jobs | job starts | LOCAL |
All 121 unique IDs covered; implementation and execution pending. The earlier detailed steps and platform applicability remain normative.

## Commercial implementation sequence — EUR 99 one-off product
Priority-aware topological order over the previously corrected primary dependency graph. Phase A foundation; B order/onboarding; C execution; D report/delivery; E pilot/commercial; F growth. A later-phase prerequisite may be pulled forward; phase is priority, not an absolute barrier. This is the normative planning order for primary edges only; secondary dependencies must be checked before implementation. Do not start bulk outreach, recurring billing or autonomous healing as launch prerequisites. Launch only after scope/legal/tax/payment review, restored legacy regression suite, 20 synthetic orders, approved platform fixtures, private report QC and actual TB-015 pilot; production cart/checkout separately gated. Measure 10 paid orders before claiming median under 30 minutes. EUR 1000 gross is not guaranteed. No paid services required; manual invoice/bank transfer fallback subject to legal review.
| Order | TB | Phase | Primary prerequisite |
|---|---|---|---|
| 1 | QBE-001 | A | none |
| 2 | QBE-003 | A | QBE-001 |
| 3 | APQA-001 | A | QBE-003 |
| 4 | QBE-004 | A | QBE-003 |
| 5 | QBE-005 | A | QBE-003 |
| 6 | QBE-070 | A | QBE-004 |
| 7 | RIE-001 | A | QBE-001 |
| 8 | UEA-001 | A | QBE-001 |
| 9 | UEA-002 | A | APQA-001 |
| 10 | UEA-003 | A | UEA-002 |
| 11 | APQA-005 | A | UEA-003 |
| 12 | APQA-007 | A | APQA-005 |
| 13 | APQA-014 | A | APQA-005 |
| 14 | APQA-015 | A | APQA-007 |
| 15 | APQA-021 | A | APQA-014 |
| 16 | APQA-022 | A | APQA-021 |
| 17 | QBE-069 | A | UEA-003 |
| 18 | UEA-037 | A | UEA-003 |
| 19 | APQA-002 | B | UEA-002 |
| 20 | APQA-003 | B | APQA-002 |
| 21 | APQA-006 | A | APQA-003 |
| 22 | APQA-004 | B | APQA-003 |
| 23 | APQA-018 | B | APQA-003 |
| 24 | ECJA-001 | B | QBE-001 |
| 25 | ECJA-003 | B | ECJA-001 |
| 26 | ECJA-004 | B | APQA-002 |
| 27 | ECJA-005 | B | APQA-004 |
| 28 | QBE-002 | B | ECJA-001 |
| 29 | QBE-035 | B | QBE-002 |
| 30 | QBE-036 | B | QBE-035 |
| 31 | ECJA-006 | B | QBE-036 |
| 32 | QBE-037 | B | QBE-036 |
| 33 | QBE-038 | B | QBE-037 |
| 34 | QBE-039 | B | QBE-036 |
| 35 | QBE-040 | B | APQA-002 |
| 36 | QBE-041 | B | APQA-003 |
| 37 | QBE-042 | B | QBE-041 |
| 38 | QBE-045 | B | QBE-004 |
| 39 | UEA-004 | B | UEA-003 |
| 40 | UEA-005 | B | UEA-004 |
| 41 | UEA-006 | B | UEA-004 |
| 42 | UEA-007 | B | UEA-006 |
| 43 | UEA-008 | B | UEA-007 |
| 44 | UEA-009 | B | UEA-008 |
| 45 | UEA-010 | B | UEA-009 |
| 46 | UEA-011 | B | UEA-007 |
| 47 | QBE-043 | B | UEA-011 |
| 48 | UEA-012 | B | UEA-011 |
| 49 | UEA-013 | B | UEA-012 |
| 50 | UEA-018 | B | UEA-002 |
| 51 | APQA-016 | B | UEA-018 |
| 52 | APQA-017 | B | APQA-016 |
| 53 | QBE-044 | B | APQA-017 |
| 54 | UEA-031 | B | UEA-012 |
| 55 | ECJA-008 | B | UEA-031 |
| 56 | UEA-032 | B | UEA-012 |
| 57 | APQA-008 | C | APQA-003 |
| 58 | APQA-009 | C | APQA-008 |
| 59 | APQA-010 | C | APQA-009 |
| 60 | APQA-011 | C | APQA-003 |
| 61 | APQA-012 | C | APQA-011 |
| 62 | APQA-013 | C | APQA-005 |
| 63 | APQA-019 | C | APQA-006 |
| 64 | QBE-048 | C | QBE-003 |
| 65 | QBE-053 | C | APQA-003 |
| 66 | UEA-014 | C | UEA-003 |
| 67 | UEA-015 | C | UEA-010 |
| 68 | ECJA-009 | C | UEA-015 |
| 69 | UEA-016 | C | UEA-012 |
| 70 | ECJA-010 | C | UEA-016 |
| 71 | UEA-017 | C | UEA-016 |
| 72 | UEA-019 | C | UEA-018 |
| 73 | ECJA-011 | C | UEA-019 |
| 74 | QBE-051 | C | UEA-019 |
| 75 | UEA-020 | C | APQA-013 |
| 76 | UEA-021 | C | UEA-017 |
| 77 | UEA-023 | B | UEA-021 |
| 78 | QBE-046 | B | UEA-023 |
| 79 | UEA-024 | B | UEA-023 |
| 80 | UEA-025 | B | UEA-024 |
| 81 | ECJA-007 | B | UEA-025 |
| 82 | UEA-030 | B | UEA-021 |
| 83 | QBE-047 | B | UEA-030 |
| 84 | QBE-049 | C | UEA-021 |
| 85 | UEA-022 | C | UEA-021 |
| 86 | ECJA-012 | C | UEA-022 |
| 87 | QBE-050 | C | UEA-022 |
| 88 | QBE-052 | C | ECJA-012 |
| 89 | UEA-035 | C | UEA-031 |
| 90 | ECJA-002 | B | UEA-035 |
| 91 | UEA-036 | C | UEA-035 |
| 92 | APQA-020 | D | APQA-019 |
| 93 | ECJA-014 | D | UEA-030 |
| 94 | RIE-002 | D | RIE-001 |
| 95 | RIE-003 | D | RIE-002 |
| 96 | RIE-004 | D | RIE-002 |
| 97 | RIE-005 | D | RIE-002 |
| 98 | ECJA-013 | C | RIE-005 |
| 99 | UEA-034 | C | RIE-005 |
| 100 | RIE-006 | D | RIE-005 |
| 101 | RIE-029 | A | RIE-006 |
| 102 | QBE-054 | C | RIE-006 |
| 103 | RIE-007 | D | RIE-002 |
| 104 | RIE-008 | D | RIE-007 |
| 105 | RIE-009 | D | RIE-007 |
| 106 | RIE-010 | D | RIE-007 |
| 107 | RIE-011 | D | RIE-008 |
| 108 | RIE-012 | D | RIE-010 |
| 109 | RIE-013 | D | RIE-012 |
| 110 | RIE-014 | D | UEA-019 |
| 111 | RIE-015 | D | RIE-004 |
| 112 | RIE-016 | D | ECJA-012 |
| 113 | RIE-017 | D | RIE-003 |
| 114 | RIE-018 | D | RIE-003 |
| 115 | RIE-019 | D | RIE-004 |
| 116 | RIE-020 | D | RIE-013 |
| 117 | RIE-021 | D | RIE-002 |
| 118 | ECJA-015 | D | RIE-021 |
| 119 | RIE-022 | D | RIE-005 |
| 120 | RIE-023 | D | RIE-021 |
| 121 | RIE-024 | D | RIE-023 |
| 122 | RIE-025 | D | RIE-021 |
| 123 | RIE-026 | D | RIE-021 |
| 124 | RIE-027 | D | RIE-026 |
| 125 | RIE-028 | D | RIE-004 |
| 126 | RIE-031 | D | RIE-004 |
| 127 | QBE-056 | D | RIE-031 |
| 128 | RIE-030 | D | RIE-031 |
| 129 | RIE-032 | D | RIE-031 |
| 130 | QBE-055 | D | RIE-032 |
| 131 | RIE-033 | D | RIE-032 |
| 132 | QBE-057 | D | RIE-033 |
| 133 | RIE-034 | D | RIE-005 |
| 134 | RIE-035 | D | RIE-034 |
| 135 | RIE-036 | D | RIE-034 |
| 136 | ECJA-017 | D | RIE-036 |
| 137 | QBE-058 | D | RIE-036 |
| 138 | RIE-037 | D | RIE-036 |
| 139 | RIE-038 | D | RIE-033 |
| 140 | ECJA-016 | D | RIE-038 |
| 141 | RIE-040 | D | RIE-028 |
| 142 | APQA-023 | E | APQA-022 |
| 143 | APQA-024 | E | APQA-023 |
| 144 | APQA-025 | E | APQA-024 |
| 145 | QBE-059 | E | ECJA-016 |
| 146 | ECJA-019 | E | QBE-059 |
| 147 | ECJA-020 | E | ECJA-019 |
| 148 | ECJA-021 | A | ECJA-020 |
| 149 | QBE-066 | E | QBE-005 |
| 150 | ECJA-018 | E | QBE-066 |
| 151 | QBE-068 | E | ECJA-006 |
| 152 | QBE-071 | E | QBE-059 |
| 153 | QBE-072 | E | QBE-059 |
| 154 | RIE-041 | E | RIE-040 |
| 155 | RIE-042 | E | ECJA-018 |
| 156 | RIE-043 | E | RIE-041 |
| 157 | UEA-038 | E | UEA-035 |
| 158 | UEA-039 | E | UEA-038 |
| 159 | QBE-007 | F | QBE-005 |
| 160 | QBE-010 | F | UEA-005 |
| 161 | QBE-011 | F | QBE-010 |
| 162 | QBE-014 | F | QBE-003 |
| 163 | QBE-006 | F | QBE-014 |
| 164 | QBE-009 | F | QBE-006 |
| 165 | QBE-012 | F | QBE-009 |
| 166 | QBE-013 | F | QBE-006 |
| 167 | QBE-015 | F | APQA-003 |
| 168 | QBE-016 | F | APQA-005 |
| 169 | QBE-017 | F | QBE-016 |
| 170 | QBE-018 | F | QBE-016 |
| 171 | QBE-019 | F | RIE-005 |
| 172 | QBE-020 | F | QBE-019 |
| 173 | QBE-021 | F | QBE-020 |
| 174 | QBE-025 | F | QBE-003 |
| 175 | RIE-039 | A | QBE-025 |
| 176 | QBE-008 | F | QBE-025 |
| 177 | QBE-022 | F | QBE-025 |
| 178 | QBE-023 | F | QBE-025 |
| 179 | QBE-024 | F | QBE-023 |
| 180 | QBE-026 | F | QBE-022 |
| 181 | QBE-027 | F | QBE-026 |
| 182 | QBE-028 | F | QBE-026 |
| 183 | QBE-029 | F | QBE-022 |
| 184 | QBE-030 | F | QBE-009 |
| 185 | QBE-031 | F | QBE-002 |
| 186 | QBE-032 | F | QBE-026 |
| 187 | QBE-033 | F | ECJA-003 |
| 188 | QBE-034 | F | QBE-023 |
| 189 | QBE-060 | F | QBE-036 |
| 190 | QBE-061 | F | QBE-060 |
| 191 | QBE-062 | F | RIE-034 |
| 192 | QBE-063 | F | QBE-061 |
| 193 | QBE-064 | F | QBE-060 |
| 194 | QBE-065 | F | QBE-026 |
| 195 | QBE-067 | F | UEA-030 |
| 196 | UEA-026 | F | UEA-012 |
| 197 | UEA-027 | F | UEA-026 |
| 198 | UEA-028 | F | UEA-027 |
| 199 | UEA-029 | F | UEA-028 |
| 200 | UEA-033 | F | UEA-031 |
Verified 200 unique IDs and prerequisite precedes dependent for every recorded primary edge. No runtime tests executed. This supersedes the earlier unprioritized topological baseline, not the original acceptance contracts.
