"""Brand dossier: the presentation of a lead-design run, from one strategy.json (shape: ../examples/strategy.example.json).
Writes, in --out:
  deck.html      1920x1080 slides: cover, brand, process, references → moves, the series, one slide per email, photos, ads, next step
  emails.html    the 5 emails side by side at real size (600 px), with code, subject and preview
  photos.html    every photo-shoot set with what it is, then the ads
  dossier.html   per email: image, subject, preview, move, photos, status, every row with its source label
and capture-<name>.html for each, with the Figma capture script. Image paths in the json are relative to the json file.
No dependencies.   python3 build_dossier.py strategy.json --out dossier/
"""
import argparse, html, json, os
from pathlib import Path

CAP = '<script src="https://mcp.figma.com/mcp/html-to-design/capture.js" async></script>'
T = {
 "en": dict(deck="Email proposal", emails="emails", photos="product photos", pending="to confirm", brand="01 · What we understood about the brand",
            process="02 · How we designed it", process_h="From the site to the inbox, in 5 steps.", refs="03 · References → moves", refs_h="We take the idea, never the design.",
            series="04 · The series", series_h="emails, {n} different heroes.", proposal="Proposal", subject="Subject", preview="Preview", goal="Goal", hero="Hero",
            move="Reference move", body="Body, top to bottom", photos_k="05 · Product photos", photos_h="AI photos, with the real packaging.",
            ads_k="06 · Extra · Static ads", ads_h="The same shoot, as ads.", next_k="Next step", next_h="What we need<br>from you.",
            next_p="Everything in yellow in the designs. With this, the emails are ready to send.", cta="Book a call · link",
            obs="Observed", inf="Inferred", conf="To confirm", legend="logo, names, prices, quotes|built from site evidence + a reference move|yellow inside the design",
            photos_t="AI photo shoot", photos_i="Made with the real packshots. Each shot uses a reference ad only for composition: no brand, text or pack is copied, and the pack stays as printed.",
            ads_t="Static ads", ads_i="Ideas on top of the photos, with lines from the brand's own site. Yellow is to confirm.",
            dossier_t="Design dossier", dossier_i="How each email was made and why. Every row is labelled with its source.",
            photos_dt="Photos", status="Status", status_v="Proposal · to confirm with the brand", emails_i="Real size (600 px). Everything in yellow is to confirm: offer, code, reviews, rating, shipping, prices, address."),
 "es": dict(deck="Propuesta de email", emails="correos", photos="fotos de producto", pending="datos por confirmar", brand="01 · Lo que entendimos de la marca",
            process="02 · Cómo lo diseñamos", process_h="De su sitio al correo, en 5 pasos.", refs="03 · Referencias → movimientos", refs_h="Tomamos la idea, nunca el diseño.",
            series="04 · La serie", series_h="correos, {n} héroes distintos.", proposal="Propuesta", subject="Asunto", preview="Preview", goal="Objetivo", hero="Héroe",
            move="Movimiento de referencia", body="Cuerpo, de arriba a abajo", photos_k="05 · Fotos de producto", photos_h="Fotos con IA, con sus empaques reales.",
            ads_k="06 · Extra · Anuncios estáticos", ads_h="La misma sesión, en formato de anuncio.", next_k="Siguiente paso", next_h="Lo que necesitamos<br>de ustedes.",
            next_p="Todo lo que está en amarillo en los diseños. Con esto, los correos quedan listos para enviar.", cta="Agenda una llamada · link",
            obs="Del sitio", inf="Inferido", conf="Por confirmar", legend="logo, nombres, precios, frases|construido con evidencia del sitio + una referencia|en amarillo dentro del diseño",
            photos_t="Sesión de fotos con IA", photos_i="Hecha con las fotos reales de sus empaques. Cada toma usa un anuncio de referencia solo para la composición: no se copia marca, texto ni empaque, y el empaque se queda como es.",
            ads_t="Anuncios estáticos", ads_i="Ideas de anuncio sobre las fotos, con frases de su propio sitio. Lo amarillo está por confirmar.",
            dossier_t="Dossier de diseño", dossier_i="Cómo se hizo cada correo y por qué. Cada fila marcada con su fuente.",
            photos_dt="Fotos", status="Estado", status_v="Propuesta · por confirmar con la marca", emails_i="Diseños a tamaño real (600 px). Todo lo amarillo está por confirmar: oferta, código, reseñas, calificación, envío, precios y dirección."),
}
LB = {"o": "#DFF5D0", "i": "#DCEEFF", "p": "#FFE45C"}

