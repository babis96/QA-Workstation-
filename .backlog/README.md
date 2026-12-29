# QA Workstation backlog protocol

The operational backlog is the set of records in `.backlog/tasks/*.json`.
Each original requirement keeps its QBE, APQA, UEA, RIE or ECJA ID.
The 92 FIX checkpoints also retain their original IDs. Their group reviews
record the crosswalk to requirements without assuming equivalence.
The project identifier is QA and is independent of the historical ID namespace.
`PRODUCT_MASTER_BACKLOG.md` remains the pinned historical planning and evidence index.
The existing product traceability, FIX checkpoints and ECJA case catalog remain
separate views with their original meanings. Do not count them as extra completed tasks.

## Structure

- L0 `QA-0000` covers the complete roadmap.
- L1 `QA-0001` through `QA-0006` group the source phases A–F.
- L1 `QA-0007` groups the FIX checkpoint register.
- L2 holds the 200 original requirements, 92 FIX checkpoints and their 14 group reviews.
- L3 is available for scoped child tasks when an L2 task needs splitting.

The source commit, blob, line, historical status and reuse anchor are stored in
each imported requirement's `provenance`. Original statuses are historical.
No product requirement is marked done by this migration.

Capability C0–C3 is independent of task depth. A worker may take only a ready task
within its capability, permissions and budget. Priorities run from 1 to 5.
The default spend ceiling is zero. Runtime authorization and cost enforcement
remain the responsibility of the execution environment.

## Working cycle

1. Read the task with `show` and its declared inputs. Select work with `next`.
2. Claim with the current revision, capability and allowed actions. Keep the lease token.
3. Work within scope, renew the lease when needed and submit with the token.
4. Produce the required evidence and use `check` for a local observation.
5. Finish only after the required verification. Use `release` or `block` with a reason
   when a task is ambiguous, exceeds capability or lacks authorization.
6. Reopen stale work, amend its specification with a reason, and update the
   relevant phase review before reassigning it.

Use `python3 .backlog/backlog.py --root . --help` to inspect the interface.
The tool requires Python 3 on POSIX. Signed verification additionally requires
OpenSSL with Ed25519. Git is required for product evidence checks.
The `--trust` option points to a protected verifier policy. The tool does not
authenticate actors or enforce external permissions on its own.

## Phase contract review

The six `QA-0101`–`QA-0106` tasks review phases A–F.
They are planning gates, not product completion claims.
Generate a draft with `review-template PHASE` and save it to
`.backlog/reviews/PHASE.json`. For every imported ID, inspect the pinned design,
the current implementation and the full dependency set. Amend the task through
the tool when dependencies or scope need correction, then regenerate the template.
The tool binds each entry to the task's specification hash.

For each review entry, record:

- `spec_hash` from the current template.
- `dependency_notes` describing the source review and any dependency decisions.
- `disposition` as `ready` or `blocked`, with a specific `reason`.
- `artifacts` as the exact relative source/test/document paths to be verified.
- `checks` mapping each acceptance ID to the distinct named tests or reviews that
  will establish it. Ready entries require at least one path and one check per ID.
- For blocked entries, retain the reason and leave unapproved paths/checks empty.

Clear `unresolved` only after every entry has been reviewed. The phase gate needs
independent verification. A blocked entry remains unassignable even when the
phase gate is complete. A change to a task specification or review invalidates
the affected phase gate. Reopen and re-verify the gate after updating the review.
The reference implementation conservatively revalidates the phase together.

## FIX checkpoint review

Generate a draft with `checkpoint-review-template 001` through `008` and save
it to `.backlog/reviews/FIX-001.json` or the matching group path.
The corresponding `QA-0201`–`QA-0208` task requires independent verification
before any checkpoint in the group can be claimed.

For each entry inspect the pinned checkpoint, current code and existing evidence.
Record `related_requirements` as the exact known requirement IDs and
`mapping_notes` explaining overlap, missing mappings and where implementation
will occur. An empty list requires an explicit explanation. Record dependency
decisions, artifacts and checks as for phase reviews. When reviewing an A–F
requirement, consult the FIX crosswalk and reuse the implementation and evidence
where applicable. Keep each namespace distinct. Source VERIFIED status remains
historical until the scoped proof is independently checked. Source BLOCKED
checkpoints remain blocked until explicitly unblocked with a reason.

## Product evidence

A ready imported task writes `.backlog/evidence/ID.json` with:

~~~json
{
  "task_id": "QBE-001",
  "source_commit": "<40 lowercase hex characters>",
  "artifacts": [
    {"path": "<reviewed relative path>", "sha256": "<64 lowercase hex characters>"}
  ],
  "runs": [
    {
      "name": "<reviewed check name>",
      "executed": 1,
      "failed": 0,
      "skipped": 0,
      "log_path": "<sanitized local log path>",
      "log_sha256": "<64 lowercase hex characters>"
    }
  ]
}
~~~

This is a format example, not a result. The source commit must be an ancestor of
HEAD. Each reviewed artifact must match both that commit and the working tree.
The named runs must exactly cover the approved check names, with at least one
execution and zero failures or skips. Logs must exist and match their hashes.
The reference checker reads files of at most 8 MiB each and never executes
commands supplied by a task. Independent reviewers must inspect the actual
test output and semantic coverage before signing. Counts and hashes alone do not
prove that a test ran or that it proves the requirement.

Do not commit customer data, credentials, private keys, unredacted logs or
customer screenshots. Real pilots, paid orders and release approval remain
blocked until explicitly authorized and supported by appropriate private evidence.
Synthetic results cannot certify real-world outcomes.

## Verification trust

The default for imported engineering work is independent verification.
High-risk tasks require a human verifier. `attest` signs the current submitted
task, its prerequisites and its observed evidence using an Ed25519 private key.
Keep private keys outside the repository and inaccessible to workers.
The protected `--trust` JSON maps verifier IDs to a role and public-key PEM path.
Workers may read public keys. A trusted verifier must inspect the work before
signing. A local actor name alone is not authentication.

The local tool uses POSIX file locking and revision checks. Independent Git
clones do not share locks. Distributed execution needs a single writer or a
transactional service with authenticated actors and lease fencing. Protect task
files, review files, trust policy and Git history with appropriate access controls.

## Updates

Keep task IDs stable. Use `add` for new tasks and `amend` for open or blocked
specifications. Reopen completed tasks with a reason before changing them.
Children inherit their parent's explicit prerequisites. Do not silently drop
requirements, change risk or loosen acceptance to make a task pass.
Update the task record and relevant review in the same change as the work.
The FIX register and planning requirements may overlap. Review their crosswalk
before implementing either, and use the same verified artifacts where appropriate.
The root `AGENTS.md` and the existing pre-commit guard describe the checks to run.

## Prompt compilation design

The proposed [Backlog Prompter design](../design/BACKLOG_PROMPTER_DESIGN.md) describes
provider-neutral compilation, model profiles, token budgets and verified feedback.
The optional implementation plan is tracked under QA-0008. The first implementation
task is blocked until implementation is requested. The current scheduler and
verification rules remain in force.
