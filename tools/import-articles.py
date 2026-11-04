"""Turn the raw .docx blocks into src/lib/articles.json (step 2 of 2).

  ditto -x -k <zip> <dir>            # Greek file names: never `unzip`
  python3 -I tools/docx2json.py raw.json imgs <dir>...
  python3 -I tools/import-articles.py raw.json imgs src/lib/articles.json public/arthra

Editorial decisions live here, not in the page code:

- every inline hyperlink is dropped. The source files hang links to other
  people's sites (thehealthlab.gr, manolarakismanolis.gr, onmed.gr ...) on
  random words, which is SEO residue, not citation.
- a document's first block is its title when it is short and has no full
  stop; the title shown on the site comes from ARTICLES below.
- headings: bold short lines, short lines ending in ':' or '?', numbered
  short lines, and the usual recipe words (Υλικά, Εκτέλεση ...). Uppercase
  headings lose their accents, so they must be listed in TEXT_FIX.
- two or more short lines in a row without a full stop become a list (recipe
  ingredients typed as paragraphs, nutrition values, food lists).
- everything after an "Αναφορές" / "Βιβλιογραφία" line is the reference list.
- images are kept only when listed in IMAGES; the rest are stock photos or
  English nutrition labels of unknown origin.
"""
import json, os, re, shutil, sys, unicodedata

