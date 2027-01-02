# Resources and costs — no paid commitment
All design tasks have €0 incremental spend ceiling. Estimates below are planning envelopes, not measured prices or promises. Existing computer/network costs excluded; free tiers may change. Pin exact tool licenses/version at activation and avoid paid/proprietary modules unless approved.
| Workload | Start envelope | Approach |
|---|---|---|
| Static and metadata | 1 worker, 0.5–1 GiB | Incremental changed files, bounded JSON logs |
| Browser | 1 engine at a time, 1–2 GiB/headless worker | Sequential matrices; shared bounded request/page/byte budget |
| Local API/DB | 1 service + 1 worker, 0.5–1.5 GiB | SQLite first, disposable PostgreSQL when available |
| Performance | single local generator and small capped lab | Measure generator saturation, bounded duration and concurrency; no external load without authorization |
| Container/chaos | one service group at a time, 2–4 GiB target | Larger labs deferred to suitable authorized hardware; no privileged production fault |
| Source formal/fuzz | opt-in CPU/time/memory quotas | bounded proof depth/corpus; timeout = inconclusive |
| Monitoring | low-frequency approved probes; bounded retention | local DB rollups; no hosted always-on guarantee |
Use actual RAM/disk free-space probe before dispatch; queue according to measured budgets; max one heavy job on constrained WSL, on-demand tools/cache, preserve external drive privacy. CI free allowance verified before jobs; no purchase, billing or auto scaling without explicit approval. Customer-controlled sandbox, physical device matrix, hosted always-on monitoring and specialized paid standards access are distinct service prerequisites; offer only supported alternatives, otherwise quote separately after approval. Cost estimate for an engagement = observed labor time × chosen rate + actual compute/storage/network + approved external license + contingency; no invented customer savings.
