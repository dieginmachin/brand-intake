"""Static ads (4:5, 1080x1350) from photo-shoot images. One ad = one shot + one layout.
Reads ads.json (shape: ../examples/ads.example.json). Writes <out>/one-NN.html per ad and <out>/ads.html (board).
Image paths in ads.json are relative to the json file. No dependencies.

  python3 build_ads.py ads.json --out ads/
Render each ad: "<chrome>" --headless=new --hide-scrollbars --window-size=1080,1350 --screenshot=png/ad-01.png ads/one-01.html
"""
import argparse, html, json, os
from pathlib import Path

LAYOUTS = ["sticker", "band", "bars", "claim", "checklist", "split", "question", "review", "seasonal", "lineup"]

def ph(t):
    return f"<mark>{t}</mark>"

def txt(s):
    """[[text]] → yellow placeholder; <br> allowed; everything else escaped"""
    s = html.escape(s).replace("&lt;br&gt;", "<br>")
    while "[[" in s and "]]" in s:
        a = s.index("[["); b = s.index("]]", a)
        s = s[:a] + ph(s[a + 2:b]) + s[b + 2:]
    return s

def stk(t, size, layer, deep, col="#fff"):
    return (f'<h1 style="font-size:{size}px;color:{col};text-shadow:0 6px 0 {layer},0 12px 0 {deep},0 20px 30px rgba(0,0,0,.35)">{txt(t)}</h1>')

def pill(t, bg, col="#fff"):
    return f'<a class="pill" style="background:{bg};color:{col}">{txt(t)}</a>'

def inner(ad, b):
    L = ad["layout"]; lines = ad.get("lines", []); cta = ad.get("cta", ""); c = ad.get("color", b["accent"]); d = ad.get("deep", b["accent_deep"])
    tag = ad.get("tag", "")
    if L == "sticker":
        return f'<div class="top">{stk(lines[0], 112, c, d)}</div><div class="bot">{pill(cta, b["cta"])}</div>'
    if L == "band":
        return (f'<div class="band" style="background:#000">{txt(lines[0])}</div>'
                f'<div class="bot">{f"<span class=tagp>{txt(tag)}</span>" if tag else ""}{pill(cta, b["cta"])}</div>')
    if L == "bars":
        cols = [("#fff", c), (ad.get("color2", "#7CD639"), "#000"), ("#000", "#fff")]
        bars = "".join(f'<span style="background:{bg};color:{fg}">{txt(t)}</span>' for t, (bg, fg) in zip(lines, cols))
        stamp = f'<div class="stamp">{txt(ad.get("price", "[[$ price]]"))}<small>{txt(ad.get("price_note", ""))}</small></div>'
        return f'<div class="bars">{bars}</div>{stamp}'
    if L == "claim":
        return f'<div class="top">{stk(lines[0], 92, c, d)}</div><div class="bot">{pill(cta, b["cta"])}</div>'
    if L == "checklist":
        items = "".join(f'<p><i>✓</i>{txt(t)}</p>' for t in lines[1:])
        return f'<div class="card"><b>{txt(lines[0])}</b>{items}<div style="margin-top:22px">{pill(cta, b["cta"])}</div></div>'
    if L == "split":
        return (f'<div class="split"><span>{txt(lines[0])}</span><span>{txt(lines[1])}</span></div>'
                + (f'<div class="bot"><span class="tagp" style="background:{c};color:#fff">{txt(tag)}</span></div>' if tag else ""))
    if L == "question":
        return f'<div class="top">{stk(lines[0], 96, c, d)}</div><div class="bot">{pill(cta, "#fff", "#000")}</div>'
    if L == "review":
        return (f'<div class="rv"><div class="st">★★★★★</div><p>“{txt(lines[0] if lines else "[[Real customer review, word for word]]")}”</p>'
                f'<b>{txt(lines[1] if len(lines) > 1 else "[[Name]] · verified buyer")}</b></div><div class="bot">{pill(cta, b["cta"])}</div>')
    if L == "seasonal":
        ey = f'<p class="ey">{txt(ad["eyebrow"])}</p>' if ad.get("eyebrow") else ""
        return f'<div class="top">{ey}{stk(lines[0], 104, c, d)}</div><div class="bot"><span class="tagp">{txt(tag)}</span></div>'
    if L == "lineup":
        return (f'<div class="top">{stk(lines[0], 96, c, d)}</div><div class="bot">'
                + (f'<span class="tagp">{txt(tag)}</span>' if tag else "") + f'{pill(cta, b["cta"])}</div>')
    raise SystemExit(f"unknown layout {L!r}; use one of {LAYOUTS}")