# file -> list of (slug, category, title[, first_marker, end_marker])
# A marker splits a file that holds several recipes: the article starts at
# the heading whose text starts with first_marker and stops before end_marker.
ARTICLES = {
    # nefriki-noso
    "Η σημασία του φωσφόρου στη νεφρική νόσο.docx": [("fosforos-nefriki-noso", "nefriki-noso", "Η σημασία του φωσφόρου στη νεφρική νόσο")],
    "Στρατηγικές για τη μείωση του φωσφόρου στη διατροφή.docx": [("meiosi-fosforou-diatrofi", "nefriki-noso", "Στρατηγικές για τη μείωση του φωσφόρου στη διατροφή")],
    "Η πυραμίδα του φωσφόρου.docx": [("pyramida-fosforou", "nefriki-noso", "Η πυραμίδα του φωσφόρου")],
    "Τι είναι η υπερκαλιαιμία.docx": [("ti-einai-yperkaliaimia", "nefriki-noso", "Τι είναι η υπερκαλιαιμία;")],
    "Υπερκαλιαιμία.docx": [("yperkaliaimia-diaitetiki-paremvasi", "nefriki-noso", "Υπερκαλιαιμία: η διαιτητική παρέμβαση")],
    "ΧΡΟΝΙΑ ΝΕΦΡΙΚΗ ΝΟΣΟΣ ΚΑΙ ΣΔ .docx": [("xnn-kai-diavitis", "nefriki-noso", "Χρόνια νεφρική νόσος και σακχαρώδης διαβήτης")],
    "Διατροφή μετά τη μεταμόσχευση.docx": [("diatrofi-meta-ti-metamoschefsi", "nefriki-noso", "Διατροφή μετά τη μεταμόσχευση νεφρού")],
    # nosimata
    "Διαβήτης και Διατροφή.docx": [("diavitis-kai-diatrofi", "nosimata", "Διαβήτης και διατροφή")],
    "Dash.docx": [("diaita-dash", "nosimata", "Δίαιτα DASH για την αρτηριακή πίεση")],
    "ουρικο οξυ.docx": [("ouriko-oxy", "nosimata", "Υπερουριχαιμία: ουρικό οξύ και διατροφή")],
    "Η καρδιαγγειακή νόσος και ψαρι.docx": [("psari-kai-kardia", "nosimata", "Κατανάλωση ψαριού και προστασία της καρδιάς")],
    "Χρόνια αποφρακτική πνευμονοπάθεια και διατροφή.docx": [("xap-kai-diatrofi", "nosimata", "Χρόνια αποφρακτική πνευμονοπάθεια και διατροφή")],
    "Αλτσχαιμερ.docx": [("alzheimer-kai-diatrofi", "nosimata", "Η νόσος Alzheimer και η διατροφή")],
    "ω3 και άνοια.docx": [("omega-3-kai-anoia", "nosimata", "Ωμέγα-3 λιπαρά και άνοια")],
    "Διατροφικές συστάσεις για την αντιμετώπιση της σιδηροπενίας.docx": [("sidiropenia", "nosimata", "Διατροφικές συστάσεις για τη σιδηροπενία")],
    "To κοιλιακό φούσκωμα και προβιοτικά.docx": [("fouskoma-kai-probiotika", "nosimata", "Κοιλιακό φούσκωμα και προβιοτικά")],
    # varos
    "Πώς μετράμε την παχυσαρκία.docx": [("paxysarkia", "varos", "Παχυσαρκία: πώς τη μετράμε και πώς αντιμετωπίζεται")],
    "ΩΚΥΤΟΚΙΝΗ.docx": [("okytokini-kai-paxysarkia", "varos", "Ωκυτοκίνη: ποια η επίδρασή της στην παχυσαρκία")],
    "Απώλεια Βάρους μετά τις γιορτες.docx": [("apoleia-varous-meta-tis-giortes", "varos", "Απώλεια βάρους με ασφάλεια μετά τις γιορτές")],
    "πως να χάσουμε τα κίλα των διακοπών.docx": [("kila-ton-diakopon", "varos", "Πώς να χάσουμε τα κιλά των διακοπών")],
    # paidia
    "Η Εφηβεία σηματοδοτεί τη μεταβατική περίοδος στην ανάπτυξη του ανθρώπου.docx": [("efiveia-kai-diatrofi", "paidia", "Εφηβεία και διατροφή: τα λάθη των εφήβων και πώς να αποφευχθούν")],
    "Ποσότηες και παιδιά .docx": [("posotites-kai-paidiki-paxysarkia", "paidia", "Πώς οι ποσότητες φαγητού επηρεάζουν την παιδική παχυσαρκία")],
    "ΨΆΡΙΑ ΚΑΙ ΠΑΙΔΙΚΗ ΗΛΙΚΙΑ.docx": [("psaria-kai-paidiki-ilikia", "paidia", "Ψάρια και παιδική διατροφή")],
    "Η επίδραση της διατροφής στο ADHD.docx": [("deppy-kai-diatrofi", "paidia", "Μπορεί η διατροφή να αμβλύνει τα συμπτώματα της ΔΕΠΥ;")],
    # trofima
    "5  Λόγοι που το ελαιόλαδο δε πρέπει να λείπει από την διατροφή μας. .docx": [("elaiolado-5-logoi", "trofima", "5 λόγοι που το ελαιόλαδο δεν πρέπει να λείπει από τη διατροφή μας")],
    "Ζυμαρικά και θρεπτικη αξια.docx": [("zymarika-threptiki-axia", "trofima", "Ζυμαρικά: μια πολύτιμη θρεπτική αξία στο πιάτο μας")],
    # the longer of the two grape texts replaces the first one on the same URL
    "Τα σταφύλια και τα οφέλη.docx": [("stafylia", "trofima", "Σταφύλια: σημαντικά οφέλη για την υγεία")],
    "ΜΑΓΝΗΣΙΟ.docx": [("magnisio", "trofima", "Το μαγνήσιο και τα 5 οφέλη του")],
    "Λωτός.docx": [("lotos", "trofima", "Ο λωτός στη διατροφή μας")],
    "το μπιζέλι.docx": [("mpizeli", "trofima", "Η διατροφική αξία του μπιζελιού")],
    "ΟΡΑΣΗ ΚΑΙ ΨΑΡΙ.docx": [("psari-kai-orasi", "trofima", "Το ψάρι και η υγεία των ματιών")],
    # syntages
    "Καλαμάρι με πλιγούρι και πορτοκάλι.docx": [("kalamari-me-pligouri-portokali", "syntages", "Καλαμάρι με πλιγούρι και πορτοκάλι")],
    "Μακαρονοσαλάτα.docx": [("makaronosalata", "syntages", "Μακαρονοσαλάτα με αβοκάντο")],
    "Γλυκόξινο κοτόπουλο .docx": [("glykoxino-kotopoulo", "syntages", "Γλυκόξινο κοτόπουλο με πιπεριές")],
    "κοτόπουλο με γιαούρτι και μανιτάρια .docx": [("kotopoulo-giaourti-manitaria", "syntages", "Κοτόπουλο με γιαούρτι, μουστάρδα και μανιτάρια")],
    "Μπουκίτσες κοτόπουλο με γιαούρτι.docx": [("mpoukitses-kotopoulo-giaourti", "syntages", "Μπουκίτσες κοτόπουλο με γιαούρτι")],
    "Μικρές κοτομπουκιές.docx": [("marinarismenes-kotompoukies", "syntages", "Μαριναρισμένες μπουκιές κοτόπουλου")],
    "Μπιφτέκια με κολοκύθι.docx": [("mpiftekia-kolokythi", "syntages", "Μπιφτέκια με κολοκύθι, καρότο και κουρκουμά")],
    "Ψαροκροκέτες.docx": [("psarokroketes", "syntages", "Ψαροκροκέτες")],
    "Ρεβίθια με λαχανικά.docx": [("revithia-me-lachanika", "syntages", "Ρεβίθια με λαχανικά")],
    "Πένες με σπανάκι και ανθότυρο.docx": [("pennes-spanaki-anthotyro", "syntages", "Πένες με σπανάκι και ανθότυρο")],
    "Πέννες με τυρί κρέμα και λιαστές ντομάτες.docx": [("pennes-tyri-krema-liastes", "syntages", "Πέννες με τυρί κρέμα και λιαστές ντομάτες")],
    "Σαλάτα  Καίσαρα.docx": [("salata-kaisara", "syntages", "Σαλάτα του Καίσαρα")],
    "ΜΩΣΑΙΚΟ ΜΕ ΜΠΑΝΑΝΑ.docx": [
        ("mosaiko-me-banana", "syntages", "«Μωσαϊκό» με μπανάνα (νηστίσιμο)", None, "Ρεβύθια με λαχανικά"),
        ("salata-me-fakes", "syntages", "Σαλάτα με φακές", "Σαλάτα Φακές", "Μπισκότα Βρώμης"),
        ("salata-thalassinon", "syntages", "Σαλάτα θαλασσινών με ρόκα, ντομάτα και λαδολέμονο", "Σαλάτα θαλασσινών", "Νηστίσιμο ρυζόγαλο"),
        ("nistisimo-ryzogalo-tahini", "syntages", "Νηστίσιμο ρυζόγαλο με ταχίνι", "Νηστίσιμο ρυζόγαλο", None),
    ],
    "Μπανανοκρέπες.docx": [("mpananokrepes", "syntages", "Μπανανοκρέπες")],
    "Κέικ βρώμης.docx": [("keik-vromis", "syntages", "Κέικ βρώμης με μπανάνα")],
    "ΜΑΦΙΝ ΜΕ ΜΗΛΟ ΚΑΝΕΛΑ.docx": [("mafin-milo-kanela", "syntages", "Μάφιν με μήλο και κανέλα")],
    "Πειρασμός τα μάφιν σοκολάτας με μπανάνα.docx": [("mafin-sokolatas-banana", "syntages", "Μάφιν σοκολάτας με μπανάνα")],
    "Μπισκότα Βρώμης.docx": [("mpiskota-vromis", "syntages", "Μπισκότα βρώμης")],
    "Μπάρες με ταχίνι και κακάο.docx": [("mpares-tahini-kakao", "syntages", "Μπάρες με ταχίνι και κακάο")],
    "Σταφιδόψωμο με κουάκερ.docx": [("stafidopsomo-kouaker", "syntages", "Σταφιδόψωμο με κουάκερ")],
}

