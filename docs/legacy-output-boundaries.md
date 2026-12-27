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
