import json
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

class ProductCheckpointTests(unittest.TestCase):
    def test_generated_register_is_current(self):
        subprocess.run([sys.executable, "scripts/build-product-checkpoints.py", "--check"],
                       cwd=ROOT, check=True, capture_output=True, text=True)

    def test_all_ids_and_statuses_are_accounted_for(self):
        data = json.loads((ROOT / "config/product-checkpoints.json").read_text())
        rows = data["checkpoints"]
        self.assertEqual(len(rows), 92)
        self.assertEqual(len({r["id"] for r in rows}), 92)
        self.assertEqual(len(data["packages"]), 53)
        evidence = json.loads((ROOT / "config/product-checkpoint-evidence.json").read_text())
        self.assertEqual(data["checkpointCounts"]["VERIFIED"], len(evidence["verified"]))
        self.assertEqual(sum(data["checkpointCounts"].values()), 92)
        for row in rows:
            self.assertIn(row["status"], {"VERIFIED", "PARTIAL", "OPEN", "BLOCKED"})
            if row["status"] in {"VERIFIED", "PARTIAL"}:
                self.assertTrue((ROOT / row["evidence"]).is_file())
            if row["status"] != "VERIFIED":
                self.assertTrue(row["remaining"])

    def test_external_pilot_and_revenue_are_not_certified(self):
        rows = json.loads((ROOT / "config/product-checkpoints.json").read_text())["packages"]
        by_id = {r["id"]: r for r in rows}
        for key in ("N-02", "N-03", "N-04", "S-04", "T-03", "T-04", "U-01", "U-02", "U-03"):
            self.assertEqual(by_id[key]["status"], "BLOCKED")
