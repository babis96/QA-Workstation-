#!/usr/bin/env python3
"""Read-only baseline classification and deterministic planning outputs; no native task mutation."""
import csv, json, pathlib, subprocess, hashlib, collections, re
D=pathlib.Path(__file__).resolve().parent
R=D.parent.parent
BASE='a302d638697ba758ee244830ec7fc5a00d497711'
def git(*a): return subprocess.check_output(['git','-C',str(R),*a],text=True).strip()
def gitraw(*a): return subprocess.check_output(['git','-C',str(R),*a])
def rows(p): return [s.split('|') for s in p.read_text().splitlines() if s and not s.startswith('#')]
def write(name,items):
    with (D/name).open('w',newline='') as f:
        w=csv.DictWriter(f,fieldnames=list(items[0])); w.writeheader();w.writerows(items)
def sha(s): return hashlib.sha256(s if isinstance(s,bytes) else s.encode()).hexdigest()
names=dict(QP='Quality Planning',RM='Risk Management',SA='Static Analysis',TM='Test Management',FQ='Functional QA',PE='Performance QA',SE='Security QA',UX='Accessibility & UX',CO='Compatibility QA',DA='Data & API QA',RE='Reliability QA',IN='Infrastructure QA',DM='Defect Management',CM='Compliance',RL='Release Assurance',PQ='Production Quality',EV='Evidence & Reporting',QI='Quality Improvement')
standards=dict(QP='ISO9000 SQA SQUARE',RM='SQA TEST OWASP',SA='SWEBOK SSDF SQA',TM='TEST ISTQB ACTS SQA',FQ='SQUARE TEST ISTQB',PE='SQUARE SRE ISTQB',SE='SEC OWASP SSDF',UX='UX SQUARE TEST',CO='SQUARE TEST ISTQB',DA='SQUARE TEST OWASP',RE='SQUARE SRE SQA',IN='SQA SSDF SRE',DM='TEST ISO9000 SWEBOK',CM='ISO9000 SQUARE SEC PCI UX SQA',RL='SQA TEST SRE',PQ='SRE SQUARE',EV='TEST SQA SQUARE',QI='ISO9000 CMMI SQUARE')
access=dict(PUB='Public URL; bounded non-invasive readings only',DOC='Authorized requirements/process/docs/design/records',AUTH='Authorized dedicated test account; exact roles',STG='Owned lab or approved staging with explicit actions and cleanup',API='Approved endpoint/method/auth grant',SRC='Read-only source snapshot; isolated build/test if approved',DB='Read-only export/test database; writes only in disposable lab',INF='Approved read-only infrastructure snapshot or isolated lab',CI='Approved CI metadata and isolated test job',OPS='Approved production observability read/probe; no fault/load by default')
stage_names={0:'Existing first-client track (unchanged)',1:'Web/API/SaaS service qualification',2:'Quality foundations and test engineering',3:'White-box and deep data/security/performance',4:'Resilience, infrastructure and continuous production quality',5:'Organization-level quality management'}
stage_for=dict(QP=2,RM=2,SA=3,TM=2,FQ=1,PE=3,SE=3,UX=1,CO=1,DA=3,RE=4,IN=4,DM=2,CM=5,RL=4,PQ=4,EV=1,QI=5)
# Exact candidate test files for scoped current UQA code, NOT proof of entire capability.
witness={'requirements-catalog.mjs':'requirements-catalog.test.mjs','contracts.mjs':'core.test.mjs','lifecycle.mjs':'core.test.mjs','studio-library.mjs':'studio-library.test.mjs','data-fixture.mjs':'data-fixture.test.mjs','browser-matrix.mjs':'browser-matrix.test.mjs','forms.mjs':'core.test.mjs','business-spec.mjs':'business.test.mjs','crud-fixture.mjs':'crud.test.mjs','identity-fixture.mjs':'identity-fixture.test.mjs','identity-spec.mjs':'identity-fixture.test.mjs','workflow.mjs':'workflow.test.mjs','workflow-spec.mjs':'workflow-fixture.test.mjs','business-fixture.mjs':'business.test.mjs','visual-library.mjs':'visual-library.test.mjs','responsive-spec.mjs':'responsive.test.mjs','stack-spec.mjs':'stack-fixture.test.mjs','authorized-rest.mjs':'authorized-rest.test.mjs','openapi-draft.mjs':'openapi-draft.test.mjs','graphql-spec.mjs':'graphql.test.mjs','event-fixture.mjs':'events.test.mjs','data-check.mjs':'data-check.test.mjs','stack-fixture.mjs':'stack-fixture.test.mjs','results.mjs':'core.test.mjs','report-export.mjs':'report-export.test.mjs','managed-engagement.mjs':'managed-engagement.test.mjs','studio.mjs':'studio.test.mjs'}
# Verify source bytes and identify candidate test declarations. Test group is independently executed as recorded.
log=(D/'uqa-unit-observation.log').read_text()
assert 'ℹ tests 99' in log and 'ℹ pass 99' in log and 'ℹ fail 0' in log
coverage=[]; tasks=[]; cats=collections.Counter(); ids=set()
foundation=[
('SYS-001','1','Freeze baseline and reuse ledger','Preserve existing native IDs, project hashes and exact capability mapping; inspect candidate source and review historical proofs','No duplicate implementation owner; each existing ID linked or documented as no equivalent','Double mapped or stale source rejected','DOC'),
('SYS-002','1','Shared capability and access registry','Version capability ID, profile, grant, exact actions, environments and limits; extend UQA contracts','Scoped approved capability compiles without changing legacy contracts','Expired revoked unapproved write or altered target rejected','STG'),
('SYS-003','1','Normalized adapter protocol','Define versioned input/output, timeout, cancellation, verdict, evidence and cleanup across existing drivers','Contract harness validates one clean, one defective and one missing prerequisite per adapter','Malformed verdict or unbounded process prevented','STG'),
('SYS-004','1','Evidence and test environment isolation','Use existing private files, reserved runner, artifact receipts, retention and egress guards','Dual-tenant isolated lab, deterministic cleanup and sanitized manifest','Cross-tenant access, budget breach and missing cleanup stop delivery','STG'),
('SYS-005','1','Service qualification and commercial claims registry','Bind support claim to exact build, service envelope, benchmark and current proof; leave original commercial gates unchanged','Each scoped offer produces human-readable allow/hold with reasons','Future scope or synthetic-only evidence cannot certify actual customer','DOC'),
('SYS-006','2','Measurement and standards registry','Freeze scope version, denominators, standards editions, applicable control/risk and evidence contracts','Stable IDs and reproducible weighted and unweighted measures with unknowns','Duplicate row, silent exclusion or zero denominator rejected','DOC'),
('SYS-007','2','Requirement/case/result graph migration','Extend UQA revisioned cases and project store; migrate via reversible projection and preserve original refs','Round-trip old IDs and new requirements, cases, risks, results, findings and releases','Migration failure restores original and never modifies legacy evidence','CI'),
('SYS-008','3','Local lab and adapter qualification harness','Disposable DB/API/browser/service fixture packs; pinned tools and license manifest; no traffic beyond grant','Known clean and defect packs reproduce expected outcomes with capped CPU/RAM','Fault injection outside owned lab, unlicensed tool or missing artifact blocked','STG'),
('SYS-009','4','Read-only telemetry and CI integrations','Versioned opt-in pull/import adapters with secret indirection and time windows','Local fixture shows verified build metrics and alerts in same graph','Expired token, tenant bleed or unapproved production mutation rejected','OPS'),
('SYS-010','5','Full-scope release review','Run capability inventory, proof validation, independent review, exclusion registry and legacy regression','All in-scope capabilities assessed with required technical evidence; unresolved external access separately recorded','Any unmet technical oracle or unreviewed exception prevents full-scope claim','DOC')]
def t(id,phase,domain,title,objective,positive,negative,ac,dep,tool,anchor,baseline,cap):
    return dict(id=id,revision=1,state='PLANNED',phase=phase,priority='P1' if int(phase)<=2 else 'P2',domain=domain,capability_id=cap,owner='unassigned',purpose=title,technical_spec=objective,depends_on=' '.join(dep),acceptance=positive,negative_test=negative,tests=f'{id}:positive; {id}:negative; {id}:missing-prerequisite; {id}:scope-stop; {id}:legacy-regression',evidence=f'{id}/manifest.json + normalized result + command log + fixture/version digest + review receipt',verification='Independent replay against exact SHA; no synthetic-to-live promotion',complexity='M' if ac in ['DOC','PUB','AUTH'] else 'L',resources=access[ac]+'; local fixture; zero spend ceiling',budget_eur=0,standards=standards.get(domain,'SQA TEST'),tool_candidate=tool,reuse_anchor=anchor,baseline=baseline,commercial_value=stage_names[int(phase)],activation='Review existing native/UQA acceptance; reuse or link existing owner before native registration. No effect on first-client gates.')
