# eCommerce QA Audit — customer intake

Do not enter passwords, payment details or personal customer records here. Send privately to the QA operator, not to the public repository.

- Business/contact and authorized approver:
- Staging URL and permitted origins:
- Written authorization, date and expiry:
- Guest checkout journey, product SKU, variant, quantity:
- Expected subtotal, currency, tax, shipping and coupon rules:
- Desktop/mobile coverage and excluded pages:
- Test account required? Arrange separate secure credential exchange.
- Allowed actions and explicit stop before order/payment:
- Report recipient, retention period and retest contact:

## Operator rehearsal record (synthetic only until real consent)
Record actual active minutes separately from unattended runtime for intake review, selector confirmation, preflight, triage, redaction and delivery review. Record start/end timestamps and interruptions. Unknown values remain unknown; automated CI elapsed time is not human labor. Use QA_ENGAGEMENT_RUNBOOK.md and QA_PILOT_PROTOCOL.md. Verify report receipt hashes and review PDF before sharing. Label sample as synthetic, not a customer audit. Do not mark TB-015 passed.

## Acceptance
No missing authorization or required scope; no secrets or real customer evidence in public CI; blocked cases explicitly listed; PDF and HTML match the same run; confirmed findings have reproducible steps and evidence. Human approval required before commercial publication.
