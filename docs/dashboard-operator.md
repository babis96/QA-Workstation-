# Local operator dashboard

The default dashboard at `/` provides an overview, client directory, run history,
findings and private reports. Use the language control to switch between Greek
and English. The advanced workspace at `/advanced` retains onboarding drafts,
exploratory observations, retest comparisons, portal manifests and other
existing tools.

## Try the dashboard

On Linux or WSL with Node.js 24, run `npm run dashboard:preview -- --open`.
The preview uses a new private directory in the system temporary directory.
It contains two synthetic clients and a sample report. The directory is printed
at startup and remains available after shutdown. The preview blocks execution
and never uses `QA_ENG_DIR` from the calling environment. Use Ctrl+C to stop.
Set `QA_DASH_PORT=0` to choose an available port automatically. On WSL,
`--open` opens the address in the Windows browser. On other platforms, open
the printed address manually.

## Start

Use the repository's supported Node.js version with SQLite support and install
the locked dependencies with `npm ci`. The operator job lock requires Linux
or WSL with `flock` available. Store private client data outside the repository
in a directory owned by the operator with mode 0700.

```sh
export QA_ENG_DIR="$HOME/.local/share/qa-workstation/engagements"
mkdir -p "$QA_ENG_DIR"
chmod 700 "$QA_ENG_DIR"
npm run dashboard
```

Open `http://127.0.0.1:4173`. Set `QA_DASH_PORT` to change the port.
The server binds to loopback. Do not expose it through a public proxy.
On Windows use WSL for the job runner. The existing private storage checks
also require restrictive permissions on individual client files.

## Operations

- Create client drafts and edit their test plans. Draft creation never grants
  execution authorization. Record manual QA observations in the client view.
- Review findings from the latest available private reports. Open or export
  reports through the existing report contract and privacy checks.
- Request verification, or an audit or visual capture for an independently
  authorized client. Client execution requires both approval flags, a loopback
  target and the existing reservation policy. The runner enforces that policy
  again. External targets and paid services remain outside this workflow.
- View the scheduler preview without triggering execution. The preview does
  not reserve resources or authorize a run.
- Run history records process lifecycle only. Exit code 2 is shown as
  INCOMPLETE. COMPLETED indicates a successful process exit and does not
  establish release approval. The product quality gate uses its existing
  trusted evidence requirements.
- Only a running job owned by this server can be cancelled. A crashed server
  leaves the child holding the execution lock until it exits. Unfinished records
  are marked INTERRUPTED after the lock becomes available. Raw command output
  is drained and discarded to avoid exposing private content.

## Verification

Run `npm run check:dashboard` for the HTTP, lifecycle, privacy and UI event tests.
Run `npx playwright install chromium` and `npm run check:dashboard:browser`
for the Chromium interaction test. An existing compatible Chromium executable
can be selected with `QA_DASH_TEST_CHROMIUM`. The browser test requires its
system dependencies. Independent product certification and real client approval
remain separate from these local checks.
