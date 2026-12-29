"""Read-only dry-run compiler. Never dispatches a provider call."""
import argparse
import json
from pathlib import Path
from . import integration, profiles


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=integration.ROOT)
    parser.add_argument("--task", required=True)
    parser.add_argument("--class", dest="task_class", choices=["lookup", "transform", "code", "analysis"], default="code")
    parser.add_argument("--show-payload", action="store_true")
    args = parser.parse_args()
    profile = profiles.resolve_profile("local", "offline-fixture", "v1")
    try:
        package = integration.prepare(args.root, args.task, profile=profile, tool_mode="local",
                                      task_class=args.task_class, actions=("read", "edit", "test"),
                                      limits=dict(output_tokens=1024, margin=128, task_remaining=32768,
                                                  provider_remaining=32768, attempt_limit=32768))
    except (ValueError, KeyError, OSError) as exc:
        parser.exit(2, "Dry run rejected: " + str(exc) + "\n")
    print(json.dumps(package if args.show_payload else
                     {k: v for k, v in package.items() if k != "payload"}, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
