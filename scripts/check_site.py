#!/usr/bin/env python3
"""Build-time sanity checks for the generated site.

Zero external dependencies: run after `hugo --minify` with the output dir
(defaults to ./public). Fails on broken local assets, heading jumps in
articles, missing descriptions/OG images, or missing noindex on utility pages.
"""

import argparse
import os
import re
import sys
import urllib.parse
from html.parser import HTMLParser

IMG_RE = re.compile(r'<img\b[^>]*\bsrc=["\']?([^"\'\s>]+)', re.I)
ASSET_RE = re.compile(r'<(?:script|link)\b[^>]*(?:src|href)=["\']?([^"\'\s>]+)', re.I)
HEADING_RE = re.compile(r'<h([1-6])\b', re.I)
DESC_RE = re.compile(r'<meta\s+name=description\s+content="([^"]*)"', re.I)
OG_RE = re.compile(r'<meta\s+property=og:image\s+content="([^"]+)"', re.I)
CANONICAL_RE = re.compile(r'<link\s+rel=canonical\s+href=([^ >]+)', re.I)
INLINE_SCRIPT_RE = re.compile(r'<script\b([^>]*)>(.*?)</script>', re.I | re.S)

SKIP_SCHEMES = ("http://", "https://", "//", "mailto:", "tel:", "javascript:", "data:")
IMAGE_EXTS = {".webp", ".png", ".jpg", ".jpeg", ".gif"}
MAX_IMAGE_BYTES = 300 * 1024
MAX_ARCHIVE_BYTES = 300 * 1024


