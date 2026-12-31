# Private first-client onboarding

This portal prepares a scoped staging engagement. It does not publish an offer, accept payment, authorize a run, or certify a customer. The first-client offer is a proposal pending owner approval.

## Local synthetic exercise

Use Node 24 and a private directory outside the Git worktree. The configuration, database, mail spool and exports contain secrets or personal data. Keep them out of source control and backups without appropriate protection.

```bash
umask 077
mkdir -p "$HOME/.local/state/qa-onboarding-demo"
node scripts/onboarding.mjs init "$HOME/.local/state/qa-onboarding-demo/config.json" http://127.0.0.1:8080 noreply@example.org spool
node scripts/onboarding.mjs serve "$HOME/.local/state/qa-onboarding-demo/config.json"
```

Open the loopback address. A synthetic login message is written to the private mail-spool directory. Its link is a one-use credential. The operator token is available with the `operator-token` command, which prints a secret to the terminal. Use a protected terminal and never paste it into Git or logs. Spool mode is restricted to loopback origins.

Clients enter their staging scope and business rules. A scoped colleague invitation can resolve one missing rule. The portal issues a time-limited DNS TXT challenge, verifies the observed record, and retains the signed proof privately. The operator reviews selectors and business rules before a private configuration export is created. The export does not authorize execution.

## Independent identity and deployment

The representative signs the exact payload supplied by the proof-request endpoint after independently reviewing the scope. Its source hash binds both the signed domain proof and the complete scope digest, including offer and business rules. A changed scope requires a new revision and approval. The trust registry at `QBE_INTAKE_TRUST_PATH` must be outside the repository in a directory owned by the operator with mode 0700, with a regular file of mode 0600. Enroll the domain verifier public key and the independently established representative public key with the exact tenant, domain and roles. The `public-key` command exports only the domain verifier public key. Do not treat generated keys or a customer checkbox as independent identity verification.

For an authorized deployment, initialize a separate private configuration with the approved HTTPS origin and an absolute executable sendmail-compatible transport. The server binds to loopback by default. Terminate TLS at a controlled reverse proxy and protect the private directory, operator token, mail transport and trust enrollment. Enable loopback proxy trust only when the proxy is controlled and strips untrusted forwarding headers. Test mail, DNS, authentication, backup and restoration in the actual deployment before accepting customers. No production deployment or real customer authorization is provided by these instructions.

## Verification

Run `npm run check:onboarding` for the synthetic HTTP, DNS, isolation, scope, signature, expiration and revocation tests. Run `npm run check:onboarding:ui` with the pinned Playwright Chromium installed. An explicit `CHROMIUM_EXECUTABLE_PATH` may be used for a local diagnostic, but it does not certify the pinned browser. Neither test sends real mail or contacts a customer.

After an independently signed acceptance, the private database retains the exact signed domain and representative proofs and scope snapshot. A read-only audit can independently reconstruct and verify that historical decision.

```bash
node scripts/audit-onboarding-consent.mjs /absolute/private/onboarding.sqlite qa-0123456789abcdef 1
```

Use the actual private path, application ID and revision. The audit reports the historical proof and current application state separately. A verified historical signature never authorizes execution or overrides a revocation. Protect and back up the private database and trust registry under the approved retention policy.
