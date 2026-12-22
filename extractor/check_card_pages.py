# -*- coding: utf-8 -*-
"""The page numbers in the cards' rule texts, after the book moved.

The texts of packages/rules/src/special-rules.js are written by hand and
cite the Fleets Book page ("(Fleets p. 264)"). When a new edition moves the
pages, a text nobody touched keeps the old number, and no other check reads
it: check_pages.py reads bfg_data.json only. Ten texts were left on v0.36
pages that way until 22.12.2026.

For each cited page: where did that page of the PREVIOUS edition go? When it
moved, and the text's own words fit its new place better than the page cited
now, the citation was left behind.

Reads the text dumps books/text/fleets.txt (current) and
books/text/fleets-v*.txt (the edition before; the highest version). Without
an earlier edition there is nothing to compare, and the check says so.

    python extractor/check_card_pages.py
"""
import glob
import io
import os
import re
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
TEXT = os.path.join(ROOT, "books", "text")
RULES = os.path.join(ROOT, "packages", "rules", "src", "special-rules.js")
CITE = re.compile(u"Fleets pp?\\. ([\\d, \u2013-]+)")
MOVED = 0.75   # share of the words two versions of one page have in common

#: Read in the book by hand: the page cited is right, although the page its old
#  number moved to happens to share more words with the text.
READ = {
    ("aspect_host", 307): "+2 in boarding, +1 to Hit & Run; p. 309 is the Ghostships",
    ("wage_of_sin_mark", 262): "the Wage of Sin's own page; p. 264 is the Terminus Est",
}


def pages(path):
    parts = re.split(r"===== PAGE (\d+) =====", io.open(path, encoding="utf-8").read())
    return {int(parts[i]): words(re.sub(r"-\s*\n\s*", "", parts[i + 1]), 4)
            for i in range(1, len(parts) - 1, 2)}


def words(t, n):
    return set(re.findall(r"[a-z]{%d,}" % n, t.lower()))


def common(a, b):
    return len(a & b) / float(min(len(a), len(b))) if a and b else 0.0


def cited(t):
    out = []
    for m in CITE.finditer(t):
        for part in m.group(1).split(","):
            ends = [int(x) for x in re.findall(r"\d+", part)]
            if ends:
                out += range(ends[0], ends[-1] + 1)
    return out


def main():
    olds = sorted(glob.glob(os.path.join(TEXT, "fleets-v*.txt")))
    if not olds:
        print("no earlier edition in books/text: nothing to compare")
        return 0
    now, old = pages(os.path.join(TEXT, "fleets.txt")), pages(olds[-1])
    moved = {}
    for p, w in old.items():
        # a page of few words fits inside any other: compare full pages only.
        # An old page can be on two new ones (v0.36 p. 451: now 451 and 452).
        to = [q for q in now if q != p and len(w) >= 30 and len(now[q]) >= 30
              and common(w, now[q]) >= MOVED]
        if to:
            moved[p] = to
    n, stale, used, rule = 0, [], set(), ""
    for i, line in enumerate(io.open(RULES, encoding="utf-8"), 1):
        rule = (re.search(r'\{id:"([^"]+)"', line) or [None, rule])[1]
        m = re.search(r'text:"((?:[^"\\]|\\.)*)"', line)
        if not m or not cited(m.group(1)):
            continue
        n += 1
        t = re.sub(r"\\u[0-9a-f]{4}", " ", m.group(1))
        own = words(re.sub(r"\((?:Fleets|Rulebook)[^)]*\)", " ", t), 4)
        pp = cited(t)
        for p in pp:
            fit = lambda q: len(own & now.get(q, set()))
            q = max(moved.get(p, [p]), key=fit)
            if q in pp or fit(q) <= fit(p):
                continue
            if (rule, p) in READ:
                used.add((rule, p))
                continue
            stale.append("special-rules.js:%d  %s: p. %d is now p. %d" % (i, rule, p, q))
    stale += ["READ has %s p. %d, which nothing asks about: remove it" % x for x in sorted(set(READ) - used)]
    for s in stale:
        print("STALE  " + s)
    print("%d card texts cite Fleets pages, %d pages moved since %s, %d citations left behind"
          % (n, len(moved), os.path.basename(olds[-1]), len(stale)))
    return 1 if stale or not n else 0


if __name__ == "__main__":
    sys.exit(main())