class A11yParser(HTMLParser):
    """Lightweight structural checks that do not need a browser."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.img_missing_dim = []
        self.toc_aside = False
        self.toc_nav_unlabeled = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "img" and (not a.get("width") or not a.get("height")):
            self.img_missing_dim.append(a.get("src", "?"))
        if tag == "aside" and a.get("id") == "toc-container":
            self.toc_aside = True
        if tag == "nav" and a.get("id") == "TableOfContents" and not a.get("aria-label"):
            self.toc_nav_unlabeled = True

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)


def local_path(url):
    url = urllib.parse.unquote(url).split("#", 1)[0].split("?", 1)[0]
    return url


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("root", nargs="?", default="public")
    args = ap.parse_args()
    root = os.path.abspath(args.root)
    if not os.path.isdir(root):
        print(f"ERROR: output directory not found: {root}")
        return 1

    errors = []
    pages = 0
    images = 0
    for dirpath, _, filenames in os.walk(root):
        for fn in filenames:
            if not fn.endswith(".html"):
                continue
            p = os.path.join(dirpath, fn)
            rel = os.path.relpath(p, root).replace(os.sep, "/")
            html = open(p, encoding="utf-8", errors="replace").read()
            pages += 1

            for url in IMG_RE.findall(html):
                url = local_path(url)
                if not url or url.startswith(SKIP_SCHEMES) or url.startswith("{"):
                    continue
                images += 1
                if url.startswith("/"):
                    target = os.path.join(root, url.lstrip("/"))
                else:
                    target = os.path.normpath(os.path.join(dirpath, url))
                if not os.path.isfile(target):
                    errors.append(f"{rel}: missing image {url}")

            for url in ASSET_RE.findall(html):
                url = local_path(url)
                if not url or url.startswith(SKIP_SCHEMES):
                    continue
                if not url.startswith(("/assets/", "/favicon", "/apple-touch-icon")):
                    continue
                target = os.path.join(root, url.lstrip("/"))
                if not os.path.isfile(target):
                    errors.append(f"{rel}: missing asset {url}")

            if rel.startswith("zh/posts/") or rel == "zh/archives/index.html":
                levels = [int(x) for x in HEADING_RE.findall(html)]
                prev = 0
                for lv in levels:
                    if prev and lv > prev + 1:
                        errors.append(f"{rel}: heading jump h{prev}->h{lv}")
                        break
                    prev = lv

            if rel.startswith("zh/posts/") and rel.endswith("/index.html"):
                m = DESC_RE.search(html)
                if not m or len(m.group(1).strip()) < 20:
                    errors.append(f"{rel}: missing or too-short meta description")
                if "og:image" not in html:
                    errors.append(f"{rel}: missing og:image")
                if "rel=license" not in html:
                    errors.append(f"{rel}: missing rel=license")
                if "post-license" not in html:
                    errors.append(f"{rel}: missing post license notice")
                if "meta name=copyright" not in html:
                    errors.append(f"{rel}: missing copyright meta")
                for og_url in OG_RE.findall(html):
                    path = urllib.parse.urlparse(og_url).path
                    if path.startswith("/images/"):
                        target = os.path.join(root, path.lstrip("/"))
                        if not os.path.isfile(target):
                            errors.append(f"{rel}: missing og:image file {path}")

            if rel in ("zh/404.html", "zh/search/index.html"):
                if not re.search(r'name=robots\s+content="[^"]*noindex', html, re.I):
                    errors.append(f"{rel}: expected noindex")
            if rel == "zh/post/index.html":
                if re.search(r'name=robots\s+content="[^"]*noindex', html, re.I):
                    errors.append(f"{rel}: expected indexable (matches sitemap and breadcrumb)")

            page_match = re.search(r'/page/(\d+)/index\.html$', rel)
            if page_match and int(page_match.group(1)) > 1:
                m = CANONICAL_RE.search(html)
                expected = urllib.parse.unquote("/" + rel[:-len("index.html")])
                canonical = urllib.parse.unquote(urllib.parse.urlparse(m.group(1)).path) if m else ""
                if expected not in canonical:
                    errors.append(f"{rel}: paginator canonical is not self")

            if '<p><div class=post-img-view' in html:
                errors.append(f"{rel}: invalid <p><div> image wrapper")

            # 无障碍/工程卫生：图片尺寸、TOC 地标、滚动监听与内联脚本噪声
            a11y = A11yParser()
            a11y.feed(html)
            for src in a11y.img_missing_dim[:5]:
                errors.append(f"{rel}: <img> missing width/height ({src})")
            if a11y.toc_aside:
                errors.append(f"{rel}: TOC uses <aside> inside <main>")
            if a11y.toc_nav_unlabeled:
                errors.append(f"{rel}: TOC <nav> missing aria-label")
            for attrs, script in INLINE_SCRIPT_RE.findall(html):
                if re.search(r"\bsrc\s*=", attrs, re.I):
                    continue
                if re.search(r"\bonscroll\s*=", script):
                    errors.append(f"{rel}: inline script overwrites onscroll")
                if re.search(r"\bconsole\.log\s*\(", script):
                    errors.append(f"{rel}: inline script writes console.log")

    # 轻量性能预算：单张图片与归档页体积
    images_dir = os.path.join(root, "images")
    if os.path.isdir(images_dir):
        for dirpath, _, filenames in os.walk(images_dir):
            for fn in filenames:
                if os.path.splitext(fn)[1].lower() not in IMAGE_EXTS:
                    continue
                p = os.path.join(dirpath, fn)
                size = os.path.getsize(p)
                if size > MAX_IMAGE_BYTES:
                    rel = os.path.relpath(p, root).replace(os.sep, "/")
                    errors.append(f"performance budget: {rel} is {size // 1024} KB (> 300 KB)")

    archive_path = os.path.join(root, "zh/archives/index.html")
    if os.path.isfile(archive_path):
        archive_size = os.path.getsize(archive_path)
        if archive_size > MAX_ARCHIVE_BYTES:
            errors.append(f"performance budget: zh/archives/index.html is {archive_size // 1024} KB (> 300 KB)")

    if not os.path.isfile(os.path.join(root, "zh/copyright/index.html")):
        errors.append("missing zh/copyright/index.html")

    cname_path = os.path.join(root, "CNAME")
    if not os.path.isfile(cname_path):
        errors.append("missing CNAME for custom domain yuexuan.cv")
    else:
        cname = open(cname_path, encoding="utf-8", errors="replace").read().strip()
        if cname != "yuexuan.cv":
            errors.append(f"CNAME mismatch: expected yuexuan.cv, got {cname!r}")

    sitemap_path = os.path.join(root, "zh/sitemap.xml")
    if not os.path.isfile(sitemap_path):
        errors.append("missing zh/sitemap.xml")
    else:
        sitemap = open(sitemap_path, encoding="utf-8", errors="replace").read()
        if "/zh/search/</loc>" in sitemap:
            errors.append("zh/sitemap.xml: noindex search page is listed")
        for loc in re.findall(r"<loc>([^<]+)</loc>", sitemap):
            path = urllib.parse.urlparse(loc).path
            if not path.startswith("/zh/"):
                continue
            target = os.path.join(root, path.lstrip("/"), "index.html")
            if os.path.isfile(target):
                target_html = open(target, encoding="utf-8", errors="replace").read()
                if re.search(r'name=robots\s+content="[^"]*noindex', target_html, re.I):
                    errors.append(f"zh/sitemap.xml: lists noindex page {path}")

    print(f"checked {pages} HTML pages, {images} local image references")
    if errors:
        print(f"\n{len(errors)} issue(s):")
        for e in errors[:25]:
            print(" -", e)
        if len(errors) > 25:
            print(f" ... and {len(errors) - 25} more")
        return 1
    print("OK: assets, headings, descriptions, OG, noindex, a11y and performance budget checks passed")
    return 0


if __name__ == "__main__":
    sys.exit(main())
