# Commercial roadmap — independent of full QA scope

| Package | Earliest track | Evidence/claim boundary | Required access and prerequisites |
|---|---|---|---|
| Public web diagnostics | Existing first-client track | Findings on publicly reachable pages, browser/HTTP and selected non-invasive checks; no complete security or WCAG claim | Public URL, bounded requests, scoped current product proof and existing delivery gate |
| E-commerce journey audit | Existing first-client track | Catalog/cart/pricing/checkout findings in authorized scope; simulated payment clearly labelled | Staging + test account; provider sandbox for real payment claim |
| Web accessibility screening & visual review | 1 | Automated findings plus explicitly reviewed manual criteria; not compliance certificate | Public URL, agreed representative pages, test browser; exact baseline for visual fidelity |
| Web/API functional assurance | 1 | Scoped REST GET/status/schema and supported workflows; expand methods only after qualification | Approved endpoint grant; staging test account for writes/roles |
| SaaS regression and workflow QA | 1–2 | Authenticated tested workflows in expressly supported profile; synthetic demo is not real customer proof | Approved staging, role accounts, test data and cleanup |
| Managed test engineering & release QA | 2 | Requirement/case mapping, repeatable suite, scoped release readiness | Specs, build/CI, authorized staging |
| Source quality and secure engineering | 3 | Static findings, coverage, dependency/secret and code quality in supported languages | Read-only repo plus isolated CI grant for execution |
| API contracts & database/data pipeline quality | 3 | Contract, consistency, migration and data quality; no production writes by default | API/DB access or sanitized snapshot; disposable DB for mutations |
| Performance and security assessment | 3 | Bounded authorized staging load/security checks; explicit excluded scope, no blanket guarantees | Written target/action/time/budget scope, isolated staging; stop limits |
| Reliability and infrastructure readiness | 4 | Controlled recovery, deploy, rollback and config review | Local lab/staging, approved infrastructure read or safe simulation |
| Continuous QA monitoring | 4 | Scheduled approved probes, time-window metrics and findings; not a 24/7 human SLA | Opt-in production read access/monitoring grant, limits and alert ownership |
| Quality management/process assurance | 5 | Internal assessment, traceability, CAPA and improvement evidence, not external certification | Authorized organization process evidence |

Package qualification is independent. A new stage does not block already qualified offers. Current customer authorization and policy remain mandatory for actual work. The platform may advertise or draft scoped offers separately from accepting an engagement; no claim that paid first-client delivery is already certified. No prices invented: service time/infra cost measured first; Digital Product Studio owns prospecting, offers and sales, Workstation owns scope, assessment and evidence. Share only capability IDs/claim envelopes and opt-in engagement metadata, not client secrets or raw reports.
