"""Read-only validation of independently reviewed first-client evidence.

The native backlog trust policy supplies authorized human public keys. Evidence
and signed receipts stay outside the worktree. No approval or signature is made
here. Hashes establish byte identity, while the human reviewer attests meaning.
"""
import hashlib
import os
import re
import stat
import time
from pathlib import Path

HEX = re.compile(r"[a-f0-9]{64}\Z")
COMMIT = re.compile(r"[a-f0-9]{40}\Z")
STAGES = ("intake", "exceptions", "review", "delivery", "retest", "support")
G1_REFS = ("ownerApproval", "terms", "taxInvoicing", "businessContact",
           "privacyRetention", "publicationPolicy", "privateRuntime",
           "reviewerEnrollment", "safetyReview")
G2_REFS = ("authority", "privateStaging", "approvedScope", "recipient",
           "quote", "delivery", "receipt", "finding", "reproduction",
           "retest", "coverageAcknowledgement", "timeRecord")
G3_REFS = ("acquisition", "conversion", "delivery", "refunds", "retention",
           "cost", "incidents", "accuracyReview", "ownerRelease")


def require(ok, code):
    if not ok:
        raise ValueError(code)


def private_bytes(path, root, limit=32_000_000):
    path = Path(path)
    require(path.is_absolute() and path.resolve(strict=True) == path and
            Path(root).resolve() not in path.parents, "PRIVATE_PATH_REQUIRED")
    parent, before = path.parent.stat(), path.lstat()
    owned = lambda s: s.st_uid == os.getuid()
    require(stat.S_ISDIR(parent.st_mode) and not parent.st_mode & 0o077 and owned(parent) and
            stat.S_ISREG(before.st_mode) and before.st_nlink == 1 and
            not before.st_mode & 0o077 and owned(before) and before.st_size <= limit,
            "PRIVATE_FILE_REQUIRED")
    fd = os.open(path, os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0))
    try:
        opened = os.fstat(fd)
        require((opened.st_dev, opened.st_ino) == (before.st_dev, before.st_ino) and
                stat.S_ISREG(opened.st_mode) and opened.st_nlink == 1 and
                not opened.st_mode & 0o077 and owned(opened) and opened.st_size <= limit,
                "PRIVATE_FILE_CHANGED")
        chunks, size = [], 0
        while chunk := os.read(fd, 65536):
            size += len(chunk)
            require(size <= limit, "PRIVATE_FILE_TOO_LARGE")
            chunks.append(chunk)
        after, named = os.fstat(fd), path.lstat()
        require(size == opened.st_size == after.st_size and
                (after.st_mtime_ns, after.st_ctime_ns) == (opened.st_mtime_ns, opened.st_ctime_ns) and
                (named.st_dev, named.st_ino, named.st_nlink) == (opened.st_dev, opened.st_ino, 1),
                "PRIVATE_FILE_CHANGED")
        return b"".join(chunks)
    finally:
        os.close(fd)


def valid_hash(value):
    return isinstance(value, str) and HEX.fullmatch(value) is not None


def number(value):
    return type(value) is int and 0 <= value <= 2**53 - 1


def exact(value, keys):
    return isinstance(value, dict) and set(value) == set(keys)


