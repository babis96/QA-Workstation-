"""Trusted local adapter. No network or provider execution occurs here.

The caller supplies the existing worker's atomic reservation and verification
functions. A package hash is an integrity check, never an authorization token.
"""
import importlib.util
import json
from pathlib import Path
import re
import subprocess
import sys
import time

from . import budget, compiler, context, profiles

ROOT = Path(__file__).resolve().parents[2]


def protocol(root):
    spec = importlib.util.spec_from_file_location("prompter_backlog_protocol", Path(root) / ".backlog/backlog.py")
    mod = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = mod
    spec.loader.exec_module(mod)
    return mod


def authorize(project, tasks, ident, *, actor=None, lease_token=None, capability=3, actions=None):
    bp = protocol(project.root)
    task = tasks[ident]
    ctx = bp.Context(project, tasks)
    actions = set(actions or [])
    if not actions <= bp.ACTIONS or not set(task["permissions"]) <= actions:
        raise ValueError("ACTIONS_DENIED")
    if type(capability) is not int or capability < task["required_capability"] or capability > 3:
        raise ValueError("CAPABILITY_DENIED")
    state = ctx.state(task)
    if state == "ready" and actor is None and lease_token is None:
        mode = "ready"
    elif state == "in_progress" and actor and lease_token:
        bp.check_lease(task, actor, lease_token, int(time.time()))
        if ctx.prerequisites(task) is None:
            raise ValueError("STALE_PREREQUISITES")
        mode = "claimed"
    else:
        raise ValueError("TASK_INELIGIBLE")
    if task["level"] < 2:
        raise ValueError("PLANNING_TASK_NOT_EXECUTABLE")
    return task, {"task_id": ident, "revision": task["revision"], "spec_hash": bp.spec_hash(task),
                  "state": mode, "allowed_actions": sorted(actions), "capability": capability}


def git_read(root, *args):
    return subprocess.check_output(["git", "-C", str(root), *args], stderr=subprocess.PIPE)


def collect(root, task, requests, forbidden=()):
    if not requests:
        return []
    revision = git_read(root, "rev-parse", "HEAD").decode().strip()
    out, seen = [], set()
    for request in requests:
        if set(request) - {"path", "start", "end", "optional", "priority", "max_bytes"}:
            raise ValueError("CONTEXT_REQUEST_FIELDS")
        item = context.select_excerpt(root, task["inputs"], request["path"], request["start"],
                                      request["end"], revision, optional=request.get("optional", False),
                                      priority=request.get("priority", 0), max_bytes=request.get("max_bytes", 8192),
                                      forbidden=forbidden)
        key = (item["path"], tuple(item["lines"]))
        if key in seen:
            raise ValueError("DUPLICATE_CONTEXT")
        seen.add(key)
        committed = git_read(root, "show", revision + ":" + item["path"])
        import hashlib
        if hashlib.sha256(committed).hexdigest() != item["file_sha256"]:
            raise ValueError("CONTEXT_NOT_COMMITTED")
        out.append(item)
    return out


