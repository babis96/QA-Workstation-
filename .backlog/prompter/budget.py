"""Bounded local budget planning; runtime owns atomic quota reservations."""
import json


class BudgetError(ValueError):
    pass


def count_input(payload, tokenizer=None):
    data = json.dumps(payload, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode("utf-8")
    if tokenizer is not None:
        count = tokenizer(data.decode("utf-8"))
        if type(count) is not int or count < 0:
            raise BudgetError("INVALID_TOKEN_COUNT")
        return {"tokens": count + 32, "method": "local-tokenizer-plus-wrapper"}
    # A byte per token plus message framing is deliberately conservative.
    return {"tokens": len(data) + 32, "method": "utf8-byte-upper-estimate"}


def plan_budget(payload, profile, *, output_tokens, margin, task_remaining,
                provider_remaining, attempt_limit, spend_minor=0, tokenizer=None):
    values = (output_tokens, margin, task_remaining, provider_remaining, attempt_limit, spend_minor)
    if any(type(x) is not int or x < 0 for x in values) or output_tokens < 1 or attempt_limit < 1:
        raise BudgetError("INVALID_BUDGET")
    if spend_minor:
        raise BudgetError("PAID_CALLS_DISABLED")
    count = count_input(payload, tokenizer)
    n = count["tokens"]
    total = n + output_tokens + margin
    if (n > profile["input_tokens"] or output_tokens > profile["output_tokens"]
            or total > profile["context_tokens"] or total > attempt_limit
            or total > task_remaining or total > provider_remaining):
        raise BudgetError("BUDGET_EXCEEDED")
    return {"input_tokens": n, "output_reserved": output_tokens, "margin": margin,
            "total_reserved": total, "method": count["method"]}


def fit_context(compile_payload, excerpts, profile, **limits):
    """Drop optional excerpts in a stable order; mandatory contract is never cut."""
    kept = list(excerpts)
    removable = sorted((i for i, x in enumerate(kept) if x.get("optional")),
                       key=lambda i: (kept[i].get("priority", 0), kept[i]["path"], kept[i]["lines"]))
    while True:
        package = compile_payload(kept)
        try:
            budget = plan_budget(package["payload"], profile, **limits)
            return package, budget, kept
        except BudgetError as exc:
            if str(exc) != "BUDGET_EXCEEDED" or not removable:
                raise
            index = removable.pop(0)
            victim = excerpts[index]
            kept.remove(victim)
