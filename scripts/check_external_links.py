#!/usr/bin/env python3
"""Audit external links using scripts/external_allowlist.txt.

Usage:
  python scripts/check_external_links.py public
  python scripts/check_external_links.py public --no-fail

Only 404/410 are treated as failures by default. Share buttons, anti-bot
domains and regionally unreachable sites belong in the allowlist; they are
reported separately instead of failing the run.
"""

import argparse
import concurrent.futures
import os
import ssl
import sys
import urllib.error
import urllib.parse
import urllib.request
from collections import Counter, defaultdict
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE_HOST = "yuexuan.cv"
LEGACY_HOSTS = {"yuexuan521.github.io", "www.yuexuan521.github.io"}
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36"


class Links(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.items = []

    def handle_starttag(self, tag, attrs):
        if tag != "a":
            return
        href = dict(attrs).get("href")
        if href:
            self.items.append(href)


def load_allowlist(path):
    out = set()
    if not os.path.isfile(path):
        return out
    for line in open(path, encoding="utf-8"):
        line = line.split("#", 1)[0].strip().lower()
        if line:
            out.add(line)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("root", nargs="?", default="public")
    ap.add_argument("--allowlist", default=os.path.join(ROOT, "scripts/external_allowlist.txt"))
    ap.add_argument("--jobs", type=int, default=24)
    ap.add_argument("--timeout", type=int, default=8)
    ap.add_argument("--no-fail", action="store_true")
    args = ap.parse_args()
    root = os.path.abspath(args.root)
    allow = load_allowlist(args.allowlist)

    links = defaultdict(set)
    for dp, _, fs in os.walk(root):
        for fn in fs:
            if not fn.endswith(".html"):
                continue
            p = os.path.join(dp, fn)
            rel = os.path.relpath(p, root).replace(os.sep, "/")
            parser = Links()
            parser.feed(open(p, encoding="utf-8", errors="replace").read())
            for href in parser.items:
                h = href.strip()
                if not h or h.startswith(("#", "mailto:", "tel:", "javascript:", "data:")):
                    continue
                u = urllib.parse.urlparse(urllib.parse.urljoin("https://" + BASE_HOST + "/" + rel, h))
                if u.scheme not in ("http", "https") or u.netloc in (BASE_HOST, "www." + BASE_HOST) or u.netloc in LEGACY_HOSTS:
                    continue
                host = u.netloc.lower()
                if any(host == d or host.endswith("." + d) for d in allow):
                    continue
                clean = urllib.parse.urlunparse((u.scheme, u.netloc, u.path or "/", "", u.query, ""))
                links[clean].add(rel)

    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE

    def req(url, method):
        r = urllib.request.Request(url, method=method, headers={
            "User-Agent": UA,
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.7",
        })
        with urllib.request.urlopen(r, timeout=args.timeout, context=ctx) as x:
            return x.status, x.geturl()

    def check(url):
        try:
            try:
                st, final = req(url, "HEAD")
            except urllib.error.HTTPError as e:
                if e.code in (403, 405, 429, 500, 501, 521):
                    st, final = req(url, "GET")
                else:
                    return url, e.code, None
            except Exception:
                st, final = req(url, "GET")
            return url, st, final
        except urllib.error.HTTPError as e:
            return url, e.code, None
        except Exception as e:
            return url, None, str(e)[:100]

    results = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.jobs) as ex:
        for res in ex.map(check, links):
            results.append(res)

    buckets = defaultdict(list)
    for url, st, final in results:
        if st is None:
            key = "network"
        elif 200 <= st < 400:
            key = "ok"
        elif st in (404, 410):
            key = "broken"
        elif st in (401, 403, 405, 429, 999):
            key = "blocked"
        else:
            key = f"http-{st}"
        buckets[key].append((url, st, final))

    print(f"checked {len(links)} external links (allowlist={len(allow)} hosts)")
    for key in sorted(buckets, key=lambda x: -len(buckets[x])):
        print(f"  {key}: {len(buckets[key])}")
    if buckets.get("broken"):
        print("\nbroken:")
        for url, st, _ in buckets["broken"][:30]:
            print(f"  {st} {url}")
        if len(buckets["broken"]) > 30:
            print(f"  ... and {len(buckets['broken']) - 30} more")
    if buckets.get("blocked"):
        print("\nblocked (not failing):")
        for url, st, _ in buckets["blocked"][:10]:
            print(f"  {st} {url}")

    if buckets.get("broken") and not args.no_fail:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
