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