def e(s):
    """escape, keep <br>, [[x]] → yellow placeholder"""
    s = html.escape(str(s)).replace("&lt;br&gt;", "<br>")
    while "[[" in s and "]]" in s:
        a = s.index("[["); b = s.index("]]", a)
        s = s[:a] + f"<mark>{s[a+2:b]}</mark>" + s[b+2:]
    return s

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("spec"); ap.add_argument("--out", default="dossier")
    a = ap.parse_args()
    sp = Path(a.spec).resolve(); S = json.loads(sp.read_text())
    out = Path(a.out).resolve(); out.mkdir(parents=True, exist_ok=True)
    L = T[S.get("lang", "en")]
    rel = lambda p: os.path.relpath((sp.parent / p).resolve(), out)
    imgs = lambda ps: "".join(f'<img src="{rel(p)}">' for p in ps)
    B = S["brand"]; name = B["name"]; font = B.get("font", "Montserrat"); acc = B.get("accent", "#FF2E63")
    EM = S["emails"]; photos = S.get("photos", []); ads = S.get("ads", []); pend = S.get("pending", [])
    n_photos = sum(len(p["images"]) for p in photos)
    rainbow = "linear-gradient(90deg," + ",".join(c for c, _ in B.get("palette", [])[:6] or [(acc, "")]) + (f",{acc})" if len(B.get("palette", [])) < 2 else ")")
    HEAD = (f'<!doctype html><html lang="{S.get("lang", "en")}"><head><meta charset="utf-8">'
            f'<link href="https://fonts.googleapis.com/css2?family={font.replace(" ", "+")}:wght@400;600;700;800;900&display=swap" rel="stylesheet">')
    def write(fname, title, css, body):
        doc = f"{HEAD}<title>{e(name)} · {e(title)}</title><style>:root{{--d:'{font}',Arial,sans-serif;--acc:{acc}}}{css}</style></head><body>{body}</body></html>"
        (out / f"{fname}.html").write_text(doc)
        (out / f"capture-{fname}.html").write_text(doc.replace("</head>", CAP + "</head>"))

    # ---------------- deck ----------------
    def slide(inner, dark=False):
        bg = "#1E1E1E" if dark else "#fff"
        return (f'<section class="sl{" dark" if dark else ""}" style="background:{bg}"><div class="band"></div>{inner}'
                f'<footer><span>{e(name)} · {e(L["deck"])}</span><span>{e(S.get("date", ""))}</span></footer></section>')
    sl = []
    covers = "".join(f'<img src="{rel(m["image"])}" style="--r:{r}deg;--y:{y}px;left:{x}px">' for m, r, y, x in zip(EM[:3], (-6, 3, 7), (40, 0, 60), (0, 270, 530)))
    sl.append(slide(f'''<div class="cov"><div><p class="k">{e(L["deck"])}</p><h1>{e(S["headline"])}</h1><p class="lead">{e(S.get("intro", ""))}</p>
<div class="chips"><span><b>{len(EM)}</b> {L["emails"]}</span><span><b>{n_photos}</b> {L["photos"]}</span><span><b>{len(pend)}</b> {L["pending"]}</span></div></div>
<div class="covimgs">{covers}</div></div>''', True))
    pal = "".join(f'<div style="background:{c}"><span>{e(n)}</span><b>{c}</b></div>' for c, n in B.get("palette", []))
    packs = "".join(f'<img src="{rel(p)}">' for p in B.get("packshots", [])[:4])
    sl.append(slide(f'''<div class="two"><div><p class="k">{L["brand"]}</p><h2>{e(B.get("line", name))}</h2><p class="lead">{e(B.get("summary", ""))}</p>
<div class="quotes">{"".join(f"<q>{e(q)}</q>" for q in B.get("quotes", []))}</div></div>
<div><div class="pal">{pal}</div><div class="type"><b>{e(font.upper())} 900</b><span>{e(B.get("type_note", ""))}</span></div><div class="packs">{packs}</div></div></div>'''))
    steps = S.get("process", [])
    lg = L["legend"].split("|")
    legend = f'<div class="legend"><span class="o">{L["obs"]}</span> {lg[0]} <span class="i">{L["inf"]}</span> {lg[1]} <span class="p">{L["conf"]}</span> {lg[2]}</div>'
    sl.append(slide(f'''<p class="k">{L["process"]}</p><h2>{L["process_h"]}</h2>
<div class="proc">{"".join(f'<div><span>{i:02d}</span><b>{e(t)}</b><p>{e(d)}</p></div>' for i, (t, d) in enumerate(steps, 1))}</div>{legend}'''))
    if S.get("references"):
        sl.append(slide(f'''<p class="k">{L["refs"]}</p><h2>{L["refs_h"]}</h2>
<div class="refs">{"".join(f'<figure><div><img src="{rel(r["image"])}"></div><figcaption>{e(r["move"])}</figcaption></figure>' for r in S["references"][:4])}</div>'''))
    cards = "".join(f'''<div class="card"><div class="thumb"><img src="{rel(m["image"])}"></div><div class="meta"><span class="code">{e(m["code"])}</span><span class="st">{L["proposal"]}</span>
<b>{e(m["name"])} · {e(m.get("product", ""))}</b><p><i>{L["subject"]}</i> {e(m["subject"])}</p><p><i>{L["preview"]}</i> {e(m["preview"])}</p></div></div>''' for m in EM)
    sl.append(slide(f'<p class="k">{L["series"]}</p><h2>{len(EM)} {L["series_h"].format(n=len(EM))}</h2><div class="series">{cards}</div>'))
    for m in EM:
        im = rel(m["image"])
        cols = "".join(f'<div class="half"><img src="{im}" style="margin-top:-{k * 50}%"></div>' for k in (0, 1))
        rows = "".join(f'<li><span class="{lab}">{e(L[{"o": "obs", "i": "inf", "p": "conf"}[lab]])}</span>{e(t)}</li>' for t, lab in m.get("rows", []))
        sl.append(slide(f'''<div class="em"><div class="full">{cols}</div><div class="info"><p class="k">{e(m["code"])} · {e(m["name"])}</p><h2>{e(m["subject"])}</h2>
<dl><dt>{L["preview"]}</dt><dd>{e(m["preview"])}</dd><dt>{L["goal"]}</dt><dd>{e(m.get("goal", ""))}</dd><dt>{L["hero"]}</dt><dd>{e(m.get("hero", ""))}</dd><dt>{L["move"]}</dt><dd>{e(m.get("move", ""))}</dd></dl>
<p class="k" style="margin-top:28px">{L["body"]}</p><ol class="rows">{rows}</ol></div></div>'''))
    picks = [i for p in photos for i in p["images"][:1]] + [i for p in photos for i in p["images"][1:2]]
    if picks:
        sl.append(slide(f'<p class="k">{L["photos_k"]}</p><h2>{L["photos_h"]}</h2><div class="gal">{imgs(picks[:12])}</div>'))
    if ads:
        sl.append(slide(f'<p class="k">{L["ads_k"]}</p><h2>{L["ads_h"]}</h2><div class="gal ads">{imgs([x["image"] for x in ads[:10]])}</div>'))
    sl.append(slide(f'''<div class="two"><div><p class="k">{L["next_k"]}</p><h2>{L["next_h"]}</h2><p class="lead">{L["next_p"]}</p><a class="cta"><mark>{L["cta"]}</mark></a></div>
<ol class="pend">{"".join(f"<li>{e(p)}</li>" for p in pend)}</ol></div>''', True))
    DECK_CSS = f"""*{{box-sizing:border-box;margin:0;padding:0}}
body{{background:#ECE9E4;font-family:var(--d);color:#1E1E1E;padding:80px;display:flex;flex-direction:column;gap:80px;align-items:center}}
mark{{background:#FFE45C;color:#000;padding:0 6px;border-radius:4px;font-weight:800}}
.sl{{position:relative;width:1920px;height:1080px;overflow:hidden;padding:110px 120px 100px;border-radius:24px;box-shadow:0 30px 80px rgba(0,0,0,.12);flex:none}}
.sl.dark{{color:#fff}}.band{{position:absolute;left:0;right:0;top:0;height:14px;background:{rainbow}}}
footer{{position:absolute;left:120px;right:120px;bottom:44px;display:flex;justify-content:space-between;font:700 14px var(--d);letter-spacing:2px;text-transform:uppercase;opacity:.45}}
.k{{font:800 18px var(--d);letter-spacing:4px;text-transform:uppercase;color:var(--acc);margin-bottom:22px}}
h1{{font:900 124px/.9 var(--d);text-transform:uppercase;letter-spacing:-5px}}
h2{{font:900 76px/.95 var(--d);text-transform:uppercase;letter-spacing:-2px;margin-bottom:28px}}
.lead{{font-size:26px;line-height:1.45;max-width:760px;opacity:.85}}
.cov{{display:flex;gap:60px;height:100%}}.cov>div:first-child{{flex:1;padding-top:30px}}.cov .lead{{margin-top:34px}}
.chips{{display:flex;gap:16px;margin-top:44px}}.chips span{{background:rgba(255,255,255,.1);border-radius:999px;padding:16px 26px;font:600 20px var(--d)}}.chips b{{font-weight:900;color:var(--acc)}}
.covimgs{{position:relative;width:820px;margin-right:-60px}}
.covimgs img{{position:absolute;width:330px;top:var(--y);border-radius:14px;transform:rotate(var(--r));box-shadow:0 30px 60px rgba(0,0,0,.5)}}.covimgs img:nth-child(2){{z-index:2}}
.two{{display:flex;gap:90px;height:100%}}.two>div{{flex:1}}
.quotes{{display:flex;flex-direction:column;gap:14px;margin-top:40px}}.quotes q{{font:800 26px var(--d);background:#F6F3EE;border-radius:18px;padding:18px 24px}}
.pal{{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}}.pal div{{height:150px;border-radius:18px;padding:16px;color:#fff;display:flex;flex-direction:column;justify-content:flex-end}}
.pal span{{font:800 16px var(--d)}}.pal b{{font:600 14px var(--d);opacity:.85}}
.type{{margin-top:26px;background:#F4F1EC;border-radius:18px;padding:22px 26px}}.type b{{display:block;font:900 54px var(--d)}}.type span{{font-size:18px}}
.packs{{display:flex;gap:12px;margin-top:20px}}.packs img{{width:25%;border-radius:16px}}
.proc{{display:flex;gap:22px;margin-top:40px}}.proc div{{flex:1;background:#F6F3EE;border-radius:24px;padding:30px 28px;min-height:330px}}
.proc span{{font:900 64px var(--d);color:var(--acc)}}.proc b{{display:block;font:900 28px var(--d);text-transform:uppercase;margin:14px 0 10px}}.proc p{{font-size:20px;line-height:1.45}}
.legend{{display:flex;gap:16px;align-items:center;margin-top:40px;font-size:20px;flex-wrap:wrap}}
.legend span,.rows span{{font:800 14px var(--d);padding:7px 14px;border-radius:999px;text-transform:uppercase;letter-spacing:1px}}
.o{{background:{LB["o"]}}}.i{{background:{LB["i"]}}}.p{{background:{LB["p"]}}}
.refs{{display:flex;gap:26px;margin-top:20px}}.refs figure{{flex:1}}.refs figure>div{{height:600px;overflow:hidden;border-radius:20px;background:#eee}}.refs img{{width:100%;display:block}}
.refs figcaption{{font:800 22px/1.25 var(--d);margin-top:16px}}
.series{{display:flex;gap:22px}}.card{{flex:1;background:#F6F3EE;border-radius:22px;overflow:hidden}}.thumb{{height:470px;overflow:hidden}}.thumb img{{width:100%;display:block}}
.meta{{padding:18px 20px}}.code{{font:900 14px var(--d);letter-spacing:2px;color:var(--acc);margin-right:8px}}
.st{{font:800 12px var(--d);text-transform:uppercase;background:#DCEEFF;border-radius:999px;padding:5px 10px}}
.meta b{{display:block;font:900 20px/1.15 var(--d);text-transform:uppercase;margin:12px 0 10px}}.meta p{{font-size:15px;line-height:1.4;margin-top:6px}}.meta i{{font-style:normal;font-weight:800;margin-right:6px;opacity:.6}}
.em{{display:flex;gap:80px;height:100%}}.full{{display:flex;gap:18px;margin-top:-50px;flex:none}}
.half{{width:276px;height:880px;overflow:hidden;border-radius:14px;box-shadow:0 20px 50px rgba(0,0,0,.18);align-self:flex-start}}.half img{{width:276px;display:block}}.half:nth-child(2){{margin-top:60px}}
.info{{flex:1}}.info h2{{font-size:58px}}
dl{{display:grid;grid-template-columns:230px 1fr;gap:14px 24px;font-size:21px;line-height:1.4}}dt{{font:800 15px var(--d);letter-spacing:2px;text-transform:uppercase;opacity:.55;padding-top:4px}}
.rows{{list-style:none;font-size:19px;line-height:1.4}}.rows li{{display:flex;gap:14px;align-items:center;padding:7px 0;border-bottom:1px solid #eee}}.rows span{{flex:none;width:150px;text-align:center}}
.gal{{display:grid;grid-template-columns:repeat(6,1fr);gap:16px;margin-top:26px;width:1380px}}.gal img{{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:16px}}
.gal.ads{{grid-template-columns:repeat(5,1fr);width:1180px}}
.cta{{display:inline-block;margin-top:40px;font:900 22px var(--d);background:var(--acc);color:#fff;padding:24px 44px;border-radius:999px;text-transform:uppercase}}
.pend{{font-size:26px;line-height:1.5;padding-top:40px}}.pend li{{padding:8px 0;border-bottom:1px solid rgba(255,255,255,.12)}}"""
    write("deck", L["deck"], DECK_CSS, "".join(sl))

    # ---------------- emails board ----------------
    cols = "".join(f'<div class="col"><p class="lbl">{e(m["code"])} · {e(m["name"])} · {e(m.get("product", ""))}</p><p class="sub"><b>{L["subject"]}</b> {e(m["subject"])}<br><b>{L["preview"]}</b> {e(m["preview"])}</p><img src="{rel(m["image"])}"></div>' for m in EM)
    write("emails", L["emails"], """*{box-sizing:border-box;margin:0;padding:0}body{background:#1E1E1E;color:#fff;font-family:var(--d);padding:60px;width:max-content}
h1{font:900 64px/.95 var(--d);text-transform:uppercase}h1 span{color:var(--acc)}.intro{color:#bbb;font-size:18px;max-width:900px;margin:18px 0 50px}
.row{display:flex;gap:40px;align-items:flex-start}.col{width:600px}.lbl{font:800 13px var(--d);letter-spacing:2px;text-transform:uppercase}
.sub{font-size:14px;color:#bbb;margin:8px 0 16px;min-height:40px}.sub b{color:#fff}.col img{width:600px;display:block}mark{background:#FFE45C;color:#000}""",
          f'<h1>{e(name)}<br><span>{len(EM)} {L["emails"]}</span></h1><p class="intro">{L["emails_i"]}</p><div class="row">{cols}</div>')

    # ---------------- photos + ads ----------------
    rows = "".join(f'<div class="row"><div class="meta"><small>{e(p.get("code", ""))} · {len(p["images"])} × 4:5</small><h3>{e(p["product"])}</h3><p>{e(p["what"])}</p></div>'
                   f'<div class="imgs">{imgs(p["images"])}</div></div>' for p in photos)
    adg = "".join(f'<div><img src="{rel(x["image"])}"><p>{i:02d} · {e(x.get("why", ""))}</p></div>' for i, x in enumerate(ads, 1))
    write("photos", L["photos_t"], """*{box-sizing:border-box;margin:0;padding:0}body{background:#1E1E1E;color:#fff;font-family:var(--d);padding:80px;width:3200px}
h1{font:900 90px/.9 var(--d);text-transform:uppercase}.intro{max-width:1400px;font-size:22px;line-height:1.5;color:#ccc;margin:24px 0 60px}
.row{display:flex;gap:40px;align-items:flex-start;padding:36px 0;border-top:1px solid #333}.meta{width:420px;flex:none}.meta small{font:800 16px var(--d);letter-spacing:3px;color:var(--acc)}
.meta h3{font:900 34px/1.05 var(--d);text-transform:uppercase;margin:10px 0}.meta p{font-size:18px;line-height:1.45;color:#bbb}
.imgs{display:flex;gap:20px}.imgs img{width:400px;height:500px;object-fit:cover;border-radius:14px}
.ads{display:grid;grid-template-columns:repeat(5,540px);gap:30px;margin-top:40px}.ads img{width:540px;border-radius:14px;display:block}.ads p{font:600 16px var(--d);color:#bbb;margin-top:10px}""",
          f'<h1>{L["photos_t"]}</h1><p class="intro">{L["photos_i"]}</p>{rows}'
          + (f'<h1 style="margin-top:90px">{L["ads_t"]}</h1><p class="intro">{L["ads_i"]}</p><div class="ads">{adg}</div>' if ads else ""))

    # ---------------- design dossier ----------------
    rules = "".join(f'<div><b>{e(t)}</b><p>{e(d)}</p></div>' for t, d in S.get("rules", []))
    cards = []
    for m in EM:
        rw = "".join(f'<div class="rw"><i>{k:02d}</i><span class="{lab}">{L[{"o": "obs", "i": "inf", "p": "conf"}[lab]]}</span>{e(t)}</div>' for k, (t, lab) in enumerate(m.get("rows", []), 1))
        cards.append(f'''<div class="e"><img src="{rel(m["image"])}"><div class="c"><small>{e(m["code"])} · {e(m["name"])} · {e(m.get("product", ""))}</small><h2>{e(m["subject"])}</h2>
<dl><dt>{L["preview"]}</dt><dd>{e(m["preview"])}</dd><dt>{L["move"]}</dt><dd>{e(m.get("move", ""))}</dd><dt>{L["photos_dt"]}</dt><dd>{e(m.get("photos", ""))}</dd><dt>{L["status"]}</dt><dd>{L["status_v"]}</dd></dl>{rw}</div></div>''')
    write("dossier", L["dossier_t"], f"""*{{box-sizing:border-box;margin:0;padding:0}}body{{background:#F2EFEA;color:#1E1E1E;font-family:var(--d);padding:80px;width:3400px}}
mark{{background:#FFE45C;padding:0 6px;border-radius:4px}}h1{{font:900 90px/.9 var(--d);text-transform:uppercase}}
.intro{{max-width:1500px;font-size:22px;line-height:1.5;margin:24px 0 50px}}
.rules{{display:flex;gap:24px;margin-bottom:60px}}.rules div{{flex:1;background:#fff;border-radius:22px;padding:26px 28px}}.rules b{{display:block;font:900 22px var(--d);text-transform:uppercase;margin-bottom:8px}}.rules p{{font-size:17px;line-height:1.45}}
.e{{display:flex;gap:46px;background:#fff;border-radius:28px;padding:46px;margin-bottom:46px}}
.e img{{width:520px;border-radius:12px;box-shadow:0 20px 40px rgba(0,0,0,.12);flex:none;align-self:flex-start}}
.e .c{{flex:1}}.e small{{font:800 16px var(--d);letter-spacing:3px;color:var(--acc)}}.e h2{{font:900 56px/1 var(--d);text-transform:uppercase;margin:12px 0 22px}}
dl{{display:grid;grid-template-columns:260px 1fr;gap:14px 26px;font-size:21px;line-height:1.4;margin-bottom:30px}}dt{{font:800 14px var(--d);letter-spacing:2px;text-transform:uppercase;color:#888;padding-top:5px}}
.rw{{display:flex;align-items:center;gap:16px;padding:14px 0;border-bottom:1px solid #eee;font-size:20px}}
.rw span{{font:800 13px var(--d);text-transform:uppercase;letter-spacing:1px;padding:7px 12px;border-radius:999px;flex:none;width:160px;text-align:center}}
.rw i{{font:900 18px var(--d);color:#bbb;width:34px;font-style:normal}}.o{{background:{LB["o"]}}}.i{{background:{LB["i"]}}}.p{{background:{LB["p"]}}}""",
          f'<h1>{L["dossier_t"]}</h1><p class="intro">{e(S.get("dossier_intro", L["dossier_i"]))}</p><div class="rules">{rules}</div>{"".join(cards)}')
    print(f"deck {len(sl)} slides, {len(EM)} emails, {n_photos} photos, {len(ads)} ads → {out}")

if __name__ == "__main__":
    main()
