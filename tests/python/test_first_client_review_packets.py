import unittest
from pathlib import Path
from unittest.mock import patch

from lib.first_client_review_packets import build_packets, canonical_digest

ROOT = Path(__file__).resolve().parents[2]


class FirstClientPacketTests(unittest.TestCase):
    def test_packet_preserves_original_acceptance_and_never_certifies(self):
        report = build_packets(ROOT, ["APQA-001", "APQA-021"])
        self.assertEqual(len(report["packets"]), 2)
        for packet in report["packets"]:
            self.assertTrue(packet["acceptance"])
            self.assertEqual(packet["semanticReview"], "REQUIRED")
            self.assertFalse(packet["certifiedByThisPacket"])
        first = report["packets"][0]
        self.assertTrue(first["candidateIntegrity"]["valid"])
        self.assertTrue(first["candidate"]["witnesses"])
        self.assertTrue(all(w["sha256"] for w in first["candidate"]["witnesses"]))
        self.assertEqual(report["packetSha256"], canonical_digest(
            {k: v for k, v in report.items() if k != "packetSha256"}))

    def test_unknown_and_duplicate_ids_rejected(self):
        for ids in (["APQA-001", "APQA-001"], ["QA-99999"], ["../secret"], []):
            with self.assertRaises(ValueError):
                build_packets(ROOT, ids)

    def test_invalid_candidate_does_not_supply_witnesses(self):
        with patch("lib.first_client_review_packets.candidate_integrity",
                   return_value={"valid": False, "reason": "TEST_INVALID"}):
            packet = build_packets(ROOT, ["APQA-001"])["packets"][0]
        self.assertFalse(packet["candidateIntegrity"]["valid"])
        self.assertIsNone(packet["candidate"])
        self.assertFalse(packet["certifiedByThisPacket"])

    def test_digest_binds_acceptance_and_evidence(self):
        original = {"acceptance": ["one"], "evidence": "sha"}
        altered = {"acceptance": ["two"], "evidence": "sha"}
        self.assertNotEqual(canonical_digest(original), canonical_digest(altered))
        self.assertEqual(canonical_digest(original), canonical_digest(dict(reversed(list(original.items())))))


if __name__ == "__main__":
    unittest.main()