def prepare(root, ident, *, profile, tool_mode, task_class, limits, requests=(),
            actor=None, lease_token=None, capability=3, actions=(), attempt_id=None,
            language=None, tool_declarations=()):
    bp = protocol(root)
    project = bp.Project(root)
    with project.lock():
        tasks = project.load()
        task, auth = authorize(project, tasks, ident, actor=actor, lease_token=lease_token,
                               capability=capability, actions=actions)
        profiles.require_eligible(task, profile, tool_mode=tool_mode, task_class=task_class, language=language)
        auth["tools_approved"] = tool_mode == "local"
        names = set()
        for tool in tool_declarations:
            if (not isinstance(tool, dict) or set(tool) != {"name", "action", "parameters"}
                    or not isinstance(tool["name"], str) or not tool["name"].isidentifier()
                    or tool["name"] in names or not isinstance(tool["parameters"], dict)
                    or tool["action"] not in task["permissions"] or tool_mode != "local"):
                raise ValueError("TOOL_DECLARATION_DENIED")
            names.add(tool["name"])
        excerpts = collect(root, task, requests, forbidden=(lease_token,))
        # Tool schemas are supplied by the actual adapter, never by task text.
        def compile_payload(items):
            return compiler.compile_task(task, auth, profile_version=profile["version"],
                                         adapter_version=profile["adapter_version"], context=items,
                                         attempt_id=attempt_id, tools=tool_declarations)
        package, plan, _ = budget.fit_context(compile_payload, excerpts, profile, **limits)
        package["manifest"]["budget"] = plan
        package["manifest"]["task_class"] = task_class
        package["manifest"]["tool_mode"] = tool_mode
        package["manifest_hash"] = compiler.digest(package["manifest"])
        return package


def reserve_dispatch(root, ident, *, reserve, **options):
    """Rebuild from trusted inputs and atomically reserve via the existing worker.

    reserve receives an idempotency key and budget. It must return
    {"reservation_id": str, "new": True} only for a newly admitted attempt.
    The caller must enforce the same permissions and recheck the lease at dispatch.
    """
    if (not callable(reserve) or not options.get("actor") or not options.get("lease_token")
            or not isinstance(options.get("attempt_id"), str)
            or not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_.-]{0,95}", options["attempt_id"])):
        raise ValueError("DISPATCH_AUTH_REQUIRED")
    package = prepare(root, ident, **options)
    m = package["manifest"]
    if not m["dispatchable"]:
        raise ValueError("DISPATCH_AUTH_REQUIRED")
    key = compiler.digest({k: m[k] for k in ("task_id", "task_revision", "spec_hash", "attempt_id")})
    receipt = reserve(key, dict(m["budget"]))
    if (not isinstance(receipt, dict) or receipt.get("new") is not True
            or not isinstance(receipt.get("reservation_id"), str)
            or not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_.-]{0,95}", receipt["reservation_id"])):
        raise ValueError("RESERVATION_DENIED_OR_DUPLICATE")
    compiler.reject_secrets(receipt["reservation_id"], (options["lease_token"],))
    # Recheck after the reservation. A failed recheck must be settled by the caller.
    refreshed = prepare(root, ident, **options)
    if refreshed != package:
        raise ValueError("STALE_AFTER_RESERVATION")
    package["manifest"]["reservation"] = receipt["reservation_id"]
    package["manifest_hash"] = compiler.digest(package["manifest"])
    return package


def normalize_result(result, task):
    if (not isinstance(result, dict) or set(result) != {"status", "summary", "artifacts", "checks"}
            or result["status"] not in ("submitted", "blocked", "failed")
            or not isinstance(result["summary"], str) or len(result["summary"]) > 2000
            or not isinstance(result["artifacts"], list) or not isinstance(result["checks"], list)
            or len(result["artifacts"]) > 64 or len(result["checks"]) > 64
            or not all(isinstance(x, str) for x in result["artifacts"] + result["checks"])):
        raise ValueError("RESULT_SCHEMA_INVALID")
    compiler.reject_secrets(result, ((task.get("lease") or {}).get("token"),))
    outputs = [context.safe_path(p) for p in task["outputs"]]
    for path in result["artifacts"]:
        context.safe_path(path)
        if not any(path == p or path.startswith(p + "/") for p in outputs):
            raise ValueError("RESULT_PATH_DENIED")
    if len(set(result["artifacts"])) != len(result["artifacts"]):
        raise ValueError("DUPLICATE_ARTIFACT")
    if (len(set(result["checks"])) != len(result["checks"])
            or not set(result["checks"]) <= {a["id"] for a in task["acceptance"]}):
        raise ValueError("RESULT_CHECKS_DENIED")
    return dict(result, verification="pending")
