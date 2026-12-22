from candidate import normalize_inventory
import unittest
class Tests(unittest.TestCase):
 def test_valid(self):
  self.assertEqual(normalize_inventory([{"selector":"#A","tag":"BUTTON"}]),[{"selector":"#A","tag":"button"}])
 def test_invalid(self):
  for x in (None,[{}],[{"selector":"","tag":"a"}]):
   with self.assertRaises(ValueError): normalize_inventory(x)
unittest.main()
