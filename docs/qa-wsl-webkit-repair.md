# WSL WebKit dependency repair

A WSL observation can pass Node, Chromium, Firefox and SQLite recovery while
WebKit fails to launch because operating-system libraries are missing. The
collector leaves the observation incomplete until all three browsers launch.

From a clean checkout with the pinned npm dependencies installed, run
`bash scripts/qa-repair-webkit.sh --check` to simulate the Playwright system
dependency installation. The check does not install packages.

Run `bash scripts/qa-repair-webkit.sh --install-system-deps` to explicitly
authorize the Playwright WebKit system package installation. Playwright may
request administrator access. The script preserves other browser cache
entries, launches WebKit on `about:blank`, and repeats the WSL observation.
It requires WSL, apt, Node 24 and the lockfile-matched Playwright version.
The observation remains separate from independent checkpoint certification.

The observation also records a bounded failure category per failed browser.
It distinguishes missing system libraries, a missing browser binary, timeout,
page failure and close failure without including raw error messages or paths.
