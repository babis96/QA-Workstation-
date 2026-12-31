#!/usr/bin/env python3
"""Local POSIX reference implementation for Backlog Protocol 1.0."""
import argparse
import contextlib
import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import sys
import subprocess
import stat
import tempfile
import time
import uuid

SCHEMA = json.loads(Path(__file__).with_name("task.schema.json").read_text())
RECEIPT_SCHEMA = SCHEMA["properties"]["result"]["anyOf"][0]["properties"]["receipt"]["anyOf"][0]
MAX_ARTIFACT = 8 * 1024 * 1024
ACTIONS = {"read", "edit", "test", "network", "external_write", "publish"}
RANK = {"self": 0, "independent": 1, "human": 2}
MIN_RANK = {"low": 0, "medium": 1, "high": 2}
IMMUTABLE = {"schema_version", "id", "project", "parent_id", "level", "provenance"}
RUNTIME = {"status", "revision", "worker", "lease", "result", "events"}
PERMISSIONS = "read,edit,test,network,external_write,publish"


class Error(Exception):
    pass


def fail(message):
    raise Error(message)


def strict_pairs(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            fail("duplicate JSON key: " + key)
        result[key] = value
    return result


def parse_json(data):
    def bad_constant(value):
        fail("invalid JSON constant: " + value)
    return json.loads(data, object_pairs_hook=strict_pairs, parse_constant=bad_constant)


def read_json(path):
    return parse_json(Path(path).read_text(encoding="utf-8"))


def canonical(value):
    pending = [value]
    while pending:
        item = pending.pop()
        if type(item) is dict:
            if any(type(k) is not str for k in item):
                fail("JSON object keys must be strings")
            pending.extend(item.values())
        elif type(item) is list:
            pending.extend(item)
        elif type(item) is int:
            if abs(item) > 2**53 - 1:
                fail("protocol integer exceeds safe range")
        elif item is not None and type(item) not in (str, bool):
            fail("protocol JSON permits only integer numbers")
    return json.dumps(value, ensure_ascii=False, sort_keys=True,
                      separators=(",", ":"), allow_nan=False).encode("utf-8")


def digest(value):
    return hashlib.sha256(canonical(value)).hexdigest()


def emit(value):
    print(json.dumps(value, ensure_ascii=False, indent=2, allow_nan=False))


# This checks the subset of JSON Schema used by task.schema.json.
def validate(value, schema, at="$"):
    if "anyOf" in schema:
        for branch in schema["anyOf"]:
            try:
                validate(value, branch, at)
                return
            except Error:
                pass
        fail(at + ": no anyOf match")
    if "oneOf" in schema:
        matches = 0
        for branch in schema["oneOf"]:
            try:
                validate(value, branch, at)
                matches += 1
            except Error:
                pass
        if matches != 1:
            fail(at + ": expected exactly one matching form")
    types = {
        "null": value is None,
        "boolean": type(value) is bool,
        "integer": type(value) is int,
        "number": type(value) in (int, float),
        "string": type(value) is str,
        "array": type(value) is list,
        "object": type(value) is dict,
    }
    if "type" in schema and not types[schema["type"]]:
        fail(at + ": wrong type")
    if "const" in schema and canonical(value) != canonical(schema["const"]):
        fail(at + ": wrong constant")
    if "enum" in schema and not any(canonical(value) == canonical(x) for x in schema["enum"]):
        fail(at + ": invalid choice")
    if type(value) is str:
        if not schema.get("minLength", 0) <= len(value) <= schema.get("maxLength", float("inf")):
            fail(at + ": invalid length")
        if "pattern" in schema and not re.fullmatch(schema["pattern"], value):
            fail(at + ": invalid pattern")
    if type(value) in (int, float):
        if not schema.get("minimum", -float("inf")) <= value <= schema.get("maximum", float("inf")):
            fail(at + ": out of range")
    if type(value) is list:
        if not schema.get("minItems", 0) <= len(value) <= schema.get("maxItems", float("inf")):
            fail(at + ": invalid item count")
        if schema.get("uniqueItems") and len({canonical(x) for x in value}) != len(value):
            fail(at + ": duplicate items")
        if "items" in schema:
            for n, item in enumerate(value):
                validate(item, schema["items"], f"{at}[{n}]")
    if type(value) is dict:
        props = schema.get("properties", {})
        missing = set(schema.get("required", [])) - set(value)
        if missing:
            fail(at + ": missing " + ", ".join(sorted(missing)))
        if schema.get("additionalProperties") is False and set(value) - set(props):
            fail(at + ": unknown fields " + ", ".join(sorted(set(value) - set(props))))
        for key in set(value) & set(props):
            validate(value[key], props[key], at + "." + key)


def artifact_path(root, name):
    p = Path(name)
    if p.is_absolute() or "\\" in name or ".." in p.parts or name in ("", "."):
        fail("artifact path must be relative to project root")
    resolved = (root / p).resolve(strict=True)
    if not resolved.is_relative_to(root) or not resolved.is_file():
        fail("artifact must be a regular file inside project root")
    return resolved


def check_path_syntax(name):
    p = Path(name)
    if p.is_absolute() or "\\" in name or ".." in p.parts or name in ("", "."):
        fail("invalid artifact path: " + name)


def pointer_get(value, pointer):
    if pointer == "":
        return value
    if not pointer.startswith("/"):
        fail("invalid JSON pointer")
    for segment in pointer[1:].split("/"):
        if re.search(r"~(?![01])", segment):
            fail("invalid JSON pointer escape")
        key = segment.replace("~1", "/").replace("~0", "~")
        if type(value) is list:
            if not re.fullmatch(r"0|[1-9][0-9]*", key):
                fail("invalid array index")
            value = value[int(key)]
        elif type(value) is dict:
            value = value[key]
        else:
            fail("JSON pointer cannot descend into scalar")
    return value


def checkpoint(t):
    return bool(t["provenance"] and t["provenance"].get("kind") == "checkpoint")


def legacy(t):
    return bool(t["provenance"] and "phase" in t["provenance"])


def validate_task(t):
    validate(t, SCHEMA)
    canonical(t)
    # Existing task namespaces are preserved when several source backlogs
    # belong to one project.
    if t["parent_id"] is None and not t["required"]:
        fail(t["id"] + ": root must be required")
    if "read" not in t["permissions"]:
        fail(t["id"] + ": read permission must be declared")
    if RANK[t["verification"]] < MIN_RANK[t["risk"]]:
        fail(t["id"] + ": verification is too weak for risk")
    ids = [a["id"] for a in t["acceptance"]]
    if len(set(ids)) != len(ids):
        fail(t["id"] + ": duplicate acceptance IDs")
    for path in [x["path"] for x in t["inputs"]] + t["outputs"]:
        check_path_syntax(path)
    children_checks = 0
    for a in t["acceptance"]:
        c = a["check"]
        if c["kind"] == "children_done":
            children_checks += 1
        else:
            check_path_syntax(c["path"])
        if c["kind"] == "json_equals":
            ptr = c["pointer"]
            if (ptr and not ptr.startswith("/")) or re.search(r"~(?![01])", ptr):
                fail(t["id"] + ": invalid JSON pointer")
    if children_checks > 1 or (t["level"] == 0 and children_checks != 1):
        fail(t["id"] + ": invalid children_done check count")
    if t["level"] == 3 and children_checks:
        fail(t["id"] + ": level 3 cannot have children")
    if t["provenance"]:
        reports = [a["check"] for a in t["acceptance"] if a["check"]["kind"] == "report_pass"]
        if not reports or any(c["path"] != ".backlog/evidence/" + t["id"] + ".json" for c in reports):
            fail(t["id"] + ": imported tasks require their scoped report")
        original = (t["provenance"]["source_description"] if checkpoint(t)
                    else t["provenance"]["original_acceptance"])
        if not any(original in a["statement"] for a in t["acceptance"]):
            fail(t["id"] + ": original acceptance must be preserved")
        if t["verification"] == "self":
            fail(t["id"] + ": imported tasks require independent or human verification")
    state = t["status"]
    if (t["lease"] is not None) != (state == "in_progress"):
        fail(t["id"] + ": lease inconsistent with status")
    if (t["result"] is not None) != (state == "done"):
        fail(t["id"] + ": result inconsistent with status")
    if (t["worker"] is not None) != (state in ("in_progress", "awaiting_verification", "done")):
        fail(t["id"] + ": worker inconsistent with status")
    if t["lease"] and (t["lease"]["actor"] != t["worker"] or
                       t["lease"]["expires_at"] <= t["lease"]["started_at"]):
        fail(t["id"] + ": invalid lease")
    if state == "done":
        r = t["result"]
        if r["mode"] != t["verification"] or [c["id"] for c in r["checks"]] != ids or not all(c["pass"] for c in r["checks"]):
            fail(t["id"] + ": invalid stored result")
        if (r["receipt"] is None) != (r["mode"] == "self"):
            fail(t["id"] + ": receipt inconsistent with verification")
    if len(t["events"]) != t["revision"]:
        fail(t["id"] + ": revision and event count differ")


def child_map(tasks):
    result = {i: [] for i in tasks}
    for t in tasks.values():
        if t["parent_id"] in result:
            result[t["parent_id"]].append(t["id"])
    for ids in result.values():
        ids.sort()
    return result


def edges(t, children, tasks):
    return sorted(set(t["depends_on"]) |
                  {i for i in children[t["id"]] if tasks[i]["required"]})


def validate_graph(tasks):
    projects = set()
    for ident, t in tasks.items():
        validate_task(t)
        if ident != t["id"]:
            fail("filename does not match task ID: " + ident)
        projects.add(t["project"])
    if len(projects) > 1:
        fail("one project per backlog root")
    children = child_map(tasks)
    for t in tasks.values():
        p = t["parent_id"]
        if p is not None:
            if p not in tasks or tasks[p]["level"] + 1 != t["level"]:
                fail(t["id"] + ": missing parent or invalid level")
            if not set(tasks[p]["depends_on"]) <= set(t["depends_on"]):
                fail(t["id"] + ": child must inherit parent prerequisites")
        if any(d not in tasks for d in t["depends_on"]):
            fail(t["id"] + ": missing dependency")
        if legacy(t):
            gate = "QA-010" + str("ABCDEF".index(t["provenance"]["phase"]) + 1)
            if gate not in t["depends_on"]:
                fail(t["id"] + ": missing phase review prerequisite")
            phase = t["provenance"]["phase"]
            if gate not in tasks or tasks[gate]["verification"] == "self" or not any(
                a["check"]["kind"] == "phase_review" and a["check"]["phase"] == phase
                and a["check"]["path"] == ".backlog/reviews/" + phase + ".json"
                for a in tasks[gate]["acceptance"]
            ):
                fail(t["id"] + ": invalid phase review gate")
        if checkpoint(t):
            group = t["provenance"]["group"]
            gate = "QA-02" + f"{int(group):02d}"
            if not t["id"].startswith("FIX-" + group + "-") or gate not in t["depends_on"]:
                fail(t["id"] + ": missing checkpoint review prerequisite")
            if gate not in tasks or tasks[gate]["verification"] == "self" or not any(
                a["check"]["kind"] == "checkpoint_review" and a["check"]["group"] == group
                and a["check"]["path"] == ".backlog/reviews/FIX-" + group + ".json"
                for a in tasks[gate]["acceptance"]
            ):
                fail(t["id"] + ": invalid checkpoint review gate")
        if children[t["id"]] and not any(a["check"]["kind"] == "children_done" for a in t["acceptance"]):
            fail(t["id"] + ": parent needs children_done acceptance")
        if children[t["id"]] and not any(tasks[i]["required"] for i in children[t["id"]]):
            fail(t["id"] + ": parent needs at least one required child")
    # Iterative depth-first traversal avoids recursion in graph validation.
    colors = {}
    for ident in tasks:
        if colors.get(ident) == 2:
            continue
        stack = [(ident, False)]
        while stack:
            node, exiting = stack.pop()
            if exiting:
                colors[node] = 2
                continue
            if colors.get(node) == 1:
                fail("dependency cycle involving " + node)
            if colors.get(node) == 2:
                continue
            colors[node] = 1
            stack.append((node, True))
            stack.extend((d, False) for d in reversed(edges(tasks[node], children, tasks)))


class Project:
    def __init__(self, root):
        self.root = Path(root).resolve(strict=True)
        if not self.root.is_dir():
            fail("root must be a directory")
        self.base = self.root / ".backlog"
        self.directory = self.base / "tasks"

    @contextlib.contextmanager
    def lock(self, exclusive=False):
        self.directory.mkdir(parents=True, exist_ok=True)
        with (self.base / "lock").open("a+b") as lockfile:
            fcntl.flock(lockfile, fcntl.LOCK_EX if exclusive else fcntl.LOCK_SH)
            try:
                yield
            finally:
                fcntl.flock(lockfile, fcntl.LOCK_UN)

    def load(self):
        tasks = {}
        for file in sorted(self.directory.glob("*.json")):
            task = read_json(file)
            if type(task) is not dict or task.get("id") != file.stem:
                fail("invalid task file: " + file.name)
            if type(task.get("revision")) is not int or task["revision"] < 1:
                fail("stored task must have a positive revision: " + file.name)
            tasks[file.stem] = task
        validate_graph(tasks)
        return tasks

    def save(self, task):
        destination = self.directory / (task["id"] + ".json")
        fd, name = tempfile.mkstemp(prefix=".task-", suffix=".tmp", dir=self.directory)
        try:
            with os.fdopen(fd, "wb") as stream:
                stream.write(json.dumps(task, ensure_ascii=False, indent=2, allow_nan=False).encode("utf-8") + b"\n")
                stream.flush()
                os.fsync(stream.fileno())
            os.replace(name, destination)
            directory_fd = os.open(self.directory, os.O_RDONLY)
            try:
                os.fsync(directory_fd)
            finally:
                os.close(directory_fd)
        finally:
            if os.path.exists(name):
                os.unlink(name)


def submission(t):
    previous = dict(t)
    previous.update(status="awaiting_verification", result=None,
                    revision=t["revision"] - 1, events=t["events"][:-1])
    return previous


class Context:
    def __init__(self, project, tasks, now=None, trust_path=None):
        self.root = project.root
        self.tasks = tasks
        self.children = child_map(tasks)
        self.now = int(time.time()) if now is None else now
        self.trust_path = trust_path
        self.done_cache = {}
        self.file_cache = {}
        self.phase_cache = set()

    def file_bytes(self, name):
        if name not in self.file_cache:
            path = artifact_path(self.root, name)
            with path.open("rb") as stream:
                data = stream.read(MAX_ARTIFACT + 1)
            if len(data) > MAX_ARTIFACT:
                fail("artifact exceeds local check size limit")
            self.file_cache[name] = (data, hashlib.sha256(data).hexdigest())
        return self.file_cache[name]

    def prerequisites(self, t):
        ids = edges(t, self.children, self.tasks)
        if any(not self.is_done(i) for i in ids):
            return None
        return [{"id": i, "revision": self.tasks[i]["revision"],
                 "sha256": digest(self.tasks[i])} for i in ids]

    def is_done(self, ident):
        stack = [(ident, False)]
        while stack:
            node, exiting = stack.pop()
            if node in self.done_cache:
                continue
            t = self.tasks[node]
            if t["status"] != "done":
                self.done_cache[node] = False
                continue
            if not exiting:
                stack.append((node, True))
                stack.extend((d, False) for d in edges(t, self.children, self.tasks)
                             if d not in self.done_cache)
                continue
            r = t["result"]
            answer = False
            try:
                previous = submission(t)
                last = t["events"][-1]
                valid_finish = (last["action"] == "finish" and last["actor"] == r["verifier"]
                                and last["at"] == r["at"] and digest(previous) == r["task_hash"])
                prereq = self.prerequisites(t)
                if valid_finish and prereq is not None and prereq == r["prerequisites"]:
                    checks = self.checks(t)
                    answer = all(c["pass"] for c in checks) and checks == r["checks"]
                    if answer and r["mode"] == "self":
                        answer = r["verifier"] == t["worker"]
                    elif answer:
                        historic = Context(Project(self.root), self.tasks,
                                           now=r["at"], trust_path=self.trust_path)
                        historic.done_cache = self.done_cache
                        historic.file_cache = self.file_cache
                        verify_receipt(r["receipt"], previous, historic,
                                       r["verifier"], self.trust_path)
            except (Error, OSError, ValueError, KeyError, TypeError, IndexError):
                answer = False
            self.done_cache[node] = answer
        return self.done_cache[ident]

    def checks(self, t):
        results = []
        for a in t["acceptance"]:
            c = a["check"]
            ok, detail, sha = False, "mismatch", None
            try:
                kind = c["kind"]
                if kind == "children_done":
                    required = [i for i in self.children[t["id"]] if self.tasks[i]["required"]]
                    if required and all(self.is_done(i) for i in required):
                        sha = digest([{"id": i, "revision": self.tasks[i]["revision"],
                                       "sha256": digest(self.tasks[i])} for i in required])
                        ok = True
                    else:
                        detail = "required_children_not_done"
                elif kind == "phase_review":
                    data, sha = self.file_bytes(c["path"])
                    review = parse_json(data.decode("utf-8"))
                    self.validate_phase_review(review, c["phase"])
                    ok = True
                elif kind == "checkpoint_review":
                    data, sha = self.file_bytes(c["path"])
                    self.validate_checkpoint_review(parse_json(data.decode("utf-8")), c["group"])
                    ok = True
                elif kind == "report_pass":
                    data, sha = self.file_bytes(c["path"])
                    report = parse_json(data.decode("utf-8"))
                    self.validate_report(report, t, c["path"])
                    ok = True
                else:
                    data, sha = self.file_bytes(c["path"])
                    if kind == "file_exists":
                        ok = True
                    elif kind == "file_contains":
                        ok = c["text"] in data.decode("utf-8")
                    elif kind == "json_equals":
                        actual = pointer_get(parse_json(data.decode("utf-8")), c["pointer"])
                        ok = canonical(actual) == canonical(c["value"])
                    elif kind == "sha256":
                        ok = sha == c["value"]
                if ok:
                    detail = "ok"
            except (Error, OSError, UnicodeError, ValueError, KeyError, IndexError, TypeError, RecursionError):
                detail = "missing_or_invalid_artifact"
            results.append({"id": a["id"], "pass": ok, "detail": detail, "sha256": sha})
        return results

    def validate_phase_review(self, review, phase):
        cache_key = (phase, digest(review))
        if cache_key in self.phase_cache:
            return
        if not isinstance(review, dict) or set(review) != {"phase", "tasks", "unresolved"}:
            fail("invalid phase review")
        if review["phase"] != phase or review["unresolved"] != []:
            fail("phase review has unresolved items")
        expected = {i: t for i, t in self.tasks.items()
                    if legacy(t) and t["provenance"]["phase"] == phase}
        entries = review["tasks"]
        if not isinstance(entries, dict) or set(entries) != set(expected):
            fail("phase review must cover exactly the imported tasks")
        for ident, t in expected.items():
            item = entries[ident]
            if not isinstance(item, dict) or set(item) != {"spec_hash", "dependency_notes", "checks", "artifacts", "disposition", "reason"}:
                fail("invalid review entry: " + ident)
            if item["spec_hash"] != spec_hash(t) or not isinstance(item["dependency_notes"], str) or not item["dependency_notes"].strip():
                fail("review does not match the current task: " + ident)
            if item["disposition"] not in ("ready", "blocked") or not isinstance(item["reason"], str) or not item["reason"].strip():
                fail("review must state a disposition and reason: " + ident)
            paths = item["artifacts"]
            if not isinstance(paths, list) or len(set(paths)) != len(paths) or any(not isinstance(p, str) or not p for p in paths):
                fail("invalid planned artifacts: " + ident)
            for path in paths:
                check_path_syntax(path)
            if item["disposition"] == "ready" and not paths:
                fail("ready review needs planned artifacts: " + ident)
            checks = item["checks"]
            ids = {a["id"] for a in t["acceptance"] if a["check"]["kind"] == "report_pass"}
            if not isinstance(checks, dict) or set(checks) != ids:
                fail("review must cover each acceptance criterion: " + ident)
            for names in checks.values():
                if not isinstance(names, list) or (item["disposition"] == "ready" and not names) or any(not isinstance(n, str) or not n.strip() for n in names) or len(set(names)) != len(names):
                    fail("review must name distinct checks: " + ident)
        self.phase_cache.add(cache_key)

    def validate_checkpoint_review(self, review, group):
        cache_key = ("FIX-" + group, digest(review))
        if cache_key in self.phase_cache:
            return
        if not isinstance(review, dict) or set(review) != {"group", "tasks", "unresolved"}:
            fail("invalid checkpoint review")
        if review["group"] != group or review["unresolved"] != []:
            fail("checkpoint review has unresolved items")
        expected = {i: t for i, t in self.tasks.items()
                    if checkpoint(t) and t["provenance"]["group"] == group}
        entries = review["tasks"]
        if not isinstance(entries, dict) or set(entries) != set(expected):
            fail("checkpoint review must cover exactly the group")
        for ident, t in expected.items():
            item = entries[ident]
            fields = {"spec_hash", "dependency_notes", "checks", "artifacts",
                      "disposition", "reason", "related_requirements", "mapping_notes"}
            if not isinstance(item, dict) or set(item) != fields:
                fail("invalid checkpoint review entry: " + ident)
            if item["spec_hash"] != spec_hash(t):
                fail("checkpoint specification changed: " + ident)
            if any(not isinstance(item[k], str) or not item[k].strip()
                   for k in ("dependency_notes", "mapping_notes", "reason")):
                fail("checkpoint review needs dependency and mapping decisions: " + ident)
            if item["disposition"] not in ("ready", "blocked"):
                fail("invalid checkpoint disposition: " + ident)
            related = item["related_requirements"]
            if not isinstance(related, list) or len(set(related)) != len(related) or any(
                i not in self.tasks or not legacy(self.tasks[i]) for i in related
            ):
                fail("invalid related requirement: " + ident)
            paths = item["artifacts"]
            if not isinstance(paths, list) or len(set(paths)) != len(paths) or any(
                not isinstance(p, str) or not p for p in paths
            ) or (item["disposition"] == "ready" and not paths):
                fail("invalid checkpoint artifacts: " + ident)
            for path in paths:
                check_path_syntax(path)
            checks = item["checks"]
            ids = {a["id"] for a in t["acceptance"] if a["check"]["kind"] == "report_pass"}
            if not isinstance(checks, dict) or set(checks) != ids:
                fail("checkpoint review must cover each acceptance criterion: " + ident)
            for names in checks.values():
                if not isinstance(names, list) or (item["disposition"] == "ready" and not names) or any(
                    not isinstance(n, str) or not n.strip() for n in names
                ) or len(set(names)) != len(names):
                    fail("invalid checkpoint checks: " + ident)
        self.phase_cache.add(cache_key)

    def validate_report(self, report, t, report_path):
        if not t["provenance"] or not isinstance(report, dict) or set(report) != {"task_id", "source_commit", "artifacts", "runs"}:
            fail("invalid task report")
        commit = report["source_commit"]
        if report["task_id"] != t["id"] or not isinstance(commit, str) or not re.fullmatch(r"[0-9a-f]{40}", commit):
            fail("invalid report identity")
        def git_read(*args):
            try:
                return subprocess.run(["git", "-C", str(self.root), *args], capture_output=True,
                                      timeout=15, check=False)
            except (OSError, subprocess.TimeoutExpired) as exc:
                fail("Git unavailable or timed out: " + str(exc))
        if git_read("merge-base", "--is-ancestor", commit, "HEAD").returncode:
            fail("report commit is not an ancestor of HEAD")
        artifacts = report["artifacts"]
        if not isinstance(artifacts, list) or not 1 <= len(artifacts) <= 64:
            fail("report needs committed artifacts")
        seen = set()
        for artifact in artifacts:
            if not isinstance(artifact, dict) or set(artifact) != {"path", "sha256"}:
                fail("invalid artifact entry")
            path, sha = artifact["path"], artifact["sha256"]
            if not isinstance(path, str) or path in seen or path == report_path or not isinstance(sha, str) or not re.fullmatch(r"[0-9a-f]{64}", sha):
                fail("invalid or duplicate artifact")
            seen.add(path)
            _, actual = self.file_bytes(path)
            if actual != sha:
                fail("working artifact changed")
            obj = commit + ":" + path
            size = git_read("cat-file", "-s", obj)
            if size.returncode or not size.stdout.strip().isdigit() or int(size.stdout) > MAX_ARTIFACT:
                fail("artifact is missing or too large in the source commit")
            blob = git_read("cat-file", "blob", obj)
            if blob.returncode or hashlib.sha256(blob.stdout).hexdigest() != sha:
                fail("artifact does not match source commit")
        if checkpoint(t):
            group = t["provenance"]["group"]
            review_bytes, _ = self.file_bytes(".backlog/reviews/FIX-" + group + ".json")
            review = parse_json(review_bytes.decode("utf-8"))
            self.validate_checkpoint_review(review, group)
        else:
            phase = t["provenance"]["phase"]
            review_bytes, _ = self.file_bytes(".backlog/reviews/" + phase + ".json")
            review = parse_json(review_bytes.decode("utf-8"))
            self.validate_phase_review(review, phase)
        entry = review["tasks"][t["id"]]
        if entry["disposition"] != "ready" or seen != set(entry["artifacts"]):
            fail("report artifacts differ from the approved review")
        expected_names = {n for names in entry["checks"].values() for n in names}
        runs = report["runs"]
        if not isinstance(runs, list) or len(runs) != len(expected_names):
            fail("missing or duplicate run")
        names = set()
        for run in runs:
            if not isinstance(run, dict) or set(run) != {"name", "executed", "failed", "skipped", "log_path", "log_sha256"}:
                fail("invalid run")
            name = run["name"]
            if not isinstance(name, str) or name in names or name not in expected_names:
                fail("run does not match the reviewed check names")
            names.add(name)
            if any(type(run[k]) is not int for k in ("executed", "failed", "skipped")) or run["executed"] < 1 or run["failed"] != 0 or run["skipped"] != 0:
                fail("failed, skipped or unexecuted run")
            _, actual = self.file_bytes(run["log_path"])
            if actual != run["log_sha256"]:
                fail("run log changed")
        if names != expected_names:
            fail("missing run")

    def state(self, t):
        if t["status"] == "done":
            return "done" if self.is_done(t["id"]) else "stale"
        if t["status"] == "in_progress":
            if t["lease"]["expires_at"] > self.now:
                return "in_progress"
        elif t["status"] != "open":
            return t["status"]
        if t["level"] == 0 or any(a["check"]["kind"] == "children_done" for a in t["acceptance"]):
            if not any(self.tasks[i]["required"] for i in self.children[t["id"]]):
                return "needs_split"
        if self.prerequisites(t) is None:
            return "waiting"
        if t["provenance"]:
            try:
                if checkpoint(t):
                    group = t["provenance"]["group"]
                    data, _ = self.file_bytes(".backlog/reviews/FIX-" + group + ".json")
                    review = parse_json(data.decode("utf-8"))
                    self.validate_checkpoint_review(review, group)
                else:
                    phase = t["provenance"]["phase"]
                    data, _ = self.file_bytes(".backlog/reviews/" + phase + ".json")
                    review = parse_json(data.decode("utf-8"))
                    self.validate_phase_review(review, phase)
                if review["tasks"][t["id"]]["disposition"] != "ready":
                    return "needs_review"
            except (Error, OSError, UnicodeError, ValueError, KeyError, TypeError):
                return "needs_review"
        if sum(e["action"] == "claim" for e in t["events"]) >= t["limits"]["attempts"]:
            return "attempt_limit"
        return "ready"


def actor_valid(actor):
    if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_.-]{0,63}", actor):
        fail("invalid actor ID")
    return actor