# Replaced or duplicated sources, deliberately not published.
SKIP = {
    "Πόσα γνωρίζουμε για τα σταφύλια.docx",  # shorter version of «Τα σταφύλια και τα οφέλη»
    "Γλυκόξινο κοτόπουλο με πιπεριές.docx",  # same recipe, without the nutrition values
}

# final image name -> (alt, caption). Anything not listed is dropped.
IMAGES = {
    "pyramida-fosforou-1.jpeg": (
        "Η πυραμίδα του φωσφόρου: έξι όροφοι τροφίμων, από την πράσινη βάση με απεριόριστη κατανάλωση ως την κόκκινη κορυφή με τα τρόφιμα που περιέχουν πρόσθετα φωσφόρου, και το δοχείο βρασμού στα αριστερά.",
        "Πηγή: D'Alessandro C, Piccoli GB, Cupisti A. The “phosphorus pyramid”. BMC Nephrology 2015;16:9.",
    ),
    **{f"yperkaliaimia-diaitetiki-paremvasi-{i}.png": (f"Πίνακας: {g}, μερίδες ανά βαθμό υπερκαλιαιμίας (ήπια, μέτρια, αυστηρή)", None)
       for i, g in enumerate(["σιτηρά και παράγωγα", "κρέας, πουλερικά, ψάρια, αυγά, όσπρια", "γάλα και γαλακτοκομικά", "λαχανικά", "φρούτα"], 1)},
    "psaria-kai-paidiki-ilikia-1.png": (
        "Κατάταξη ψαριών και θαλασσινών ανάλογα με την περιεκτικότητά τους σε ωμέγα-3 λιπαρά οξέα, σε γραμμάρια ανά 100 γραμμάρια, από τη σαρδέλα (1,41) ως τον τόνο (0,10).",
        None,
    ),
}

