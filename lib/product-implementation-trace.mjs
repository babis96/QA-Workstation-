// Static candidate links help locate evidence. They never certify acceptance.
const ident='[A-Za-z_$][A-Za-z0-9_$]*';
const escape=s=>s.replace(/[.*+?^$`{}()|[\]\\]/g,'\\$&');
function check(ok,message){if(!ok)throw Error(message);}
function resolve(from,spec){
 if(!spec.startsWith('.'))return null;
 const parts=from.split('/');parts.pop();
 for(const part of spec.split('/')){
  if(part==='.'||!part)continue;
  if(part==='..'){if(!parts.length)return null;parts.pop();}else parts.push(part);
 }
 return parts.join('/');
}
function exportsOf(text){
 const names=new Set();
 for(const m of text.matchAll(new RegExp('\\bexport\\s+(?:(?:async\\s+)?function|const|let|class)\\s+('+ident+')','g')))names.add(m[1]);
 for(const m of text.matchAll(/module\.exports\s*=\s*\{([^}]+)\}/g))
  for(const item of m[1].split(',')){const n=item.trim().match(new RegExp('^('+ident+')(?:\\s*[:=]|$)'));if(n)names.add(n[1]);}
 return [...names].sort();
}
function bindings(value){
 const result=[],brace=value.match(/\{([^}]*)\}/);
 if(brace)for(const item of brace[1].split(',')){
  const m=item.trim().match(new RegExp('^('+ident+')(?:\\s+(?:as|:)\\s*('+ident+'))?$'));
  if(m)result.push({symbol:m[1],expression:m[2]||m[1]});
 }
 const first=value.trim().match(new RegExp('^(?:\\*\\s+as\\s+)?('+ident+')(?:\\s*,|$)'));
 return {named:result,namespace:first?.[1]||null};
}
const isTest=p=>/\.test\.[cm]?js$/.test(p);
function lineAt(text,index){return text.slice(0,index).split('\n').length;}
function namedCases(text){
 return [...text.matchAll(/^[ \t]*test\((['"])([^\r\n]*?)\1/gm)].map(m=>({offset:m.index,name:m[2]}));
}
export function traceSourcePaths(reviews,gate,inventory,pkg,scoped={suites:[]}){
 const paths=new Set([
  'lib/product-business-rules.mjs','lib/product-discovery-intelligence.mjs',
  'lib/product-report-analysis.mjs','lib/product-local-workflows.mjs',
  'lib/qbe-tenant-queue.cjs','lib/qbe-queued-fixture-plan.mjs',
  'lib/competitive-onboarding.mjs','scripts/qa-local-product-review.mjs',
  'docs/local-product-workflows.md','lib/qbe-recurring.cjs','scripts/qbe-scheduler-tick.mjs','scripts/qbe-schedule-recurring.mjs','scripts/qbe-execute-fixture.mjs','tests/helpers/recurring-consent-fixture.cjs','tests/qbe-orchestrator-live.test.mjs','lib/competitive-improvement.mjs','lib/qbe-improvement.cjs','scripts/qbe-propose-improvements.mjs','lib/ecja-financial-observation.mjs','lib/qbe-domain-control.cjs','scripts/qa-domain-control.mjs','tests/domain-control.test.cjs','tests/helpers/domain-control-fixture.cjs','docs/domain-control-verification.md','tests/evidence-png-browser.test.mjs','tests/private-export-bundle-recovery.test.mjs','lib/evidence-png.cjs','tests/evidence-png-receipt.test.mjs','config/legacy-output-witnesses.json','tests/helpers/output-entry-witness.cjs','lib/private-export-transaction.mjs','tests/private-export-transaction.test.mjs','docs/private-export-recovery.md','lib/output_ci_proof.py','tests/python/test_output_ci_proof.py','tests/ecja-financial-mutation-boundaries.test.mjs','tests/ecja-api-sandbox-boundaries.test.mjs','docs/ecja-local-mutation-boundaries.md','lib/signed-private-artifact.mjs','scripts/export-signed-private-artifact.mjs','tests/signed-private-artifact.test.mjs','docs/signed-private-artifacts.md','lib/private-trace-summary.mjs','scripts/export-signed-trace-summary.mjs','scripts/phase-trace.py','tests/private-trace-summary.test.mjs','tests/private-trace-browser.test.mjs','lib/evidence-receipt.cjs','tests/legacy-output-direct-coverage.test.mjs','tests/helpers/run-legacy-fixture.mjs','tests/legacy-coverage-forwarding.test.mjs','tests/helpers/coverage-child-fixture.cjs','lib/product-implementation-trace.mjs','lib/output-execution-coverage.cjs','scripts/audit-output-execution.mjs','scripts/audit-legacy-output-review.mjs','tests/output-execution-coverage.test.cjs','tests/journey-a11y.spec.ts','tests/helpers.ts','lib/dashboard-command-stream.mjs','lib/dashboard-clipboard.mjs','tests/dashboard-command-privacy.test.mjs','package.json','scripts/phase-eh-live.mjs','dashboard/server.mjs',
  'lib/control-panel-state.mjs','scripts/serve-control-panel.mjs','scripts/run-staging-check.mjs','ui/index.html',
  'lib/dashboard-local-access.mjs','lib/fixture-visual-capture.mjs',
  'tests/private-retest-revisions.test.mjs','lib/qbe-evidence-provenance.cjs',
  'tests/private-signed-package-trust.test.mjs',
  'lib/qbe-intake-history.cjs','lib/qbe-intake-consent.cjs','lib/qbe-store.cjs',
  'scripts/audit-intake-history.mjs','tests/qbe-intake-history.test.cjs','docs/intake-history-verification.md',
  'lib/qbe-work-time.cjs','scripts/qa-work-time.mjs','tests/qbe-work-time.test.cjs','docs/operator-time.md',
  'lib/qbe-live-progress.cjs','lib/fixture-live-server.mjs','lib/fixture-live-restart.mjs',
  'ui/fixture-live.html','ui/fixture-live.js','tests/qbe-live-recovery.test.cjs','docs/fixture-live-recovery.md',
  'tests/qbe-live-screen.test.cjs','lib/client-summary-fields.mjs','tests/qbe-client-summary-fields.test.mjs',
  'lib/runtime-preflight.mjs','tests/qa-pdfdetach-probe.test.mjs',
  'dashboard/report-evidence.mjs','dashboard/report-view.mjs',
  'lib/qa-environment-boundary.mjs','lib/fixture-resource-grants.mjs',
  'tests/qbe-environment-boundary.test.mjs','docs/fixture-environment-boundaries.md',
  'tests/dashboard-local-boundary.test.mjs','tests/fixture-visual-capture.test.mjs',
  'lib/evidence-png.mjs','tests/competitive-private-boundary.test.mjs','scripts/independent_product_audit.py',
  'tests/competitive-exploratory-evidence.spec.mjs','tests/competitive-exploratory-handoff.spec.mjs',
  'scripts/verify_independent_ci.py','tests/python/test_independent_ci.py',
  'lib/qbe-recovery-drill.cjs','scripts/qbe-recovery-drill.mjs','tests/qbe-recovery-drill.test.mjs',
  'scripts/qa-node.sh','scripts/qbe-sqlite-recovery.mjs','tests/legacy-egress-boundary.test.mjs',
  'scripts/qa-repair-webkit.sh','tests/qa-repair-webkit.test.mjs','docs/qa-wsl-webkit-repair.md',
  'scripts/qa-wsl-evidence.mjs','tests/qa-wsl-evidence.test.mjs',
  'lib/wsl_observation_validation.py','scripts/verify-wsl-observation.py',
  'tests/python/test_wsl_observation_validation.py','docs/wsl-runtime-observations.md',
  'lib/client-pdf-structure.mjs','tests/qa-pdf-privacy-structure.test.mjs','docs/client-pdf-privacy.md',
  'lib/fixture-order-scope.cjs','tests/qbe-order-scope.test.mjs',
  'config/product-scoped-gates.json','scripts/verify_scoped_gates.py',
  'tests/qbe-ecja-safety-cases.test.mjs','docs/ecja-local-safety-cases.md',
  'tests/qbe-cli-preflight-stop.test.mjs','scripts/audit_scoped_ci_proofs.py',
  'tests/python/test_scoped_ci_proofs.py','config/product-scoped-ci-proofs.json',
  'lib/client-artifact-privacy.mjs','lib/notify.cjs','lib/public-report-text.mjs',
  "lib/woocommerce-store-readonly.mjs",
  "scripts/inspect-woocommerce-store.mjs",
  "tests/woocommerce-store-readonly.test.mjs",
  "tests/woocommerce-real-installations.test.mjs",
  "scripts/ci-woocommerce-installations.sh",
  "scripts/ci-loopback-forward.py",
  "scripts/seed-woocommerce-fixture.php",
  "scripts/qa-woocommerce.htaccess",
  "tests/source-manifest-extensions.test.mjs",
  "lib/product-gate-attestation.mjs",
  "lib/product-gate-verifier.mjs",
  "scripts/verify-product-gates.mjs",
  "tests/product-gate-attestation.test.mjs",
  "tests/product-dashboard-gates.test.mjs",
  "dashboard/index.html",
  'lib/fixture-stop-monitor.cjs','tests/fixture-stop-monitor.test.mjs',
  'tests/legacy-gate-output.test.mjs','docs/legacy-gate-output.md',
  'lib/visual-mask-policy.mjs','lib/private-artifact-files.mjs','lib/private-comparison-state.mjs','lib/private-visual-evidence.mjs',
  'tests/private-comparison-state.test.mjs','docs/private-visual-and-comparison.md','tests/private-artifact-lock.test.mjs','lib/private-client-reports.mjs','tests/private-client-reports.test.mjs','docs/private-client-reports.md',
  'lib/executed_test_evidence.py','tests/python/test_executed_test_evidence.py',
  'config/product-executed-test-evidence.json','docs/executed-test-evidence.md',
  'lib/legacy-ops-runner.mjs','tests/legacy-operations-boundary.test.mjs','docs/legacy-output-boundaries.md',
  'tests/qa-hub-private.test.mjs','tests/dashboard-private-reports.test.mjs','scripts/check-hub.mjs',
  'lib/qa-result-model.cjs','lib/legacy-result-model.cjs','lib/legacy-failure-cause.cjs',
  'lib/fixture-result-model.cjs','lib/manual-result-model.cjs',
  'lib/signed-fixture-package.mjs','scripts/verify-signed-fixture-package.mjs',
  'tests/signed-fixture-capture.test.mjs','docs/signed-fixture-evidence.md',
  'lib/fixture-hygiene.mjs','lib/evidence-receipt.cjs','scripts/run-hygiene-check.mjs',
  'tests/client-audit-stop.test.mjs','tests/private-screenshot-provenance.test.mjs',
  'tests/helpers/client-audit-privacy-canaries.mjs',
  'tests/fixture-hygiene-tls.test.mjs','tests/qbe-migration-retry.test.cjs',
  'tests/qbe-delivery-boundaries.test.cjs','docs/fixture-evidence-boundary.md',
  'lib/pipeline-proof.mjs','lib/competitive-triage.mjs',
  'report-pdf.mjs','lib/private-render-stage.mjs','tests/private-report-pdf.test.mjs',
  'tests/helpers/fixture-pdf.mjs',
  'tests/private-dashboard-boundary.test.mjs','tests/helpers/prepare-dashboard-fixture.mjs',
  'lib/evidence.cjs','scripts/prune-evidence.mjs','scripts/check-ops.mjs',
  'tests/evidence-pruning.test.cjs',
  'scripts/test-plans.mjs','dashboard/server.mjs','tests/legacy-test-plans.test.mjs',
  'tests/dashboard-fixture-identities.test.mjs',
  'scripts/run-scheduler.mjs','scripts/verify-release-readiness.mjs',
  'scripts/build-client-handoff.mjs','scripts/build-evidence-report.mjs',
  'tests/legacy-scheduler-boundary.test.mjs','tests/legacy-release-readiness.test.mjs',
  'tests/legacy-handoff-inputs.test.mjs',
  'tests/helpers/legacy-pipeline-snapshot.mjs',
  'scripts/intake-client.mjs','scripts/new-engagement.mjs','scripts/pilot-run.mjs',
  'scripts/check-engagement.mjs','scripts/check-pilot-run.mjs',
  'tests/intake-client-scope.test.mjs','tests/legacy-onboarding-boundary.test.mjs',
  'config/wsl-observations/f25b2d1.json','docs/wsl-runtime-observations.md',
  'lib/phase-privacy.mjs','tests/privacy-boundary.test.mjs','scripts/check-history.mjs',
  'scripts/verify-client-report.mjs','scripts/check-checkout.mjs','scripts/check-pricing.mjs',
  'scripts/check-pages-fixture.mjs','scripts/check-competitive-dashboard.test.mjs',
  'tests/helpers/export-privacy-check.mjs','tests/helpers/public-report-canaries.mjs',
  'lib/private-fixture-export.mjs','tests/private-fixture-export.test.mjs',
  'tests/private-fixture-browser.test.mjs','tests/client-report-diagnostics.test.mjs',
  'scripts/shop-proof.mjs','scripts/test-premium-v4.mjs','scripts/check-premium-pdf.mjs',
  'scripts/check-report-excellence.mjs','docs/legacy-output-boundaries.md',
  'lib/comparison-proof.mjs','tests/comparison-proof.test.mjs','scripts/check-retests.mjs',
  'scripts/check-webkit-lifecycle.mjs','scripts/check-ops.mjs','tests/helpers/finding-output-canaries.mjs']);
 for(const review of Object.values(reviews))for(const p of review.artifacts)paths.add(p);
 for(const s of gate.suites)paths.add(s.file);
 for(const s of scoped.suites)paths.add(s.file);
 for(const p of ['lib/qbe-http-archive.cjs','lib/qbe-directory-import.cjs','lib/qbe-fixture-evidence.cjs'])paths.add(p);
 for(const p of ['dashboard/render-localized-premium.mjs','dashboard/premium-journey-projection.mjs',
  'dashboard/premium-priority-projection.mjs','dashboard/premium-structured-findings.mjs','dashboard/journey-evidence.mjs',
  'lib/finding-review-desk.mjs','lib/finding-assessment.mjs',
  'tests/premium-journey-projection.test.mjs','tests/premium-priority-projection.test.mjs','tests/premium-structured-findings.test.mjs',
  'tests/first-client-journey-evidence.test.mjs','tests/first-client-review-desk.test.mjs'])paths.add(p);
 for(const r of inventory)paths.add(r.path);
 for(const command of Object.values(pkg.scripts))
  for(const m of command.matchAll(/\bnode\s+(?:--test\s+)?([A-Za-z0-9_./-]+\.(?:mjs|cjs|js))/g))paths.add(m[1]);
 for(const p of paths)check(/^[A-Za-z0-9_./-]+$/.test(p)&&!p.split('/').includes('..')&&!p.startsWith('/'),'INVALID_SOURCE_PATH '+p);
 return [...paths].sort();
}
function acyclic(ids,edges){
 const visiting=new Set(),done=new Set();
 function visit(id){
  if(done.has(id))return;
  check(!visiting.has(id),'DEPENDENCY_CYCLE '+id);
  visiting.add(id);
  for(const dep of edges(id)){check(ids.has(dep),'UNKNOWN_DEPENDENCY '+id+' '+dep);visit(dep);}
  visiting.delete(id);done.add(id);
 }
 for(const id of ids)visit(id);
}
export function buildImplementationTrace({requirements,reviews,tasks,phaseTasks,sources}){
 const ids=new Set(requirements.map(r=>r.id));
 check(ids.size===200&&requirements.length===200,'REQUIREMENT_COUNT');
 check(Object.keys(reviews).length===200&&Object.keys(tasks).length===200,'REVIEW_TASK_COUNT');
 for(const id of ids)check(reviews[id]&&tasks[id],'MISSING_REVIEW_OR_TASK '+id);
 acyclic(ids,id=>{const r=requirements.find(x=>x.id===id);return r.prerequisite==='none'?[]:[r.prerequisite];});
 const parentIds=Array.from({length:6},(_,i)=>'QA-010'+(i+1));
 check(Object.keys(phaseTasks).length===6&&parentIds.every(id=>phaseTasks[id]?.id===id),'PHASE_PARENT_COUNT');
 const taskIds=new Set([...ids,...parentIds]);
 const allTasks={...tasks,...phaseTasks};
 for(const [id,t] of Object.entries(allTasks))
  for(const dep of t.depends_on)check(taskIds.has(dep),'UNKNOWN_TASK_DEPENDENCY '+id+' '+dep);
 acyclic(taskIds,id=>allTasks[id].depends_on);
 // Include the locally executed result-model components alongside the historical
 // review artifacts. These links remain candidates until their tests run.
 const resultTargets=['lib/qbe-work-time.cjs','lib/qbe-intake-history.cjs','lib/qbe-intake-consent.cjs','lib/qa-result-model.cjs','lib/legacy-result-model.cjs',
  'lib/legacy-failure-cause.cjs','lib/fixture-result-model.cjs','lib/manual-result-model.cjs',
  'dashboard/render-localized-premium.mjs','dashboard/premium-journey-projection.mjs',
  'dashboard/premium-priority-projection.mjs','dashboard/premium-structured-findings.mjs','dashboard/journey-evidence.mjs','lib/finding-review-desk.mjs'];
 const paths=Object.keys(sources).sort(),targets=new Set([...Object.values(reviews).flatMap(r=>r.artifacts),...resultTargets]);
 const files={};
 for(const p of paths){
  const s=sources[p];check(s&&/^[a-f0-9]{64}$/.test(s.sha256),'MISSING_SOURCE '+p);
  const names=/\.[cm]?js$/.test(p)?exportsOf(s.text):[];
  files[p]={sha256:s.sha256,exports:names,links:{}};
 }
 for(const p of targets)check(files[p],'MISSING_REVIEW_ARTIFACT '+p);
 for(const caller of paths){
  if(!/\.[cm]?js$/.test(caller))continue;
  const text=sources[caller].text,imports=[];
  for(const m of text.matchAll(/^[ \t]*import\s+([^;]*?)\s+from\s*['"]([^'"]+)['"]/gm))
   imports.push({binding:m[1],spec:m[2]});
  for(const m of text.matchAll(/\b(?:const|let|var)\s+(\{[^}]*\}|[A-Za-z_$][A-Za-z0-9_$]*)\s*=\s*require\(['"]([^'"]+)['"]\)/g))
   imports.push({binding:m[1],spec:m[2]});
  for(const m of text.matchAll(/\brequire\(['"]([^'"]+)['"]\)\.([A-Za-z_$][A-Za-z0-9_$]*)\s*\(/g))
   imports.push({spec:m[1],direct:m[2],expression:m[0].slice(0,-1).trimEnd()});
  const cases=isTest(caller)?namedCases(text):[];
  for(const imp of imports){
   const target=resolve(caller,imp.spec);
   if(!target||target===caller||!targets.has(target)||!files[target])continue;
   const b=imp.direct?{named:[{symbol:imp.direct,expression:imp.expression}],namespace:null}:bindings(imp.binding);
   const expressions=[...b.named];
   if(b.namespace)for(const symbol of files[target].exports)expressions.push({symbol,expression:b.namespace+'.'+symbol});
   for(const {symbol,expression} of expressions){
    if(!files[target].exports.includes(symbol))continue;
    const rx=new RegExp('(?:^|[^\\w$])'+escape(expression)+'\\s*\\(','g');
    for(const m of text.matchAll(rx)){
     const offset=m.index+m[0].indexOf(expression),line=lineAt(text,offset);
     let entry;
     if(isTest(caller)){
      const c=cases.findLast(v=>v.offset<offset);if(!c)continue;
      entry={path:caller,line,name:c.name};
     }else entry={path:caller,line};
     const link=files[target].links[symbol]??={callerCandidates:[],testCandidates:[]};
     const list=isTest(caller)?link.testCandidates:link.callerCandidates;
     if(!list.some(v=>v.path===entry.path&&(isTest(caller)?v.name===entry.name:v.line===entry.line)))list.push(entry);
    }
   }
  }
 }
 for(const f of Object.values(files))f.links=Object.fromEntries(Object.entries(f.links).sort(([a],[b])=>a<b?-1:a>b?1:0));
 const rows=requirements.map(r=>{
  const review=reviews[r.id],task=tasks[r.id];
  check(new Set(review.artifacts).size===review.artifacts.length,'DUPLICATE_ARTIFACT '+r.id);
  const links=review.artifacts.flatMap(p=>Object.values(files[p].links));
  const hasTest=links.some(l=>l.testCandidates.length);
  const hasPair=links.some(l=>l.testCandidates.length&&l.callerCandidates.length);
  const blocked=review.disposition==='blocked'||task.status==='blocked';
  const acceptance=task.acceptance.find(a=>a.id==='AC2');
  check(acceptance&&typeof acceptance.statement==='string','MISSING_ACCEPTANCE '+r.id);
  const gap=blocked?'Blocked. '+review.reason:
   hasPair?'Static caller and test candidates exist. Independent acceptance remains unverified.':
   hasTest?'A direct test candidate exists. A matching product caller remains unverified.':
   'No direct named test call was found in the inspected sources.';
  const remaining=gap+' AC2: '+acceptance.statement;
  return {id:r.id,phase:r.phase,prerequisite:r.prerequisite,taskStatus:task.status,
   disposition:review.disposition,dependencies:task.depends_on,
   acceptance:task.acceptance.map(a=>({id:a.id,statement:a.statement})),
   artifacts:review.artifacts,plannedChecks:review.checks,reviewReason:review.reason,remaining};
 });
 const summary={requirements:rows.length,blocked:rows.filter(r=>r.remaining.startsWith('Blocked.')).length,
  withStaticCallerAndTest:rows.filter(r=>r.artifacts.some(p=>Object.values(files[p].links).some(l=>l.callerCandidates.length&&l.testCandidates.length))).length,
  independentlyVerified:0};
 return {version:1,scope:'Static candidate references only. Calls and test names are lexical matches, not execution or acceptance proof.',summary,phaseParents:parentIds.map(id=>({id,title:phaseTasks[id].title})),files,rows};
}
