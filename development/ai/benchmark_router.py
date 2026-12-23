"""Offline historical replay; measures routing, not counterfactual model accuracy."""
import json
from pathlib import Path
from model_router import rank_for_task, compact_repair_feedback
from engine import eligible, dt

def benchmark(state):
    events=state["events"]
    task="CP-102"
    failures=[e["model"] for e in events if e["task"]==task and e["status"]=="finish-length"]
    prior=state["repairs"][task]
    options=sorted(set(failures+[prior["model"],"synthetic-untried"]))
    old=sorted(options,key=lambda m:(m==prior["model"],sum(e.get("model")==m and e["task"]==task for e in events),m))
    new=rank_for_task(options,state,task)
    feedback="Previous source:\n"+prior["source"]+"\nFailed checks: "+", ".join(prior["checks"])
    compact=compact_repair_feedback(task,state,feedback)
    calls=state["calls"]["kilo"]
    instant=dt.datetime.fromtimestamp(max(calls),dt.timezone.utc)
    result={"historical_calls":len(calls),"historical_passes":sum(e["status"]=="candidate-pass" for e in events),
      "cp102_truncations":len(failures),"baseline_order":old,"new_order":new,
      "baseline_feedback_chars":len(feedback),"compact_feedback_chars":len(compact),
      "budget_blocks_at_cap":not eligible("kilo",state,{},instant),
      "new_inference_calls":0,"counterfactual_pass_rate":None}
    assert new[0] not in failures
    assert len(compact)<len(feedback)
    assert result["budget_blocks_at_cap"]
    return result

if __name__=="__main__":
    print(json.dumps(benchmark(json.loads(Path(__file__).with_name("checkpoint.json").read_text())),indent=2))