# exact text (after whitespace cleanup) -> replacement text, or None to drop
TEXT_FIX = {
    # uppercase headings, in sentence case with their accents
    "ΣΙΤΗΡΑ ΚΑΙ ΠΑΡΑΓΩΓΑ": "Σιτηρά και παράγωγα",
    "ΚΡΕΑΣ, ΠΟΥΛΕΡΙΚΑ, ΨΑΡΙΑ, ΑΥΓΑ, ΟΣΠΡΙΑ": "Κρέας, πουλερικά, ψάρια, αυγά, όσπρια",
    "ΓΑΛΑ ΚΑΙ ΓΑΛΑΚΤΟΚΟΜΙΚΑ ΠΡΟΙΟΝΤΑ": "Γάλα και γαλακτοκομικά προϊόντα",
    "ΛΑΧΑΝΙΚΑ": "Λαχανικά",
    "ΦΡΟΥΤΑ": "Φρούτα",
    "ΔΙΑΤΡΟΦΙΚΕΣ ΣΥΣΤΑΣΕΙΣ ΓΙΑ ΕΝΑ ΔΙΑΒΗΤΙΚΟ ΑΤΟΜΟ;": "Διατροφικές συστάσεις για ένα διαβητικό άτομο",
    "Διατροφικές πηγές καλίου και Υπερκαλιαιμία": "Διατροφικές πηγές καλίου και υπερκαλιαιμία",
    "Έλεγχος Φωσφόρου Ορού στο ESRD": "Έλεγχος φωσφόρου ορού στο ESRD",
    "ΤΑ ΣΥΜΠΤΩΜΑΤΑ ΤΗΣ ΔΕΠΥ;;": None,
    "ΠΡΟΣΘΕΤΑ ΤΡΟΦΙΜΩΝ": "Πρόσθετα τροφίμων",
    "ΕΠΕΞΕΡΓΑΣΜΕΝΑ ΣΑΚΧΑΡΑ": "Επεξεργασμένα σάκχαρα",
    "ΤΑ ΑΠΑΡΑΙΤΗΤΑ ΩΜΕΓΑ 3 ΛΙΠΑΡΑ ΟΞΕΑ": "Τα απαραίτητα ωμέγα-3 λιπαρά οξέα",
    "ΣΙΔΗΡΟΣ": "Σίδηρος",
    "ΑΛΛΑ ΜΕΤΑΛΛΑ ΚΑΙ ΙΧΝΟΣΤΟΙΧΕΙΑ": "Άλλα μέταλλα και ιχνοστοιχεία",
    "ΣΥΜΠΕΡΑΣΜΑΤΑ": "Συμπεράσματα",
    "Κοντόση Μαριαλένα, Διαιτολόγος-Διατροφολόγος,ΜSc": "Το άρθρο γράφτηκε από την Κοντόση Μαριαλένα, Διαιτολόγο-Διατροφολόγο, MSc, και τη Γκουτσιούδη Βασιλική, Ειδική Παιδαγωγό.",
    "Γκουτσιούδη Βασιλική, Ειδική Παιδαγωγός": None,
    "ΠΡΟΒΙΟΤΙΚΑ": "Προβιοτικά",
    "ΤΙ ΙΣΧΥΕΙ ΓΙΑ ΤΗΝ ΠΡΟΣΛΗΨΗ ΤΗΣ ΠΡΩΤΕΙΝΗΣ?": "Τι ισχύει για την πρόσληψη της πρωτεΐνης;",
    "ΤΡΟΦΙΜΑ ΠΟΥ ΕΠΙΤΡΕΠΟΝΤΑΙ": "Τρόφιμα που επιτρέπονται",
    "ΤΡΟΦΙΜΑ ΠΟΥ ΕΠΙΤΡΕΠΟΝΤΑΙ ΜΕ ΜΕΤΡΟ": "Τρόφιμα που επιτρέπονται με μέτρο",
    "ΤΡΟΦΙΜΑ ΠΟΥ ΑΠΑΓΟΡΕΥΟΝΤΑΙ*": "Τρόφιμα που απαγορεύονται*",
    "ΥΛΙΚΑ:": "Υλικά",
    "ΕΚΤΕΛΕΣΗ:": "Εκτέλεση",
    ".ΕΚΤΕΛΕΣΗ:": "Εκτέλεση",
    "ΤΡΟΠΟΣ ΜΑΓΕΙΡΕΜΑΤΟΣ": "Τρόπος μαγειρέματος",
    "Γαρίδες ή γαρίδες": "Γαρίδες",
    "Πότε να ξεκινήστε?": "Πότε να ξεκινήσετε;",
    "πώς μπορεί να αντιμετωπιστεί η παχυσαρκία;": "Πώς μπορεί να αντιμετωπιστεί η παχυσαρκία;",
    "Ποιο συγκεκριμένα:": None,
    # titles repeated as the first line of the text
    "Διατροφή μετά τη μεταμόσχευση.": None,
    "5 Λόγοι που το ελαιόλαδο δε πρέπει να λείπει από την διατροφή μας.": None,
    "500 φλιτζάνια ζυμαρικά πένες ή βίδες ολικής, ωμά": "500 γραμμ. ζυμαρικά πένες ή βίδες ολικής, ωμά",
    "Αλάτι, πιπέρι, κύμινο, κόκκινο τσίλι, σκόρδο σε σκόνη, μαϊντανός.ΕΚΤΕΛΕΣΗ:": "Αλάτι, πιπέρι, κύμινο, κόκκινο τσίλι, σκόρδο σε σκόνη, μαϊντανός",
}

