#!/usr/bin/env python3
"""Check generated HTML for broken internal links and missing anchors.

Usage: python scripts/check_links.py [public]
Only same-site references are checked; external URLs are ignored. The
honeypot-blocklist project is a separate site sharing this hostname.
"""

import os
import posixpath
import sys
import urllib.parse
from html.parser import HTMLParser

ROOT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else "public")
BASE_HOST = "yuexuan521.github.io"
IGNORE_PREFIXES = ("/honeypot-blocklist/",)


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links = []
        self.ids = set()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "a" and "href" in a:
            self.links.append(a["href"])
        if "id" in a:
            self.ids.add(a["id"])
        if tag == "a" and "name" in a:
            self.ids.add(a["name"])


def candidates(path):
    path = posixpath.normpath(path)
    out = [path]
    if path.endswith("/"):
        out.append(path + "index.html")
    elif not posixpath.splitext(path)[1]:
        out.append(path + "/index.html")
    return out


def main():
    pages = {}
    all_urls = set()
    for dp, _, fs in os.walk(ROOT):
        for fn in fs:
            p = os.path.join(dp, fn)
            rel = os.path.relpath(p, ROOT).replace(os.sep, "/")
            if rel == "index.html":
                url = "/"
            elif rel.endswith("/index.html"):
                url = "/" + rel[:-10]
            else:
                url = "/" + rel
            all_urls.add(url)
            all_urls.add("/" + rel)
            if fn.endswith(".html"):
                parser = PageParser()
                parser.feed(open(p, encoding="utf-8", errors="replace").read())
                pages[p] = (url, rel, parser)

    url_to_page = {}
    for p, (url, rel, _) in pages.items():
        for cand in candidates(url):
            url_to_page.setdefault(cand, p)

    broken = []
    empty = []
    for p, (url, rel, parser) in pages.items():
        for href in parser.links:
            h = (href or "").strip()
            if not h:
                empty.append(rel)
                continue
            low = h.lower()
            if low.startswith(("mailto:", "tel:", "javascript:", "data:")):
                continue
            absu = urllib.parse.urljoin("https://" + BASE_HOST + url, h)
            parsed = urllib.parse.urlparse(absu)
            if parsed.netloc and parsed.netloc != BASE_HOST:
                continue
            path = urllib.parse.unquote(parsed.path)
            if path == "":
                path = url
            if any(path.startswith(prefix) for prefix in IGNORE_PREFIXES):
                continue
            target_url = next((c for c in candidates(path) if c in all_urls), None)
            if target_url is None:
                broken.append((rel, href, path))
                continue
            target = url_to_page.get(target_url)
            if parsed.fragment and target is not None:
                frag = urllib.parse.unquote(parsed.fragment)
                if frag not in pages[target][2].ids:
                    broken.append((rel, href, path + "#" + frag))

    print(f"checked {len(pages)} HTML pages; broken={len(broken)} empty={len(empty)}")
    for item in broken[:25]:
        print("BROKEN", item)
    for rel in empty[:10]:
        print("EMPTY", rel)
    return 1 if (broken or empty) else 0


if __name__ == "__main__":
    sys.exit(main())
