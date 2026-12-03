#!/usr/bin/env python3
"""Build the Brand Intake pages.

  python3 -I build.py            -> pages/optin.html, pages/index.html   (preview: links between artifacts)
  python3 -I build.py --cf       -> cf/optin.html, cf/index.html         (ClickFunnels custom HTML: page token + SDK, all inline)
  python3 -I build.py --cf --cdn=<sha>  -> same, but CSS/JS go to site/assets/ and load from jsDelivr @<sha>, and so do the
     showcase images in site/img/ (preview and plain --cf inline them as data URIs)
     (commit + push site/assets first, then build again with that commit's sha, then upload cf/*.html)

Sources: src/optin.html, src/index.html, src/base.css, src/base.js, src/icons.svg.
Layouts come from ../plugins/brand-intake/skills/brand-intake/data/catalog.json (public, anonymised).
URLs live at the top of this file. No dependencies.
"""
import base64, html, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CATALOG = ROOT.parent / "plugins/brand-intake/skills/brand-intake/data/catalog.json"
CF = ROOT / "cf-pages.json"  # written after the ClickFunnels pages exist

URLS = {
    "preview": {
        "NEXT_URL": "https://claude.ai/artifact/LmwQv1MHv9W6vY26dXhMU4",
        "SALES_URL": "https://claude.ai/artifact/LmwQv1MHv9W6vY26dXhMU4",
        "THANKS_URL": "#",
        "RELEASE_URL": "https://github.com/dieginmachin/brand-intake/releases/latest",
        "REPO_URL": "https://github.com/dieginmachin/brand-intake",
        "STUDIO_URL": "https://www.halloftemplates.com/studio-founding",
        # Email Studio workshop ($100, every 2 weeks, 25 seats). No checkout yet: set its URL here when it exists.
        "WORKSHOP_URL": "#workshop",
        # first close date, then every 14 days (Dec 8, 2026 23:59 Monterrey, same rhythm as Hub de Contenido): confirm with Diego
        "WORKSHOP_CLOSE": "2026-12-09T05:59:59Z",
    },
    "cf": {
        "NEXT_URL": "https://www.halloftemplates.com/brand-intake-repo",
        "SALES_URL": "https://www.halloftemplates.com/brand-intake-repo",
        "THANKS_URL": "https://www.halloftemplates.com/brand-intake-welcome",
        "RELEASE_URL": "https://github.com/dieginmachin/brand-intake/releases/latest",
        "REPO_URL": "https://github.com/dieginmachin/brand-intake",
        "STUDIO_URL": "https://www.halloftemplates.com/studio-founding",
        # Email Studio workshop ($100, every 2 weeks, 25 seats). No checkout yet: set its URL here when it exists.
        "WORKSHOP_URL": "#workshop",
        # first close date, then every 14 days (Dec 8, 2026 23:59 Monterrey, same rhythm as Hub de Contenido): confirm with Diego
        "WORKSHOP_CLOSE": "2026-12-09T05:59:59Z",
    },
}

RUN_MAILS = ["we-01-bienvenida", "we-02-producto", "we-03-bundle", "we-04-resenas", "nav-01-navidad"]
RUN_PHOTOS = [[f"s{g}-{t}" for t in (1, 2, 3, 4)] for g in (1, 5, 9, 12)]  # one list per shot idea (4 takes)
RUN_ADS = [f"ad-{i:02d}" for i in (1, 2, 3, 4, 5, 6)]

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


def images(src, sha=None):
    """%%IMG:showcase/emails/x.jpg%% -> data URI (preview, or CF without --cdn) or jsDelivr @sha (CF with --cdn).
    %%IMGS:showcase/photos%% -> JSON list of every jpg in that folder, same rule."""
    def one(rel):
        if sha:
            return f"https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@{sha}/site/img/{rel}"
        return "data:image/jpeg;base64," + base64.b64encode((ROOT / "img" / rel).read_bytes()).decode()
    src = re.sub(r"%%IMGS:([\w/.-]+)%%", lambda m: json.dumps([one(f"{m.group(1)}/{f.name}") for f in sorted((ROOT / "img" / m.group(1)).glob("*.jpg"))]), src)
    return re.sub(r"%%IMG:([\w/.-]+)%%", lambda m: one(m.group(1)), src)


