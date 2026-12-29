# Local product workflows

The local review command accepts a JSON file with a scope containing tenantId
and orderId and a review object. The review may contain onboarding, findings,
requirements, coverage and locale. Run

    node scripts/qa-local-product-review.mjs /absolute/path/to/review.json

Onboarding accepts an optional businessRuleDraft with observations and answers.
Observations contain field, value and source. Each source contains an HTTPS
URL without query or fragment, a UTC timestamp and a SHA-256 digest. Conflicts
remain questions until answered. A projected profile still requires review.

A discoverySnapshot is accepted only for loopback fixtures. It contains url,
sourceSha256, nodes and edges. Node labels are classified locally and discarded.
Input values and markup are never included in the observation. Nodes may carry
explicit product and variant identifiers. Links must remain on the same origin.
The classifier abstains on unknown labels. Calibration requires held-out
families and reports precision and abstention separately.

Finding analysis groups observations by rule and target within the given scope.
Repeated confidence requires distinct runs and evidence digests. Severity is
separate from confidence. Suggestions and potential impact require review.

The tenant queue opens against the existing private QBE store. Supply trusted
shared limits for requests, bytes, active reservations and perTenant. It uses
the existing reservation table and stop generation. Enqueue accepts only
zero-cost, explicitly free requests. Retry requires an explicit safe outcome
and is bounded to three attempts. A crash leaves the reservation active until
an operator confirms the worker stopped and reconciles it. Uncertain work is
never retried automatically. The executor must honor the supplied abort signal.

These facilities prepare local drafts and observations. They provide no
independent certification, permission to run against a live customer, or
release approval.