def permissions_arg(value):
    actions = set(value.split(","))
    if not actions <= ACTIONS or "read" not in actions:
        fail("actions must contain read and only: " + PERMISSIONS)
    return actions


def task_for(tasks, ident):
    if ident not in tasks:
        fail("unknown task: " + ident)
    return tasks[ident]


def require_revision(t, revision):
    if t["revision"] != revision:
        fail(f"revision conflict, current revision is {t['revision']}")


def record(t, actor, action, detail, now):
    t["revision"] += 1
    t["events"].append({"at": now, "actor": actor, "action": action, "detail": detail})


def spec_hash(t):
    return digest({k: v for k, v in t.items() if k not in RUNTIME})


def openssl(*arguments):
    try:
        return subprocess.run(["openssl", *map(str, arguments)], capture_output=True,
                              timeout=15, check=False)
    except (OSError, subprocess.TimeoutExpired) as exc:
        fail("OpenSSL unavailable or timed out: " + str(exc))


def protected_file(value, root, *, secret=False):
    if not value or not Path(value).is_absolute():
        fail("protected verifier file must be absolute")
    file = Path(value)
    try:
        if file.resolve(strict=True) != file:
            fail("protected verifier file cannot use symlinks")
        base = Path(root).resolve(strict=True)
        if file == base or base in file.parents:
            fail("protected verifier files must be outside the worktree")
        parent, info = file.parent.stat(), file.lstat()
        owned = lambda s: s.st_uid == os.getuid()
        if (not stat.S_ISDIR(parent.st_mode) or parent.st_mode & 0o077 or not owned(parent)
                or not stat.S_ISREG(info.st_mode) or info.st_nlink != 1 or not owned(info)
                or info.st_mode & (0o077 if secret else 0o022) or info.st_size > 65536):
            fail("protected verifier file permissions are invalid")
        return file
    except OSError:
        fail("protected verifier file is unavailable")


