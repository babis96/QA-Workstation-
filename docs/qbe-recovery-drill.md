# Recovery drill

The drill uses a new private temporary directory and synthetic records for two
tenants. It resolves an existing Node 24 installation from two clean,
noninteractive shells. A child process opens a SQLite transaction, writes an
uncommitted value and is terminated with SIGKILL. An online backup taken while
the transaction is open must restore only committed records. The drill also
checks tenant-set validation, trusted SHA-256 validation, refusal to overwrite
and tenant isolation. Temporary databases are removed on exit.

## Running on WSL

From the repository root, run `bash scripts/qa-node.sh scripts/qbe-recovery-drill.mjs --wsl`.
The command requires a Microsoft or WSL kernel and an existing Node 24
installation under `~/.local/opt`. It performs no installation, network access,
production database access or service changes. Its JSON output contains the
observed checks, runtime version and snapshot hashes. Keep the output with the
machine's separate installation and restart evidence.

The `--local` mode creates a temporary Node resolver fixture for Linux CI.
Its result does not certify a clean WSL installation, browser dependencies or
the user's machine. A full WSL acceptance still requires testing the actual
installation and recording its results.
