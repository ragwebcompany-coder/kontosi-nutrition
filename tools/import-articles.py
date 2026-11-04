"""Turn the converted .docx articles into src/lib/articles.json.

Input is the JSON written by the docx converter (blocks of spans, lists,
tables, images). This script owns the editorial decisions:

- every inline hyperlink is dropped. The source files carry links to other
  people's sites (thehealthlab.gr, manolarakismanolis.gr, onmed.gr ...) hung
  on random words, which is SEO residue, not citation. The one exception is the
  "first part of the article" pointer, which becomes an internal link.
- the first block is the title and is not repeated in the body.
- a bold paragraph becomes a heading only when it is short and does not end in
  a full stop; longer bold sentences stay paragraphs, marked as emphasis.
- everything after an "Αναφορές" heading becomes the reference list, with the
  [PubMed] [CrossRef] ... button text removed.

usage: python3 -I tools/import-articles.py <converted.json> <out.json>
"""
import json, re, sys

META = {
    "Η σημασία του φωσφόρου στη νεφρική νόσο.docx": ("fosforos-nefriki-noso", "nefriki-noso", "Η σημασία του φωσφόρου στη νεφρική νόσο"),
    "Στρατηγικές για τη μείωση του φωσφόρου στη διατροφή.docx": ("meiosi-fosforou-diatrofi", "nefriki-noso", "Στρατηγικές για τη μείωση του φωσφόρου στη διατροφή"),
    "Η πυραμίδα του φωσφόρου.docx": ("pyramida-fosforou", "nefriki-noso", "Η πυραμίδα του φωσφόρου"),
    "Τι είναι η υπερκαλιαιμία.docx": ("ti-einai-yperkaliaimia", "nefriki-noso", "Τι είναι η υπερκαλιαιμία;"),
    "Υπερκαλιαιμία.docx": ("yperkaliaimia-diaitetiki-paremvasi", "nefriki-noso", "Υπερκαλιαιμία: η διαιτητική παρέμβαση"),
    "Διαβήτης και Διατροφή.docx": ("diavitis-kai-diatrofi", "nosimata", "Διαβήτης και διατροφή"),
    "Χρόνια αποφρακτική πνευμονοπάθεια και διατροφή.docx": ("xap-kai-diatrofi", "nosimata", "Χρόνια αποφρακτική πνευμονοπάθεια και διατροφή"),
    "5  Λόγοι που το ελαιόλαδο δε πρέπει να λείπει από την διατροφή μας. .docx": ("elaiolado-5-logoi", "trofima", "5 λόγοι που το ελαιόλαδο δεν πρέπει να λείπει από τη διατροφή μας"),
    "Ζυμαρικά και θρεπτικη αξια.docx": ("zymarika-threptiki-axia", "trofima", "Ζυμαρικά: μια πολύτιμη θρεπτική αξία στο πιάτο μας"),
    "Πόσα γνωρίζουμε για τα σταφύλια.docx": ("stafylia", "trofima", "Πόσα γνωρίζουμε για τα σταφύλια;"),
    "Καλαμάρι με πλιγούρι και πορτοκάλι.docx": ("kalamari-me-pligouri-portokali", "syntages", "Καλαμάρι με πλιγούρι και πορτοκάλι"),
    "Μακαρονοσαλάτα.docx": ("makaronosalata", "syntages", "Μακαρονοσαλάτα με αβοκάντο"),
}

IMAGE_TEXT = {
    "pyramida-fosforou-1.jpeg": (
        "Η πυραμίδα του φωσφόρου: έξι όροφοι τροφίμων, από την πράσινη βάση με απεριόριστη κατανάλωση ως την κόκκινη κορυφή με τα τρόφιμα που περιέχουν πρόσθετα φωσφόρου, και το δοχείο βρασμού στα αριστερά.",
        "Πηγή: D'Alessandro C, Piccoli GB, Cupisti A. The “phosphorus pyramid”. BMC Nephrology 2015;16:9.",
    ),
}

# Uppercase headings in the sources lose their accents; these are the same
# words in sentence case.
HEADING_FIX = {
    "ΣΙΤΗΡΑ ΚΑΙ ΠΑΡΑΓΩΓΑ": "Σιτηρά και παράγωγα",
    "ΚΡΕΑΣ, ΠΟΥΛΕΡΙΚΑ, ΨΑΡΙΑ, ΑΥΓΑ, ΟΣΠΡΙΑ": "Κρέας, πουλερικά, ψάρια, αυγά, όσπρια",
    "ΓΑΛΑ ΚΑΙ ΓΑΛΑΚΤΟΚΟΜΙΚΑ ΠΡΟΙΟΝΤΑ": "Γάλα και γαλακτοκομικά προϊόντα",
    "ΛΑΧΑΝΙΚΑ": "Λαχανικά",
    "ΦΡΟΥΤΑ": "Φρούτα",
    "ΔΙΑΤΡΟΦΙΚΕΣ ΣΥΣΤΑΣΕΙΣ ΓΙΑ ΕΝΑ ΔΙΑΒΗΤΙΚΟ ΑΤΟΜΟ;": "Διατροφικές συστάσεις για ένα διαβητικό άτομο",
    "Διατροφικές πηγές καλίου και Υπερκαλιαιμία": "Διατροφικές πηγές καλίου και υπερκαλιαιμία",
    "Έλεγχος Φωσφόρου Ορού στο ESRD": "Έλεγχος φωσφόρου ορού στο ESRD",
}