def trust_entry(trust_path, actor, root):
    if not trust_path:
        fail("a protected --trust file is required")
    trust_file = protected_file(trust_path, root, secret=True)
    config = read_json(trust_file)
    entry = config.get(actor)
    if not isinstance(entry, dict) or set(entry) != {"role", "public_key"}:
        fail("verifier is not configured in trust file")
    role, name = entry["role"], entry["public_key"]
    if role not in ("independent", "human") or not isinstance(name, str):
        fail("invalid verifier configuration")
    key = protected_file(trust_file.parent / name, root)
    if key.parent != trust_file.parent:
        fail("verifier public key must share the protected trust directory")
    der = openssl("pkey", "-pubin", "-in", key, "-outform", "DER")
    if der.returncode or len(der.stdout) != 44 or not der.stdout.startswith(bytes.fromhex("302a300506032b6570032100")):
        fail("trusted public key must be Ed25519")
    return role, key


def unsigned_payload(t, ctx, actor, role, now):
    prereq = ctx.prerequisites(t)
    if prereq is None:
        fail("prerequisites are not currently done")
    checks = ctx.checks(t)
    if not all(c["pass"] for c in checks):
        fail("acceptance checks failed")
    return {"project": t["project"], "task_id": t["id"], "revision": t["revision"],
            "task_hash": digest(t), "prerequisites": prereq, "checks": checks,
            "verifier": actor, "role": role, "at": now}


