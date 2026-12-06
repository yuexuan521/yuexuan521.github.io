#!/usr/bin/env python3
"""Keep data/images_meta.json in sync with local content images.

Usage:
  python scripts/update_image_meta.py          # add/update missing entries
  python scripts/update_image_meta.py --check  # exit 1 if anything is missing

The Hugo render hook looks up images by basename, so metadata is keyed by
basename. Images under static/images/og are intentionally excluded: they are
social-card assets, not inline article images.
"""

import argparse
import json
import os
import sys
from collections import defaultdict

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
META = os.path.join(ROOT, "data/images_meta.json")
DIRS = [
    "static/images/blog",
    "static/images/ctf-writeups",
    "static/images/emergency",
    "static/images/ids",
    "static/images/security",
]
EXTS = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true")
    args = ap.parse_args()

    meta = json.load(open(META, encoding="utf-8"))
    found = defaultdict(list)
    for rel in DIRS:
        base = os.path.join(ROOT, rel)
        if not os.path.isdir(base):
            continue
        for dirpath, _, names in os.walk(base):
            for name in names:
                if os.path.splitext(name)[1].lower() not in EXTS:
                    continue
                p = os.path.join(dirpath, name)
                try:
                    with Image.open(p) as im:
                        found[name].append((im.width, im.height, p))
                except Exception as e:
                    print(f"WARN cannot read {p}: {e}")

    added, updated, conflicts = 0, 0, []
    for name, items in sorted(found.items()):
        dims = {(w, h) for w, h, _ in items}
        if len(dims) > 1:
            conflicts.append((name, items))
            continue
        w, h, _ = items[0]
        old = meta.get(name)
        if old is None:
            meta[name] = {"w": w, "h": h}
            added += 1
        elif (old.get("w"), old.get("h")) != (w, h):
            meta[name] = {"w": w, "h": h}
            updated += 1

    for name, items in conflicts:
        print(f"CONFLICT {name}: " + ", ".join(f"{w}x{h} {p}" for w, h, p in items))

    print(f"images scanned={len(found)} added={added} updated={updated} conflicts={len(conflicts)}")
    if args.check:
        return 1 if (added or updated or conflicts) else 0

    if added or updated:
        with open(META, "w", encoding="utf-8", newline="\n") as f:
            json.dump(dict(sorted(meta.items())), f, ensure_ascii=False, separators=(",", ":"))
        print(f"wrote {META}")
    return 1 if conflicts else 0


if __name__ == "__main__":
    sys.exit(main())