for i,(source_id,ph,title,obj,pos,neg,ac) in enumerate(foundation):
    id='QAFS-'+source_id[-3:]
    dep=['QAFS-'+foundation[i-1][0][-3:]] if i else []
    if source_id=='SYS-010': dep=['QAFS-009'] # release review follows the distinct service/telemetry foundation
    tasks.append(t(id,ph,'SYS',title,obj,pos,neg,ac,dep,'existing UQA/QBE','', 'NEW_DESIGN',''))
for line in rows(D/'capabilities.psv'):
    d,title,ac,tool,anchor,pos,neg=map(str.strip,line); cats[d]+=1; cid=f'QCAP-{d}-{cats[d]:03}'
    assert cid not in ids; ids.add(cid); anchor='' if anchor=='-' else anchor
    stat='NO_ANCHOR_IDENTIFIED'; digest=''; symbols=''; test=''; found=''
    if anchor:
        raw=gitraw('show',f'{BASE}:{anchor}'); digest=sha(raw); s=raw.decode('utf-8')
        stat='DESIGN_ANCHOR' if anchor.startswith('design/') else 'SOURCE_ANCHOR'
        symbols='; '.join(re.findall(r'(?m)^\s*(?:export\s+)?(?:async\s+)?(?:function|class|def)\s+(\w+)',s)[:8])
        basename=pathlib.Path(anchor).name
        if anchor.startswith('lib/universal-qa/') and basename in witness:
            test='tests/universal-qa/'+witness[basename]; ts=git('show',f'{BASE}:{test}')
            # file declarations that actually appeared in the fresh suite log
            candidates=re.findall(r"\btest\(\s*['\x22]([^'\x22]+)['\x22]",ts)
            found='; '.join(n for n in candidates if '✔ '+n+' (' in log)
            if found: stat='PARTIAL_TEST_WITNESS'
    phase=stage_for[d]
    if d=='DA' and cats[d]<=3: phase=1
    if d=='TM' and cats[d]>=12: phase=3
    if d=='PE' and cats[d]==10: phase=4
    if d=='PE' and cats[d]==1: phase=1
    if d=='SE' and cats[d]==1: phase=1
    if d=='RE' and cats[d]==1: phase=3
    if d=='RL' and cats[d]<=2: phase=2
    dep=['QAFS-005' if phase==1 else 'QAFS-007' if phase==2 else 'QAFS-008' if phase==3 else 'QAFS-009']
    if d=='CM' or d=='QI': dep=['QAFS-009','QAFS-006']
    if d=='FQ' and ac in ['AUTH','STG']: dep+=['QAFS-004']
    tid=f'QF-{len(coverage)+1:03}'
    scope='Inspect and extend current anchor only if gap remains; ' if anchor else 'Implement and qualify a pluggable adapter; '
    objective=scope+f'{title}. Bind explicit expected oracle, profile, access grant, tool/runtime version and result to reviewed evidence. '+f'Access: {access[ac]}. Use {tool} where suitable; qualify licensing and offline availability.'
    coverage.append(dict(capability_id=cid,domain=names[d],title=title,access=ac,tool=tool,standard_keys=standards[d],baseline_state=stat,source_commit=BASE if anchor else '',source_path=anchor,source_text_sha256=digest,source_symbols=symbols,test_file=test,observed_named_tests=found,full_acceptance_verified='false',positive_oracle=pos,negative_oracle=neg,remaining_gap='Qualify complete oracle and all applicable target variations; anchor/test is limited' if anchor else 'Locate equivalent existing implementation or create adapter and qualify',implementation_task=tid,phase=phase))
    tasks.append(t(tid,str(phase),d,title,objective,pos,neg,ac,dep,tool,anchor,stat,cid))