# The text right after the title sometimes continues the title's sentence
# ("Τι είναι η υπερκαλιαιμία; είναι μια ..."). Give it back its subject.
LEAD_FIX = {"ti-einai-yperkaliaimia": "Η υπερκαλιαιμία "}

import unicodedata


def bare(t):
    return "".join(c for c in unicodedata.normalize("NFD", t.lower()) if unicodedata.category(c) != "Mn").replace("ς", "σ")


BUTTONS = re.compile(r"\s*\[(PMC free article|PubMed|CrossRef|Google Scholar)\]")


def clean(t):
    t = t.replace("\xa0", " ").replace("​", "")
    t = re.sub(r"[ \t]+", " ", t)
    t = re.sub(r" ([,.;:)])", r"\1", t)
    t = re.sub(r"\( ", "(", t)
    return t.strip()


def spans_out(spans, emphasize_all=False):
    out = []
    for s in spans:
        t = s["t"].replace("\xa0", " ").replace("​", "")
        t = re.sub(r"[ \t]+", " ", t)
        if not t:
            continue
        b = bool(s["b"]) or emphasize_all
        if out and out[-1]["b"] == b:
            out[-1]["t"] += t
        else:
            out.append({"t": t, "b": b})
    if out:
        out[0]["t"] = out[0]["t"].lstrip()
        out[-1]["t"] = out[-1]["t"].rstrip()
    for o in out:
        o["t"] = re.sub(r" ([,.;:)])", r"\1", o["t"])
    # a span list where nothing is bold is stored as plain text
    if not any(o["b"] for o in out):
        return clean("".join(o["t"] for o in out))
    return [o if o["b"] else o["t"] for o in out]


def text_of(spans):
    return clean("".join(s["t"] for s in spans))


def convert(doc, slug):
    blocks = doc["blocks"][1:]  # first block is the title
    body, refs = [], []
    in_refs = False
    img_index = 0
    for b in blocks:
        if b["type"] == "img":
            img_index += 1
            name = b["src"]
            alt, caption = IMAGE_TEXT.get(name, (None, None))
            body.append({"type": "img", "src": name, "alt": alt, "caption": caption})
            continue
        if b["type"] == "table":
            rows = [[clean(c) for c in r] for r in b["rows"]]
            body.append({"type": "table", "rows": rows})
            continue
        t = text_of(b["spans"])
        if not t:
            continue
        if re.match(r"^(βιβλιογραφικεσ\s+)?αναφορεσ$|^βιβλιογραφια$", bare(t).rstrip(".: ")):
            in_refs = True
            continue
        if in_refs:
            refs.append(clean(BUTTONS.sub("", t)))
            continue
        if t.startswith("(Βρείτε το πρώτο μέρος"):
            body.append({"type": "link", "text": "Διαβάστε πρώτα το πρώτο μέρος: Τι είναι η υπερκαλιαιμία;", "href": "/arthra/ti-einai-yperkaliaimia"})
            continue
        if b["type"] == "h":
            if len(t) <= 90 and not t.endswith("."):
                h = t.rstrip(" :")
                body.append({"type": "h2", "text": HEADING_FIX.get(h, h)})
            else:
                body.append({"type": "p", "content": spans_out(b["spans"], emphasize_all=True)})
            continue
        if b["type"] == "li":
            item = spans_out(b["spans"])
            if body and body[-1]["type"] == "ul":
                body[-1]["items"].append(item)
            else:
                body.append({"type": "ul", "items": [item]})
            continue
        body.append({"type": "p", "content": spans_out(b["spans"])})
    if slug in LEAD_FIX:
        first = next(b for b in body if b["type"] == "p")
        c = first["content"]
        if isinstance(c, str):
            first["content"] = LEAD_FIX[slug] + c
        elif isinstance(c[0], str):
            c[0] = LEAD_FIX[slug] + c[0]
        else:
            c[0]["t"] = LEAD_FIX[slug] + c[0]["t"]
    return body, refs


def plain(content):
    if isinstance(content, str):
        return content
    return "".join(c if isinstance(c, str) else c["t"] for c in content)


src, out = sys.argv[1:3]
docs = json.load(open(src))
articles = []
for d in docs:
    slug, category, title = META[d["file"]]
    # images were exported under the converter's slug; rename to the final slug
    for b in d["blocks"]:
        if b["type"] == "img":
            b["src"] = b["src"].replace(d["slug"], slug)
    body, refs = convert(d, slug)
    words = sum(len(plain(b.get("content", "")).split()) for b in body if b["type"] == "p")
    words += sum(len(plain(i).split()) for b in body if b["type"] == "ul" for i in b["items"])
    first = next(plain(b["content"]) for b in body if b["type"] == "p")
    excerpt = first if len(first) <= 190 else first[:190].rsplit(" ", 1)[0].rstrip(",;:") + "…"
    articles.append({
        "slug": slug,
        "category": category,
        "title": title,
        "excerpt": excerpt,
        "minutes": max(2, round(words / 200)),
        "body": body,
        "references": refs,
    })

order = list(m[0] for m in META.values())
articles.sort(key=lambda a: order.index(a["slug"]))
json.dump(articles, open(out, "w"), ensure_ascii=False, indent=1)
for a in articles:
    print(f'{a["slug"]:40} {a["category"]:12} {a["minutes"]:>2}΄ {len(a["body"]):>3} blocks {len(a["references"]):>3} refs')