def sign_payload(payload, private_key):
    with tempfile.TemporaryDirectory() as tmp:
        data = Path(tmp) / "payload"
        data.write_bytes(canonical(payload))
        signed = openssl("pkeyutl", "-sign", "-rawin", "-inkey", Path(private_key).resolve(strict=True),
                         "-in", data, "-passin", "pass:")
        if signed.returncode or len(signed.stdout) != 64:
            fail("signing requires an unencrypted Ed25519 private key")
        return signed.stdout.hex()


def valid_signature(payload, signature, public_key):
    with tempfile.TemporaryDirectory() as tmp:
        data, sig = Path(tmp) / "payload", Path(tmp) / "signature"
        data.write_bytes(canonical(payload))
        sig.write_bytes(bytes.fromhex(signature))
        checked = openssl("pkeyutl", "-verify", "-rawin", "-pubin", "-inkey", public_key,
                          "-in", data, "-sigfile", sig)
        return checked.returncode == 0


def verify_receipt(receipt, t, ctx, actor, trust_path):
    validate(receipt, RECEIPT_SCHEMA)
    role, key = trust_entry(trust_path, actor, ctx.root)
    payload = receipt["payload"]
    if not valid_signature(payload, receipt["signature"], key):
        fail("invalid receipt signature")
    if actor == t["worker"] or payload["verifier"] != actor or payload["role"] != role:
        fail("verifier identity or role mismatch")
    if RANK[role] < RANK[t["verification"]]:
        fail("verifier role is insufficient")
    if not 0 <= ctx.now - payload["at"] <= 3600:
        fail("receipt expired or dated in the future")
    expected = unsigned_payload(t, ctx, actor, role, payload["at"])
    if canonical(expected) != canonical(payload):
        fail("receipt does not match current task, prerequisites or artifacts")


