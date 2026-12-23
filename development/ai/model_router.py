"""Model-level routing and persistent aggregate metrics; no network access."""
def rank_models(models, state):
    stats = state.get("model_stats", {})
    def score(model):
        row = stats.get(model, {})
        n = row.get("attempts", 0)
        truncations = row.get("statuses", {}).get("finish-length", 0)
        return (-(row.get("passed", 0) + 1)/(n + 2 + truncations), n, model)
    return sorted(set(models), key=score)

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
