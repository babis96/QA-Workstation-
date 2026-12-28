# Product increment 123

The delivery review now requires an independently signed OIDC identity token
and a separate reviewer signature. Both are bound to the exact package,
preview, tenant, order and run. The trust policy maps the issuer and subject to
a current tenant reviewer role. A changed package, expired decision, revoked
identity or invalid signature blocks publication. The interactive command
uses authorization code flow with S256 PKCE and a loopback callback. It records
the review without publishing.

The [local test output](../evidence/QA-0385-local.tap) records 17 passing
tests, including a real local HTTPS mock identity provider and the interactive
command. It also covers wrong roles, altered previews, revoked identities,
expired submissions and publication recovery. The mock provider and generated
keys do not establish enrollment of a real reviewer.

The production identity provider, trusted reviewer enrollment and actual
independent human decision remain outstanding for FIX-006-08. The checkpoint
register remains 65 verified, 20 partial and 7 blocked. The next independent
CI run must exercise this revision.

The product verification workflow now allows the active certification run to
finish when another commit is queued. A regression test checks this setting.
The preceding run's primary and WooCommerce jobs passed; its independent job
was still running when this change was prepared.
