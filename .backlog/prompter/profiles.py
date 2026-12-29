"""Versioned model profiles. Unknown revisions receive read-only capability."""
import json
from pathlib import Path

REGISTRY = Path(__file__).with_name("profiles.json")
ACTIONS = {"read", "edit", "test", "network", "execute"}
CLASSES = {"lookup", "transform", "code", "analysis"}


def validate_profile(p):
    required = {"version", "provider", "model", "model_revision", "adapter_version",
                "capability", "tool_modes", "actions", "task_classes", "languages",
                "context_tokens", "input_tokens", "output_tokens", "structured_output",
                "observations"}
    if not isinstance(p, dict) or set(p) != required:
        raise ValueError("INVALID_PROFILE_FIELDS")
    if any(not isinstance(p[k], str) or not p[k] for k in
           ("version", "provider", "model", "model_revision", "adapter_version")):
        raise ValueError("INVALID_PROFILE_IDENTITY")
    if type(p["capability"]) is not int or p["capability"] not in range(4):
        raise ValueError("INVALID_PROFILE_CAPABILITY")
    for key, allowed in (("tool_modes", {"none", "local"}), ("actions", ACTIONS),
                         ("task_classes", CLASSES)):
        v = p[key]
        if not isinstance(v, list) or not v or len(set(v)) != len(v) or not set(v) <= allowed:
            raise ValueError("INVALID_PROFILE_" + key)
    if not isinstance(p["languages"], list) or not all(isinstance(x, str) and x for x in p["languages"]):
        raise ValueError("INVALID_PROFILE_LANGUAGES")
    for k in ("context_tokens", "input_tokens", "output_tokens"):
        if type(p[k]) is not int or p[k] < 1:
            raise ValueError("INVALID_PROFILE_LIMIT")
    if p["input_tokens"] > p["context_tokens"] or p["output_tokens"] > p["context_tokens"]:
        raise ValueError("INVALID_PROFILE_LIMIT")
    if type(p["structured_output"]) is not bool or not (p["observations"] is None or isinstance(p["observations"], dict)):
        raise ValueError("INVALID_PROFILE_OBSERVATIONS")
    return p


def load_profiles(path=REGISTRY):
    data = json.loads(Path(path).read_text(encoding="utf-8"))
    if data.get("schema") != "qa-prompt-profiles-v1":
        raise ValueError("INVALID_PROFILE_REGISTRY")
    profiles = [validate_profile(p) for p in data["profiles"]]
    keys = [(p["provider"], p["model"], p["model_revision"]) for p in profiles]
    if len(set(keys)) != len(keys) or len({p["version"] for p in profiles}) != len(profiles):
        raise ValueError("DUPLICATE_PROFILE")
    return profiles


def resolve_profile(provider, model, revision, profiles=None):
    for p in load_profiles() if profiles is None else profiles:
        validate_profile(p)
        if (p["provider"], p["model"], p["model_revision"]) == (provider, model, revision):
            return dict(p)
    return {
        "version": "unknown-readonly-v1", "provider": "unknown", "model": "unknown",
        "model_revision": "unknown", "adapter_version": "neutral-v1", "capability": 0,
        "tool_modes": ["none"], "actions": ["read"], "task_classes": ["lookup", "transform"],
        "languages": [], "context_tokens": 4096, "input_tokens": 3072, "output_tokens": 512,
        "structured_output": False, "observations": None,
    }


def require_eligible(task, profile, *, tool_mode, task_class, language=None):
    validate_profile(profile)
    if (profile["capability"] < task["required_capability"]
            or tool_mode not in profile["tool_modes"]
            or task_class not in profile["task_classes"]
            or not set(task["permissions"]) <= set(profile["actions"])
            or (tool_mode == "none" and set(task["permissions"]) - {"read"})
            or (language is not None and language not in profile["languages"])
            or not profile["structured_output"]):
        raise ValueError("PROFILE_INELIGIBLE")
    return True
