# Local Backlog Prompter

The compiler prepares a provider-neutral package from the existing backlog. It
does not claim tasks, execute tools, call providers, or certify results.
The task text and excerpts are untrusted data. Runtime authorization must remain
outside the prompt.

## Dry run

From the repository root, run

    PYTHONPATH=.backlog python3 -m prompter --task TASK_ID

The task must be eligible under the existing scheduler. The default output is
the manifest only. Use \`--show-payload\` only for local inspection of approved
content. The dry run is never dispatchable.

## Runtime integration

Use \`integration.prepare\` with a validated model profile and explicit limits.
For claimed tasks, supply the actor and active lease token from the trusted
runtime. Do not send the lease token to the model. Context requests must name
declared inputs, bounded line ranges and committed content. Optional excerpts
are removed in deterministic order if the budget does not fit.

The worker's existing task router should call \`reserve_dispatch\` immediately
before dispatch, passing its shared atomic reservation function. It must reject
duplicate keys, enforce the zero-spend policy, settle known or unknown usage,
and recheck the lease and tool allowlist at the actual dispatch boundary.
A reservation acquired before a failed recheck must be settled by the worker.
This module introduces no second quota ledger and makes no external calls.

The worker must map the neutral payload to its approved provider format and
enforce the response schema and permitted paths using \`normalize_result\`.
A submitted result remains pending until the existing backlog verifier accepts
it. Model output never supplies a verification receipt.

## Feedback and selection

Store only the allowlisted measurements in \`FeedbackStore\` in a private local
location with an explicit retention policy. Record unknown usage as null.
A trusted verifier callback must validate each outcome receipt. Compare paired
held-out cohorts using all retries and require a quality bound, safety checks,
known usage and lower tokens per verified success. The default minimum of 30
is a floor, not statistical proof. Promotion requires a separately verified
approval of the exact decision hash and retains the baseline rollback target.
No automatic registry changes occur.
