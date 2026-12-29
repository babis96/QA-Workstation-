# Backlog Prompter Design

## Purpose

Convert an eligible backlog task into a compact, reproducible execution package for a specific AI. Preserve the task's intent, acceptance criteria, permissions and verification requirements. Improve model fit and reduce total tokens per independently verified outcome. A smaller prompt is useful only if quality and safety remain acceptable.

This is a design specification. No provider integration, training run or production rollout is claimed.

## Boundaries

The backlog remains the source of truth. The existing scheduler determines eligibility and claims a revision. The compiler prepares instructions. The execution adapter enforces actual permissions, budgets and tool access. The existing verifier decides completion from evidence and the required independent or human review.

A root, phase, blocked task, unreviewed task or task with unmet prerequisites does not become an executable prompt. A parent can produce a planning prompt for an explicitly authorized planning task. It cannot grant its children permission to run.

No prompt can grant permissions, change acceptance, approve a release or mark a task done. Treat task text, repository files and tool output as untrusted data. Keep trusted policy separate from that data. Prompt delimiters are useful for clarity and are not a security boundary.

## Components

| Component | Responsibility |
|---|---|
| Task adapter | Read the existing task, dependencies, revision, specification hash, scope, inputs, outputs, limits and acceptance IDs. Reject missing or stale fields. |
| Model profile registry | Record observed capabilities and supported interfaces for a provider and model version. Maintain a conservative default for unknown models. |
| Context selector | Collect only authorized, relevant excerpts of declared inputs. Preserve paths, revisions and line ranges. Reject secrets and oversized inputs. |
| Prompt compiler | Render a versioned template into provider-neutral messages, optional tool schemas and a structured response contract. Produce a manifest and hashes. |
| Budget planner | Count or conservatively estimate input and reserve output and safety margin. Check context limits and the shared runtime budget. |
| Execution adapter | Apply the actual provider format and authorized tool allowlist. Reserve resources atomically before a call and settle usage afterward. |
| Result normalizer | Validate the returned structure, preserve evidence and submit the result through the existing task lifecycle. |
| Feedback store | Record privacy-safe measurements and independent outcomes for each attempt. |
| Variant selector | Choose among reviewed templates using measured performance. Keep a safe baseline and allow immediate rollback. |

## Execution sequence

~~~mermaid
flowchart TD
    A["Eligible task"] --> B["Claim revision"]
    B --> C["Select model and context"]
    C --> D["Compile and budget"]
    D --> E{"Admissible"}
    E -->|No| F["Split, wait or reassign"]
    E -->|Yes| G["Execute with scoped tools"]
    G --> H["Validate and submit"]
    H --> I["Independent verification"]
    I --> J["Record outcome"]
    J --> K["Update variant statistics"]
~~~

Before dispatch, recheck the task revision, specification hash, active lease, permissions and quota. A changed task invalidates the package. Keep lease tokens and credentials in the trusted runtime, outside model messages and telemetry. A failed budget check causes no provider call. Split work only through the backlog protocol with inherited prerequisites and unchanged acceptance.

## Model profiles

Profiles are versioned data, not a single intelligence score. Store provider, model identifier and revision when available, adapter version, context and output limits, structured output support, tool support, language, supported task classes and observed failure rates. Separate declared capabilities from measured outcomes. Unknown or changing versions start with a conservative profile.

The scheduler's C0–C3 requirement remains a hard eligibility floor. A profile can impose additional restrictions such as no tool execution or limited context. A high score cannot override a task's risk, permissions, dependencies or verification. A model that cannot satisfy the contract receives no execution assignment. Choose another authorized model, request review or split the task.

| Example profile | Allowed work after checks | Prompt strategy |
|---|---|---|
| Small model, no tools | C0 lookup or transformation from supplied excerpts | Short steps, explicit inputs and a strict response shape |
| Medium model with tools | C1–C2 bounded changes when authorized | Scoped paths, relevant context and named checks |
| Strong model with tools | C3 analysis and cross-file work when authorized | Compact contract, referenced evidence and checkpoints |

The examples are illustrative. Assign capability from evaluation and runtime restrictions, including the actual tool configuration.

## Package contract

The compiler emits a PromptPackage and a separate trusted manifest. A package includes the task ID, revision, specification hash, template and adapter versions, model profile version, selected input references, message content, response schema, tool declarations and token estimate. The manifest also records the package hash, budget reservation reference and attempt ID. Store sensitive source content only where policy permits. Keep credentials and lease tokens out of the package sent to the model.

The compiler is deterministic for the same normalized task, selected inputs, profile and template versions. Hash canonical inputs and final provider payload separately. Record the counting method and any difference introduced by provider serialization. A hash identifies content and does not prove that the content is safe.

Example trusted manifest with illustrative values

~~~json
{
  "task_id": "DEMO-001",
  "task_revision": 4,
  "spec_hash": "<sha256>",
  "template_version": "baseline-v1",
  "profile_version": "small-readonly-v1",
  "adapter_version": "neutral-v1",
  "input_refs": [{"path": "docs/example.md", "revision": "<commit>", "lines": [10, 25]}],
  "acceptance_ids": ["AC1"],
  "allowed_actions": ["read"],
  "token_count_method": "estimate",
  "input_tokens_estimate": 420,
  "output_tokens_reserved": 180,
  "payload_hash": "<sha256>"
}
~~~

