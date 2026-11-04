"""Read the client's .docx articles into raw blocks (stdlib only).

Step 1 of 2. tools/import-articles.py makes the editorial decisions on top of
this output and writes src/lib/articles.json.

usage: python3 -I tools/docx2json.py <out.json> <img_out_dir> <src_dir>...

Zips with Greek file names must be unpacked with `ditto -x -k`; unzip fails.
"""
import json, os, re, sys, zipfile
import xml.etree.ElementTree as ET

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
R = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"
A = "{http://schemas.openxmlformats.org/drawingml/2006/main}"
V = "{urn:schemas-microsoft-com:vml}"
PR = "{http://schemas.openxmlformats.org/package/2006/relationships}"

out, imgdir, *srcs = sys.argv[1:]
os.makedirs(imgdir, exist_ok=True)


def run_bold(r, style_bold):
    rpr = r.find(W + "rPr")
    if rpr is not None:
        b = rpr.find(W + "b")
        if b is not None:
            return b.get(W + "val") not in ("0", "false")
    return style_bold


def inlines(p, rels, style_bold):
    spans, images = [], []

    def walk(el, href=None):
        for c in el:
            if c.tag == W + "r":
                txt = ""
                for x in c:
                    if x.tag == W + "t":
                        txt += x.text or ""
                    elif x.tag == W + "tab":
                        txt += " "
                    elif x.tag in (W + "br", W + "cr"):
                        txt += "\n"
                for blip in c.iter(A + "blip"):
                    if blip.get(R + "embed") in rels:
                        images.append(rels[blip.get(R + "embed")])
                for im in c.iter(V + "imagedata"):
                    if im.get(R + "id") in rels:
                        images.append(rels[im.get(R + "id")])
                if txt:
                    spans.append({"t": txt, "b": run_bold(c, style_bold), "href": href})
            elif c.tag == W + "hyperlink":
                rid = c.get(R + "id")
                walk(c, rels.get(rid) if rid else href)
            elif c.tag in (W + "smartTag", W + "ins", W + "sdt", W + "sdtContent", W + "fldSimple"):
                walk(c, href)

    walk(p)
    merged = []
    for s in spans:
        if merged and merged[-1]["b"] == s["b"] and merged[-1]["href"] == s["href"]:
            merged[-1]["t"] += s["t"]
        else:
            merged.append(dict(s))
    return merged, images


def convert(path, key):
    z = zipfile.ZipFile(path)
    rels = {}
    for r in ET.fromstring(z.read("word/_rels/document.xml.rels")).findall(PR + "Relationship"):
        t = r.get("Target")
        rels[r.get("Id")] = t if r.get("TargetMode") == "External" else "media:word/" + t.lstrip("/").replace("word/", "")
    styles = {}
    try:
        for s in ET.fromstring(z.read("word/styles.xml")).findall(W + "style"):
            n = s.find(W + "name")
            b = s.find(f"{W}rPr/{W}b")
            styles[s.get(W + "styleId")] = (n.get(W + "val") if n is not None else "",
                                            b is not None and b.get(W + "val") not in ("0", "false"))
    except KeyError:
        pass

    body = ET.fromstring(z.read("word/document.xml")).find(W + "body")
    blocks, n = [], 0

    def save(target):
        nonlocal n
        name = target[len("media:"):]
        n += 1
        fn = f"{key}-{n}{os.path.splitext(name)[1].lower()}"
        with open(os.path.join(imgdir, fn), "wb") as f:
            f.write(z.read(name))
        return fn

    def para(p):
        ppr = p.find(W + "pPr")
        sid, is_list = "", False
        if ppr is not None:
            ps = ppr.find(W + "pStyle")
            sid = ps.get(W + "val") if ps is not None else ""
            is_list = ppr.find(W + "numPr") is not None
        sname, sbold = styles.get(sid, ("", False))
        spans, images = inlines(p, rels, sbold)
        for im in images:
            if im.startswith("media:"):
                blocks.append({"type": "img", "src": save(im)})
        text = "".join(s["t"] for s in spans).strip()
        if not text:
            return
        kind, lname = "p", sname.lower()
        if lname.startswith("heading") or lname == "title":
            kind = "h"
        elif is_list or lname.startswith("list"):
            kind = "li"
        elif all(s["b"] for s in spans if s["t"].strip()) and len(text) < 140:
            kind = "h"
        blocks.append({"type": kind, "spans": spans, "style": sname})

    for el in body:
        if el.tag == W + "p":
            para(el)
        elif el.tag == W + "tbl":
            rows = []
            for tr in el.findall(W + "tr"):
                cells = []
                for tc in tr.findall(W + "tc"):
                    parts = []
                    for p in tc.iter(W + "p"):
                        spans, images = inlines(p, rels, False)
                        for im in images:
                            if im.startswith("media:"):
                                blocks.append({"type": "img", "src": save(im)})
                        t = "".join(s["t"] for s in spans).strip()
                        if t:
                            parts.append(t)
                    cells.append("\n".join(parts))
                rows.append(cells)
            blocks.append({"type": "table", "rows": rows})
    return blocks


result = []
for src in srcs:
    for fn in sorted(os.listdir(src)):
        if fn.endswith(".docx") and not fn.startswith("~$"):
            key = "doc%03d" % len(result)
            result.append({"file": fn, "key": key, "blocks": convert(os.path.join(src, fn), key)})

json.dump(result, open(out, "w"), ensure_ascii=False, indent=1)
print(len(result), "docs")