# The native backlog caps direct prerequisites at 100.  The full-scope root is
# the completion gate for all 179 required children; SYS-010 remains a review
# of the whole programme but depends only on the SYS foundation chain.
tasks[9]['depends_on']='QAFS-009'
# Specific capability prerequisites, not release-wide locks. Foundation for stage 1 stays independent of stage 2+.
links={
'QP-002':'QP-001','QP-004':'QP-003','QP-005':'QP-002 RM-001','QP-006':'QP-002','QP-007':'QP-003','QP-008':'QP-003',
'RM-002':'RM-001','RM-003':'RM-001','RM-004':'QP-003','RM-005':'TM-002','RM-006':'RM-001','RM-007':'RM-001','RM-008':'QP-003',
'SA-003':'SA-002','SA-004':'SA-002','SA-005':'QP-004 SA-002','SA-006':'RM-004 SA-002','SA-008':'SA-001','SA-009':'SA-002','SA-010':'QP-004','SA-011':'SA-010',
'TM-002':'TM-001 QP-002','TM-005':'TM-001','TM-006':'TM-001','TM-007':'TM-005','TM-008':'TM-001','TM-010':'TM-009','TM-012':'TM-011','TM-013':'TM-012','TM-014':'TM-006 TM-011','TM-015':'TM-011','TM-016':'TM-011',
'FQ-002':'FQ-001','FQ-005':'FQ-004','FQ-007':'FQ-006','FQ-008':'FQ-007','FQ-009':'FQ-003 FQ-005','FQ-010':'FQ-003 FQ-002','FQ-014':'FQ-002','FQ-015':'FQ-002',
'PE-003':'PE-002','PE-004':'PE-002','PE-005':'PE-002','PE-006':'DA-009','PE-007':'PE-002','PE-008':'PE-002','PE-009':'TM-011','PE-010':'PQ-003',
'SE-002':'FQ-004','SE-003':'FQ-005','SE-004':'RM-004','SE-005':'RM-004','SE-006':'DA-001 SE-003','SE-007':'SA-007','SE-008':'RM-008','SE-009':'RM-004','SE-010':'SE-003 SE-004','SE-011':'SA-008','SE-012':'RM-004 SA-008',
'UX-002':'UX-001','UX-003':'UX-002','UX-004':'UX-001','UX-006':'UX-005','UX-008':'UX-007','UX-009':'UX-001 UX-002 UX-003 UX-004',
'CO-002':'CO-001','CO-003':'CO-001','CO-005':'CO-004','CO-006':'DA-001','CO-007':'CO-001',
'DA-002':'DA-001','DA-003':'DA-001','DA-005':'DA-002','DA-007':'DA-001','DA-010':'DA-009','DA-011':'DA-010','DA-012':'DA-009','DA-013':'DA-009 DA-001','DA-014':'DA-010','DA-015':'DA-009',
'RE-002':'RE-001','RE-003':'RE-002','RE-004':'DA-011','RE-005':'PQ-003','RE-006':'DA-010','RE-007':'RE-001','RE-008':'RE-004 RE-005',
'IN-002':'IN-001','IN-003':'IN-002','IN-004':'IN-001','IN-005':'TM-011','IN-006':'IN-001','IN-007':'IN-005','IN-008':'IN-007 DA-011',
'DM-002':'DM-001','DM-003':'DM-001','DM-004':'DM-003','DM-005':'DM-003','DM-006':'DM-004','DM-007':'DM-003',
'CM-002':'CM-001 QP-001','CM-003':'CM-001 QP-002','CM-004':'CM-001 SE-012','CM-005':'CM-001 FQ-008','CM-006':'CM-001 UX-009','CM-007':'CM-001 RM-008','CM-008':'CM-001 EV-007',
'RL-001':'TM-002','RL-002':'RL-001 RM-005','RL-003':'RL-001 RE-004','RL-004':'IN-005 EV-001','RL-005':'IN-008 PQ-002','RL-006':'RL-003 EV-004',
'PQ-002':'PQ-003','PQ-004':'PQ-003','PQ-005':'PQ-003','PQ-006':'PQ-001 RL-002','PQ-007':'PQ-004 RE-005',
'EV-002':'EV-001','EV-003':'EV-001','EV-004':'EV-002 EV-003','EV-005':'EV-003','EV-006':'EV-001','EV-007':'EV-001 EV-006',
'QI-001':'DM-007 PQ-002','QI-002':'QP-001','QI-003':'DM-006','QI-004':'CM-002','QI-005':'TM-011','QI-006':'QI-005','QI-007':'QI-003 TM-001'}
capability_ids={r['capability_id'].replace('QCAP-',''):r['id'] for r in tasks[10:]}
for task in tasks:
    suffix=task.get('capability_id','').replace('QCAP-','')
    if suffix in links:
        task['depends_on']+=' '+' '.join(capability_ids[x] for x in links[suffix].split())

