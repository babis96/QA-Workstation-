# Product increment 047

[CI 52014580936](https://github.com/babis96/QA-Workstation-/actions/runs/52014580936)
passed for commit `30cdccdcd4aadedcf96b22da22ca18776d835f27`.
The local independent receipt SHA-256 was
`c8dcae4d204de9d614221e8555f482160fabd298afa7a90946a7143471b0a3f7`.

This increment adds a browser test of a privately staged, test-key-approved
and published package followed by an approved retest of the same controlled
shop. The second version fixes two findings, retains one with a changed
observed value and introduces a new API finding per browser. The test checks
all three engines, distinct finding keys, duplicate rejection and read-only
requests. The fixture accepts validated field-level fault changes and copies
the input before use.

The new test runs in the mandatory verification workflow. Local test-key
approval and package publication do not establish actual recipient receipt
or merchant version provenance. FIX-006-11 and FIX-007-33 remain partial.
The register stays at 48/92 locally verified decisions.
