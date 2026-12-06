#!/usr/bin/env python3
"""Build and query perceptual hashes for content images.

Usage:
  python scripts/check_image_copies.py --build
  python scripts/check_image_copies.py --find suspect.jpg
  python scripts/check_image_copies.py --find suspect.jpg --threshold 8

dHash is used instead of a heavy image-hash dependency: resize to 9x8,
compare adjacent pixels, 64-bit fingerprint. It is useful for finding
copies that were resized/re-encoded, not for cryptographic proof.
"""

import argparse
import glob
import json
import os
import sys

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HASHES = os.path.join(ROOT, "data/image_hashes.json")
DIRS = ["blog", "ctf-writeups", "emergency", "ids", "security"]
EXTS = {".webp", ".png", ".jpg", ".jpeg", ".gif", ".bmp"}


def dhash(path, size=8):
    with Image.open(path) as im:
        im = im.convert("L").resize((size + 1, size), Image.LANCZOS)
        px = im.tobytes()
    bits = 0
    for y in range(size):
        row = px[y * (size + 1):(y + 1) * (size + 1)]
        for x in range(size):
            bits = (bits << 1) | (1 if row[x] > row[x + 1] else 0)
    return f"{bits:016x}"


def hamming(a, b):
    return bin(int(a, 16) ^ int(b, 16)).count("1")


def image_files():
    out = []
    for d in DIRS:
        for f in glob.glob(os.path.join(ROOT, "static/images", d, "**", "*"), recursive=True):
            if os.path.splitext(f)[1].lower() in EXTS:
                out.append(f)
    return sorted(out)


def build():
    data = {}
    for f in image_files():
        try:
            data[os.path.basename(f)] = dhash(f)
        except Exception as e:
            print(f"WARN {f}: {e}")
    with open(HASHES, "w", encoding="utf-8", newline="\n") as fh:
        json.dump(dict(sorted(data.items())), fh, ensure_ascii=False, separators=(",", ":"))
    print(f"wrote {HASHES}: {len(data)} hashes")
    return 0


def find(path, threshold):
    if not os.path.isfile(HASHES):
        print("run --build first", file=sys.stderr)
        return 2
    known = json.load(open(HASHES, encoding="utf-8"))
    target = dhash(path)
    hits = sorted((hamming(target, h), name) for name, h in known.items())
    print(f"target {path}: {target}")
    for dist, name in hits[:10]:
        if dist <= threshold:
            print(f"  distance={dist}  {name}")
    if not any(d <= threshold for d, _ in hits):
        print("  no close match")
    return 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--build", action="store_true")
    ap.add_argument("--find")
    ap.add_argument("--threshold", type=int, default=6)
    args = ap.parse_args()
    if args.build:
        return build()
    if args.find:
        return find(args.find, args.threshold)
    ap.error("choose --build or --find")


if __name__ == "__main__":
    sys.exit(main())
