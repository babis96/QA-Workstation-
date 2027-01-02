# Web, API and SaaS qualification status

The original acceptance criteria remain in design/qa-workstation-2.0/BACKLOG.csv.
The local extensions are candidates for review. The 115 passing automated
non-browser tests are not a percentage of the original acceptance criteria.
No original release gate has been independently certified.

| Original items | Local evidence | Outstanding qualification or implementation |
| --- | --- | --- |
| UQA-101–111 | Profiles, scoped plans, result contracts, isolated fixtures, local rehearsal and rollback controls | Review the original crosswalk and legacy commerce compatibility against the pinned source; independent core gate remains open. |
| UQA-201–204 | Bounded source discovery, canonical and language links, sitemap URL sets, local browser navigation driver | Browser qualification of menus, history, dialogs, consent, carousels, sticky controls and media/downloads remains open. Sitemap indexes are unsupported. |
| UQA-205–208 | Native form boundary generation and scoped Studio scenarios | Custom and multi-step forms, controlled submission and persisted results need browser coverage across the declared engines. |
| UQA-301–312 | Synthetic account, role, CRUD, workflow and business-rule fixtures | Verify rendered role-specific behavior and data grids, notification sinks, real authorized identity handoffs and workflow gates. SSO/MFA require handoff. |
| UQA-401–407 | Versioned requirements and cases, editor, test-ID recorder, exploratory notes and reviewed selector drafts | Browser recording and replay remain unqualified. Shared step libraries, parameter sets and full guided editor coverage need further work. |
| UQA-501–508 | Scoped GET imports, schema checks, structured GraphQL, synthetic event replay, typed database projections and local layer reconciliation | OpenAPI and Postman support only a restricted GET subset. GraphQL and webhooks are local fixtures. Real database engines, authorized integrations and cross-layer convergence require qualification. |
| UQA-601–611, UQA-613 | Responsive and axe drivers, manual accessibility charter, visual comparisons, bounded local capacity, locale snapshots and private file-content checks | Browser and assistive-technology checks, performance waterfalls and interaction distributions, production-like isolated endurance, actual locale switching, file upload/preview/download and notification/recovery lifecycle remain open. |
| UQA-701–713 | Workspace roles, queue, evidence, reports, reviews, delivery, retests and scoped staging grants | Complete and verify release analytics, provider-specific GitHub/GitLab, Jira/Linear/Azure DevOps, collaboration and Figma/Sentry integrations, recurring operations and the full operations gate. |
| UQA-1101–1104 | Local readiness and scoped offer drafts | Managed-service, hosted-platform and release claims need independent evidence and explicit approval. |

Commerce-only UQA-612 and the mobile, AI and desktop qualification phases are
outside this package. The expanded portfolio review UQA-1105 remains outside
this web release.

## Evidence

See verification/web-api-saas-discovery-20270102.json for the latest local
runtime digest, passing checks and blocked browser tests. Local fixtures and
mocked database/staging drivers cannot establish actual external behavior.
