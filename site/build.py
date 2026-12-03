#!/usr/bin/env python3
"""Build the Brand Intake pages.

  python3 -I build.py            -> pages/optin.html, pages/index.html   (preview: links between artifacts)
  python3 -I build.py --cf       -> cf/optin.html, cf/index.html         (ClickFunnels custom HTML: page token + SDK)

Sources: src/optin.html, src/index.html, src/base.css, src/base.js, src/icons.svg.
Layouts come from ../plugins/brand-intake/skills/brand-intake/data/catalog.json (public, anonymised).
URLs live at the top of this file. No dependencies.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CATALOG = ROOT.parent / "plugins/brand-intake/skills/brand-intake/data/catalog.json"
CF = ROOT / "cf-pages.json"  # written after the ClickFunnels pages exist

URLS = {
    "preview": {
        "NEXT_URL": "https://claude.ai/artifact/REPLACE_LANDING",
        "REPO_URL": "https://github.com/dieginmachin/brand-intake",
        "STUDIO_URL": "https://www.halloftemplates.com/studio-founding",
    },
    "cf": {
        "NEXT_URL": "https://www.halloftemplates.com/brand-intake-repo",
        "REPO_URL": "https://github.com/dieginmachin/brand-intake",
        "STUDIO_URL": "https://www.halloftemplates.com/studio-founding",
    },
}

SAMPLE = [  # generic fallback only when the catalog is missing (no client data)
    ["welcome", "HEADER › HERO-PHOTO-TITLE › TXT-STORY › USP-ICONS › PRODUCT-GRID-2x2 › CTA › FOOTER", "first email, brand story + bestsellers"],
    ["sale", "PROMO-BAR › HEADER › HERO-PRODUCT-STICKER › CODE-BOX › PRODUCT-GRID-2x2 › FOOTER", "site-wide % off"],
    ["launch", "HEADER › HERO-PHOTO › TITLE › PRODUCT-CARD › SPEC-LIST › REVIEW-CARD › CTA › FOOTER", "one new product"],
    ["letter", "HEADER › LETTER › SIGN › PRODUCT-CARD › FOOTER", "founder note"],
    ["cart", "HEADER › TITLE › PRODUCT-CARD › REVIEW-STRIP › CTA › FOOTER", "abandoned cart"],
    ["educational", "HEADER › HERO-TYPE › TIP-BLOCK › TIP-BLOCK › TIP-BLOCK › PRODUCT-GRID-2x2 › FOOTER", "tips listicle"],
    ["restock", "HEADER › HERO-PRODUCT › TITLE › CTA › UGC-GRID › FOOTER", "back in stock"],
    ["reviews", "HEADER › TITLE › REVIEW-CARD › REVIEW-CARD › UGC-GRID › CTA › FOOTER", "social proof"],
]


def layouts():
    if CATALOG.exists():
        cat = json.loads(CATALOG.read_text())
        rows = [[t.get("category", "other"), t.get("layout") or " › ".join(t.get("mods", [])), t.get("fits", ""), t.get("industry", ""), t.get("id", "")] for t in cat]
        return rows, False
    return [r + ["", ""] for r in SAMPLE * 32][:250], True


def fill(name, mode, rows):
    src = (ROOT / "src" / f"{name}.html").read_text()
    css = (ROOT / "src/base.css").read_text()
    js = (ROOT / "src/base.js").read_text()
    icons = (ROOT / "src/icons.svg").read_text()
    data = json.dumps(rows, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    src = src.replace("%%CSS%%", css).replace("%%JS%%", js).replace("%%ICONS%%", icons)
    src = src.replace("%%LAYOUTS%%", data).replace("%%CATALOG%%", data)
    urls = dict(URLS[mode])
    if mode == "preview" and CF.exists():
        pass
    for k, v in urls.items():
        src = src.replace(f"%%{k}%%", v)
    left = re.findall(r"%%[A-Z_]+%%", src)
    if left:
        sys.exit(f"{name}: unreplaced {left}")
    return src


def doc(name, body, token=None, sdk=False):
    head, rest = body.split("<body>", 1)
    out = ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
           '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
           + (f'<meta name="cf-page-token" content="{token}">\n' if token else "") + head + "</head>\n<body>" + rest.replace("</body>", ""))
    if sdk:
        out += '<script src="https://sdk.myclickfunnels.com/sdk.js" defer></script>\n'
    return out + "</body>\n</html>\n"


def main():
    cf = "--cf" in sys.argv
    rows, sample = layouts()
    if sample:
        print("WARNING: catalog.json missing, using the generic sample layouts")
    mode = "cf" if cf else "preview"
    tokens = json.loads(CF.read_text()).get("pages", {}) if CF.exists() else {}
    outdir = ROOT / ("cf" if cf else "pages")
    outdir.mkdir(exist_ok=True)
    for name in ("optin", "index"):
        body = fill(name, mode, rows)
        tok = tokens.get(name, {}).get("token") if cf else None
        if cf and not tok:
            print(f"WARNING {name}: no cf-page-token yet (create the page first, put the token in cf-pages.json)")
        html = doc(name, body, tok, sdk=cf)
        (outdir / f"{name}.html").write_text(html)
        print(f"{outdir.name}/{name}.html  {len(html)//1024} KB  ({len(rows)} layouts)")


if __name__ == "__main__":
    main()
