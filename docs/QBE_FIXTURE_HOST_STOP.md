# Shared stop for local fixture runners

A central stop store can coordinate fixture runners that use different data
stores. Create an owner-only directory and initialize its control store once
with an absolute path

```sh
node scripts/qbe-host-stop.mjs initialize /absolute/private/host-stop.sqlite
```

Add the same absolute `hostStopStorePath` to each protected local runner
policy. Each runner opens its own data store and the shared control store.
Only configured, cooperating fixture runners are covered. An absent control
store blocks a configured run. Existing policies without the field retain
their previous behavior.

Stop or resume the configured runners with

```sh
node scripts/qbe-host-stop.mjs stop /absolute/private/host-stop.sqlite
node scripts/qbe-host-stop.mjs resume /absolute/private/host-stop.sqlite
```

`status` reports the stop state and generation. A stop followed immediately
by resume still cancels work that began in the previous generation. A fresh
reservation may run after resume. Active fixture HTTP, TLS and browser
contexts use the stop monitor. Other tools, independent installations and
unconfigured policies are outside this control.
