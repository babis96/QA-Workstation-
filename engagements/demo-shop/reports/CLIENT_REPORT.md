# Client Audit: Demo Shop

- **Decision:** **GO WITH CONDITIONS**
- **Blockers:** 0 | **Conditions:** 1

|ID|Status|Impact|HTTP|ms|Details|
|---|---|---|---:|---:|---|
|API-PRODUCT|**WARN**|CONDITION|200|157|miss=content-security-policy,strict-transport-security,x-content-type-options,x-frame-options,referrer-policy|
|API-LIST|**PASS**|HEALTHY|200|45|items=3|
|API-404|**PASS**|HEALTHY|200|47|404check|
