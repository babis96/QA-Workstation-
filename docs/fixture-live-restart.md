# Restarting a local fixture run

The live view can stop a run and start a separately approved read-only run.
The new run starts from the beginning with a new run ID. It does not resume an
uncertain action or reuse the original approval.

Start the live view with the current configuration, the new configuration and
the new policy. The process also needs the current policy in
`QBE_LOCAL_POLICY`.

```bash
node scripts/phase-eh-live.mjs --run /private/old.json /private/new.json /private/new-policy.json
```

Use `--watch` instead of `--run` to monitor an existing run without starting it.
Each configuration and policy must be a private local file. The new configuration
must set `restartOf` to the original scope. Both runs must use the same tenant,
order, target, cases and viewport list, with different run IDs. The new scope
requires its own valid policy, intake and execution approval where applicable.
Only local fixture GET grants are accepted. Cookie decisions and journey
transitions are excluded from restart.

Stop the original run first if it is still running. A failed or stopped run can
then start the new approved run from the live view. A running, completed or
already restarted scope is rejected. The old execution grant is revoked before
the new run begins. Stopping the parent live view also stops its child session.