# lines that are headings although nothing in their formatting says so
FORCE_H = {"Προβιοτικά", "Το μαγνήσιο και τα 5 οφέλη του στον οργανισμό μας", "Χρήσιμες συμβουλές."}

# The text right after the title sometimes continues the title's sentence.
LEAD_FIX = {"ti-einai-yperkaliaimia": "Η υπερκαλιαιμία "}

HEAD_WORDS = re.compile(
    r"^(υλικά.*|τι χρειαζόμαστε|εκτέλεση|διαδικασία.*|παρασκευή|προετοιμασία|τρόπος (παρασκευής|μαγειρέματος)|"
    r"οδηγίες|σκεύη|σημείωση|διατροφική ανάλυση.*|για (τη|την|το) .{2,30}|\d+ μερίδες|χρήσιμες συμβουλές)$", re.I)
BUTTONS = re.compile(r"\s*\[(PMC free article|PubMed|CrossRef|Google Scholar)\]")
END = tuple(".!;»…")


def clean(t):
    t = t.replace("\xa0", " ").replace("​", "").replace("\t", " ")
    t = re.sub(r"[-]", "", t)  # Word symbol-font bullets
    t = re.sub(r"[ ]+", " ", t)
    t = re.sub(r" ([,.;:)])", r"\1", t)
    t = re.sub(r"\( ", "(", t)
    return t.strip()