# topological release review last; linked original backlog searchable candidate titles, not semantic equivalence.
uqa=list(csv.DictReader(git('show',f'{BASE}:design/qa-workstation-2.0/BACKLOG.csv').splitlines()))
native_paths=[p for p in git('ls-tree','-r','--name-only',BASE,'.backlog/tasks').splitlines() if p.endswith('.json')]
native=[json.loads(git('show',f'{BASE}:{p}')) for p in native_paths]
def tokens(s): return set(re.findall(r'[a-z0-9]{4,}',s.lower()))-{'testing','test','quality','existing','review','scope','evidence','implementation','requirements','management'}
for c in coverage:
    key=tokens(c['title'])
    hits=sorted(((len(key & tokens(x['title'])),x['id']) for x in uqa),reverse=True)
    c['candidate_uqa_ids']=' '.join(i for n,i in hits[:4] if n)
    hits=sorted(((len(key & tokens(str(x.get('title','')))),str(x.get('id',x.get('task_id','')))) for x in native),reverse=True)
    c['candidate_native_ids']=' '.join(i for n,i in hits[:4] if n and i)
    c['candidate_mapping_status']='lexical shortlist only; semantic review mandatory'
write('coverage-matrix.csv',coverage); write('master-backlog.csv',tasks)
write('taxonomy.csv',[{k:r[k] for k in ['capability_id','domain','title','access','tool','standard_keys','positive_oracle','negative_oracle','phase']} for r in coverage])
write('standards-traceability.csv',[dict(standard=k,edition=e,official_source=u,scope=s,capabilities=' '.join(r['capability_id'] for r in coverage if k in r['standard_keys'].split()),mapping='Topic-level, not clause-level or certification; verify full text and applicability at activation') for k,e,u,s in rows(D/'standards.psv')])
write('tool-inventory.csv',[dict(tool=x,capabilities=' '.join(r['capability_id'] for r in coverage if r['tool']==x),deployment='Local/adapters first; qualify exact version, license, safe invocation and resource cap before adoption',cost='0 EUR incremental design/fixture target; external hosting/device/tool fee requires separate approval') for x in sorted({r['tool'] for r in coverage})])
write('service-capability-matrix.csv',[dict(access=k,grant=v,capabilities=' '.join(r['capability_id'] for r in coverage if r['access']==k),execution='Explicit scope and expiry; missing required grant BLOCKED, never technical defect solely due to customer access') for k,v in access.items()])
write('dependency-graph.csv',[dict(task_id=r['id'],depends_on=x) for r in tasks for x in r['depends_on'].split()])
by=collections.Counter(r['baseline_state'] for r in coverage)
summary=dict(base=BASE,scope_version='2027-01-02.1',capabilities=len(coverage),tasks=len(tasks),baseline_states=dict(by),domains={names[d]:n for d,n in cats.items()},verified_full=0,full_verification_percent=0,source_or_test_candidate_percent=round(100*(by['SOURCE_ANCHOR']+by['PARTIAL_TEST_WITNESS'])/len(coverage),2),test_witness_percent=round(100*by['PARTIAL_TEST_WITNESS']/len(coverage),2),note='Strict full qualification has not been assessed, zero is a lower bound not measured absence; candidate and scoped witness rates are reproducible audit signals, NOT product completeness.',native_task_count=len(native),native_states=dict(collections.Counter(x.get('state',x.get('status')) for x in native)),uqa_design_count=len(uqa),uqa_unit_observation={'tests':99,'pass':99,'fail':0})
(D/'coverage-summary.json').write_text(json.dumps(summary,indent=2)+'\n')
# Verify DAG, references, no unsafe task mutation.
td={r['id']:r for r in tasks}; assert len(td)==len(tasks)
seen=set(); active=set()
def visit(i):
    if i in seen:return
    assert i not in active and i in td,i
    active.add(i)
    for j in td[i]['depends_on'].split():visit(j)
    active.remove(i);seen.add(i)
for i in td:visit(i)
assert set(r['domain'] for r in coverage)==set(names.values())
assert all(r['implementation_task'] in td for r in coverage)
assert all(r['budget_eur']==0 and r['state']=='PLANNED' and r['negative_test'] and r['acceptance'] for r in tasks)
print(json.dumps(summary,indent=2))
