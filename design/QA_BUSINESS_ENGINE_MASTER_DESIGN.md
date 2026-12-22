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