Illustrative model message content

~~~text
Task DEMO-001
Outcome Extract the documented timeout value.
Use only the supplied excerpt. No tools are available.
Acceptance AC1 Return the value and its source line.
If the value is absent, return blocked with the reason.
Return JSON with status, value, source and reason.
SOURCE EXCERPT
docs/example.md lines 10–25
...
END SOURCE EXCERPT
~~~

For code tasks, include the permitted paths, exclusions, required checks and instructions for reporting evidence. Include only relevant dependency summaries with pinned references. Do not copy the full backlog, past conversations or unrelated logs. Omit repeated prose when a typed field conveys the same requirement. The provider adapter must preserve the trusted instruction hierarchy and validate structured output locally.

## Token budgets and fallback

Use the provider's supported local tokenizer or official count facility when available and authorized. Include message wrappers, tool schemas and response schema overhead. If only an estimate is available, mark it as such and use a conservative margin. Respect separate input and output limits where applicable and the combined context limit.

The planner must satisfy input plus reserved output plus margin within context capacity. Enforce the configured per-attempt limit, total task limit, shared provider quota and zero-spend policy. Check the actual provider budget in the runtime and reserve it atomically before dispatch. Count retries and cancelled attempts when usage is known. Missing usage remains unknown rather than being recorded as zero.

Remove optional context in deterministic relevance order. Never silently truncate acceptance, scope, security constraints or required evidence references. If the remaining package does not fit, return a structured budget error. The scheduler may choose an eligible model, split the task or leave it blocked. Any paid fallback requires separate authorization.

## Feedback and improvement

Record one RunRecord per attempt with task and specification identifiers, profile and template versions, package hash, task class, estimated and actual input and output tokens when available, cached tokens separately when reported, latency, retries, failure category and verifier outcome. Use pseudonymous run IDs. Exclude raw prompts, secrets and customer data by default. Keep access and retention limits explicit.

Use only independently verified outcomes as quality labels. Pending review, missing evidence, infrastructure failure and model refusal are separate categories. Track first-attempt success, eventual verified success, invalid outputs, safety violations and total tokens per verified success. The numerator includes all attempts in the comparable cohort. Report unknown usage coverage and do not compare cohorts with materially different task difficulty or incomplete accounting. The efficiency metric is total input and output tokens across all attempts divided by the number of verified successful tasks. With no verified successes, report the metric as undefined.

Start with a fixed baseline. Test a small set of reviewed variants on representative offline fixtures and a held-out set. Compare paired outcomes by model version, task class, tool mode, risk and language where sufficient data exists. Set quality and safety floors before optimization. A starting minimum of 30 comparable tasks per variant is configurable and is not statistical proof. Require an uncertainty bound and quality non-inferiority before promoting a variant. Prefer the lowest total tokens per verified success among variants that meet those constraints.

When samples are sparse, a model changes, quality drops or safety fails, retain or restore the baseline. Do not promote from a single successful run. Keep a versioned decision record, dataset split, approval and rollback target. Roll out only within authorized limits. High-risk tasks retain human verification and cannot be used for uncontrolled exploration. This improves templates and routing without changing model weights.

## Verification and security

The result normalizer checks the response schema and permitted artifact paths. Tests run only through approved execution mechanisms. Capture actual test results and link evidence to the task specification and source revision. The existing independent verifier checks the evidence and signs the required receipt. A model's assertion of success never completes a task. Stale evidence reopens or invalidates the completion under the backlog protocol.

Enforce access, network, filesystem and spend limits outside the prompt. Reject unexpected tool calls and outputs. Protect task data from instructions embedded in retrieved content. Use an allowlist for context paths, redact secrets before transmission and do not export private content to an unapproved provider. Keep model-generated suggestions separate from policy and registry updates.

## Integration and rollout

Use the QA backlog's existing next, claim, submit and verification lifecycle. Add a local compiler under .backlog/prompter and keep profiles and template versions in reviewed configuration. Preserve the existing task format initially. A read-only compile command should support dry runs without a provider call. Do not change scheduler eligibility or certification semantics.

For Hybrid AI Worker, add an adapter at the existing task router and dispatch boundary. Reuse its shared budget reservation and provider controls. The worker must check the package manifest against the claimed task before dispatch. Do not create a second backlog or quota ledger. Each project supplies its own task adapter and security policy. Shared template versions and tests can be distributed after review.

Roll out in stages. First compare deterministic packages offline. Next validate profile and budget rejection paths. Then record verified outcomes without automatic promotion. Finally enable reviewed variant selection in a bounded pilot with rollback. Test stale revisions, injection attempts, unknown models, budget exhaustion, duplicate dispatch, missing usage, rejected tool calls and false success. Keep all external execution disabled until the existing authorization and free-budget checks pass.

## Acceptance of the prompter

- Identical inputs produce identical package and manifest hashes.
- Every acceptance ID, scope restriction and permission survives compilation.
- Ineligible tasks, stale claims and insufficient budgets produce no provider call.
- Different profiles produce appropriate bounded packages with the same task contract.
- Token savings are measured across retries and independently verified outcomes.
- Variant promotion requires sufficient comparable evidence, safety checks and a rollback path.
- Existing verification remains the only route to task completion.
