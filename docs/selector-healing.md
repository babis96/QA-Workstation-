# Selector verification and reviewed healing

The local fixture runner inspects a selector without scrolling, focusing or clicking.
The element must be unique, visible in the viewport, enabled and hit-testable.
A healing candidate also needs an exact semantic name, a unique context selector
and a matching `data-qa-action` contract. Missing or ambiguous evidence blocks
the proposal. A selector that now points to a different element is never replaced
automatically.

`proposeFixtureHealing` records a failed read and its original failure digest.
A functional failure, uncertain result or write cannot be healed automatically.
`validateFixtureSelectorHealing` opens a fresh loopback browser with scripts,
downloads and other requests blocked. Each attempt consumes the existing fixture
reservation. At most three attempts are allowed. The recorder signs the
validation with an independently enrolled Ed25519 key.

A separate reviewer signs the proposal and validation digests after inspecting
the evidence. Promotion checks both independently supplied trust stores, scope,
target, revision and expiry. It creates a new read-only revision and retains the
original selector and failure. The resolver rechecks the current document before
returning the approved selector. None of these operations clicks a control or
authorizes a write. Test keys establish local behavior only. Production key
enrollment and human review remain separate requirements.