CITATION = re.compile(r"\[(Google Scholar|PubMed|CrossRef)\]|\bdoi\b|et al\.|\b(19|20)\d{2}\b.*[;:]\s*\d")


def split_long(t, limit=900):
    """Source paragraphs run to 3,000 characters; break them at sentence ends."""
    if len(t) <= limit:
        return [t]
    sentences = re.split(r"(?<=[.!;])\s+(?=[Α-ΩΆ-ΏA-Z])", t)
    out, cur = [], ""
    for sen in sentences:
        if cur and len(cur) + len(sen) > 600:
            out.append(cur)
            cur = sen
        else:
            cur = (cur + " " + sen).strip()
    if cur:
        if out and len(cur) < 200:
            out[-1] += " " + cur
        else:
            out.append(cur)
    return out


def bare(t):
    t = "".join(c for c in unicodedata.normalize("NFD", t.lower()) if unicodedata.category(c) != "Mn")
    return t.replace("ς", "σ")


def is_caps(t):
    letters = [c for c in t if c.isalpha()]
    return len(letters) >= 4 and all(c.isupper() for c in letters)


def rich(spans, all_bold=False):
    out = []
    for s in spans:
        t = s["t"].replace("\xa0", " ").replace("​", "").replace("\t", " ")
        t = re.sub(r"[ ]+", " ", t)
        b = bool(s["b"]) or all_bold
        if out and out[-1]["b"] == b:
            out[-1]["t"] += t
        elif t:
            out.append({"t": t, "b": b})
    if out:
        out[0]["t"] = out[0]["t"].lstrip()
        out[-1]["t"] = out[-1]["t"].rstrip()
    out = [o for o in out if o["t"]]
    for o in out:
        o["t"] = re.sub(r" ([,.;:)])", r"\1", o["t"])
    if not any(o["b"] for o in out) or all(o["b"] for o in out):
        return clean("".join(o["t"] for o in out))
    return [o if o["b"] else o["t"] for o in out]


def flatten(blocks):
    """Raw blocks -> list of (kind, text, spans) with fixes and line splits."""
    items = []
    for b in blocks:
        if b["type"] in ("img", "table"):
            items.append((b["type"], None, b))
            continue
        text = "".join(s["t"] for s in b["spans"])
        if "\n" in text.strip():
            # soft line breaks inside one paragraph: treat each line on its own
            for line in text.split("\n"):
                line = clean(line.lstrip("•· "))
                if line:
                    items.append(("p", line, None))
            continue
        t = clean(text)
        if t in TEXT_FIX:
            t = TEXT_FIX[t]
            if t is None:
                continue
            items.append((b["type"], t, None))
            continue
        if not t or t in (".", "*"):
            continue
        items.append((b["type"], t, b["spans"]))
    # rejoin paragraphs that were typed with hard line breaks (doc columns)
    joined = []
    for kind, t, spans in items:
        if (kind == "p" and joined and joined[-1][0] == "p" and t and joined[-1][1]
                and (joined[-1][1].endswith("-") or (not joined[-1][1].endswith(END + (":", "?")) and t[0].islower()))):
            pk, pt, _ = joined[-1]
            joined[-1] = ("p", pt[:-1] + t if pt.endswith("-") else pt + " " + t, None)
        else:
            joined.append((kind, t, spans))
    return joined


def heading_like(t):
    if len(t) > 90:
        return False
    if HEAD_WORDS.match(t.rstrip(" :")):
        return True
    if re.match(r"^\d+\.\s+\S", t) and not t.endswith("."):
        return True
    return False