def median_twice(values):
    ordered = sorted(values)
    n = len(ordered)
    return 2 * ordered[n // 2] if n % 2 else ordered[n // 2 - 1] + ordered[n // 2]


def check_facts(gate, facts, blob):
    def refs(obj, keys):
        require(isinstance(obj, dict), "FACTS_INVALID")
        for key in keys:
            blob(obj.get(key))

    if gate == "G1":
        require(exact(facts, (*G1_REFS, "ownerApproved", "openSafetyIssues")) and
                facts["ownerApproved"] is True and type(facts["openSafetyIssues"]) is int and
                facts["openSafetyIssues"] == 0, "OWNER_APPROVAL_REQUIRED")
        refs(facts, G1_REFS)
        return {}
    if gate == "G2":
        require(exact(facts, (*G2_REFS, "consent", "reportSha256", "receiptReportSha256",
                              "findingSha256", "reproducedFindingSha256", "retestedFindingSha256",
                              "cleanRetest", "coverageAcknowledged")) and
                facts["consent"] is True and facts["cleanRetest"] is True and
                facts["coverageAcknowledged"] is True, "PILOT_APPROVAL_REQUIRED")
        refs(facts, G2_REFS)
        require(facts["reportSha256"] == facts["delivery"] == facts["receiptReportSha256"] and
                facts["findingSha256"] == facts["finding"] == facts["reproducedFindingSha256"] ==
                facts["retestedFindingSha256"] and valid_hash(facts["findingSha256"]),
                "PILOT_BINDING_MISMATCH")
        return {}
    require(gate == "G3" and exact(facts, (*G3_REFS, "orders", "correctFindings",
            "assessedFindings", "unreviewedFindings", "ownerApproved")), "RELEASE_FACTS_INVALID")
    refs(facts, G3_REFS)
    orders = facts["orders"]
    require(isinstance(orders, list) and 10 <= len(orders) <= 10000 and
            facts["ownerApproved"] is True, "PAID_ORDERS_REQUIRED")
    ids, payments, times, reviews = set(), set(), [], []
    for order in orders:
        require(exact(order, ("orderSha256", "paymentSha256", "timeSha256", "currency",
                              "paidMinor", "refundMinor", "operatorStagesMs", "machineMs")),
                "ORDER_INVALID")
        refs(order, ("orderSha256", "paymentSha256", "timeSha256"))
        require(order["orderSha256"] not in ids and order["paymentSha256"] not in payments and
                isinstance(order["currency"], str) and re.fullmatch(r"[A-Z]{3}", order["currency"]) and
                number(order["paidMinor"]) and order["paidMinor"] > 0 and
                number(order["refundMinor"]) and order["refundMinor"] <= order["paidMinor"] and
                number(order["machineMs"]) and exact(order["operatorStagesMs"], STAGES) and
                all(number(v) for v in order["operatorStagesMs"].values()), "ORDER_INVALID")
        ids.add(order["orderSha256"])
        payments.add(order["paymentSha256"])
        times.append(sum(order["operatorStagesMs"].values()))
        reviews.append(order["operatorStagesMs"]["review"])
    correct, assessed, unreviewed = (facts[k] for k in ("correctFindings", "assessedFindings", "unreviewedFindings"))
    require(all(number(n) for n in (correct, assessed, unreviewed)) and
            assessed > 0 and correct <= assessed, "ACCURACY_EVIDENCE_REQUIRED")
    p90 = sorted(times)[(9 * len(times) + 9) // 10 - 1]
    require(median_twice(times) < 3_600_000 and p90 <= 2_700_000 and
            median_twice(reviews) <= 1_440_000 and correct * 100 >= assessed * 95,
            "COMMERCIAL_TARGETS_NOT_MET")
    return {"paidOrders": len(orders), "medianOperatorMsTwice": median_twice(times),
            "p90OperatorMs": p90, "medianReviewMsTwice": median_twice(reviews),
            "assessedFindings": assessed, "correctFindings": correct, "unreviewedFindings": unreviewed}


def assess_external(root, backlog, manifest, trust, commit, now=None):
    """Return only gate states and aggregate metrics. No private content is emitted."""
    now = int(time.time()) if now is None else now
    result = {g: {"verified": False, "reason": "EVIDENCE_REQUIRED"} for g in ("G1", "G2", "G3")}
    try:
        require(manifest and trust and COMMIT.fullmatch(commit or ""), "EVIDENCE_REQUIRED")
        file = backlog.protected_file(manifest, root, secret=True)
        data = backlog.parse_json(private_bytes(file, root, 65536).decode("utf-8"))
        require(exact(data, ("version", "sourceCommit", "policySha256", "engagementSha256", "receipts")) and
                data["version"] == 1 and data["sourceCommit"] == commit and valid_hash(data["policySha256"]) and
                (data["engagementSha256"] is None or valid_hash(data["engagementSha256"])) and
                isinstance(data["receipts"], dict) and set(data["receipts"]) <= set(result),
                "MANIFEST_INVALID")
        cache = {}

        def blob(digest):
            require(valid_hash(digest), "EVIDENCE_HASH_INVALID")
            if digest not in cache:
                raw = private_bytes(file.parent / "evidence" / (digest + ".bin"), root)
                require(raw and hashlib.sha256(raw).hexdigest() == digest, "EVIDENCE_BYTES_CHANGED")
                cache[digest] = True
            return digest

        blob(data["policySha256"])
        for gate in result:
            receipt = data["receipts"].get(gate)
            if receipt is None:
                continue
            try:
                require(exact(receipt, ("payload", "signature")), "RECEIPT_INVALID")
                p = receipt["payload"]
                require(exact(p, ("version", "project", "gate", "sourceCommit", "policySha256",
                                  "scopeSha256", "verifier", "at", "expiresAt", "facts")) and
                        p["version"] == 1 and p["project"] == "QA" and p["gate"] == gate and
                        p["sourceCommit"] == commit and p["policySha256"] == data["policySha256"] and
                        p["scopeSha256"] == (data["engagementSha256"] if gate == "G2" else data["policySha256"]) and
                        valid_hash(p["scopeSha256"]) and number(p["at"]) and number(p["expiresAt"]) and
                        p["at"] <= now < p["expiresAt"] and isinstance(p["verifier"], str) and
                        re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_.-]{0,63}", p["verifier"]) and
                        isinstance(receipt["signature"], str) and re.fullmatch(r"[a-f0-9]{128}", receipt["signature"]),
                        "RECEIPT_SCOPE_OR_TIME_INVALID")
                role, key = backlog.trust_entry(trust, p["verifier"], root)
                require(role == "human" and backlog.valid_signature(p, receipt["signature"], key),
                        "HUMAN_SIGNATURE_REQUIRED")
                if gate == "G2":
                    blob(data["engagementSha256"])
                metrics = check_facts(gate, p["facts"], blob)
                result[gate] = {"verified": True, "reason": "SIGNED_EVIDENCE_VALID", "metrics": metrics}
            except (ValueError, KeyError, TypeError, OSError, backlog.Error):
                result[gate] = {"verified": False, "reason": "RECEIPT_INVALID_OR_INCOMPLETE"}
    except (ValueError, KeyError, TypeError, OSError, backlog.Error):
        pass
    return result
