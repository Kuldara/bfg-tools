# -*- coding: utf-8 -*-
"""The book pages cited everywhere else: in the code, the tests and the
Scenario Library.

A new edition of the Fleets Book moves its pages, and the numbers written by
hand stay. check_pages.py reads bfg_data.json and check_card_pages.py the
cards' rule texts; the rest was read by nobody, and on 31.12.2026 some seventy
citations were wrong: most still on v0.36 pages, the Rulebook's refit tables
moved along with the Fleets Book's pages, two special orders a page off. The
space hulks', the Rok's and the Stryxis caravan's were on printed cards.

1. Citations ("Fleets p. 264", "FL p. 264"). When the page the number meant in
   the PREVIOUS edition is on another page now, and the words around the
   citation fit that page clearly better, the citation was left behind. Rare
   words weigh more: "Necron" is on fifty pages, "sepulchre" on six.
2. Pages as bare numbers ("page: 290"), which the page puts "Fleets p." or
   "Rulebook p." in front of: the page must have the words of its line.
3. Pages chosen by a condition ("chaos ? 290 : 393"): the page must have the
   words named in CHOSEN.

A finding is not always an error: read the page in the book. When the citation
is right, add it to READ or BARE_READ with the reason. An entry nothing asks
about any more is a finding too.

Needs the text dumps in books/text (not in the repo); without an earlier
edition part 1 has nothing to compare, and the check says so.

    python extractor/check_cited_pages.py
"""
import glob
import io
import math
import os
import re
import sys

from check_card_pages import ROOT, TEXT, words

SOURCES = ["packages/rules/src/*.js", "packages/rules/*.js", "packages/ui/*.js", "packages/battlezone/*.js",
           "apps/registry/*.js", "apps/registry/src/*.js", "apps/play/*.js", "apps/play/src/*.js",
           "apps/boarding/*.js", "apps/boarding/src/*.js", "apps/scenarios/src/*.js", "apps/scenarios/scenarios/*.js"]
#: Generated from packages/rules/src, or read by check_card_pages.py.
NOT_READ = {"packages/rules/domain.js", "packages/rules/src/special-rules.js"}
CITE = re.compile(u"(?:FL|Fleets) pp?\\. ?([\\d, \u2013-]+)")
PAIR = re.compile(r'\["([^"]*)", "$')          # refs: [["heading", "FL p. 264"]]
CLEARLY = (1.5, 1.7)                           # so much better, and so many times

#: Right, read in the book by hand; the words around happen to fit the other page better.
READ = {
    ("packages/rules/src/fleet-purchases.js", 317): "the Craftworld list's Dragonship and Flame of Asuryan",
    ("packages/rules/src/fleet-reserves.js", 317): "Prince Yriel and the Flame of Asuryan",
    ("apps/registry/src/commandeered.js", 371): "the Blood Axes' clan rules",
    ("apps/play/smoke_play.js", 360): "the Orks' Leadership 5 to 8",
    ("apps/play/src/sheet.js", 360): "the Orks' Leadership 5 to 8",
    ("apps/play/test_play.js", 304): "the Eldar's Leadership 7 to 10",
    ("apps/play/test_play.js", 404): "the Necrons' victory points",
    ("apps/scenarios/scenarios/cl-early.js", 391): "the Ork Hulk's profile; its rules are on 392-393",
    ("apps/scenarios/scenarios/cl-mag-a.js", 240): "Abaddon the Despoiler",
    ("apps/scenarios/scenarios/fan-botv.js", 360): "the Orks' special rules start here",
    ("apps/scenarios/scenarios/fan-nemesis.js", 288): "the Chaos Space Hulk's profile; its rules are on 289-290",
    ("apps/scenarios/scenarios/fleet-rules.js", 187): "the Exploration list's escorts",
    ("apps/scenarios/scenarios/fleet-rules.js", 188): "the Pirates' scenarios",
    ("apps/scenarios/scenarios/fleets.js", 208): "the Rogue Trader threat tables",
    ("apps/scenarios/scenarios/open-points.js", 391): "the Ork Hulk's profile",
    ("apps/scenarios/scenarios/wr-community-a.js", 256): "the Planet Killer in Exterminatus",
    ("apps/scenarios/scenarios/wr-community-l4b.js", 363): "the Orks' campaign refits",
    ("apps/scenarios/src/data.js", 209): "the Rogue Trader threat tables",
}

#: Files whose lines carry a page as a bare number, beside packages/rules/src.
BARE_IN = ["apps/play/rules.js", "packages/ui/pregame-tables.js"]
BARE = re.compile(r"\b(?:page|pg):\s*(\d{2,3})\b")
STRING = re.compile(r'"((?:[^"\\]|\\.)*)"|\'((?:[^\'\\]|\\.)*)\'')
NOT_ABOUT = {"fleets", "rulebook", "with", "from", "into", "have", "only", "each",
             "they", "that", "this", "roll", "rolled", "page", "table"}
