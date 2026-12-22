from candidate import coverage_report
import unittest
class Tests(unittest.TestCase):
 def test_report(self):
  g={"search":["#q"],"product":[],"cart":[],"checkout":["#c"],"unknown":["#x"]}
  self.assertEqual(coverage_report(g),{"missing":["product","cart"],"ready":False,"unknown_count":1})
  self.assertEqual(coverage_report({k:["#x"] for k in g}),{"missing":[],"ready":True,"unknown_count":1})
 def test_invalid(self):
  for x in (None,{},{"search":1}):
   with self.assertRaises(ValueError): coverage_report(x)
unittest.main()
