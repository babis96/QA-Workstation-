# Product increment 125

Finding assessments now require the same independent identity provider
authentication used for delivery review, with the separate `qa-reviewer` role.
The signed decision binds the tenant, order, run, finding, capture digest,
severity, confidence and bilingual impact. Revoked or mismatched identities
and altered decisions are rejected. The authentication helper returns a proof
for the existing staging flow, which rechecks it against the actual finding.

The [local test output](../evidence/QA-0386-local.tap) includes identity
rejection tests and a local HTTPS identity provider exercise. The existing
G-10 regression also passes locally. Browser-dependent tests require CI.

The real reviewer enrollment and an independent human decision remain
outstanding. The checkpoint register remains 65 verified, 20 partial and
7 blocked. This change requires independent CI verification.