def fill(name, mode, rows, sha=None):
    src = (ROOT / "src" / f"{name}.html").read_text()
    css = (ROOT / "src/base.css").read_text()
    js = (ROOT / "src/base.js").read_text()
    icons = (ROOT / "src/icons.svg").read_text()
    data = json.dumps(rows, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    if "%%FLOW%%" in src:  # the looping process visual, shared by both pages
        src = src.replace("%%FLOW%%", (ROOT / "src/flow.html").read_text())
        css += "\n" + (ROOT / "src/flow.css").read_text()
        js += "\n" + (ROOT / "src/flow.js").read_text()
    if "%%RUN%%" in src:  # the run movie (opt-in loader, sales hero, how-it-works cards); every occurrence is its own window
        src = src.replace("%%RUN%%", '<div class="rn-slot"></div>')  # one <template>, cloned into each slot by run.js
        src = src.replace("<script>", '<template id="runtpl">' + (ROOT / "src/run.html").read_text() + "</template>\n<script>", 1)
        css += "\n" + (ROOT / "src/run.css").read_text()
        js += "\n" + (ROOT / "src/run.js").read_text()
    if "%%RUNIMG%%" in src:  # the images the run movie plays with (anonymised showcase)
        src = src.replace("%%RUNIMG%%", "{mails:" + json.dumps(["%%IMG:showcase/emails/" + n + ".jpg%%" for n in RUN_MAILS])
                          + ",photos:" + json.dumps([["%%IMG:showcase/photos/" + n + ".jpg%%" for n in g] for g in RUN_PHOTOS])
                          + ",ads:" + json.dumps(["%%IMG:showcase/ads/" + n + ".jpg%%" for n in RUN_ADS]) + "}")
    for key, part in (("%%WORKSHOP%%", "workshop"), ("%%LEGAL%%", "legal")):  # Email Studio workshop (landing), legal footer (both)
        if key in src:
            src = src.replace(key, (ROOT / f"src/{part}.html").read_text())
            css += "\n" + (ROOT / f"src/{part}.css").read_text()
            js += "\n" + (ROOT / f"src/{part}.js").read_text()
    if "%%SHOWCASE%%" in src:  # the anonymised run + the crew, shared by both pages
        src = src.replace("%%SHOWCASE%%", (ROOT / "src/showcase.html").read_text())
        css += "\n" + (ROOT / "src/showcase.css").read_text()
        js += "\n" + (ROOT / "src/showcase.js").read_text()
    if "%%INSTALL_PROMPT%%" in src:  # the one message people paste into Claude Code (installs the latest public repo)
        src = src.replace("%%INSTALL_PROMPT%%", html.escape((ROOT / "src/install-prompt.txt").read_text().strip(), quote=False))
    src = src.replace("%%CSS%%", css).replace("%%JS%%", js)
    used = set(re.findall(r"#(i-[a-z]+|laurel)\b", src))  # keep only the icons this page uses
    icons = re.sub(r'<symbol id="([\w-]+)".*?</symbol>\n?', lambda m: m.group(0) if m.group(1) in used else "", icons, flags=re.S)
    src = src.replace("%%ICONS%%", icons)
    src = images(src, sha)
    slim = json.dumps([[r[0], r[1]] for r in rows], ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    src = src.replace("%%LAYOUTS%%", slim).replace("%%CATALOG%%", data)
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


def minify(html):
    def css(m):
        c = re.sub(r"/\*.*?\*/", "", m.group(2), flags=re.S)
        c = re.sub(r"\s+", " ", c)
        c = re.sub(r"\s*([{};,>])\s*", r"\1", c)
        return m.group(1) + c.strip() + "</style>"
    html = re.sub(r"(<style[^>]*>)(.*?)</style>", css, html, flags=re.S)
    html = re.sub(r"<!--(?!\[if).*?-->", "", html, flags=re.S)
    pres = re.findall(r"<pre\b.*?</pre>", html, flags=re.S)  # keep <pre> whitespace (the install message)
    for i, pre in enumerate(pres):
        html = html.replace(pre, f"\x00PRE{i}\x00", 1)
    html = re.sub(r"\n[ \t]+", "\n", html)
    html = re.sub(r"\n{2,}", "\n", html)
    for i, pre in enumerate(pres):
        html = html.replace(f"\x00PRE{i}\x00", pre, 1)
    return html


def split_assets(name, html, sha):
    """CDN mode: move <style> and the page <script> into site/assets/, link them from jsDelivr pinned to sha."""
    base = f"https://cdn.jsdelivr.net/gh/dieginmachin/brand-intake@{sha}/site/assets"
    css = "\n".join(re.findall(r"<style[^>]*>(.*?)</style>", html, flags=re.S))
    scripts = re.findall(r"<script>(.*?)</script>", html, flags=re.S)
    (ROOT / "assets").mkdir(exist_ok=True)
    (ROOT / "assets" / f"{name}.css").write_text(css)
    (ROOT / "assets" / f"{name}.js").write_text("\n".join(scripts))
    html = re.sub(r"<style[^>]*>.*?</style>", f'<link rel="stylesheet" href="{base}/{name}.css">', html, count=1, flags=re.S)
    html = re.sub(r"<style[^>]*>.*?</style>", "", html, flags=re.S)
    html = re.sub(r"<script>.*?</script>", "", html, flags=re.S)
    return html.replace("</body>", f'<script src="{base}/{name}.js"></script>\n</body>')


PAGES = ("optin", "index", "upsell", "thanks")


def main():
    cf = "--cf" in sys.argv
    sha = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--cdn=")), None)
    rows, sample = layouts()
    if sample:
        print("WARNING: catalog.json missing, using the generic sample layouts")
    mode = "cf" if cf else "preview"
    tokens = json.loads(CF.read_text()).get("pages", {}) if CF.exists() else {}
    outdir = ROOT / ("cf" if cf else "pages")
    outdir.mkdir(exist_ok=True)
    only = next((a.split("=", 1)[1].split(",") for a in sys.argv if a.startswith("--only=")), PAGES)
    for name in only:
        body = fill(name, mode, rows, sha)
        tok = tokens.get(name, {}).get("token") if cf else None
        if cf and not tok:
            print(f"WARNING {name}: no cf-page-token yet (create the page first, put the token in cf-pages.json)")
        html = doc(name, body, tok, sdk=cf)
        if cf:
            html = minify(html)
            if sha:
                html = split_assets(name, html, sha)
        (outdir / f"{name}.html").write_text(html)
        print(f"{outdir.name}/{name}.html  {len(html)//1024} KB  ({len(rows)} layouts)")


if __name__ == "__main__":
    main()
