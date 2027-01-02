import csv,json,pathlib,subprocess
D=pathlib.Path(__file__).resolve().parent
def read(n):return list(csv.DictReader((D/n).open()))
c=read('coverage-matrix.csv'); t=read('master-backlog.csv'); e=read('dependency-graph.csv')
assert len(c)==169 and len({r['domain'] for r in c})==18
assert len(t)==179 and len({r['id'] for r in t})==179
assert len({r['capability_id'] for r in c})==169
m={r['id']:r for r in t}; assert all(r['implementation_task'] in m for r in c)
assert all(r['budget_eur']=='0' and r['state']=='PLANNED' and r['acceptance'] and r['negative_test'] and r['evidence'] for r in t)
assert all(r['full_acceptance_verified']=='false' for r in c)
assert all(a['task_id'] in m and a['depends_on'] in m for a in e)
assert {(r['id'],v) for r in t for v in r['depends_on'].split()}=={(r['task_id'],r['depends_on']) for r in e}
def visit(x,active,done):
 if x in done:return
 assert x not in active
 active.add(x)
 for y in m[x]['depends_on'].split():visit(y,active,done)
 active.remove(x);done.add(x)
done=set()
for x in m:visit(x,set(),done)
assert len(done)==len(t)
assert all(r['id']=='QAFS-010' or 'QAFS-010' not in r['depends_on'].split() for r in t)
assert {r['id'] for r in t[:10]}=={f'QAFS-{i:03}' for i in range(1,11)}
assert {r['id'] for r in t[10:]}=={f'QF-{i:03}' for i in range(1,170)}
assert all(r['standard_keys'] for r in c)
required=['MASTER-PLAN.md','CURRENT-STATE-AUDIT.md','ARCHITECTURE.md','COMMERCIAL-ROADMAP.md','GAP-ANALYSIS.md','VERIFICATION.md','RESOURCE-COST.md','standards-traceability.csv','tool-inventory.csv','service-capability-matrix.csv','branch-inventory.csv']
assert all((D/p).is_file() for p in required)
print('PASS: 169 capabilities, 179 planned tasks, 18 domains, valid acyclic dependency graph, zero budget, independent full-scope gate, all required deliverables.')
