"""Read-only validation of the isolated design. No project imports or network."""
import csv
import json
import re
from pathlib import Path
from graphlib import TopologicalSorter

root = Path(__file__).resolve().parent

def require(test, reason):
    if not test:
        raise ValueError(reason)

def read(name):
    return (root / name).read_text(encoding="utf-8")

with (root / "BACKLOG.csv").open(newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))

sizes = [11, 8, 12, 7, 8, 13, 13, 5, 6, 5, 5]
expected = {f"UQA-{i}{j:02}" for i, size in enumerate(sizes, 1)
            for j in range(1, size+1)}
require(len(rows) == len(expected) == 93, "task count")
require({r["id"] for r in rows} == expected, "missing or duplicate ID")
deps = {}
for r in rows:
    k = r["id"]
    require(len(r) == 13 and None not in r and all(v and v.strip() for key,v in r.items()
            if key != "depends_on"), k + " incomplete")
    require(int(k[4:]) // 100 == int(r["phase"]), k + " phase")
    require(r["state"] == "PLANNED" and r["budget_eur"] == "0", k + " activation")
    require(r["review"] in ("independent","independent + human"), k + " reviewer")
    require(r["priority"] in ("P0","P1","P2") and int(r["revision"]) > 0, k)
    d = r["depends_on"].split()
    require(set(d) <= expected and len(d) == len(set(d)), k + " dependency")
    deps[k] = set(d)
order = list(TopologicalSorter(deps).static_order())
require([k for k in order if not deps[k]] == ["UQA-101"], "entry")
closure = {}
for k in order:
    closure[k] = {k}.union(*(closure[p] for p in deps[k]))
require(closure["UQA-1105"] == expected, "unreachable task")
web = closure["UQA-1104"]
require(all("UQA-"+str(n) not in web for n in (801,901,1001)), "web isolation")
lines = [line.strip("|").split("|") for line in read("COVERAGE.md").splitlines()
         if re.match(r"^\| [A-Za-z]+ \| [0-9]+ ", line)]
require(len(lines) == len({l[0] for l in lines}) == 19, "family count")
for name,count,owner,allocation in lines:
    require(owner.strip() in expected, name)
    require(sum(map(int,re.findall(r"(?:^|,)\s*(\d+)",allocation))) == int(count), name)
require(sum(int(l[1]) for l in lines) == 1950, "template count")
for name in ("README.md","ARCHITECTURE.md","EXPERIENCE.md","COVERAGE.md","RELEASE.md"):
    doc = read(name)
    require(set(re.findall(r"UQA-\d+",doc)) <= expected, name + " references")
    for link in re.findall(r"\]\(([^)]+)\)",doc):
        if "/" not in link:
            require((root/link).is_file(), link)
    for example in re.findall(r"\x60{3}json\n(.*?)\n\x60{3}",doc,re.S):
        json.loads(example)
print(f"Design only: {len(rows)} tasks, {sum(map(len,deps.values()))} edges, "
      f"{len(web)} web scope, {len(lines)} families, 1950 targets. OK")
