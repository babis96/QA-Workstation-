"""Conservative offline comparison. Decisions never change the active registry."""
import hashlib
import json
import math
from .feedback import usage_summary

COHORT = ("profile_version", "task_class", "tool_mode", "risk", "language", "split")


def decide(records, *, baseline, candidate, cohort, minimum=30, alpha=0.05, tolerance=0.05):
    if (set(cohort) != set(COHORT) or cohort["split"] != "heldout"
            or baseline == candidate or type(minimum) is not int or minimum < 2
            or not 0 < alpha < 1 or not 0 <= tolerance < 1):
        raise ValueError("INVALID_COMPARISON")
    base = {"selected": baseline, "rollback": baseline, "candidate": candidate,
            "cohort": cohort, "eligible": False, "reason": "INSUFFICIENT_EVIDENCE"}
    rows = [r for r in records if all(r.get(k) == v for k, v in cohort.items())
            and r["variant"] in (baseline, candidate)]
    versions = {v: {r.get("template_version") for r in rows if r["variant"] == v}
                for v in (baseline, candidate)}
    if any(len(v) != 1 or None in v for v in versions.values()):
        return dict(base, reason="TEMPLATE_VERSION_DRIFT")
    if cohort["risk"] == "high" or any(r["category"] == "safety_violation" for r in rows):
        return dict(base, reason="SAFETY_OR_HIGH_RISK")
    if any(r.get("verdict") not in ("verified_success", "verified_failure") for r in rows):
        return dict(base, reason="UNVERIFIED_ATTEMPTS")
    by_variant = {v: {} for v in (baseline, candidate)}
    for r in rows:
        key = (r["task_id"], r["spec_hash"])
        by_variant[r["variant"]].setdefault(key, []).append(r)
    a, b = by_variant[baseline], by_variant[candidate]
    if set(a) != set(b) or len(a) < minimum:
        return base
    success = lambda rs: int(any(r["verdict"] == "verified_success" for r in rs))
    diff = sum(success(b[k]) - success(a[k]) for k in a) / len(a)
    # Paired differences lie in [-1,1]. Hoeffding gives a conservative lower bound.
    lower = diff - math.sqrt(2 * math.log(1 / alpha) / len(a))
    ua = usage_summary([r for rs in a.values() for r in rs])
    ub = usage_summary([r for rs in b.values() for r in rs])
    ca, cb = ua["tokens_per_verified_success"], ub["tokens_per_verified_success"]
    if lower < -tolerance:
        return dict(base, reason="QUALITY_BOUND", lower_bound=lower, pairs=len(a))
    if ca is None or cb is None or cb >= ca:
        return dict(base, reason="USAGE_NOT_IMPROVED", lower_bound=lower, pairs=len(a))
    return dict(base, eligible=True, reason="REVIEW_REQUIRED", lower_bound=lower,
                pairs=len(a), baseline_tokens=ca, candidate_tokens=cb)


def decision_hash(decision):
    return hashlib.sha256(json.dumps(decision, sort_keys=True, separators=(",", ":"),
                                     allow_nan=False).encode()).hexdigest()


def approved_variant(decision, approval, verify_approval):
    """The trusted caller verifies approval for this exact decision and rollback target."""
    if (not decision.get("eligible") or not decision.get("rollback") or not callable(verify_approval)
            or verify_approval(decision_hash(decision), approval) is not True):
        return decision["rollback"]
    return decision["candidate"]
