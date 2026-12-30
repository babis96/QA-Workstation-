# Local dashboard and visual capture

The dashboard API accepts requests from a loopback connection with a loopback
host. Cross-origin requests are rejected. Commands and changes require an
explicit same-origin browser signal or matching Origin. Browser actions continue
to use the local dashboard. A local command can supply the matching Origin.

New dashboard intake records are drafts. They cannot grant execution approval
or mark a plan approved. Test plans are validated, scoped to an existing client,
written privately and serialized with a per-client SQLite lock. History and
manifest reads reject redirected paths and known private values. The hash in a
manifest covers its serialized fields and the file hashes cover actual bytes.

Visual capture accepts only loopback fixture targets. Browser routing blocks
foreign requests, redirects, WebSockets and non-read methods. Captures mask
declared private fields and verify mask pixels. Reference metadata binds the
client, target, viewport, browser, mask policy and image digest. An incomplete,
altered or older reference requires review before reuse. A failed comparison
leaves no current comparison record. The process lock releases on termination.

These checks do not identify arbitrary sensitive text painted on a page. Use
synthetic fixtures and mark private elements with data-private. Existing
references without the current metadata need review and a new approved capture.
External merchant capture and independent reviewer identity remain unavailable.

## Public read-only observations

The separate Live checks page uses a fixed two-page allowlist for Unieuro.
It performs unauthenticated GET requests, limits response size and time, and
records status, HTML checks, timing and SHA-256 in the private engagement root.
The local API requires the same loopback access boundary as the operator UI.
Register and approve the fixed versioned plan before starting a request. Revocation
blocks subsequent runs. Preview mode cannot start these requests. A lock serializes execution and
enforces a 60-second minimum interval. Interrupted runs remain incomplete.

These observations do not test checkout, grant execution approval or certify
a release. The existing fixture runner remains restricted to loopback targets.
