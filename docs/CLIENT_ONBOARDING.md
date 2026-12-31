# Client onboarding

The private client portal collects an ECJA-099 staging assessment request, records the customer's scope attestation, verifies DNS control and publishes a private intake bundle. It also prepares the existing checkout configuration after an operator reviews the technical mapping and business rules. It never authorizes a live run or a sale.

## Customer journey

| Stage | Customer action | Automated result |
| --- | --- | --- |
| Access | Request a sign-in link using a business email | A single-use invitation expires after 30 minutes. The portal creates a private session after redemption. |
| Contact | Enter organization, contact, role, time zone and report language | Drafts are stored on the server and can be resumed after signing in. |
| Scope | Enter the staging origin, up to 30 paths, 5 SKUs and 3 checkout journeys, including expected subtotal, variant and quantity | The portal validates the product limits and same-origin paths. |
| Business rules | Confirm tax, shipping, coupons and rounding | Questions depend on preceding answers. A scoped invitation can ask a colleague about one field. |
| Access and approval | Choose access method, a secret reference if needed, and an expiry within 30 days. Review scope and exclusions and attest authority | A versioned digest binds the submitted data, product draft and rule profile. No passwords or payment details are requested. |
| Domain verification | Add the displayed DNS TXT record | The background worker checks DNS and records the existing signed domain-control evidence. An expired challenge is replaced while awaiting DNS. |
| Intake complete | View status and activity | The worker publishes the private intake bundle and queues a confirmation email. |
| Technical preparation | An operator reviews actual selectors and business rules | The portal runs the existing offline preflight and publishes the private checkout configuration without overwriting prior exports. |
| Independent certification | An authorized representative supplies independently signed evidence if required | The existing trust registry and verifier validate the proof. Certification remains pending without valid evidence. |

The customer can reopen a submitted intake before technical preparation. Reopening clears the current attestation and approvals. Previously published revisions remain historical until archived. Permissions expire automatically. An operator can archive an application, after which the worker removes recognized private onboarding files and database records after 30 days. Unknown files stop the purge for operator review.

## Scope and safeguards

- Product limits and exclusions come from the existing ECJA-099 contract. Pricing, tax and refund approval remain disabled.
- The portal reuses the onboarding models and invitation helpers, business-rule questionnaire and profile projection, signed DNS verifier, intake contract, private export transaction and existing preflight.
- DNS control and an email-session attestation do not establish legal authority independently. The operator must review the technical mapping. The independent representative proof is verified separately against the configured trust registry.
- The independent proof covers the canonical product draft. The portal's attestation digest additionally covers the contact, journey details, permission expiry and rule profile. The independent proof does not certify those additional fields.
- Existing external browser execution remains blocked by the QBE gateway. The generated configuration is an offline handoff. No external site is fetched, no checkout is submitted and no payment is made by this service.
- Invitations are single-use. Sessions have a 20-minute idle timeout and a 24-hour absolute limit. Colleagues can access only their scoped question. Changed organization, domain or answer invalidates the question.
- Email delivery uses a private, durable outbox and a configured local mail transport. Failed messages are retried up to eight times. The operator can retry failed messages after fixing delivery. Expired sign-in links are discarded.
- DNS verification uses TXT queries only. It does not retrieve the customer website.
- The default evidence retention in the existing permission model is 14 days. The onboarding archive retention is 30 days. Configure backup retention and deletion separately.

## Local trial

Use Linux or WSL with Node 24 and the flock command. The private directory must be outside any Git worktree. The following example writes to a dedicated private directory under the user's home directory.

~~~sh
umask 077
mkdir -p "$HOME/.local/share/qa-onboarding"
chmod 700 "$HOME/.local/share/qa-onboarding"
node scripts/onboarding.mjs init "$HOME/.local/share/qa-onboarding/config.json" http://127.0.0.1:8080 onboarding@example.org spool
node scripts/onboarding.mjs serve "$HOME/.local/share/qa-onboarding/config.json"
~~~

Open http://127.0.0.1:8080. The loopback-only spool writes private `.eml` files under the same directory. Open the newest message locally to obtain the one-time link. Treat these files as credentials and delete them after testing. DNS verification needs an actual domain you control.

The operator token is available through the following command on the private host. Do not paste it into logs or share it.

~~~sh
node scripts/onboarding.mjs operator-token "$HOME/.local/share/qa-onboarding/config.json"
~~~

## Deployment

1. Provision a dedicated private directory on a Linux host with restricted access and encrypted storage. The service requires Node 24 and flock. Keep this directory outside the repository and include the SQLite database and its WAL files in the backup policy.
2. Configure a local sendmail-compatible transport and a valid sender address. Initialize a new configuration with the exact public HTTPS origin and the absolute executable path.

~~~sh
umask 077
mkdir -p "$HOME/.local/share/qa-onboarding"
chmod 700 "$HOME/.local/share/qa-onboarding"
node scripts/onboarding.mjs init "$HOME/.local/share/qa-onboarding/config.json" https://onboarding.example.org onboarding@example.org /usr/sbin/sendmail
QA_ONBOARDING_PORT=8080 node scripts/onboarding.mjs serve "$HOME/.local/share/qa-onboarding/config.json"
~~~

3. Terminate TLS at a trusted reverse proxy and forward to the loopback listener. Configure the proxy to overwrite the single `X-Forwarded-For` header with the actual client IP. Set `QA_ONBOARDING_TRUST_PROXY=loopback` only when that proxy is the sole path to the listener. The service rejects missing or multiple forwarded addresses in this mode. Keep the listener private.
4. Configure a service manager to restart the process and monitor outbox failures and pending export errors in the operator dashboard. The service uses secure cookies for HTTPS origins. Configure mail delivery, DNS resolution, backups and monitoring on the host before inviting clients.
5. For independent certification, export the domain verifier's public key and provision a private trust registry with the correct tenant and domain bindings plus an independently controlled representative key. Set `QBE_INTAKE_TRUST_PATH` to its absolute path. The existing verifier validates the registry's ownership and permissions. The private signing key and operator token remain in the private configuration.

~~~sh
node scripts/onboarding.mjs public-key "$HOME/.local/share/qa-onboarding/config.json"
~~~

The registry format follows `lib/qbe-intake-consent.cjs`. Each signer entry has `id`, `role`, `tenantId`, `domain` and `publicKey`. The domain signer ID is `qa-domain-service`, the tenant is `qa-onboarding`, and the representative role is `authorized-representative`. The operator can download a fresh proof request after refreshing DNS. An independent signer must sign the required payload using the representative's own key. The portal does not create that signature.

## Private outputs

The configured directory contains `onboarding.sqlite`, private mail data and `exports/`. An intake export is named `<application>-r<revision>-intake.json`. A reviewed configuration is published under `<application>-r<revision>-config/` with `sites.json`, `pilot.json`, `CONSENT.md` and `onboarding-receipt.json`. These files contain customer information. Never commit them to the public repository. Historical files do not authorize execution.

## Verification

~~~sh
npm run check:onboarding
npm run check:onboarding:ui
~~~

The first command exercises real local HTTP, SQLite, signed test DNS evidence, private exports, the existing preflight, isolation, expiry, colleague invitations and retention. DNS and mail transports are injected in the tests. The browser test requires the Playwright Chromium installation. Real mail delivery, public DNS, TLS deployment and a customer pilot require an appropriately configured host and an actual consenting customer.

