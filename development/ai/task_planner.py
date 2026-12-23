"""Select pending Atlas tasks, alternating repairs with other work."""
from collections import Counter, deque
from graphlib import CycleError, TopologicalSorter
from event_ledger import migrate


def validated_dependencies(backlog):
    ids = {task["id"] for task in backlog}
    if len(ids) != len(backlog):
        raise ValueError("duplicate task ID")
    graph = {}
    for task in backlog:
        tid = task["id"]
        deps = task.get("depends_on", [])
        if not isinstance(deps, list) or any(not isinstance(dep, str) or dep not in ids for dep in deps):
            raise ValueError("unknown or invalid prerequisite: " + tid)
        if len(set(deps)) != len(deps):
            raise ValueError("duplicate prerequisite: " + tid)
        graph[tid] = tuple(deps)
    try:
        TopologicalSorter(graph).prepare()
    except CycleError as error:
        raise ValueError("cyclic task prerequisites") from error
    return graph


def pending_prerequisites(backlog, state):
    graph = validated_dependencies(backlog)
    accepted = state.get("accepted", {})
    qa_pass = {tid for tid, receipt in accepted.items()
               if isinstance(receipt, dict) and receipt.get("qa") == "isolated-pass"}
    blocked = {}
    for tid, deps in graph.items():
        missing = [dep for dep in deps if dep not in qa_pass]
        if tid not in accepted and missing:
            blocked[tid] = missing
    return blocked


def plan(backlog, state):
    backlog = expand_reviewed_tasks(backlog, state)
    blocked = pending_prerequisites(backlog, state)
    accepted = state.get("accepted", {})
    events = migrate(state).get("event_ledger", {}).values()
    attempts = Counter()
    latest = None
    for event in events:
        if not event.get("task"):
            continue
        attempts[event["task"]] += 1
        if latest is None or event.get("at", "") > latest.get("at", ""):
            latest = event

    repairs = deque()
    other = deque()
    for task in sorted(backlog, key=lambda item: attempts[item["id"]]):
        tid = task["id"]
        if tid in accepted or tid in blocked or task.get("planning_blocked"):
            continue
        if task.get("parts") and not task.get("decomposition_approved"):
            continue
        if task.get("risk_review_required") and not task.get("risk_review_approved"):
            continue
        queue = repairs if state.get("repairs", {}).get(tid) else other
        queue.append(task)

    first, second = repairs, other
    if latest and latest.get("role") == "repair":
        first, second = other, repairs
    ordered = []
    while first or second:
        if first:
            ordered.append(first.popleft())
        if second:
            ordered.append(second.popleft())
    return ordered

def expand_reviewed_tasks(backlog, state):
    from model_router import assess_task, propose_subtasks
    validated_dependencies(backlog)
    expanded = []
    for original in backlog:
        task = dict(original)
        assessment = assess_task(task,state)
        task["risk_review_required"] = assessment["review_required"]
        if assessment["decomposition_recommended"] and task.get("id") not in state.get("accepted",{}):
            proposal = propose_subtasks(task,state)
            if proposal["status"] != "review-required" or task.get("decomposition_approved") is not True:
                task["planning_blocked"] = True
            else:
                children = proposal["tasks"]
                expanded.extend(children)
                task["depends_on"] = list(dict.fromkeys(task.get("depends_on",[]) + [c["id"] for c in children]))
                task["parent_acceptance_required"] = True
        expanded.append(task)
    validated_dependencies(expanded)
    return expanded