def render(t):
    lines = [f"# {t['id']}  {t['title']}", "",
             f"Revision {t['revision']} | {t['status']} | Level {t['level']} | "
             f"Capability {t['required_capability']} | Risk {t['risk']} | Priority {t['priority']}", "",
             "## Outcome", t["outcome"], "", "## Steps"]
    lines += [f"{i}. {s}" for i, s in enumerate(t["instructions"], 1)]
    lines += ["", "## Scope", "Include"]
    lines += ["- " + s for s in t["scope"]["include"]]
    lines += ["Exclude"]
    lines += ["- " + s for s in t["scope"]["exclude"]] or ["- None"]
    lines += ["", "## Inputs"]
    lines += [f"- {x['path']} — {x['purpose']}" for x in t["inputs"]] or ["- None"]
    lines += ["", "## Outputs"]
    lines += ["- " + s for s in t["outputs"]] or ["- None"]
    lines += ["", "## Acceptance"]
    for a in t["acceptance"]:
        lines += [f"- {a['id']}. {a['statement']}", "  " + json.dumps(a["check"], ensure_ascii=False)]
    lines += ["", "## Assignment",
              "Parent: " + (t["parent_id"] or "None"),
              "Required: " + str(t["required"]),
              "Dependencies: " + (", ".join(t["depends_on"]) or "None"),
              "Actions: " + ", ".join(t["permissions"]),
              f"Limits: {t['limits']['minutes']} min, {t['limits']['attempts']} attempts, "
              f"{t['limits']['max_spend_minor']} {t['limits']['currency']} minor units",
              "Verification: " + t["verification"]]
    if t["events"]:
        last = t["events"][-1]
        lines += ["", "## Last event", f"{last['action']} · {last['actor']} · {last['detail']}"]
    return "\n".join(lines)


