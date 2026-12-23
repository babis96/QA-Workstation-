"""Model-level routing and persistent aggregate metrics; no network access."""
def rank_models(models, state):
    stats = state.get("model_stats", {})
    def score(model):
        row = stats.get(model, {})
        n = row.get("attempts", 0)
        truncations = row.get("statuses", {}).get("finish-length", 0)
        return (-(row.get("passed", 0) + 1)/(n + 2 + truncations), n)
    return sorted(dict.fromkeys(models), key=lambda m: (*score(m), efficiency_priority(m, state), m))

def record_model(state, event):
    model = event.get("model")
    if not model:
        return
    row = state.setdefault("model_stats", {}).setdefault(model, {"attempts":0,"passed":0,"statuses":{}})
    row["attempts"] += 1
    status = event["status"]
    row["passed"] += int(status == "candidate-pass")
    row["statuses"][status] = row["statuses"].get(status, 0) + 1


def rebuild_stats(state):
    from event_ledger import migrate, merge_ledgers
    migrate(state)
    ledger=merge_ledgers({},state["event_ledger"])
    fresh={}
    for event in ledger.values():
        record_model(fresh,event)
    state["model_stats"]=fresh.get("model_stats",{})
    return state["model_stats"]

def rank_for_task(models, state, task_id, task=None):
    """Prefer untried repairers, then use aggregate model performance."""
    ranked = rank_models(models, state)
    ranked = rank_by_failure_learning(ranked, state, task_id)
    if task is not None:
        ranked = rank_by_profile(ranked, state, task)
    prior = state.get("repairs", {}).get(task_id)
    prior = prior or {}
    attempts = {}
    truncated = set()
    for event in state.get("events", []):
        if event.get("task") == task_id and event.get("model"):
            model = event["model"]
            attempts[model] = attempts.get(model, 0) + 1
            if event.get("status") == "finish-length":
                truncated.add(model)
    return sorted(ranked, key=lambda model: (
        model in truncated, model == prior.get("model"), attempts.get(model, 0)
    ))


def compact_repair_feedback(task_id, state, feedback):
    """After truncation, use the fixed contract instead of verbose prior source."""
    failures = [e for e in state.get("events", []) if e.get("task") == task_id and e.get("status") == "finish-length"]
    if not failures:
        return feedback
    repair = state.get("repairs", {}).get(task_id, {})
    checks = repair.get("checks", [])
    check_summary = ", ".join(str(check)[:120] for check in checks[:8])[:500]
    hint = str(repair.get("failed_case_hint", ""))[:500]
    return ("Previous generation truncated. Write a fresh minimal implementation. "
            "Return only executable Python, no comments, docstrings or explanation. "
            "Failed fixed checks: " + check_summary + ("\nFixed case hint: " + hint if hint else ""))

def task_profile(task):
    """Conservative metadata-based classification; never infer model capability from name."""
    category = task.get("category", "general")
    if category not in {"onboarding", "api", "financial", "security", "reporting", "general"}:
        category = "general"
    complexity = task.get("complexity")
    if complexity not in {"low", "medium", "high"}:
        complexity = estimate_complexity(task)["level"]
    return category + ":" + complexity

def rank_by_profile(models, state, task):
    profile = task_profile(task)
    stats = {}
    for event in state.get("events", []):
        if event.get("profile") != profile or not event.get("model"):
            continue
        row = stats.setdefault(event["model"], [0,0,0])
        row[0] += 1
        row[1] += int(event.get("status") == "candidate-pass")
        row[2] += int(event.get("status") == "finish-length")
    if profile.endswith(":unknown") or not any(r[0]>=2 for r in stats.values()):
        return models
    def score(model):
        n,p,t = stats.get(model,[0,0,0])
        return -(p+1)/(n+2+t)
    return sorted(models,key=score)