def convert(blocks, slug, warn):
    items = flatten(blocks)
    # title line
    if items and items[0][0] in ("p", "h") and len(items[0][1]) < 110 and not items[0][1].endswith("."):
        items = items[1:]
    body, refs, in_refs = [], [], False
    i = 0
    while i < len(items):
        kind, t, spans = items[i]
        if kind == "img":
            body.append({"type": "img", "src": spans["src"]})
            i += 1
            continue
        if kind == "table":
            rows = [[TEXT_FIX.get(clean(c), clean(c)) or "" for c in r] for r in spans["rows"]]
            rows = [r for r in rows if any(r)]
            if not rows[0][0]:
                # empty corner cell: header row plus a label column
                body.append({"type": "table", "head": rows[0], "rows": rows[1:], "rowHeaders": True})
            elif len(rows[0]) == 2 and re.search(r"\d", rows[0][1]):
                # label / value pairs (nutrition values) without a header row
                body.append({"type": "table", "head": None, "rows": rows, "rowHeaders": True})
            else:
                body.append({"type": "table", "head": rows[0], "rows": rows[1:], "rowHeaders": False})
            i += 1
            continue
        if re.match(r"^(βιβλιογραφικεσ\s+)?αναφορ(εσ|α)$|^βιβλιογραφια$", bare(t).rstrip(".: ")):
            in_refs = True
            i += 1
            continue
        if in_refs:
            refs.append(clean(BUTTONS.sub("", t)))
            i += 1
            continue
        next_kind = items[i + 1][0] if i + 1 < len(items) else None

        if kind == "li":
            item = rich(spans) if spans else t
            if body and body[-1]["type"] == "ul":
                body[-1]["items"].append(item)
            else:
                body.append({"type": "ul", "items": [item]})
            i += 1
            continue

        if t in FORCE_H:
            body.append({"type": "h2", "text": t.rstrip(".")})
            i += 1
            continue
        if kind == "h" or heading_like(t) or (kind == "p" and len(t) <= 70 and (is_caps(t) or (t.endswith(("?", ";")) and not t.endswith(";;")))) \
                or (kind == "p" and len(t) <= 60 and t.endswith(":") and next_kind != "li"):
            if len(t) <= 90 and not t.endswith("."):
                h = t.rstrip(" :")
                if h.endswith("?"):
                    h = h.rstrip(" ?") + ";"
                if is_caps(h):
                    warn.append(f"{slug}: uppercase heading not in TEXT_FIX: {h}")
                body.append({"type": "h2", "text": h})
            else:
                body.append({"type": "p", "content": rich(spans, all_bold=True) if spans else t})
            i += 1
            continue

        # a run of short lines without a full stop is a list
        j = i
        while (j < len(items) and items[j][0] == "p" and len(items[j][1]) <= 70
               and not items[j][1].endswith(END) and not heading_like(items[j][1])
               and not items[j][1].endswith(":")):
            j += 1
        if j - i >= 2:
            body.append({"type": "ul", "items": [rich(s) if s else x for _, x, s in items[i:j]]})
            i = j
            continue

        if t.startswith("(Βρείτε το πρώτο μέρος"):
            body.append({"type": "link", "text": "Διαβάστε πρώτα το πρώτο μέρος: Τι είναι η υπερκαλιαιμία;", "href": "/arthra/ti-einai-yperkaliaimia"})
        else:
            content = rich(spans) if spans else t
            if not isinstance(content, str) and len(plain(content)) > 1200:
                content = plain(content)  # readability beats one bold phrase
            if isinstance(content, str):
                body.extend({"type": "p", "content": part} for part in split_long(content))
            else:
                body.append({"type": "p", "content": content})
        i += 1

    # reference lists typed as bullet lists, with no "Αναφορές" line
    for b in list(body):
        if b["type"] == "ul" and len(b["items"]) >= 3:
            hits = sum(bool(CITATION.search(plain(x))) for x in b["items"])
            if hits / len(b["items"]) >= 0.6:
                refs = [clean(BUTTONS.sub("", plain(x))) for x in b["items"]] + refs
                body.remove(b)
    # recipes whose files skip the section words
    if slug in RECIPE_SLUGS:
        if body and body[0]["type"] == "ul":
            body.insert(0, {"type": "h2", "text": "Υλικά"})
        for k in range(len(body) - 1, 0, -1):
            if body[k]["type"] == "p" and body[k - 1]["type"] == "ul" and \
                    not any(x["type"] == "h2" and x["text"] != "Υλικά" for x in body[:k]):
                body.insert(k, {"type": "h2", "text": "Εκτέλεση"})
                break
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