def parser():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--root", default=".", help="project root containing .backlog")
    p.add_argument("--trust", help="protected verifier configuration JSON")
    sub = p.add_subparsers(dest="command", required=True)
    sub.add_parser("lint")
    sub.add_parser("status")
    n = sub.add_parser("next")
    n.add_argument("--capability", required=True, type=int, choices=range(4))
    n.add_argument("--actions", default="read")
    n.add_argument("--budget-minor", type=int, default=0)
    n.add_argument("--currency", default="EUR")
    s = sub.add_parser("show")
    s.add_argument("id")
    s.add_argument("--format", choices=("md", "json"), default="md")
    a = sub.add_parser("add")
    a.add_argument("file")
    a.add_argument("--actor", required=True)
    for name in ("claim", "renew", "submit", "release", "block", "unblock",
                 "cancel", "reopen", "amend", "finish"):
        q = sub.add_parser(name)
        q.add_argument("id")
        q.add_argument("--rev", required=True, type=int)
        q.add_argument("--actor", required=True)
        if name == "claim":
            q.add_argument("--capability", required=True, type=int, choices=range(4))
            q.add_argument("--actions", required=True)
            q.add_argument("--seconds", type=int, default=300)
            q.add_argument("--budget-minor", type=int, default=0)
            q.add_argument("--currency", default="EUR")
        if name in ("renew", "submit", "release"):
            q.add_argument("--token", required=True)
        if name == "renew":
            q.add_argument("--seconds", type=int, default=300)
        if name in ("release", "block", "unblock", "cancel", "reopen", "amend"):
            q.add_argument("--reason", required=True)
        if name == "amend":
            q.add_argument("--file", required=True)
        if name == "finish":
            q.add_argument("--receipt")
    c = sub.add_parser("check")
    c.add_argument("id")
    v = sub.add_parser("review-template")
    v.add_argument("phase", choices=list("ABCDEF"))
    v = sub.add_parser("checkpoint-review-template")
    v.add_argument("group", choices=[f"{i:03d}" for i in range(1, 9)])
    a = sub.add_parser("attest")
    a.add_argument("id")
    a.add_argument("--actor", required=True)
    a.add_argument("--private-key", required=True)
    return p


