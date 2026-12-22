from candidate import infer_role
import unittest
class Tests(unittest.TestCase):
 def test_roles(self):
  for role in ("search","product","cart","checkout"): self.assertEqual(infer_role("button",role.upper()),role)
  self.assertEqual(infer_role("button","other"),"unknown")
 def test_invalid(self):
  for a,b in [(None,"cart"),("","cart"),("a",1)]:
   with self.assertRaises(ValueError): infer_role(a,b)
unittest.main()
