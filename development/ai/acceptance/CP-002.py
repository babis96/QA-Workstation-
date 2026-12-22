import unittest
from candidate import discover_selectors
class Tests(unittest.TestCase):
    def test_roles(self):
        self.assertEqual(discover_selectors([{"selector":"#q","role":"search"},{"selector":"#q","role":"search"},{"selector":"#buy","role":"cart"},{"selector":"#x","role":"other"}]),{"search":["#q"],"product":[],"cart":["#buy"],"checkout":[],"unknown":["#x"]})
    def test_empty(self):
        self.assertEqual(discover_selectors([]),{k:[] for k in ("search","product","cart","checkout","unknown")})
    def test_invalid(self):
        for value in (None,[{}],[{"selector":"","role":"cart"}],[{"selector":"#x","role":1}]):
            with self.assertRaises(ValueError):
                discover_selectors(value)
if __name__ == "__main__":
    unittest.main()
