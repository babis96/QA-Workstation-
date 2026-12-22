# QBE-003 — Local-first architecture and threat model
Status: draft for operator review; not a security certification.

## Trust boundaries
- Operator workstation: local SQLite business records; customer evidence stored separately, outside public Git.
- Runner: numeric loopback fixtures only; explicit reservation before network access; GET/HEAD, same origin, no redirects or WebSockets.
- External systems: no payment, outreach, customer scanning or publishing enabled.
- Public repository: synthetic fixtures and source only; never credentials or client records.

## Threats and controls
| Threat | Existing control | Remaining gate |
|---|---|---|
| Cross-tenant access | tenant/order/run identity checks | verify every delivery and evidence route |
| Concurrent overspend | SQLite atomic reservation | crash recovery and operator reconciliation |
| SSRF / redirect | numeric loopback and same-origin guard | OS-level egress isolation before external execution |
| Oversized response | application decoded-body accounting | wire-byte cap and bounded browser buffering |
| Unauthorized sale | ECJA-099 draft only | tax, refund terms and pilot approval |
| Credential exposure | no secrets required for fixtures | private storage and redaction audit |
| Crash / data loss | persistent reservation ledger | backup/restore drill QBE-070 |

## Acceptance
Run existing qbe regression suite; review measured CI results and blocked cases. Operator review remains pending. QBE-002 commercial terms are not approved. No external actions authorized.
