# First-client output audit

The historical 60-route review and 22 additional paths remain unchanged.
The revalidation file records explicit current hashes for changed sources and
adds private portal outputs. The current static inventory is separate from the
historical inventory. A static entry or a passing test does not authorize an
external export.

Run the structural checks and the instrumented named-test witnesses with
the pinned runtime and all three Playwright browsers.

    node scripts/audit-legacy-output-review.mjs --check
    node scripts/audit-legacy-output-review.mjs --run

The runner requires the exact named test and the corresponding entrypoint or
function to be observed. It checks the historical proof separately from the
new portal witnesses. Missing browser engines, skipped tests, changed source
hashes, or unobserved functions remain incomplete. Use the private runtime for
diagnostics and never publish raw coverage, screenshots, traces, or logs.

The current static export inventory records discovery, including paths still
requiring internal review. Review any new exporter and bind its actual positive
and negative tests before changing the inventory. Changes to the historical
register do not constitute independent approval.

The current review overlay can reuse an exact historical witness when the
source and named test still match. New scoped witnesses record an entrypoint or
function and are exercised by the same output audit. To run just these new
witnesses, use the following command.

~~~sh
node scripts/audit-output-execution.mjs --run-current
~~~

The full `--run` audit also executes the historical witnesses. These checks
establish limited execution evidence. Production output and QA-0505 still
require independent review. Browser-dependent witnesses need the pinned
Playwright runtime.
