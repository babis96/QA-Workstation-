# Legacy report and notification boundaries

Legacy evidence reports require an explicit `--out` path directly inside the
existing directory named by `QA_PRIVATE_LEGACY_OUTPUT_ROOT`. The directory must
be absolute, owned by the current user, private, outside a Git worktree and free
of symlinks. Existing files are never replaced. The command prints only the
verdict. An incomplete report exits with status 2.

Legacy handoff generation requires `--out-dir` to identify the same private
directory. Its JSON and Markdown files are created together with exclusive
publication. A collision stops the operation and preserves existing files.

The legacy notification command supports dry runs. Its `--send` option is
blocked until an independently approved delivery integration is available.
The legacy paid triage path is disabled. Local triage remains available.
These restrictions do not authorize any live delivery or paid service.

Local triage also requires the private output root. It accepts `--out` for a new
file in that directory and otherwise uses `report.md` there. Report contents are
not copied to CI summaries or printed to the console.

The operations pipeline requires `--out-dir` to equal the private directory
in `QA_PRIVATE_LEGACY_OUTPUT_ROOT`. It runs a fixed set of local checks with
a reduced child environment. Browser, network and AI checks remain marked
incomplete until separately authorized. Existing output is preserved.

The live demo command also requires that private output root and explicit
approval for every HTTPS origin. It checks all approvals and output
collisions before making a request. Its reports are created exclusively
inside the private directory. Automated tests use a mocked fetch function.

The dashboard and QA Hub use `--summary-only` to display the fixed local
checks without writing any files. This mode reports counts and scope only.


## Serialized output checks

The private writer inspects JSON, Markdown and text before creating any file.
JSON is checked for duplicate keys and nested private fields, including encoded
field names. Unsupported formats, embedded data URLs and invalid UTF-8 are
refused. A PNG is accepted only as a bundle with its signed receipt and an
explicit verification policy. The receipt binds the scope, signer, age and
exact bytes. The local recorder provides a short-lived verification policy
from its supplied signing key. Production trust provisioning remains separate.

These checks cannot establish whether an arbitrary unmarked image or text
contains personal information. Unreviewed binary formats remain blocked.

The PDF entrypoint requires a named report site and a private staging
directory outside a Git worktree. It accepts a bound client stage or an
explicit synthetic fixture with loopback scopes. Results must contain only
the selected site. The renderer uses the admitted HTML bytes with network
access blocked and checks the stage again before writing.

PDFs are checked as a batch using extracted text. New files are published
exclusively with private permissions. Existing files are preserved. PDF text
checks do not establish that arbitrary images or metadata are free of
personal information. Client delivery still requires its separate approval.

The dashboard also requires a named site and a private staging directory.
Unscoped invocation is refused before reading results. Synthetic fixtures
require explicit loopback scopes. Dashboard HTML and history are written with
private permissions, and history reads reject symlinks. Exploratory reports
require a separately scoped private output directory.
Safe URL spelling is preserved during text scrubbing so finding identities
remain stable across repeated history exports. URLs with credentials, queries
or fragments are still stripped of those components.

Evidence pruning requires an absolute, private directory in
`QA_PRIVATE_EVIDENCE_ROOT` outside a Git worktree. The target must be a
descendant of that directory. The default command previews the plan and
returns its SHA-256. Use `--list` to inspect the proposed files.

Execution requires `--execute --plan-sha256 HASH` with the unchanged plan.
Symlinks, hard links and special files are refused. An exclusive private
intent record is written before deletion and a completion or incomplete
receipt afterward. A receipt collision stops the operation. Only synthetic
temporary files are used in automated pruning tests.

Legacy test plans use a private engagement directory selected by the
operator. Each plan is bound to the matching client configuration. Invalid
records, linked files and unsafe paths are refused. Concurrent updates
serialize under a kernel lock. The legacy dashboard endpoint refuses
unreviewed storage and exposes no file contents on error.

The legacy scheduler requires private directories in `QA_ENG_DIR` and
`QA_PRIVATE_LEGACY_OUTPUT_ROOT`. It only previews plans. Concurrent runs use
a kernel lock, and the dashboard reads only the selected tenant's state.
Unsafe paths and mismatched tenant records are rejected.

Release readiness, evidence reports and handoff read their inputs from
`QA_PRIVATE_LEGACY_OUTPUT_ROOT`. Outputs are published exclusively inside
that directory. A handoff binds the readiness receipt to the exact summary.
The source revision must match a clean Git worktree. Skipped gates remain
incomplete until their separate authorization and evidence are available.

Intake creation and legacy engagement scaffolding require an absolute private
`QA_ENG_DIR` outside the Git worktree. The pilot listing must select a
direct child of that directory. Existing intake files and engagement
directories are never replaced. Live pilot execution remains disabled.

Manual QA entries also require a private `QA_ENG_DIR` outside the Git
worktree. Shared directories, linked history and non-private files are refused.

The QA hub uses the same private `QA_ENG_DIR` and
`QA_PRIVATE_LEGACY_OUTPUT_ROOT` directories. Drafts and previews remain in
the selected engagement directory. A preview requires a complete private run.
The hub holds a kernel lock during each command. Native Windows cannot use
the Linux writer lock, so protected commands fail closed. Run them in WSL.

Synthetic report checks use a private temporary directory. Optional
`QA_CHECKOUT_EXPORT`, `QA_PRICING_EXPORT` and `QA_DEMO_EXPORT` must point to
the same absolute private directory as `QA_PRIVATE_LEGACY_OUTPUT_ROOT`.
The checks create new named packages inside it and verify their receipts and
PDF text before accepting them. Existing packages are never replaced.

The shop proof accepts `--out-dir` for an optional private `report.pdf`.
Premium PDF checks accept `PHASE_PDF_DIR` under the same private-root rule.
Both publish only after the fixture checks succeed. Visual output is placed
in new language directories with private permissions. These files are local
synthetic evidence and do not authorize client delivery.

Comparison reports must be in an owned private directory and be regular,
private, unlinked files. Each report must identify the tenant, environment,
target URL, scope revision, baseline digest and store build revision. These
values may be provided in report metadata. A ledger is bound to the tenant,
environment, target and baseline. An unbound historical ledger requires review
before migration.

A finding closes only when the affected projects have clean results on a
different build. Previously failing builds cannot close the finding. Foreign
scopes, changed baselines, skipped checks and interrupted reports remain
incomplete. The supplied build and baseline identifiers still require
independent provenance for production certification.

Dashboard retest records require the same declared environment, scope revision and
check scope digest, request path, method and browser/device. A passing result
must come from a build different from every recorded failing build. Missing
historical bindings, skipped checks and an exhausted failure history remain
pending. Build and environment values in legacy configuration are declarations.
Production closure requires independently verified build and scope provenance.

Run archives are written only under an owned private directory, with exclusive
creation and serialized privacy checks. Existing archives are never overwritten.

Visual fixture exports require a privacy-checked synthetic PDF. Page images
must match a fresh rasterization of those exact bytes. Visual metadata uses a
closed numeric schema. This binding does not establish that arbitrary embedded
images are free of sensitive content. Production images still require trusted
capture provenance and review.

Phase E–H test receipts and raw test logs require an empty private directory
outside the Git worktree. Logs that fail the privacy scan are not saved.

The product gate runner also requires a new private output directory. TAP and
stderr are checked before persistence and again when the receipt is read.
A privacy failure leaves the gate incomplete.

Notification previews accept private input files. The legacy posting helper can
reach only a loopback HTTP server owned by the calling test process and refuses
redirects. Live notification delivery requires a separate approved integration.
