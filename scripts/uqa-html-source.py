#!/usr/bin/env python3
"""Extract bounded inert link metadata from UTF-8 HTML or a sitemap URL set."""
from html.parser import HTMLParser
import json
import sys
import xml.etree.ElementTree as ET

LIMIT = 262144


class Links(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links, self.canonicals, self.truncated = [], [], False

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        href = values.get("href")
        if not isinstance(href, str) or len(href) > 2048:
            return
        if tag == "a":
            if len(self.links) < 1000:
                self.links.append(href)
            else:
                self.truncated = True
        if tag == "link":
            rel = (values.get("rel") or "").lower().split()
            if "canonical" in rel and len(self.canonicals) < 2:
                self.canonicals.append(href)
            if "alternate" in rel and values.get("hreflang"):
                if len(self.links) < 1000:
                    self.links.append(href)
                else:
                    self.truncated = True


def main():
    raw = sys.stdin.buffer.read(LIMIT + 1)
    if len(raw) > LIMIT:
        raise ValueError()
    source = raw.decode("utf-8-sig")
    if sys.argv[1] == "html":
        parser = Links()
        parser.feed(source)
        result = {"links": parser.links, "canonicals": parser.canonicals, "truncated": parser.truncated}
    elif sys.argv[1] == "sitemap":
        if "<!DOCTYPE" in source.upper() or "<!ENTITY" in source.upper():
            raise ValueError()
        root = ET.fromstring(source)
        if root.tag.rsplit("}", 1)[-1] != "urlset":
            raise ValueError()
        links = [el.text or "" for el in root.iter() if el.tag.rsplit("}", 1)[-1] == "loc"]
        if len(links) > 1000 or any(len(link) > 2048 for link in links):
            raise ValueError()
        result = {"links": links, "canonicals": [], "truncated": False}
    else:
        raise ValueError()
    print(json.dumps(result, ensure_ascii=True))


if __name__ == "__main__":
    try:
        main()
    except Exception:
        sys.exit(2)