#: Right, read in the book by hand; the line's own words are not the book's.
#  (file, page): the words the page must have instead
BARE_READ = {
    ("apps/play/rules.js", 404): "fade out",
    ("apps/play/rules.js", 238): "without having to make any dice roll",
    ("apps/play/rules.js", 420): "synaptic control test then pass another leadership test",
    ("apps/play/rules.js", 45): "leadership",
    ("apps/play/rules.js", 406): "carrying a sepulchre",
    ("packages/rules/src/unit.js", 499): "nominal leadership of 7",
    ("packages/rules/src/unit.js", 111): "base leadership of 10",
}
#: file, the expression, the words every page in it must have
CHOSEN = [
    ("packages/rules/src/crits.js", r"isChaosHulk\(sh\) \? (\d+) : (\d+)", "hurled back into the warp"),
    ("packages/rules/src/crits.js", r"WARSPHERE/i\.test\(n\) \? (\d+) : /STRYXIS/i\.test\(n\) \? (\d+) : (\d+)", "it breaks up"),
    ("apps/play/rules.js", r"/ORK/i\.test\(fl\) \? (\d+) : (\d+)", "hurled back into the warp"),
    ("apps/play/src/game-state.js", r"cyclops/i\.test\([^)]*\) \? (\d+) : (\d+)", "warlord doubles its boarding value"),
]


def book(name):
    """{page: its text}, words broken over a line put together."""
    parts = re.split(r"===== PAGE (\d+) =====", io.open(os.path.join(TEXT, name), encoding="utf-8").read())
    return {int(parts[i]): re.sub(r"-\s*\n\s*", "", parts[i + 1]) for i in range(1, len(parts) - 1, 2)}


def lines(name):
    return io.open(os.path.join(ROOT, name), encoding="utf-8").read().split("\n")


def unused(name, table, used):
    return ["%s has %s p. %d, which nothing asks about: remove it" % ((name,) + k) for k in sorted(set(table) - used)]


def citations(now, old):
    """1. The citations left behind, and how many were read."""
    now, old = ({p: words(t, 4) for p, t in b.items()} for b in (now, old))
    moved = {}
    for p, w in old.items():
        if len(w) >= 8:
            q = max(now, key=lambda k: len(w & now[k]) / float(len(w | now[k]) or 1))
            if q != p and len(w & now[q]) / float(len(w | now[q])) > .5:
                moved[p] = q
    seen = {}
    for w in now.values():
        for x in w:
            seen[x] = seen.get(x, 0) + 1
    fit = lambda w, p: sum(math.log(len(now) / float(seen[x])) for x in w & now.get(p, set()))
    found, n, used = [], 0, set()
    names = {os.path.relpath(f, ROOT).replace("\\", "/") for g in SOURCES for f in glob.glob(os.path.join(ROOT, g))}
    for f in sorted(names - NOT_READ):
        text = lines(f)
        for i, line in enumerate(text, 1):
            for m in CITE.finditer(line):
                heading = PAIR.search(line[:m.start()])
                if heading:
                    about = heading.group(1)
                else:
                    before = text[i - 2] if i > 1 and line.lstrip()[:1] not in ("{", "[") else ""
                    about = (before + " " + line[:m.start()])[-160:] + " " + line[m.end():m.end() + 100]
                about = words(about, 4)
                cited = [int(p) for p in re.findall(r"\d{2,3}", m.group(1))]
                for p in cited:
                    n += 1
                    q = moved.get(p)
                    if q is None or q in cited:
                        continue
                    here, there = fit(about, p), fit(about, q)
                    if there - here <= CLEARLY[0] or there <= CLEARLY[1] * here:
                        continue
                    if (f, p) in READ:
                        used.add((f, p))
                    else:
                        found.append("%s:%d  p. %d: its words are on p. %d now" % (f, i, p, q))
    return found + unused("READ", READ, used), n


def bare_numbers(books):
    """2. and 3. The pages without the words they are cited for, and how many were read."""
    books = [{p: re.sub(r"[^a-z0-9]+", " ", t.lower()) for p, t in b.items()} for b in books]
    has = lambda p, w: any(w in b.get(p, "") for b in books)
    found, n, used = [], 0, set()
    rules = [os.path.relpath(f, ROOT).replace("\\", "/") for f in glob.glob(os.path.join(ROOT, "packages", "rules", "src", "*.js"))]
    for f in BARE_IN + sorted(rules):
        for i, line in enumerate(lines(f), 1):
            for m in BARE.finditer(line):
                n += 1
                p = int(m.group(1))
                about = [w for w in re.findall(r"[a-z]{4,}", " ".join(a or b for a, b in STRING.findall(line)).lower())
                         if w not in NOT_ABOUT]
                if about and max(sum(w in b.get(p, "") for w in about) for b in books) >= .6 * len(about):
                    continue
                if (f, p) in BARE_READ and has(p, BARE_READ[f, p]):
                    used.add((f, p))
                else:
                    found.append("%s:%d  p. %d has not the words of its line" % (f, i, p))
    for f, expression, w in CHOSEN:
        m = re.search(expression, "\n".join(lines(f)))
        if not m:
            found.append("%s: the expression that chooses the page of \"%s\" has changed: update CHOSEN" % (f, w))
            continue
        for p in map(int, m.groups()):
            n += 1
            if not has(p, w):
                found.append("%s: p. %d does not say \"%s\"" % (f, p, w))
    return found + unused("BARE_READ", BARE_READ, used), n


def main():
    fleets, rulebook = book("fleets.txt"), book("rulebook.txt")
    olds = sorted(glob.glob(os.path.join(TEXT, "fleets-v*.txt")))
    found, bare = bare_numbers([fleets, rulebook])
    n = None
    if olds:
        left, n = citations(fleets, book(os.path.basename(olds[-1])))
        found = left + found
    for f in found:
        print("WRONG  " + f)
    print("%s, %d bare page numbers, %d findings"
          % ("%d citations of the Fleets Book" % n if olds else "no earlier edition in books/text: citations not compared",
             bare, len(found)))
    return 1 if found or not bare or n == 0 else 0


if __name__ == "__main__":
    sys.exit(main())
