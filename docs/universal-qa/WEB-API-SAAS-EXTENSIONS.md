# Web, API and SaaS local extensions

These additions are candidate engineering work for UQA-401–407, UQA-501–504
and UQA-301–312. The original 93 design entries and their acceptance criteria
remain unchanged. This document does not certify any original requirement.

## Test Studio

Choose Test Studio in the local workspace. The step editor supports navigation,
clicks, synthetic variable entry, selections, checkbox changes and text, value
and visibility assertions. Use exact `data-testid` values. Paths must be in the
fixture grant. Save the generated plan, queue it, execute with the runner role,
then review and deliver through the existing workflow.

The bundled `/studio` fixture is a demonstration. The driver opens only
loopback fixtures, and does not authorize browser interaction with customer
systems. Unsupported selectors and ambiguous targets stop the run. The browser
receipt contains step outcomes without input values or DOM text.

An optional headed recorder captures fixture interactions. Place private JSON
files outside Git, with the variables mapped to synthetic values and assertions
such as `[{"op":"expectText","target":"result","value":"Request accepted"}]`.
Run the following command using absolute private paths.

```sh
node scripts/uqa-studio-record.mjs --variables "$PRIVATE/variables.json" \
  --assertions "$PRIVATE/assertions.json" --output "$PRIVATE/scenario.json"
```

Interact with the opened local fixture and press Enter in the terminal.
The recorder captures stable IDs and named variable bindings, never typed
values. Password inputs are excluded. Review the draft, including any
navigation events, before using it. It requires a graphical browser and a
terminal. The output must be a new file in a private directory.

## Visual baselines and design comparisons

Upload an owned PNG or a supplied design export up to 700 KB. Pin the frame,
browser and version, font revision, theme, scale and viewport in the context.
The PNG dimensions must match that context. A distinct reviewer loads and
approves or rejects the proposed revision. Compare a current PNG against an
approved revision to obtain changed area, bounds, a heatmap and an overlay.
Context mismatches and invalid masks stop comparison. Comparison screenshots
are private to the project and expire after 24 hours. Baselines remain until
the workspace is offboarded. The tool does not verify the provenance of an
uploaded design export or capture a browser screenshot automatically.

## Browser matrix and responsive layout

For local browser tests, select Chromium, Firefox and WebKit in the workspace
and apply the matrix to the plan. Each engine runs independently against the
same scoped fixture. A missing engine cannot pass the matrix. The reserved
runner shares request, page, byte and time limits across browser contexts.
Responsive checks measure horizontal overflow and horizontally clipped controls
at explicitly configured viewport sizes. They do not emulate mobile devices.

The browser matrix, responsive and Studio browser tests require installed
Playwright browsers. Their real-browser checks could not run in this environment
because Chromium was missing. Unit tests exercise the matrix with test doubles.
Run the browser suite on a machine with the requested engines and axe-core.

## Requirements and release coverage

Save requirements with release, risk, outcome and given/when/then examples.
Each save creates an immutable revision. Link its reference, such as
`REQ-1.r1`, in the Studio case. The coverage view selects the latest
requirement and approved case revisions for the specified release and build.
It requires a reviewed passing run bound to each exact case revision.
Missing, unreviewed, failed and expired evidence cannot produce a passing gate.
The view is a local coverage calculation and does not certify the product.

## Versioned case library

Save a named case with requirement IDs and synthetic variables. Each save
creates an immutable revision. The author submits the revision and a distinct
reviewer approves or rejects its digest. An approved revision can be applied
to a plan. The workspace verifies its project scope, digest and exact scenario
again when the plan is saved or executed. The report binds the revision to its
expectation digest. Drafts can also be applied manually without claiming an
approved source. The local list displays at most 200 revisions.

## OpenAPI drafts

Load a registered staging API grant and paste an OpenAPI 3 JSON document
and explicit selections such as
`[{"path":"/items/{id}","parameters":{"id":2},"status":200}]`.
The importer resolves document-local components, validates supported schema
constraints and requires each concrete path to be in the registered grant.
Only GET and simple path parameters are supported. Query/header parameters,
external references, unsupported schema keywords and missing responses are
reported as blocked. No network request occurs during drafting. Applying a
draft does not execute it. The existing grant, budget, approval, runner and
review controls still apply.

## Postman drafts

Paste a Postman 2.1 collection and select requests by their zero-based index
path, for example `[{"item":"0.1","variables":{"baseUrl":"https://staging.example.com","id":"2"},"status":200}]`.
Only explicit GET requests within a registered API grant can become drafts.
Variables must be supplied explicitly. Collection scripts, authentication,
examples and disabled headers are never executed or copied. Active query
parameters, bodies, unsupported headers and other origins are blocked.
The generated checks cover status only. Use OpenAPI for supported JSON schemas.
Do not paste secrets into either importer.

## Custom SaaS rules

Choose Custom SaaS rules to load a synthetic example. Edit the versioned
states, roles, transitions, ownership rules, equality guards and event
expectations in the plan. Each event supplies its operation ID and expected
revision. The fixture checks authorization, optimistic concurrency and
idempotent replay in a disposable SQLite database. It cannot change a
customer application. The original predefined workflows remain available.

## Account lifecycle and role matrix

Load the Account lifecycle or Role matrix example. The local account fixture
uses symbolic credentials and tokens, a controllable clock, one-use verification
and reset tokens, session expiry, password rotation and account removal.
SSO and MFA return a handoff requirement. No external provider is contacted.
Role checks compare explicit policy entries with expected permissions.
An unspecified role is rejected.

## Full-stack reconciliation

Load Full-stack reconciliation to compare the owned fixture's rendered HTML
source, JSON API response and SQLite projection for the same record ID.
The plan pins all three paths and can retry up to three times within the
configured delay. The stale UI and API routes support negative checks.
This is source-level validation. It does not establish rendered browser
behavior or access to a customer's database.

## Data integrity and layer reconciliation

Load the Data integrity and layers example in the workspace. The fixture
uses a disposable in-memory SQLite database and fixed typed columns. It
checks required keys, duplicate keys, owner references, amounts and statuses.
Migration mode applies explicit changes in a transaction and can simulate
rollback. Layer mode compares the database with supplied API and UI snapshots.
The snapshots are synthetic inputs. No live database, UI or API is queried.
Arbitrary SQL and file paths are rejected.

## Verification limits

Run `node --test --test-concurrency=1 tests/universal-qa/*.test.mjs` for
non-browser checks. Run `node --test --test-concurrency=1
tests/universal-qa/*.browser.mjs` with the required Playwright browser and
axe dependencies for browser checks. A successful local test does not
establish independent certification, customer authorization or complete
coverage of the original web/API/SaaS backlog.

## Staging HTML structure

The authorized HTML source driver also reports duplicate IDs, missing form
labels, broken same-document fragments, empty links, heading level skips and
viewport metadata. These are source-level indicators. They do not establish
rendered accessibility, dynamic behavior or visual correctness.
