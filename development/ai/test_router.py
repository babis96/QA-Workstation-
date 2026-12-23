import unittest
from model_router import rank_for_task, compact_repair_feedback

class RouterTests(unittest.TestCase):
    def setUp(self):
        self.state={"repairs":{"CP-102":{"model":"ultra","checks":["Tests.test_roles"]}},
          "events":[{"task":"CP-102","model":"lightning","status":"finish-length"},
                    {"task":"CP-102","model":"super-vl","status":"finish-length"}]}
    def test_truncated_models_demoted(self):
        self.assertEqual(rank_for_task(["lightning","super-vl","ultra","fresh"],self.state,"CP-102")[:2],["fresh","ultra"])
    def test_compact(self):
        prompt=compact_repair_feedback("CP-102",self.state,"previous source "*1000)
        self.assertIn("Tests.test_roles",prompt)
        self.assertNotIn("previous source",prompt)
        self.assertLess(len(prompt),300)
    def test_other_task_unchanged(self):
        self.assertEqual(compact_repair_feedback("CP-103",self.state,"original"),"original")
    def test_no_state_mutation(self):
        import copy
        old=copy.deepcopy(self.state)
        rank_for_task(["ultra","lightning"],self.state,"CP-102")
        compact_repair_feedback("CP-102",self.state,"source")
        self.assertEqual(old,self.state)

    def test_bounded_case_hint(self):
        self.state["repairs"]["CP-102"]["failed_case_hint"]="SEARCH expected search " + "x"*2000
        prompt=compact_repair_feedback("CP-102",self.state,"source")
        self.assertIn("SEARCH expected search",prompt)
        self.assertLess(len(prompt),800)

    def test_real_checkpoint_replay(self):
        import json
        from pathlib import Path
        state=json.loads(Path(__file__).with_name("historical_replay.json").read_text())
        repair=state["repairs"]["CP-102"]
        prompt=compact_repair_feedback("CP-102",state,repair["source"])
        self.assertIn("Tests.test_roles",prompt)
        self.assertNotIn("def infer_role",prompt)
        failed=[e["model"] for e in state["events"] if e.get("task")=="CP-102" and e.get("status")=="finish-length"]
        self.assertEqual(rank_for_task(failed+["fresh-model"],state,"CP-102")[0],"fresh-model")

    def test_first_attempt_truncation_without_repair(self):
        state={"events":[{"task":"CP-104","model":"a","status":"finish-length"}]}
        self.assertEqual(rank_for_task(["a","z"],state,"CP-104"),["z","a"])

    def test_many_diagnostics_bounded(self):
        self.state["repairs"]["CP-102"]["checks"]=["x"*1000]*100
        prompt=compact_repair_feedback("CP-102",self.state,"source")
        self.assertLess(len(prompt),800)

    def test_global_truncation_penalty(self):
        from model_router import rank_models
        state={"model_stats":{"a":{"attempts":2,"passed":1,"statuses":{"finish-length":1}},
                              "z":{"attempts":2,"passed":1,"statuses":{"candidate-failed-isolated-qa":1}}}}
        self.assertEqual(rank_models(["a","z"],state),["z","a"])

    def test_proven_success_still_preferred(self):
        from model_router import rank_models
        state={"model_stats":{"proven":{"attempts":10,"passed":9,"statuses":{"finish-length":1}}}}
        self.assertEqual(rank_models(["fresh","proven"],state),["proven","fresh"])

    def test_exhausted_budget_no_transport(self):
        import engine
        from unittest.mock import patch
        from pathlib import Path
        instant=engine.dt.datetime(2026,12,23,tzinfo=engine.dt.timezone.utc)
        state={"calls":{"kilo":[instant.timestamp()-i for i in range(6)]}}
        with patch.object(engine,"now",return_value=instant):
            with self.assertRaisesRegex(engine.Stop,"provider-budget-or-policy-blocked"):
                engine.infer("kilo",{"id":"CP-102","spec":"synthetic"},"",state,Path("unused"),env={},transport=lambda *a: self.fail("transport called"))
        self.assertEqual(len(state["calls"]["kilo"]),6)

    def test_rolling_budget_boundary(self):
        import engine
        instant=engine.dt.datetime(2026,12,23,tzinfo=engine.dt.timezone.utc)
        state={"calls":{"kilo":[instant.timestamp()-86400]+[instant.timestamp()-i for i in range(5)]}}
        self.assertTrue(engine.eligible("kilo",state,{},instant))
        state["calls"]["kilo"][0]+=1
        self.assertFalse(engine.eligible("kilo",state,{},instant))

    def test_parallel_worker_rejected(self):
        import engine, tempfile, fcntl
        from pathlib import Path
        from unittest.mock import patch
        with tempfile.TemporaryDirectory() as td:
            root=Path(td)
            with (root/".worker.lock").open("a") as lock:
                fcntl.flock(lock,fcntl.LOCK_EX|fcntl.LOCK_NB)
                with patch.object(engine,"_run_locked",side_effect=AssertionError("parallel execution")):
                    self.assertEqual(engine.run(root,{"ATLAS_AI_LIVE":"1"}),"worker-busy")
            with patch.object(engine,"_run_locked",return_value="done"):
                self.assertEqual(engine.run(root,{"ATLAS_AI_LIVE":"1"}),"done")

    def test_lock_released_after_exception(self):
        import engine, tempfile
        from pathlib import Path
        from unittest.mock import patch
        with tempfile.TemporaryDirectory() as td:
            root=Path(td)
            with patch.object(engine,"_run_locked",side_effect=RuntimeError("synthetic")):
                with self.assertRaises(RuntimeError):
                    engine.run(root,{"ATLAS_AI_LIVE":"1"})
            with patch.object(engine,"_run_locked",return_value="done"):
                self.assertEqual(engine.run(root,{"ATLAS_AI_LIVE":"1"}),"done")

    def test_remote_reservation_conflict_blocks_inference(self):
        import engine, tempfile, subprocess
        from pathlib import Path
        from unittest.mock import patch
        env={"GITHUB_ACTIONS":"true","GITHUB_REF":"refs/heads/"+engine.BRANCH,
             "GITHUB_REPOSITORY":"babis96/QA-Workstation-"}
        requests=[]
        def transport(url,*args):
            requests.append(url)
            self.assertTrue(url.endswith("/models"))
            return {"data":[{"id":"qwen/test:free","pricing":{"prompt":"0","completion":"0"}}]}
        with tempfile.TemporaryDirectory() as td:
            state={}
            with patch.object(engine.subprocess,"run",side_effect=subprocess.CalledProcessError(1,"git")):
                with self.assertRaisesRegex(engine.Stop,"reservation-publication-failed"):
                    engine.infer("kilo",{"id":"CP-102","spec":"synthetic"},"",state,Path(td)/"checkpoint.json",env,transport)
            self.assertEqual(len(requests),1)

    def test_reservation_uses_nonforce_push(self):
        import engine
        from pathlib import Path
        from unittest.mock import patch
        env={"GITHUB_ACTIONS":"true","GITHUB_REF":"refs/heads/"+engine.BRANCH,
             "GITHUB_REPOSITORY":"babis96/QA-Workstation-"}
        with patch.object(engine.subprocess,"run") as git:
            engine.persist_reservation(Path("development/ai/checkpoint.json"),env)
            args=git.call_args.args[0]
            self.assertEqual(args[-3:],["push","origin","HEAD:refs/heads/"+engine.BRANCH])
            self.assertNotIn("--force",args)

    def test_real_git_competing_reservations(self):
        import engine, tempfile, subprocess, json
        from pathlib import Path
        from concurrent.futures import ThreadPoolExecutor
        from threading import Barrier
        env={"GITHUB_ACTIONS":"true","GITHUB_REF":"refs/heads/"+engine.BRANCH,
             "GITHUB_REPOSITORY":"babis96/QA-Workstation-"}
        def git(cwd,*args):
            return subprocess.check_output(["git","-c","user.name=test","-c","user.email=test@example.invalid",*args],cwd=cwd,stderr=subprocess.STDOUT)
        with tempfile.TemporaryDirectory() as td:
            root=Path(td)
            remote=root/"remote.git"
            git(root,"init","--bare",str(remote))
            a=root/"a"
            git(root,"clone",str(remote),str(a))
            git(a,"checkout","-b",engine.BRANCH)
            path=a/"checkpoint.json"
            path.write_text(json.dumps({"calls":{"kilo":[1,2,3,4,5]}}))
            git(a,"add",".")
            git(a,"commit","-m","baseline")
            git(a,"push","origin","HEAD:refs/heads/"+engine.BRANCH)
            b=root/"b"
            git(root,"clone","-b",engine.BRANCH,str(remote),str(b))
            barrier=Barrier(2)
            def reserve(pair):
                folder,slot=pair
                p=folder/"checkpoint.json"
                p.write_text(json.dumps({"calls":{"kilo":[1,2,3,4,5,slot]}}))
                barrier.wait(timeout=10)
                try:
                    engine.persist_reservation(p,env)
                    return "accepted"
                except engine.Stop as error:
                    return str(error)
            with ThreadPoolExecutor(2) as pool:
                results=list(pool.map(reserve,[(a,6),(b,7)]))
            self.assertCountEqual(results,["accepted","reservation-publication-failed"])
            stored=json.loads(git(root,"--git-dir="+str(remote),"show","refs/heads/"+engine.BRANCH+":checkpoint.json"))
            self.assertEqual(len(stored["calls"]["kilo"]),6)
            self.assertIn(stored["calls"]["kilo"][-1],[6,7])

    def test_profile_benchmark_multiple_categories(self):
        from model_router import rank_for_task
        for category in ("onboarding","api","financial","security","reporting"):
            for complexity in ("low","medium","high"):
                task={"category":category,"complexity":complexity}
                profile=category+":"+complexity
                state={"events":[{"profile":profile,"model":"z","status":"candidate-pass"}]*2+
                                [{"profile":profile,"model":"a","status":"finish-length"}]*2}
                self.assertEqual(rank_for_task(["a","z"],state,"new",task)[0],"z")

    def test_profile_sparse_evidence_fallback(self):
        from model_router import rank_for_task
        state={"events":[{"profile":"api:high","model":"z","status":"candidate-pass"}]}
        self.assertEqual(rank_for_task(["a","z"],state,"new",{"category":"api","complexity":"high"}),["a","z"])

    def test_profile_isolation_and_unknown(self):
        from model_router import rank_for_task
        state={"events":[{"profile":"api:high","model":"z","status":"candidate-pass"}]*2}
        for task in ({"category":"financial","complexity":"high"},{"category":"api","complexity":"low"},{}):
            self.assertEqual(rank_for_task(["a","z"],state,"new",task),["a","z"])

    def test_complexity_levels(self):
        from model_router import estimate_complexity
        cases=[("Normalize a list of strings",[],"low"),
               ("Implement API validation",["CP-001"],"medium"),
               ("Implement atomic concurrent database authentication",[],"high")]
        for spec,deps,level in cases:
            self.assertEqual(estimate_complexity({"spec":spec,"depends_on":deps})["level"],level)

    def test_complexity_unknown_and_override(self):
        from model_router import task_profile,estimate_complexity
        self.assertEqual(estimate_complexity({})["level"],"unknown")
        self.assertEqual(task_profile({"category":"api","spec":"atomic database authentication","complexity":"low"}),"api:low")
        self.assertEqual(task_profile({"category":"api","spec":"atomic database authentication"}),"api:high")

    def test_complexity_deterministic_bounded(self):
        from model_router import estimate_complexity
        task={"spec":"atomic "*1000,"depends_on":["CP-001"]*100}
        a=estimate_complexity(task)
        self.assertEqual(a,estimate_complexity(task))
        self.assertEqual(a["factors"]["contract_length"],3)
        self.assertEqual(a["factors"]["dependencies"],3)

    def test_risk_calibration_minimum_sample(self):
        from model_router import assess_task
        task={"category":"api","spec":"atomic database authentication"}
        event={"profile":"api:high","status":"finish-length"}
        self.assertIsNone(assess_task(task,{"events":[event]*4})["failure_probability"])
        self.assertAlmostEqual(assess_task(task,{"events":[event]*5})["failure_probability"],6/7)

    def test_risk_isolation_and_review(self):
        from model_router import assess_task
        result=assess_task({"category":"financial","spec":"refund rounding"},{"events":[{"profile":"api:high","status":"finish-length"}]*10})
        self.assertEqual(result["observations"],0)
        self.assertTrue(result["review_required"])

    def test_decomposition_requires_contracts(self):
        from model_router import propose_subtasks
        task={"id":"CP-200","spec":"atomic database authentication"}
        self.assertEqual(propose_subtasks(task,{})["status"],"needs-contracts")
        task["parts"]=[{"id":"CP-201","spec":"validate","acceptance":"fixed validation test"},{"id":"CP-202","spec":"persist","acceptance":"fixed persistence test"}]
        plan=propose_subtasks(task,{})
        self.assertEqual(plan["status"],"review-required")
        self.assertEqual(plan["tasks"][1]["depends_on"],["CP-201"])
        self.assertTrue(plan["parent_acceptance_required"])

    def test_decomposition_rejects_duplicate_or_missing_contract(self):
        from model_router import propose_subtasks
        part={"id":"CP-201","spec":"validate","acceptance":"fixed test"}
        task={"id":"CP-200","spec":"atomic database authentication","parts":[part,part]}
        with self.assertRaises(ValueError):
            propose_subtasks(task,{})
        task["parts"]=[part,{"id":"CP-202","spec":"persist"}]
        with self.assertRaises(ValueError):
            propose_subtasks(task,{})

    def test_scheduler_decomposition_parent_gate(self):
        from task_planner import plan
        task={"id":"CP-200","spec":"atomic database authentication","risk_review_approved":True,
              "decomposition_approved":True,"parts":[{"id":"CP-201","spec":"validate","acceptance":"fixed test"},{"id":"CP-202","spec":"persist","acceptance":"fixed test"}]}
        state={}
        self.assertEqual([t["id"] for t in plan([task],state)],["CP-201"])
        state["accepted"]={"CP-201":{"qa":"isolated-pass"}}
        self.assertEqual([t["id"] for t in plan([task],state)],["CP-202"])
        state["accepted"]["CP-202"]={"qa":"isolated-pass"}
        ready=plan([task],state)
        self.assertEqual([t["id"] for t in ready],["CP-200"])
        self.assertTrue(ready[0]["parent_acceptance_required"])

    def test_scheduler_unreviewed_risk_blocked(self):
        from task_planner import plan
        self.assertEqual(plan([{"id":"CP-200","spec":"refund rounding"}],{}),[])

    def test_scheduler_child_collision_rejected(self):
        from task_planner import plan
        task={"id":"CP-200","spec":"atomic database authentication","decomposition_approved":True,
              "parts":[{"id":"CP-201","spec":"validate","acceptance":"fixed test"},{"id":"CP-202","spec":"persist","acceptance":"fixed test"}]}
        with self.assertRaises(ValueError):
            plan([task,{"id":"CP-201","spec":"other"}],{})

    def test_real_parent_integration_sandbox(self):
        import engine, tempfile, hashlib
        from pathlib import Path
        with tempfile.TemporaryDirectory() as td:
            root=Path(td)
            (root/"candidates").mkdir()
            (root/"acceptance").mkdir()
            task={"id":"CP-200","parts":[{"id":"CP-201"},{"id":"CP-202"}]}
            state={"accepted":{}}
            for tid,source in [("CP-201","def normalize(x):\n    return x.strip()\n"),("CP-202","def classify(x):\n    return x.lower()\n")]:
                (root/"candidates"/(tid+".py.txt")).write_text(source)
                state["accepted"][tid]={"qa":"isolated-pass","sha256":hashlib.sha256(source.encode()).hexdigest()}
            test=root/"acceptance"/"CP-200.py"
            test.write_text("from cp_201 import normalize\nfrom cp_202 import classify\nassert classify(normalize(' SEARCH ')) == 'search'\n")
            self.assertTrue(engine.integration_qa(task,state,root))
            test.write_text("from cp_201 import normalize\nfrom cp_202 import classify\nassert classify(normalize(' SEARCH ')) == 'cart'\n")
            self.assertFalse(engine.integration_qa(task,state,root))
            (root/"candidates"/"CP-201.py.txt").write_text("def normalize(x): return x")
            self.assertFalse(engine.integration_qa(task,state,root,runner=lambda *a,**k:self.fail("tampered module executed")))

    def test_scheduler_engine_checkpoint_end_to_end(self):
        import engine, tempfile, json, hashlib
        from pathlib import Path
        from unittest.mock import patch
        from task_planner import plan
        with tempfile.TemporaryDirectory() as td:
            root=Path(td)
            (root/"candidates").mkdir()
            (root/"acceptance").mkdir()
            task={"id":"CP-200","spec":"atomic database authentication",
                  "risk_review_approved":True,"decomposition_approved":True,
                  "parts":[{"id":"CP-201","spec":"normalize","acceptance":"fixed test"},
                           {"id":"CP-202","spec":"classify","acceptance":"fixed test"}]}
            (root/"backlog.json").write_text(json.dumps([task]))
            checkpoint=root/"checkpoint.json"
            checkpoint.write_text("{}")
            sources=["def normalize(x):\n    return x.strip()\n","def classify(x):\n    return x.lower()\n"]
            (root/"acceptance"/"CP-201.py").write_text("from candidate import normalize\nassert normalize(' A ') == 'A'\n")
            (root/"acceptance"/"CP-202.py").write_text("from candidate import classify\nassert classify('A') == 'a'\n")
            (root/"acceptance"/"CP-200.py").write_text("from cp_201 import normalize\nfrom cp_202 import classify\nassert classify(normalize(' A ')) == 'a'\n")
            def forbidden(*args,**kwargs):
                self.fail("network transport invoked")
            with patch.object(engine,"infer",side_effect=[("offline-fixture",s) for s in sources]) as infer:
                engine.run(root,{"ATLAS_AI_LIVE":"1"},forbidden,engine.qa)
                self.assertEqual(infer.call_count,2)
            state=json.loads(checkpoint.read_text())
            self.assertEqual(set(state["accepted"]),{"CP-201","CP-202","CP-200"})
            self.assertTrue(state["accepted"]["CP-200"]["integration"])
            self.assertEqual(plan([task],state),[])
            with patch.object(engine,"infer",side_effect=AssertionError("accepted task rerun")):
                engine.run(root,{"ATLAS_AI_LIVE":"1"},forbidden,engine.qa)
            self.assertEqual(json.loads(checkpoint.read_text()),state)

    def test_scheduler_resume_after_interruption(self):
        import engine, tempfile, json, hashlib
        from pathlib import Path
        from unittest.mock import patch
        from task_planner import plan
        with tempfile.TemporaryDirectory() as td:
            root=Path(td)
            (root/"candidates").mkdir()
            (root/"acceptance").mkdir()
            task={"id":"CP-200","spec":"atomic database authentication",
                  "risk_review_approved":True,"decomposition_approved":True,
                  "parts":[{"id":"CP-201","spec":"normalize","acceptance":"fixed test"},
                           {"id":"CP-202","spec":"classify","acceptance":"fixed test"}]}
            (root/"backlog.json").write_text(json.dumps([task]))
            checkpoint=root/"checkpoint.json"
            checkpoint.write_text("{}")
            sources=["def normalize(x):\n    return x.strip()\n","def classify(x):\n    return x.lower()\n"]
            (root/"acceptance"/"CP-201.py").write_text("from candidate import normalize\nassert normalize(' A ') == 'A'\n")
            (root/"acceptance"/"CP-202.py").write_text("from candidate import classify\nassert classify('A') == 'a'\n")
            (root/"acceptance"/"CP-200.py").write_text("from cp_201 import normalize\nfrom cp_202 import classify\nassert classify(normalize(' A ')) == 'a'\n")
            def forbidden(*args,**kwargs):
                self.fail("network transport invoked")
            def reserved_fixture(provider, task, feedback, state, state_path, *args, **kwargs):
                state.setdefault("calls",{}).setdefault(provider,[]).append(engine.now().timestamp())
                engine.save(state_path,state)
                return "offline-fixture", sources[0 if task["id"]=="CP-201" else 1]
            def interrupt(provider, task, *args, **kwargs):
                if task["id"]=="CP-202":
                    raise KeyboardInterrupt()
                return reserved_fixture(provider,task,*args,**kwargs)
            with patch.object(engine,"infer",side_effect=interrupt):
                with self.assertRaises(KeyboardInterrupt):
                    engine.run(root,{"ATLAS_AI_LIVE":"1"},forbidden,engine.qa)
            saved=json.loads(checkpoint.read_text())
            self.assertEqual(set(saved["accepted"]),{"CP-201"})
            self.assertEqual(len(saved["calls"]["kilo"]),1)
            with patch.object(engine,"infer",side_effect=reserved_fixture) as infer:
                engine.run(root,{"ATLAS_AI_LIVE":"1"},forbidden,engine.qa)
                self.assertEqual(infer.call_count,1)
                self.assertEqual(infer.call_args.args[1]["id"],"CP-202")
            state=json.loads(checkpoint.read_text())
            self.assertEqual(len(state["calls"]["kilo"]),2)
            self.assertEqual(set(state["accepted"]),{"CP-201","CP-202","CP-200"})
            self.assertTrue(state["accepted"]["CP-200"]["integration"])
            self.assertEqual(plan([task],state),[])
            with patch.object(engine,"infer",side_effect=AssertionError("accepted task rerun")):
                engine.run(root,{"ATLAS_AI_LIVE":"1"},forbidden,engine.qa)
            self.assertEqual(json.loads(checkpoint.read_text()),state)

    def test_remote_runner_loss_receipt_recovery(self):
        import engine, tempfile, json, hashlib, subprocess, shutil
        from pathlib import Path
        with tempfile.TemporaryDirectory() as td:
            root=Path(td)
            remote=root/"remote.git"
            a=root/"runner-a"
            b=root/"runner-b"
            def git(*args,cwd=root):
                return subprocess.check_output(["git",*args],cwd=cwd,stderr=subprocess.STDOUT)
            git("init","--bare",str(remote))
            git("clone",str(remote),str(a))
            git("checkout","-b",engine.BRANCH,cwd=a)
            git("config","user.name","test",cwd=a)
            git("config","user.email","test@example.invalid",cwd=a)
            p=a/"checkpoint.json"
            p.write_text("{}")
            git("add","checkpoint.json",cwd=a)
            git("commit","-m","initial",cwd=a)
            git("push","origin","HEAD:refs/heads/"+engine.BRANCH,cwd=a)
            env={"GITHUB_ACTIONS":"true","GITHUB_REF":"refs/heads/"+engine.BRANCH,"GITHUB_REPOSITORY":"babis96/QA-Workstation-"}
            state={"calls":{"kilo":[engine.now().timestamp()]}}
            engine.save(p,state)
            engine.persist_reservation(p,env)
            (a/"candidates").mkdir()
            candidate=a/"candidates"/"CP-201.py.txt"
            candidate.write_text("def normalize(x): return x.strip()")
            state["accepted"]={"CP-201":{"qa":"isolated-pass","sha256":hashlib.sha256(candidate.read_bytes()).hexdigest()}}
            engine.save(p,state)
            engine.persist_reservation(p,env,candidate)
            shutil.rmtree(a)
            git("clone","-b",engine.BRANCH,str(remote),str(b))
            recovered=json.loads((b/"checkpoint.json").read_text())
            self.assertEqual(recovered,state)
            self.assertEqual(hashlib.sha256((b/"candidates"/candidate.name).read_bytes()).hexdigest(),recovered["accepted"]["CP-201"]["sha256"])
            self.assertEqual(len(recovered["calls"]["kilo"]),1)

    def test_remote_parent_and_reserved_slot_recovery(self):
        import engine, tempfile, json, hashlib, subprocess, shutil
        from pathlib import Path
        with tempfile.TemporaryDirectory() as td:
            root=Path(td)
            remote=root/"remote.git"
            a=root/"runner-a"
            b=root/"runner-b"
            def git(*args,cwd=root):
                return subprocess.check_output(["git",*args],cwd=cwd,stderr=subprocess.STDOUT)
            git("init","--bare",str(remote))
            git("clone",str(remote),str(a))
            git("checkout","-b",engine.BRANCH,cwd=a)
            git("config","user.name","test",cwd=a)
            git("config","user.email","test@example.invalid",cwd=a)
            p=a/"checkpoint.json"
            p.write_text("{}")
            git("add","checkpoint.json",cwd=a)
            git("commit","-m","initial",cwd=a)
            git("push","origin","HEAD:refs/heads/"+engine.BRANCH,cwd=a)
            env={"GITHUB_ACTIONS":"true","GITHUB_REF":"refs/heads/"+engine.BRANCH,"GITHUB_REPOSITORY":"babis96/QA-Workstation-"}
            state={"calls":{"kilo":[engine.now().timestamp()]}}
            engine.save(p,state)
            engine.persist_reservation(p,env)
            (a/"candidates").mkdir()
            candidate=a/"candidates"/"CP-201.py.txt"
            candidate.write_text("def normalize(x): return x.strip()")
            state["accepted"]={"CP-201":{"qa":"isolated-pass","sha256":hashlib.sha256(candidate.read_bytes()).hexdigest()}}
            engine.save(p,state)
            engine.persist_reservation(p,env,candidate)
            state["accepted"]["CP-200"]={"qa":"isolated-pass","integration":True}
            engine.save(p,state)
            engine.persist_reservation(p,env)
            state["calls"]["kilo"].append(engine.now().timestamp())
            engine.save(p,state)
            engine.persist_reservation(p,env)
            shutil.rmtree(a)
            git("clone","-b",engine.BRANCH,str(remote),str(b))
            recovered=json.loads((b/"checkpoint.json").read_text())
            self.assertEqual(recovered,state)
            self.assertEqual(hashlib.sha256((b/"candidates"/candidate.name).read_bytes()).hexdigest(),recovered["accepted"]["CP-201"]["sha256"])
            self.assertEqual(len(recovered["calls"]["kilo"]),2)
            self.assertTrue(recovered["accepted"]["CP-200"]["integration"])

    def test_journal_transitions_and_recovery(self):
        import engine, tempfile, json
        from pathlib import Path
        with tempfile.TemporaryDirectory() as td:
            p=Path(td)/"checkpoint.json"
            state={}
            for stage in ("reserved","submitted","received","validated","accepted"):
                engine.journal_transition(state,p,{},"CP-200",stage)
                self.assertEqual(json.loads(p.read_text())["inference_journal"]["CP-200"]["stage"],stage)
            with self.assertRaises(engine.Stop):
                engine.journal_transition(state,p,{},"CP-200","submitted")

    def test_journal_no_duplicate_submission(self):
        import engine
        from pathlib import Path
        for stage in ("reserved","submitted"):
            state={"inference_journal":{"CP-200":{"stage":stage}}}
            with self.assertRaisesRegex(engine.Stop,"uncertain-inference"):
                engine.infer("kilo",{"id":"CP-200"},"",state,Path("unused"),{},lambda *a:self.fail("transport called"))

    def test_journal_recovery_at_budget_cap(self):
        import engine
        from pathlib import Path
        for stage in ("received","validated"):
            state={"calls":{"kilo":[engine.now().timestamp()]*6},"inference_journal":{"CP-200":{"stage":stage,"model":"fixture","source":"def f(): return 1"}}}
            self.assertEqual(engine.infer("kilo",{"id":"CP-200"},"",state,Path("unused"),{},lambda *a:self.fail("transport called")),("fixture","def f(): return 1"))
            self.assertEqual(len(state["calls"]["kilo"]),6)

    def test_journal_failed_retry_transition(self):
        import engine, tempfile
        from pathlib import Path
        with tempfile.TemporaryDirectory() as td:
            p=Path(td)/"checkpoint.json"
            state={}
            for stage in ("reserved","submitted","failed","reserved"):
                engine.journal_transition(state,p,{},"CP-200",stage)
            self.assertEqual(state["inference_journal"]["CP-200"]["stage"],"reserved")

    def test_scheduler_journal_recovery_at_cap(self):
        import engine, tempfile, json
        from pathlib import Path
        with tempfile.TemporaryDirectory() as td:
            root=Path(td)
            (root/"candidates").mkdir()
            (root/"acceptance").mkdir()
            (root/"backlog.json").write_text(json.dumps([{"id":"CP-200","spec":"return one"}]))
            (root/"acceptance"/"CP-200.py").write_text("from candidate import f\nassert f() == 1\n")
            p=root/"checkpoint.json"
            for stage in ("received","validated","reserved","submitted"):
                calls=[engine.now().timestamp()]*6
                p.write_text(json.dumps({"calls":{"kilo":calls},"inference_journal":{"CP-200":{"stage":stage,"model":"fixture","provider":"kilo","source":"def f(): return 1"}}}))
                result=engine.run(root,{"ATLAS_AI_LIVE":"1"},lambda *a,**k:self.fail("network invoked"),engine.qa)
                state=json.loads(p.read_text())
                self.assertEqual(state["calls"]["kilo"],calls)
                if stage in ("received","validated"):
                    self.assertEqual(state["accepted"]["CP-200"]["qa"],"isolated-pass")
                    self.assertEqual(state["inference_journal"]["CP-200"]["stage"],"accepted")
                else:
                    self.assertEqual(result,"uncertain-inference-review-required")
                    self.assertNotIn("CP-200",state.get("accepted",{}))

    def test_historical_quality_learning(self):
        import json
        from pathlib import Path
        from model_router import failure_learning
        state=json.loads(Path(__file__).with_name("historical_replay.json").read_text())
        rows=failure_learning(state)
        self.assertEqual(sum(r["attempts"] for r in rows.values()),6)
        self.assertEqual(sum(r["passes"] for r in rows.values()),2)
        self.assertEqual(sum(r["truncations"] for r in rows.values()),2)

    def test_learning_deduplicates_and_excludes_infrastructure(self):
        from model_router import failure_learning
        e={"at":"fixed","task":"CP-200","model":"a","status":"candidate-pass"}
        state={"events":[e,dict(e,status="qa-infrastructure-error")],"event_ledger":{"one":e}}
        self.assertEqual(failure_learning(state)["a"]["attempts"],1)

    def test_learning_penalizes_recurring_fixed_check(self):
        from model_router import rank_by_failure_learning
        events=[{"at":str(i),"model":m,"status":status,"failed_checks":checks}
                for i,(m,status,checks) in enumerate([("a","candidate-pass",[]),("a","candidate-failed-isolated-qa",["roles"]),("z","candidate-pass",[]),("z","candidate-failed-isolated-qa",["other"])])]
        state={"events":events,"repairs":{"CP-200":{"checks":["roles"]}}}
        self.assertEqual(rank_by_failure_learning(["a","z"],state,"CP-200"),["z","a"])

    def test_solution_complexity_metrics(self):
        from model_router import solution_metrics
        simple=solution_metrics("def f(x): return x")
        complex_=solution_metrics("def f(x):\n if x and x>0: return x\n return 0")
        self.assertLess(simple["complexity_proxy"],complex_["complexity_proxy"])

    def test_solution_comparison_requires_same_contract_and_qa(self):
        from model_router import compare_solutions
        a={"id":"a","source":"def f(x): return x","qa":"isolated-pass","contract_sha256":"same"}
        b=dict(a,id="b",source="def f(x):\n if x: return x\n return x")
        self.assertEqual([r["id"] for r in compare_solutions([b,a,dict(a,id="failed",qa="failed")])],["a","b"])
        with self.assertRaises(ValueError):
            compare_solutions([a,dict(b,contract_sha256="different")])

    def test_category_effectiveness_historical_and_profiled(self):
        import json
        from pathlib import Path
        from model_router import category_effectiveness
        state=json.loads(Path(__file__).with_name("historical_replay.json").read_text())
        rows=category_effectiveness(state)
        self.assertEqual(sum(r["attempts"] for r in rows["unknown"].values()),6)
        state["events"].append({"at":"fixture","model":"a","profile":"api:low","status":"candidate-pass"})
        self.assertEqual(category_effectiveness(state)["api:low"]["a"]["pass_rate"],1)

    def test_isolated_runtime_memory_benchmark(self):
        import engine, tempfile, json
        from pathlib import Path
        with tempfile.TemporaryDirectory() as td:
            root=Path(td)
            (root/"acceptance").mkdir()
            (root/"acceptance"/"CP-200.py").write_text("from candidate import f\nfor n in range(100): assert f(n)==n*n\n")
            a=engine.benchmark_solution("def f(n): return n*n","CP-200",root,2)
            b=engine.benchmark_solution("def f(n): return n**2","CP-200",root,2)
            self.assertEqual(a["contract_sha256"],b["contract_sha256"])
            self.assertNotEqual(a["candidate_sha256"],b["candidate_sha256"])
            for row in (a,b):
                self.assertEqual(len(row["samples"]),2)
                self.assertGreater(row["median_elapsed_ns"],0)
                self.assertGreater(row["median_peak_rss_kib"],0)
            comparison=engine.compare_benchmarks([a,b])
            self.assertEqual(comparison[0]["speed_ratio"],1)
            print("OFFLINE_BENCHMARK",json.dumps({"a":a,"b":b,"comparison":comparison}),flush=True)
            with self.assertRaises(engine.Stop):
                engine.benchmark_solution("def f(n): return 0","CP-200",root,2)

    def test_benchmark_rejects_different_contracts(self):
        import engine
        with self.assertRaises(ValueError):
            engine.compare_benchmarks([{"contract_sha256":"a"},{"contract_sha256":"b"}])

    def test_efficiency_requires_stable_comparable_receipts(self):
        from model_router import model_efficiency
        def receipt(model,times,contract="fixed"):
            return {"model":model,"qa":"isolated-pass","sha256":model,"contract_sha256":contract,
                    "benchmark":{"candidate_sha256":model,"contract_sha256":contract,"samples":[{"elapsed_ns":t} for t in times],"median_elapsed_ns":sorted(times)[1],"median_peak_rss_kib":100}}
        state={"accepted":{"a":receipt("a",[10,11,12]),"b":receipt("b",[20,21,22]),"c":receipt("c",[10,11,100]),"d":receipt("d",[10,11,12],"other")}}
        self.assertEqual([r["model"] for r in model_efficiency(state)["fixed"]],["a","b"])
        state["accepted"]["b"]["sha256"]="tampered"
        self.assertEqual(model_efficiency(state),{})

    def test_efficiency_tiebreak_preserves_correctness(self):
        from model_router import rank_models
        state={"accepted":{}}
        for contract in ("one","two"):
            for model,t in (("z",10),("a",20)):
                state["accepted"][contract+model]={"model":model,"qa":"isolated-pass","sha256":model,"contract_sha256":contract,"benchmark":{"candidate_sha256":model,"contract_sha256":contract,"samples":[{"elapsed_ns":t}]*3,"median_elapsed_ns":t,"median_peak_rss_kib":100}}
        self.assertEqual(rank_models(["a","z"],state),["z","a"])
        state["model_stats"]={"a":{"attempts":5,"passed":5},"z":{"attempts":5,"passed":1}}
        self.assertEqual(rank_models(["a","z"],state),["a","z"])

    def test_benchmark_receipt_scheduler_end_to_end(self):
        import engine, tempfile, json, hashlib
        from pathlib import Path
        with tempfile.TemporaryDirectory() as td:
            root=Path(td)
            (root/"candidates").mkdir()
            (root/"acceptance").mkdir()
            (root/"backlog.json").write_text(json.dumps([{"id":"CP-200","spec":"return one"}]))
            contract=root/"acceptance"/"CP-200.py"
            contract.write_text("from candidate import f\nassert f() == 1\n")
            p=root/"checkpoint.json"
            calls=[engine.now().timestamp()]*6
            p.write_text(json.dumps({"calls":{"kilo":calls},"inference_journal":{"CP-200":{"stage":"received","model":"fixture","provider":"kilo","source":"def f(): return 1"}}}))
            env={"ATLAS_AI_LIVE":"1","ATLAS_BENCHMARK":"1"}
            forbidden=lambda *a,**k:self.fail("network invoked")
            engine.run(root,env,forbidden,engine.qa)
            state=json.loads(p.read_text())
            receipt=state["accepted"]["CP-200"]
            b=receipt["benchmark"]
            self.assertEqual(len(b["samples"]),3)
            self.assertEqual(b["candidate_sha256"],receipt["sha256"])
            self.assertEqual(b["contract_sha256"],hashlib.sha256(contract.read_bytes()).hexdigest())
            self.assertEqual(state["calls"]["kilo"],calls)
            engine.run(root,env,forbidden,engine.qa)
            self.assertEqual(json.loads(p.read_text())["accepted"]["CP-200"],receipt)

if __name__=="__main__":
    unittest.main()
