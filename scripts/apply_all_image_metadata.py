#!/usr/bin/env python3
"""Write CC BY-NC-SA 4.0 XMP metadata to all content images.

This is metadata-only: ExifTool updates the container metadata without
recompressing pixels. Visible marks remain controlled by image_rights.json.

Usage:
  python scripts/apply_all_image_metadata.py --check
  python scripts/apply_all_image_metadata.py --apply
  python scripts/apply_all_image_metadata.py --apply --limit 10
"""

import argparse
import glob
import os
import shutil
import subprocess
import sys
import tempfile

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIRS = ["blog", "ctf-writeups", "emergency", "ids", "security"]
EXTS = {".webp", ".png", ".jpg", ".jpeg", ".gif", ".bmp"}
LICENSE = "https://creativecommons.org/licenses/by-nc-sa/4.0/"
SITE = "https://yuexuan.cv/"
WEBSTATEMENT = "https://yuexuan.cv/zh/copyright/"
OLD_HOST = b"yuexuan521.github.io"
RIGHTS = "© 2026 YueXuan · CC BY-NC-SA 4.0"
EXIFTOOL_CANDIDATES = [
    os.environ.get("EXIFTOOL", ""),
    shutil.which("exiftool") or "",
    r"C:/Users/yuexuan/AppData/Local/Programs/ExifTool/ExifTool.exe",
]


def find_exiftool():
    for p in EXIFTOOL_CANDIDATES:
        if p and os.path.isfile(p):
            return p
    return None


def image_files():
    out = []
    for d in DIRS:
        for f in glob.glob(os.path.join(ROOT, "static/images", d, "**", "*"), recursive=True):
            if os.path.splitext(f)[1].lower() in EXTS:
                out.append(f)
    return out


def has_license(path):
    try:
        im = Image.open(path)
        raw = im.info.get("xmp") or im.info.get("XML:com.adobe.xmp") or b""
        if isinstance(raw, str):
            raw = raw.encode("utf-8", "replace")
        return (
            LICENSE.encode("ascii") in raw
            and WEBSTATEMENT.encode("ascii") in raw
            and SITE.encode("ascii") in raw
            and OLD_HOST not in raw
        )
    except Exception:
        return False


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--limit", type=int, default=0)
    args = ap.parse_args()
    if not (args.apply or args.check):
        ap.error("choose --check or --apply")

    files = image_files()
    if args.limit:
        files = files[:args.limit]
    missing = [f for f in files if not has_license(f)]
    print(f"images={len(files)} up_to_date={len(files)-len(missing)} needs_update={len(missing)}")
    if args.check:
        for f in missing[:20]:
            print("MISSING", os.path.relpath(f, ROOT).replace(os.sep, "/"))
        return 1 if missing else 0

    exiftool = find_exiftool()
    if not exiftool:
        print("ERROR: exiftool not found; set EXIFTOOL or install ExifTool")
        return 2
    if not missing:
        return 0

    # Use an argument file so 3,500 paths do not exceed Windows command limits.
    with tempfile.NamedTemporaryFile("w", encoding="utf-8", suffix=".args", delete=False, newline="\n") as fh:
        argfile = fh.name
        fh.write("-overwrite_original\n")
        fh.write(f"-XMP-dc:Creator=YueXuan\n")
        fh.write(f"-XMP-dc:Rights={RIGHTS}\n")
        fh.write(f"-XMP-cc:License={LICENSE}\n")
        fh.write(f"-XMP-xmpRights:WebStatement={WEBSTATEMENT}\n")
        fh.write("-XMP-xmpRights:Marked=True\n")
        fh.write(f"-XMP-dc:Source={SITE}\n")
        fh.write("-XMP-photoshop:Source=\n")  # 旧版本曾写入 photoshop:Source，迁移时删除
        for f in missing:
            fh.write(f + "\n")
    try:
        cmd = [exiftool, "-charset", "filename=UTF8", "-@", argfile]
        print("running exiftool on", len(missing), "files")
        p = subprocess.run(cmd, cwd=ROOT, text=True, capture_output=True)
        print(p.stdout[-2000:])
        if p.returncode != 0:
            print(p.stderr[-2000:], file=sys.stderr)
            return p.returncode
    finally:
        try:
            os.unlink(argfile)
        except OSError:
            pass

    still = [f for f in missing if not has_license(f)]
    print(f"updated={len(missing)-len(still)} still_missing={len(still)}")
    for f in still[:20]:
        print("STILL_MISSING", os.path.relpath(f, ROOT).replace(os.sep, "/"))
    return 1 if still else 0


if __name__ == "__main__":
    sys.exit(main())
