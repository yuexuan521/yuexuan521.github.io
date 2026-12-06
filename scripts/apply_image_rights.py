#!/usr/bin/env python3
"""Apply visible moon + XMP rights metadata to allowlisted original images.

Usage:
  python scripts/apply_image_rights.py --check
  python scripts/apply_image_rights.py --apply
  python scripts/apply_image_rights.py --apply --force

Only entries with status=original in data/image_rights.json are processed.
Originals are backed up to D:/Hexo/image-backups before an apply.
"""

import argparse
import json
import os
import shutil
import sys
from xml.sax.saxutils import escape

from PIL import Image, ImageFilter, ImageStat, PngImagePlugin

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANIFEST = os.path.join(ROOT, "data/image_rights.json")
MOON = os.path.join(ROOT, "scripts/assets/watermark-moon.png")
BACKUP_DIR = r"D:/Hexo/image-backups"
LICENSE_URL = "https://creativecommons.org/licenses/by-nc-sa/4.0/"
WEBSTATEMENT = "https://yuexuan521.github.io/zh/copyright/"
SITE = "https://yuexuan521.github.io/"


def build_xmp(author, license_name, source=SITE):
    text = f"© 2026 {author} · {license_name}"
    return f'''<?xpacket begin="\ufeff" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
<rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#" xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/">
<dc:creator><rdf:Seq><rdf:li>{escape(author)}</rdf:li></rdf:Seq></dc:creator>
<dc:rights><rdf:Alt><rdf:li xml:lang="x-default">{escape(text)}</rdf:li></rdf:Alt></dc:rights>
<cc:license rdf:resource="{LICENSE_URL}"/>
<xmpRights:WebStatement>{WEBSTATEMENT}</xmpRights:WebStatement>
<xmpRights:Marked>True</xmpRights:Marked>
<dc:source>{escape(source)}</dc:source>
</rdf:Description></rdf:RDF></x:xmpmeta><?xpacket end="w"?>'''.encode("utf-8")


def has_license(im):
    raw = im.info.get("xmp") or im.info.get("XML:com.adobe.xmp") or b""
    if isinstance(raw, str):
        raw = raw.encode("utf-8", "replace")
    return LICENSE_URL.encode("ascii") in raw


def make_mark(im):
    w, h = im.size
    size = max(14, round(w * 0.028))
    region = im.crop((max(0, w - 120), 0, w, min(h, 120))).convert("L")
    mean = float(ImageStat.Stat(region).mean[0])
    # Light background -> dark mark with light halo; dark background -> white mark.
    ink = (17, 24, 39, 235) if mean > 150 else (255, 255, 255, 235)
    glow = (255, 255, 255) if mean > 150 else (0, 0, 0)
    moon = Image.open(MOON).convert("RGBA").resize((size, size), Image.LANCZOS)
    pad = max(6, size // 5)
    out = Image.new("RGBA", (size + pad * 2, size + pad * 2), (0, 0, 0, 0))
    halo = Image.new("RGBA", moon.size, glow + (0,))
    halo.putalpha(moon.getchannel("A").point(lambda p: int(p * 0.65)))
    out.paste(halo, (pad, pad), halo)
    out = out.filter(ImageFilter.GaussianBlur(max(2, size // 8)))
    solid = Image.new("RGBA", moon.size, ink[:3] + (0,))
    solid.putalpha(moon.getchannel("A").point(lambda p: int(p * ink[3] / 255)))
    out.paste(solid, (pad, pad), solid)
    margin = max(8, round(w * 0.012))
    return out, (w - out.width - margin, margin), mean


def process(path, rights, apply, force):
    im = Image.open(path)
    if not has_license(im):
        if not apply:
            return False, "missing XMP"
        if os.path.dirname(path) and not os.path.isdir(BACKUP_DIR):
            os.makedirs(BACKUP_DIR, exist_ok=True)
        backup = os.path.join(BACKUP_DIR, os.path.basename(path))
        if not os.path.exists(backup):
            shutil.copy2(path, backup)
        mark, pos, mean = make_mark(im)
        canvas = im.convert("RGBA")
        canvas.alpha_composite(mark, pos)
        xmp = build_xmp(rights.get("author", "YueXuan"), rights.get("license", "CC BY-NC-SA 4.0"), rights.get("source", SITE))
        ext = os.path.splitext(path)[1].lower()
        if ext == ".webp":
            canvas.convert("RGB").save(path, "WEBP", quality=95, method=6, xmp=xmp)
        elif ext == ".png":
            info = PngImagePlugin.PngInfo()
            info.add_text("XML:com.adobe.xmp", xmp.decode("utf-8"))
            canvas.save(path, "PNG", pnginfo=info, optimize=True)
        else:
            raise RuntimeError(f"unsupported format: {ext}")
        check = Image.open(path)
        if not has_license(check):
            raise RuntimeError("XMP verification failed after save")
        return True, f"marked (sample luminance {mean:.0f})"
    if apply and force:
        return False, "already has XMP; --force not implemented to avoid double marks"
    return True, "already has XMP"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()
    if not (args.apply or args.check):
        ap.error("choose --check or --apply")
    manifest = json.load(open(MANIFEST, encoding="utf-8"))
    total = changed = failed = 0
    for name, rights in sorted(manifest.items()):
        if rights.get("status") != "original":
            continue
        total += 1
        path = os.path.join(ROOT, "static/images/blog", name)
        if not os.path.isfile(path):
            print(f"MISSING {name}")
            failed += 1
            continue
        try:
            ok, msg = process(path, rights, args.apply, args.force)
            print(f"{'OK' if ok else 'FAIL'} {name}: {msg}")
            if args.apply and ok and msg.startswith("marked"):
                changed += 1
            if args.check and not ok:
                failed += 1
        except Exception as e:
            print(f"FAIL {name}: {type(e).__name__}: {e}")
            failed += 1
    print(f"allowlisted originals={total} changed={changed} failed={failed}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