def check_lease(t, actor, token, now):
    lease = t["lease"]
    if t["status"] != "in_progress" or not lease or lease["actor"] != actor or lease["token"] != token:
        fail("lease ownership or token mismatch")
    if lease["expires_at"] <= now:
        fail("lease expired")


def budget_covers(t, amount, currency):
    if amount < 0 or not re.fullmatch(r"[A-Z]{3}", currency):
        fail("invalid worker budget")
    limit = t["limits"]["max_spend_minor"]
    return limit == 0 or (currency == t["limits"]["currency"] and amount >= limit)


def mutate(args, project, tasks, ctx):
    actor = actor_valid(args.actor)
    cmd = args.command
    if cmd == "add":
        t = read_json(args.file)
        validate_task(t)
        if t["status"] != "open" or t["revision"] != 0 or t["events"] or any(t[k] is not None for k in ("worker", "lease", "result")):
            fail("new task must be an unstarted revision 0 template")
        if t["id"] in tasks:
            fail("task already exists")
        if t["parent_id"] is not None:
            parent = task_for(tasks, t["parent_id"])
            if parent["status"] not in ("open", "blocked"):
                fail("parent must be open or blocked before adding a child")
        record(t, actor, "add", "Task created", ctx.now)
        tasks[t["id"]] = t
    else:
        t = task_for(tasks, args.id)
        require_revision(t, args.rev)
        state = t["status"]
        if cmd == "claim":
            if ctx.state(t) != "ready":
                fail("task is not ready")
            if args.capability < t["required_capability"]:
                fail("capability is insufficient")
            if not set(t["permissions"]) <= permissions_arg(args.actions):
                fail("worker actions do not cover task permissions")
            if not budget_covers(t, args.budget_minor, args.currency):
                fail("worker budget does not cover task budget")
            if not 1 <= args.seconds <= 86400:
                fail("lease seconds must be between 1 and 86400")
            t["status"] = "in_progress"
            t["worker"] = actor
            t["lease"] = {"actor": actor, "token": uuid.uuid4().hex,
                          "started_at": ctx.now,
                          "expires_at": ctx.now + min(args.seconds, t["limits"]["minutes"] * 60)}
            detail = f"Capability {args.capability}, actions {args.actions}, budget {args.budget_minor} {args.currency}"
        elif cmd in ("renew", "submit", "release"):
            check_lease(t, actor, args.token, ctx.now)
            if cmd == "renew":
                if not 1 <= args.seconds <= 86400:
                    fail("lease seconds must be between 1 and 86400")
                lease = t["lease"]
                deadline = lease["started_at"] + t["limits"]["minutes"] * 60
                lease["expires_at"] = min(ctx.now + args.seconds, deadline)
                detail = "Lease renewed"
            elif cmd == "submit":
                if ctx.prerequisites(t) is None:
                    fail("prerequisites changed")
                t["status"] = "awaiting_verification"
                t["lease"] = None
                detail = "Submitted for verification"
            else:
                t["status"], t["worker"], t["lease"] = "open", None, None
                detail = args.reason
        elif cmd in ("block", "cancel"):
            if state not in ("open", "in_progress", "awaiting_verification", "blocked"):
                fail("cannot " + cmd + " in current status")
            t["status"] = "blocked" if cmd == "block" else "cancelled"
            t["worker"], t["lease"] = None, None
            detail = args.reason
        elif cmd == "unblock":
            if state != "blocked":
                fail("task is not blocked")
            t["status"] = "open"
            detail = args.reason
        elif cmd == "reopen":
            if state not in ("done", "awaiting_verification", "cancelled"):
                fail("task cannot be reopened in current status")
            t["status"], t["worker"], t["lease"], t["result"] = "open", None, None, None
            detail = args.reason
        elif cmd == "amend":
            if state not in ("open", "blocked"):
                fail("only open or blocked tasks can be amended")
            revised = read_json(args.file)
            validate_task(revised)
            for key in IMMUTABLE | RUNTIME:
                if canonical(revised[key]) != canonical(t[key]):
                    fail("cannot change identity or runtime field: " + key)
            if revised["required"] != t["required"] and t["parent_id"] is not None:
                if tasks[t["parent_id"]]["status"] not in ("open", "blocked"):
                    fail("parent must be open or blocked before changing required")
            previous_hash = spec_hash(t)
            t.update(revised)
            detail = f"{args.reason} | before={previous_hash} after={spec_hash(t)}"
        elif cmd == "finish":
            if state != "awaiting_verification":
                fail("task is not awaiting verification")
            mode = t["verification"]
            receipt = None
            if mode == "self":
                if actor != t["worker"] or args.receipt:
                    fail("self verification must be performed by the worker without a receipt")
            else:
                if not args.receipt:
                    fail("signed receipt required")
                receipt = read_json(args.receipt)
                verify_receipt(receipt, t, ctx, actor, args.trust)
            prereq, checks = ctx.prerequisites(t), ctx.checks(t)
            if prereq is None or not all(c["pass"] for c in checks):
                fail("prerequisites or acceptance checks failed")
            t["result"] = {"at": ctx.now, "verifier": actor, "mode": mode, "task_hash": digest(t),
                           "checks": checks, "prerequisites": prereq, "receipt": receipt}
            t["status"] = "done"
            detail = "Verification passed"
        else:
            fail("unknown mutation")
        record(t, actor, cmd, detail, ctx.now)
    validate_graph(tasks)
    project.save(t)
    emit(t)