CSS = """*{box-sizing:border-box;margin:0;padding:0}
mark{background:#FFE45C;color:#000;padding:0 8px;border-radius:6px;text-shadow:none}
.ad{position:relative;width:1080px;height:1350px;overflow:hidden;font-family:var(--d);color:#fff;text-align:center;background:#222}
.ad>.bgimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ad>.sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.38),rgba(0,0,0,0) 34%,rgba(0,0,0,0) 70%,rgba(0,0,0,.35))}
.logo{position:absolute;left:50%;top:46px;transform:translateX(-50%);height:74px;z-index:2}
.logotxt{position:absolute;left:0;right:0;top:56px;z-index:2;font:900 40px var(--d);letter-spacing:4px}
.top{position:absolute;left:0;right:0;top:150px;z-index:2}
h1{font-weight:900;line-height:.92;letter-spacing:-2px;text-transform:uppercase}
.ey{font:800 26px var(--d);letter-spacing:8px;margin-bottom:18px}
.bot{position:absolute;left:0;right:0;bottom:70px;display:flex;gap:18px;justify-content:center;align-items:center;z-index:2}
.pill{display:inline-block;font:900 32px var(--d);letter-spacing:2px;padding:30px 60px;border-radius:999px;text-decoration:none;text-transform:uppercase}
.tagp{display:inline-block;background:#fff;color:#000;font:900 28px var(--d);letter-spacing:2px;padding:24px 36px;border-radius:999px;text-transform:uppercase}
.band{position:absolute;left:0;right:0;top:170px;z-index:2;font:900 74px/1 var(--d);padding:34px 0 30px;transform:rotate(-3deg) scale(1.06);text-transform:uppercase}
.bars{position:absolute;left:60px;bottom:120px;z-index:2;display:flex;flex-direction:column;align-items:flex-start;gap:14px}
.bars span{font:900 92px/1 var(--d);padding:14px 26px 6px;letter-spacing:-2px;text-transform:uppercase}
.stamp{position:absolute;right:60px;top:180px;z-index:2;background:#FFD000;color:#000;font:900 60px var(--d);padding:26px 30px 20px;border-radius:30px;transform:rotate(7deg)}
.stamp small{display:block;font:800 22px var(--d);letter-spacing:3px;margin-top:6px}
.card{position:absolute;left:90px;right:90px;bottom:80px;z-index:2;background:rgba(255,255,255,.95);border-radius:40px;padding:46px 50px;color:#111;text-align:left}
.card b{display:block;font:900 70px var(--d);letter-spacing:-1px;margin-bottom:18px;text-transform:uppercase}
.card p{display:flex;align-items:center;gap:18px;font:700 36px var(--d);margin-top:14px}
.card i{display:inline-flex;width:52px;height:52px;border-radius:50%;background:#7CD639;color:#fff;align-items:center;justify-content:center;font-style:normal;font-size:30px}
.split{position:absolute;inset:0;display:flex;z-index:2}
.split span{flex:1;display:flex;align-items:flex-start;justify-content:center;padding-top:190px;font:900 78px/.95 var(--d);text-shadow:0 6px 24px rgba(0,0,0,.5);text-transform:uppercase}
.rv{position:absolute;left:90px;right:90px;top:200px;z-index:2;background:#fff;border-radius:36px;padding:40px 46px;color:#111;text-align:left;box-shadow:0 30px 60px rgba(0,0,0,.25)}
.rv .st{color:#FFB800;font-size:48px;letter-spacing:6px}
.rv p{font:700 40px/1.3 var(--d);margin:14px 0}
.rv b{font:600 24px var(--d);color:#555}"""

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("spec"); ap.add_argument("--out", default="ads")
    a = ap.parse_args()
    spec_path = Path(a.spec).resolve(); spec = json.loads(spec_path.read_text())
    out = Path(a.out).resolve(); out.mkdir(parents=True, exist_ok=True)
    b = spec["brand"]
    rel = lambda p: os.path.relpath((spec_path.parent / p).resolve(), out)
    logo = (f'<img class="logo" src="{rel(b["logo"])}">' if b.get("logo") else f'<div class="logotxt">{txt(b["name"])}</div>')
    font = b.get("font", "Montserrat")
    head = (f'<!doctype html><html lang="{spec.get("lang", "en")}"><head><meta charset="utf-8">'
            f'<link href="https://fonts.googleapis.com/css2?family={font.replace(" ", "+")}:wght@600;700;800;900&display=swap" rel="stylesheet">'
            f"<style>:root{{--d:'{font}','Arial Black',sans-serif}}{CSS}")
    cells = []
    for i, ad in enumerate(spec["ads"], 1):
        n = f"{i:02d}"
        body = f'<div class="ad"><img class="bgimg" src="{rel(ad["shot"])}"><div class="sh"></div>{logo}{inner(ad, b)}</div>'
        (out / f"one-{n}.html").write_text(f"{head}html,body{{margin:0}}</style></head><body>{body}</body></html>")
        cells.append(f'<div class="cell"><div class="sc">{body}</div><p><b>{n} · {ad["layout"]}</b> · {html.escape(ad.get("product", ""))}<br><span>{html.escape(ad.get("why", ""))}</span></p></div>')
    board = (f"{head}body{{background:#1E1E1E;padding:60px}}h2{{color:#fff;font:900 60px var(--d);margin-bottom:30px}}"
             ".grid{display:grid;grid-template-columns:repeat(5,432px);gap:36px}.sc{width:432px;height:540px;overflow:hidden;border-radius:18px}"
             ".sc .ad{transform:scale(.4);transform-origin:0 0}.cell p{color:#ddd;font:600 15px/1.4 var(--d);margin-top:12px}.cell span{color:#999;font-weight:500}"
             f'</style></head><body><h2>{txt(spec.get("title", "Static ads · 4:5"))}</h2><div class="grid">{"".join(cells)}</div></body></html>')
    (out / "ads.html").write_text(board)
    print(f"{len(spec['ads'])} ads → {out}")

if __name__ == "__main__":
    main()
