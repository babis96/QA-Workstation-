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