def main():
    args = parser().parse_args()
    project = Project(args.root)
    cmd = args.command
    writes = {"add", "claim", "renew", "submit", "release", "block", "unblock",
              "cancel", "reopen", "amend", "finish"}
    with project.lock(exclusive=cmd in writes):
        tasks = project.load()
        ctx = Context(project, tasks, trust_path=args.trust)
        if cmd in writes:
            mutate(args, project, tasks, ctx)
        elif cmd == "lint":
            emit({"valid": True, "tasks": len(tasks)})
        elif cmd == "status":
            emit([{"id": t["id"], "revision": t["revision"], "status": t["status"],
                   "effective": ctx.state(t)} for t in tasks.values()])
        elif cmd == "show":
            t = task_for(tasks, args.id)
            emit(t) if args.format == "json" else print(render(t))
        elif cmd == "next":
            actions = permissions_arg(args.actions)
            if args.budget_minor < 0 or not re.fullmatch(r"[A-Z]{3}", args.currency):
                fail("invalid worker budget")
            ready = [t for t in tasks.values()
                     if t["required_capability"] <= args.capability
                     and set(t["permissions"]) <= actions
                     and budget_covers(t, args.budget_minor, args.currency) and ctx.state(t) == "ready"]
            ready.sort(key=lambda t: (t["priority"], -t["level"], t["id"]))
            if ready:
                print(render(ready[0]))
            else:
                print("No eligible task")
        elif cmd == "check":
            t = task_for(tasks, args.id)
            checks = ctx.checks(t)
            emit({"task_id": t["id"], "checks": checks,
                  "note": "Observation only, does not complete the task"})
            return 0 if all(c["pass"] for c in checks) else 1
        elif cmd == "review-template":
            selected = [t for t in tasks.values() if legacy(t) and t["provenance"]["phase"] == args.phase]
            emit({"phase": args.phase, "unresolved": ["Complete the independent review before signing"],
                  "tasks": {t["id"]: {"spec_hash": spec_hash(t), "dependency_notes": "",
                                      "disposition": "blocked", "reason": "", "artifacts": [],
                                      "checks": {a["id"]: [] for a in t["acceptance"]
                                                 if a["check"]["kind"] == "report_pass"}}
                            for t in selected}})
        elif cmd == "checkpoint-review-template":
            selected = [t for t in tasks.values() if checkpoint(t) and t["provenance"]["group"] == args.group]
            emit({"group": args.group, "unresolved": ["Complete the independent review before signing"],
                  "tasks": {t["id"]: {"spec_hash": spec_hash(t), "dependency_notes": "",
                                      "disposition": "blocked", "reason": "", "artifacts": [],
                                      "related_requirements": [], "mapping_notes": "",
                                      "checks": {a["id"]: [] for a in t["acceptance"]
                                                 if a["check"]["kind"] == "report_pass"}}
                            for t in selected}})
        elif cmd == "attest":
            t = task_for(tasks, args.id)
            actor = actor_valid(args.actor)
            if t["status"] != "awaiting_verification" or t["verification"] == "self":
                fail("task does not require external attestation")
            role, key = trust_entry(args.trust, actor, ctx.root)
            if actor == t["worker"] or RANK[role] < RANK[t["verification"]]:
                fail("verifier identity or role is insufficient")
            payload = unsigned_payload(t, ctx, actor, role, ctx.now)
            key_file = protected_file(args.private_key, ctx.root, secret=True)
            signed = sign_payload(payload, key_file)
            if not valid_signature(payload, signed, key):
                fail("private key does not match the configured verifier")
            emit({"payload": payload, "signature": signed})
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (Error, OSError, ValueError, KeyError, TypeError, RecursionError) as exc:
        print("ERROR:", exc, file=sys.stderr)
        sys.exit(2)
