# Independent product verification

The public standard-runner workflow has two jobs. The first runs the pinned
mandatory suites and checks their receipts. The second uses a fresh runner,
checks the Git commit, parent and tree against the push event and first job,
independently checks every source file and the historical manifest digest, and
reruns every mandatory suite using a Python TAP parser.

The second job generates its own receipt in a temporary directory and removes
the directory on completion. It compares source and manifest identity with the
first job. The two receipt hashes can differ because test timings differ.
No artifact is uploaded by this job.

A successful run proves the specified local tests on that commit. It does not
grant customer execution or release approval. A protected, independently
approved manifest and external review of workflow changes are still required
for a trusted release decision. A push containing multiple commits or a merge
commit requires a separately reviewed workflow change because the current
check expects one parent equal to the push's previous head.

## First-client review handoff

Run `python3 scripts/qa-first-client-review.py` from a clean checkout to
produce a read-only checklist for the phase, FIX and first-client gates.
Use `--ids QA-0504` or a list of IDs to narrow the batch. The output includes
the Git tree, task revisions, current checks and a batch hash. An authorized
reviewer can repeat the command with `--expect-batch HASH` to reject a
changed or dirty checkout. The hash is a review aid and grants no approval.

The independently enrolled reviewer supplies an absolute `--trust` path to
the backlog tool. Keep the trust file and Ed25519 public keys in a private
directory outside the worktree. The trust file and private signing key must
have mode 0600. The public key must share the trust directory. Review the
original acceptance criteria, actual executed logs and current evidence before
using the native `attest` and `finish` commands. Each task remains bound to
its own revision, prerequisites and artifacts. Receipts expire for new
promotion after one hour. Reopening or changing evidence invalidates the
corresponding receipt. Keep private keys outside Git and under the
authorized reviewer's control.