def estimate_complexity(task):
    """Deterministic proxy from explicit task contract; not a measured difficulty."""
    import re
    spec = task.get("spec")
    if not isinstance(spec,str) or not spec.strip():
        return {"level":"unknown","score":0,"factors":{}}
    words = len(re.findall(r"\b\w+\b",spec))
    dependencies = task.get("depends_on", [])
    dependency_count = len(dependencies) if isinstance(dependencies,list) else 0
    signals = {
        "integration": r"\b(browser|api|database|integration|multi.service)\b",
        "concurrency": r"\b(concurrency|concurrent|atomic|parallel|race)\b",
        "security": r"\b(authentication|authorization|encryption|tenant isolation)\b",
        "financial": r"\b(rounding|currency conversion|tax calculation|refund)\b",
    }
    factors = {"contract_length":min(3,words//80),"dependencies":min(3,dependency_count)}
    for name,pattern in signals.items():
        factors[name] = 2 if re.search(pattern,spec,re.I) else 0
    score=sum(factors.values())
    return {"level":"high" if score>=6 else "medium" if score>=3 else "low",
            "score":score,"factors":factors}

def assess_task(task, state):
    """Report empirical failure risk separately from heuristic complexity."""
    estimate = estimate_complexity(task)
    profile = task_profile(task)
    outcomes = [e for e in state.get("events", []) if e.get("profile")==profile
                and e.get("status") in {"candidate-pass","candidate-failed-isolated-qa","finish-length"}]
    failures = sum(e["status"]!="candidate-pass" for e in outcomes)
    n = len(outcomes)
    risk = (failures+1)/(n+2) if n>=5 else None
    factors = estimate["factors"]
    sensitive = any(factors.get(k,0) for k in ("security","financial","concurrency"))
    return {"complexity":estimate,"profile":profile,"observations":n,
            "failure_probability":risk,"review_required":sensitive,
            "decomposition_recommended":estimate["level"]=="high" or (risk is not None and risk>=0.6)}

def propose_subtasks(task, state):
    """Only split explicitly supplied contracts; never invent acceptance criteria."""
    assessment = assess_task(task,state)
    if not assessment["decomposition_recommended"]:
        return {"status":"single-task","tasks":[]}
    parts = task.get("parts")
    if not isinstance(parts,list) or len(parts)<2:
        return {"status":"needs-contracts","tasks":[]}
    import re
    ids = set()
    result = []
    previous = list(task.get("depends_on",[]))
    for part in parts:
        if not isinstance(part,dict):
            raise ValueError("invalid part")
        tid = part.get("id","")
        if not isinstance(tid,str) or not re.fullmatch(r"CP-[0-9]{3}",tid) or tid in ids or tid==task.get("id") or tid in previous:
            raise ValueError("invalid subtask id")
        if not all(isinstance(part.get(k),str) and part[k].strip() for k in ("spec","acceptance")):
            raise ValueError("missing explicit contract")
        ids.add(tid)
        result.append({"id":tid,"spec":part["spec"],"acceptance":part["acceptance"],
                       "depends_on":previous,"category":task.get("category","general")})
        previous=[tid]
    return {"status":"review-required","tasks":result,"parent_acceptance_required":True}


def failure_learning(state):
    """Deduplicate historical outcomes; infrastructure errors are not model quality."""
    import json
    events = list(state.get("event_ledger", {}).values()) + state.get("events", [])
    seen = set()
    rows = {}
    for e in events:
        if e.get("status") not in {"candidate-pass","candidate-failed-isolated-qa","finish-length","invalid-python","invalid-content"} or not e.get("model"):
            continue
        key = json.dumps([e.get(k) for k in ("at","task","provider","model","status","candidate_sha256")])
        if key in seen:
            continue
        seen.add(key)
        row = rows.setdefault(e["model"], {"attempts":0,"passes":0,"truncations":0,"failed_checks":{}})
        row["attempts"] += 1
        row["passes"] += int(e["status"]=="candidate-pass")
        row["truncations"] += int(e["status"]=="finish-length")
        for check in set(e.get("failed_checks", [])):
            row["failed_checks"][check] = row["failed_checks"].get(check,0)+1
    for row in rows.values():
        row["quality_proxy"] = (row["passes"]+1)/(row["attempts"]+2+row["truncations"])
    return rows

def rank_by_failure_learning(models,state,task_id):
    rows = failure_learning(state)
    if not any(r["attempts"]>=2 for r in rows.values()):
        return models
    checks = set(state.get("repairs",{}).get(task_id,{}).get("checks",[]))
    def score(model):
        row = rows.get(model,{})
        penalty = sum(row.get("failed_checks",{}).get(c,0) for c in checks)
        return -row.get("quality_proxy",0.5)/(1+0.25*penalty)
    return sorted(models,key=score)


def solution_metrics(source):
    """Static complexity proxies, not a substitute for isolated acceptance QA."""
    import ast
    tree = ast.parse(source)
    nodes = list(ast.walk(tree))
    functions = [n for n in nodes if isinstance(n,(ast.FunctionDef,ast.AsyncFunctionDef))]
    branches = (ast.If,ast.For,ast.AsyncFor,ast.While,ast.IfExp,ast.ExceptHandler,ast.comprehension)
    decisions = sum(isinstance(n,branches) for n in nodes)
    decisions += sum(len(n.values)-1 for n in nodes if isinstance(n,ast.BoolOp))
    return {"source_lines":len([line for line in source.splitlines() if line.strip()]),
            "ast_nodes":len(nodes),"functions":len(functions),
            "decision_points":decisions,"complexity_proxy":len(functions)+decisions}

def compare_solutions(candidates):
    """Compare only candidates that passed the same fixed acceptance contract."""
    eligible = [c for c in candidates if c.get("qa")=="isolated-pass"]
    if len({c.get("contract_sha256") for c in eligible})>1 or any(not c.get("contract_sha256") for c in eligible):
        raise ValueError("incomparable acceptance contracts")
    rows = [{"id":c["id"],**solution_metrics(c["source"])} for c in eligible]
    return sorted(rows,key=lambda r:(r["complexity_proxy"],r["ast_nodes"],r["source_lines"],r["id"]))

def category_effectiveness(state):
    """Report observed outcomes by explicit profile; legacy events remain unknown."""
    rows={}
    seen=set()
    for e in list(state.get("event_ledger",{}).values())+state.get("events",[]):
        if e.get("status") not in {"candidate-pass","candidate-failed-isolated-qa","finish-length","invalid-python","invalid-content"}:
            continue
        key=tuple(e.get(k) for k in ("at","task","provider","model","status","candidate_sha256"))
        if key in seen: continue
        seen.add(key)
        profile=e.get("profile","unknown")
        model=e.get("model")
        if not model: continue
        row=rows.setdefault(profile,{}).setdefault(model,{"attempts":0,"passes":0})
        row["attempts"]+=1
        row["passes"]+=int(e["status"]=="candidate-pass")
    for models in rows.values():
        for row in models.values():
            row["pass_rate"]=row["passes"]/row["attempts"]
    return rows


def model_efficiency(state):
    """Report only comparable, hash-bound measurements; do not infer speed from model name."""
    groups={}
    for tid,receipt in state.get("accepted",{}).items():
        b=receipt.get("benchmark",{})
        if receipt.get("qa")!="isolated-pass" or not receipt.get("model") or not b:
            continue
        if b.get("candidate_sha256")!=receipt.get("sha256") or b.get("contract_sha256")!=receipt.get("contract_sha256"):
            continue
        samples=b.get("samples",[])
        if len(samples)<3:
            continue
        times=[s["elapsed_ns"] for s in samples]
        if min(times)<=0 or max(times)/min(times)>1.5:
            continue
        groups.setdefault(b["contract_sha256"],[]).append({"task":tid,"model":receipt["model"],"elapsed_ns":b["median_elapsed_ns"],"rss_kib":b["median_peak_rss_kib"]})
    return {contract:rows for contract,rows in groups.items() if len({r["model"] for r in rows})>=2}


def efficiency_priority(model,state):
    """Tie-break only; require two shared contracts and consistent Pareto advantage."""
    wins=losses=0
    for rows in model_efficiency(state).values():
        own=[r for r in rows if r["model"]==model]
        others=[r for r in rows if r["model"]!=model]
        if len(own)!=1 or not others: continue
        a=own[0]
        if all(a["elapsed_ns"]<=0.9*b["elapsed_ns"] and a["rss_kib"]<=b["rss_kib"] for b in others):
            wins+=1
        elif any(b["elapsed_ns"]<=0.9*a["elapsed_ns"] and b["rss_kib"]<=a["rss_kib"] for b in others):
            losses+=1
    return -1 if wins>=2 and not losses else 1 if losses>=2 and not wins else 0