def segment(blocks, start, end):
    def text(b):
        return clean("".join(s["t"] for s in b.get("spans", [])))
    s = 0 if start is None else next(k for k, b in enumerate(blocks) if b["type"] == "h" and text(b).startswith(start))
    e = len(blocks) if end is None else next(k for k, b in enumerate(blocks) if k > s and b["type"] == "h" and text(b).startswith(end))
    return blocks[s:e]


RECIPE_SLUGS = {sp[0] for specs in ARTICLES.values() for sp in specs if sp[1] == "syntages"}

src, imgdir, out, pubdir = sys.argv[1:5]
docs = json.load(open(src))
os.makedirs(pubdir, exist_ok=True)
articles, warn = [], []
seen = set()
for d in docs:
    if d["file"] in SKIP:
        continue
    if d["file"] not in ARTICLES:
        warn.append(f"no ARTICLES entry for {d['file']}")
        continue
    seen.add(d["file"])
    for spec in ARTICLES[d["file"]]:
        slug, category, title = spec[:3]
        start, end = (spec[3], spec[4]) if len(spec) > 3 else (None, None)
        blocks = segment(d["blocks"], start, end)
        # rename images to the article slug; keep only the vetted ones
        kept, n = [], 0
        for b in blocks:
            if b["type"] == "img":
                n += 1
                final = f"{slug}-{n}{os.path.splitext(b['src'])[1]}"
                if final not in IMAGES:
                    warn.append(f"{slug}: dropped image {b['src']}")
                    continue
                shutil.copy(os.path.join(imgdir, b["src"]), os.path.join(pubdir, final))
                alt, caption = IMAGES[final]
                kept.append({"type": "img", "src": final, "alt": alt, "caption": caption})
            else:
                kept.append(b)
        body, refs = convert(kept, slug, warn)
        words = sum(len(plain(b["content"]).split()) for b in body if b["type"] == "p")
        words += sum(len(plain(x).split()) for b in body if b["type"] == "ul" for x in b["items"])
        first = None
        for b in body:
            if b["type"] == "p":
                first = plain(b["content"])
                break
            if b["type"] == "ul":
                break
        if first is None:
            # recipes without an intro: lead with what goes in
            ing = next((b["items"] for b in body if b["type"] == "ul"), [])
            first = "Υλικά: " + ", ".join(plain(x) for x in ing[:5]) + ("…" if len(ing) > 5 else ".") if ing else title
        excerpt = first if len(first) <= 190 else first[:190].rsplit(" ", 1)[0].rstrip(",;:") + "…"
        articles.append({"slug": slug, "category": category, "title": title, "excerpt": excerpt,
                         "minutes": max(1, round(words / 200)), "body": body, "references": refs})

for f in ARTICLES:
    if f not in seen:
        warn.append(f"source missing: {f}")
order = [s[0] for specs in ARTICLES.values() for s in specs]
articles.sort(key=lambda a: order.index(a["slug"]))
assert len({a["slug"] for a in articles}) == len(articles), "duplicate slug"
json.dump(articles, open(out, "w"), ensure_ascii=False, indent=1)
for a in articles:
    print(f'{a["slug"]:40} {a["category"]:12} {a["minutes"]:>2}΄ {len(a["body"]):>3} blocks {len(a["references"]):>3} refs')
print(len(articles), "articles")
for w in warn:
    print("WARN", w)
