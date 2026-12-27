import copy
import unittest

from scripts.legacy_resolution import ROOT, build, read


class LegacyResolutionTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.crosswalk = read("config/product-legacy-crosswalk.json")
        cls.trace = read("config/product-traceability.json")
        cls.checkpoints = read("config/product-checkpoints.json")
        cls.review = read("config/product-legacy-resolutions.json")

    def build(self, review=None, crosswalk=None):
        return build(crosswalk if crosswalk is not None else self.crosswalk,
                     self.trace, self.checkpoints, review if review is not None else self.review)

    def test_all_references_have_one_namespace_without_certifying_behavior(self):
        result = self.build()
        self.assertEqual(result["summary"], {"requirements": 200, "fixes": 92, "packages": 53,
                                            "references": 498, "reviewed": 4, "unresolved": 0})
        reviewed = [r for r in result["rows"] if r["selection"] == "reviewed-namespace"]
        self.assertEqual({r["target"] for r in reviewed}, {"TB/workstation/TB-015"})
        self.assertIn("acceptance remain separate", result["scope"])
        self.assertEqual([p["id"] for p in result["indexes"]["planningPhases"]], list("ABCDEF"))
        self.assertEqual({a["alias"][0] for a in result["indexes"]["scenarioAliases"]}, set("EFGH"))
        self.assertIn("COMPETITIVE-TB", result["indexes"]["legacyNamespaces"])

    def test_missing_duplicate_and_stale_reviews_are_rejected(self):
        for mutation in ("missing", "duplicate", "stale", "wrong-target"):
            review = copy.deepcopy(self.review)
            if mutation == "missing":
                review["decisions"].pop()
            elif mutation == "duplicate":
                review["decisions"].append(review["decisions"][0])
            elif mutation == "stale":
                review["decisions"][0]["contextSha256"] = "0" * 64
            else:
                review["decisions"][0]["target"] = "unrelated"
            with self.assertRaises(ValueError, msg=mutation):
                self.build(review=review)

    def test_changed_candidate_set_cannot_hide_a_collision(self):
        crosswalk = copy.deepcopy(self.crosswalk)
        ref = next(r for r in crosswalk["requirements"] if r["id"] == "QBE-059")["references"][0]
        ref["targets"] = ref["targets"][:1]
        with self.assertRaisesRegex(ValueError, "LEGACY_CANDIDATES_CHANGED"):
            self.build(crosswalk=crosswalk)


if __name__ == "__main__":
    unittest.main()
