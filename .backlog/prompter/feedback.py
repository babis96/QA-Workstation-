"""Privacy-limited attempt records. Verification is supplied by a trusted adapter."""
import json
import re
import sqlite3

IDENT = re.compile(r"[A-Za-z0-9][A-Za-z0-9_.-]{0,95}\Z")
HASH = re.compile(r"[a-f0-9]{64}\Z")
IDENT_FIELDS = ("attempt_id", "task_id", "spec_hash", "profile_version", "template_version",
                "package_hash", "task_class", "tool_mode", "risk", "language", "split", "variant")
USAGE = ("estimated_input", "reserved_output", "actual_input", "actual_output", "cached_input", "latency_ms")
CATEGORIES = {"submitted", "blocked", "invalid", "infrastructure_failure", "model_refusal", "safety_violation"}
VERDICTS = {"verified_success", "verified_failure", "missing_evidence"}


def validate_attempt(record):
    fields = set(IDENT_FIELDS + USAGE) | {"retry", "category"}
    if not isinstance(record, dict) or set(record) != fields:
        raise ValueError("FEEDBACK_FIELDS_DENIED")
    if any(not isinstance(record[k], str) or not IDENT.fullmatch(record[k]) for k in IDENT_FIELDS):
        raise ValueError("FEEDBACK_ID_INVALID")
    if not HASH.fullmatch(record["spec_hash"]) or not HASH.fullmatch(record["package_hash"]):
        raise ValueError("FEEDBACK_HASH_INVALID")
    if record["category"] not in CATEGORIES or type(record["retry"]) is not int or record["retry"] < 0:
        raise ValueError("FEEDBACK_CATEGORY_INVALID")
    if any(record[k] is not None and (type(record[k]) is not int or record[k] < 0) for k in USAGE):
        raise ValueError("FEEDBACK_USAGE_INVALID")
    if (record["cached_input"] is not None and record["actual_input"] is not None
            and record["cached_input"] > record["actual_input"]):
        raise ValueError("FEEDBACK_CACHE_INVALID")


class FeedbackStore:
    """A local observation store, never a quota or authorization ledger."""
    def __init__(self, path):
        self.db = sqlite3.connect(path, timeout=10)
        self.db.execute("PRAGMA foreign_keys=ON")
        self.db.executescript("""
          CREATE TABLE IF NOT EXISTS attempts (
            attempt_id TEXT PRIMARY KEY, body TEXT NOT NULL);
          CREATE TABLE IF NOT EXISTS verdicts (
            attempt_id TEXT PRIMARY KEY REFERENCES attempts(attempt_id),
            verdict TEXT NOT NULL, receipt_hash TEXT NOT NULL);
        """)

    def close(self):
        self.db.close()

    def record(self, record):
        validate_attempt(record)
        body = json.dumps(record, sort_keys=True, separators=(",", ":"))
        with self.db:
            row = self.db.execute("SELECT body FROM attempts WHERE attempt_id=?", (record["attempt_id"],)).fetchone()
            if row:
                if row[0] != body:
                    raise ValueError("ATTEMPT_ID_CONFLICT")
                return False
            self.db.execute("INSERT INTO attempts VALUES (?,?)", (record["attempt_id"], body))
        return True

    def record_verdict(self, attempt_id, verdict, receipt_hash, verify):
        if (verdict not in VERDICTS or not isinstance(receipt_hash, str)
                or not HASH.fullmatch(receipt_hash) or not callable(verify)):
            raise ValueError("VERDICT_INVALID")
        row = self.db.execute("SELECT body FROM attempts WHERE attempt_id=?", (attempt_id,)).fetchone()
        if not row:
            raise ValueError("ATTEMPT_NOT_FOUND")
        attempt = json.loads(row[0])
        if verify(attempt, verdict, receipt_hash) is not True:
            raise ValueError("VERDICT_NOT_VERIFIED")
        with self.db:
            old = self.db.execute("SELECT verdict, receipt_hash FROM verdicts WHERE attempt_id=?",
                                  (attempt_id,)).fetchone()
            if old:
                if old != (verdict, receipt_hash):
                    raise ValueError("VERDICT_CONFLICT")
                return False
            self.db.execute("INSERT INTO verdicts VALUES (?,?,?)", (attempt_id, verdict, receipt_hash))
        return True

    def records(self):
        rows = self.db.execute("""SELECT a.body, v.verdict, v.receipt_hash FROM attempts a
                                  LEFT JOIN verdicts v USING (attempt_id) ORDER BY a.attempt_id""")
        return [dict(json.loads(body), verdict=verdict or "pending", receipt_hash=receipt)
                for body, verdict, receipt in rows]


def usage_summary(records):
    """Include every retry in token totals; unknown usage stays unknown."""
    known = [r for r in records if r["actual_input"] is not None and r["actual_output"] is not None]
    successes = {(r["task_id"], r["spec_hash"]) for r in records if r.get("verdict") == "verified_success"}
    tokens = sum(r["actual_input"] + r["actual_output"] for r in known)
    return {"attempts": len(records), "known_attempts": len(known), "known_tokens": tokens,
            "verified_successes": len(successes),
            "tokens_per_verified_success": tokens / len(successes) if successes and len(known) == len(records) else None}
