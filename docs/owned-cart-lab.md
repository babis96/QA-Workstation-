# Owned cart laboratory

The laboratory starts its own ephemeral HTTP server on numeric loopback. Its
opaque handle cannot be replaced with a URL or a copied object. It cannot
connect to a merchant, staging or production. The normal inspection policy
admits reads only. A boolean in an intake record cannot authorize a mutation
or checkout submission.

A laboratory approver signs the exact lab ID, origin, tenant, order, run,
SKU, variant, quantity, actions, effect constraints, nonce, validity window
and request/time limits with an enrolled Ed25519 key. The only permitted
mutation adds at most two units and removes only the line owned by that
one-use grant. Checkout is a read-only preview. No account data, reservation,
message, payment or order endpoint exists in the lab.

An uncertain add is never retried. The lab checks the resulting owned line
and attempts bounded cleanup. Failed cleanup stops the lab and reports an
incident. Closing the lab destroys the server. These observations are
synthetic and do not qualify any external platform or merchant.
